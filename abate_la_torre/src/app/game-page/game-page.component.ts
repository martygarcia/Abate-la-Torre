import type { OnInit } from '@angular/core';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

import { relicEffects, resetRelics } from '../relics';

interface CombatEntity {
  img?: string;
  tier?: EnemyDef['tier'];
  name: string;
  hp: number;
  maxHp: number;
  block: number;
}

export interface CardDef {
  id: number;
  name: string;
  cost: number;
  desc: string;
  type: 'attack' | 'skill' | 'power';
  rarity: 'starter' | 'common' | 'uncommon' | 'rare';
  target: 'enemy' | 'self' | 'all_enemies';
  damage: number;
  block: number;
  draw: number;
  hits: number;
  exhaust: boolean;
  upgraded: boolean;
}

export interface CardInstance extends CardDef {
  uid: string;
}

interface EnemyActionDef {
  id: string;
  name: string;
  type: 'attack' | 'defend' | 'attack_defend';
  baseDamage?: number;
  baseBlock?: number;
}

interface EnemyIntent {
  enemyIndex: number;
  action: EnemyActionDef;
  damage: number;
  block: number;
  isCrit: boolean;
}

interface EnemyDef {
  img: string;
  id: string;
  name: string;
  tier: string;
  minFloor: number;
  maxFloor: number;
  baseMaxHp: number;
  initialBlock: number;
  critChance: number;
  critMultiplier: number;
  actions: EnemyActionDef[];
}

interface FloatingDamage {
  id: string;
  amount: number;
  target: 'player' | 'enemy';
  enemyIndex?: number;
  x: number;
  y: number;
  isCrit: boolean;
  isBlock: boolean;
}

interface FloatingMessage {
  id: string;
  text: string;
  target: 'player' | 'enemy';
  enemyIndex?: number;
  x: number;
  y: number;
  kind: 'info' | 'block' | 'turn' | 'victory' | 'defeat';
}

type Turn = 'player' | 'enemy';
type GameStatus = 'playing' | 'victory' | 'defeat';

@Component({
  selector: 'app-game-page',
  templateUrl: './game-page.component.html',
  styleUrls: ['./game-page.component.scss', './arena.scss', './hand.scss', './effects.scss', './aura.scss'],
  standalone: true,
  imports: [],
})
export class GamePageComponent implements OnInit {
  nickname = '';
  readonly room = localStorage.getItem('map.current') ?? '';
  floor = this.room === 'boss' ? 9 : /^[a-h][1-4]$/.test(this.room) ? this.room.charCodeAt(0) - 96 : 1;
  readonly tier =
    this.room === 'boss' ? 'boss' : localStorage.getItem('map.encounter') === 'elite' ? 'elite' : 'normal';
  get danger(): number {
    return Math.max(
      0,
      this.enemyIntents().reduce(
        (sum, intent) => sum + (this.enemies()[intent.enemyIndex]?.hp > 0 ? intent.damage : 0),
        0,
      ) - this.player.block,
    );
  }
  get targetName(): string {
    const enemy = this.enemies()[this.selectedEnemyIndex ?? -1];
    return enemy?.hp > 0 ? enemy.name : '';
  }
  private readonly effect = relicEffects();
  private round = 1;
  private played = 0;
  private firstAttack = true;
  private readonly rewards = (localStorage.getItem('map.rewardCards') ?? '').split(',').map(Number).filter(Boolean);
  choices: CardDef[] = [];
  gold = Number(localStorage.getItem('map.gold')) || 0;
  readonly MAX_ENERGY = 3 + this.effect('cristal_de_energia') + this.effect('corona_dorada');
  energy = signal(this.MAX_ENERGY);

  player: CombatEntity = {
    name: 'Viajero',
    hp: 100,
    maxHp: 100,
    block: 0,
  };

  private readonly STARTER_DECK_IDS = [1, 1, 1, 1, 1, 2, 2, 2, 2, 3];
  readonly HAND_SIZE = 5 + this.effect('mochila_vieja');
  private readonly openingDraw = this.HAND_SIZE + this.effect('corona_dorada', 1);
  readonly MAX_DECK_SIZE = this.STARTER_DECK_IDS.length + this.rewards.length;

  drawPile = signal<CardInstance[]>([]);
  hand = signal<CardInstance[]>([]);
  discardPile = signal<CardInstance[]>([]);
  exhaustedPile = signal<CardInstance[]>([]);

  deck = signal<CardInstance[]>([]);
  cards = signal<CardDef[]>([]);
  loadingCards = signal(true);
  loadCardsError = signal(false);

  enemies = signal<CombatEntity[]>([]);
  enemyDefs = signal<EnemyDef[]>([]);
  enemyIntents = signal<EnemyIntent[]>([]);
  loadingEnemies = signal(true);
  loadError = signal(false);

  playedCardId: string | null = null;
  resolvingCard = signal(false);
  attackAnimation = signal<{ enemyIndex: number; incoming: boolean } | null>(null);
  selectedEnemyIndex: number | null = null;
  private targetToastOpen = false;
  private readonly toastController = inject(ToastController);
  private nextUid = 0;

  turn = signal<Turn>('player');
  gameStatus = signal<GameStatus>('playing');
  floatingDamage = signal<FloatingDamage[]>([]);
  floatingMessages = signal<FloatingMessage[]>([]);
  private floatId = 0;
  private messageId = 0;

  private readonly router = inject(Router);

  async ngOnInit(): Promise<void> {
    const playerData = localStorage.getItem('player_data');
    if (playerData) {
      try {
        const parsedData = JSON.parse(playerData) as { nombre?: string; nickname?: string };
        this.nickname = parsedData.nickname?.trim() || parsedData.nombre?.trim() || 'Viajero';
        this.player.name = this.nickname;
      } catch {
        this.player.name = 'Viajero';
      }
    } else {
      this.player.name = 'Viajero';
    }

    const bonus = localStorage.getItem('map.bonus');
    if (bonus === 'rest') this.player.block = 10;
    this.player.block += this.effect('pluma_de_hierro');
    this.player.maxHp += this.effect('corazon_de_piedra') + (Number(localStorage.getItem('map.vitality')) || 0);
    this.player.hp = this.player.maxHp;
    if (this.effect('pocion_eterna')) {
      const shield = Math.random() < 0.5;
      if (shield) this.player.block += 8;
      else {
        this.player.maxHp += 8;
        this.player.hp = this.player.maxHp;
      }
      this.announce(shield ? 'Poción · +8 bloqueo' : 'Poción · +8 vida', 'player', 'info');
    }
    const fallback = {
      name: 'Esbirro de la Torre',
      img: 'assets/enemies/esbirro_torre.png',
      hp: 40,
      maxHp: 40,
      block: 0,
    };
    this.loadingEnemies.set(true);
    this.loadError.set(false);
    try {
      const res = await fetch('assets/data/enemies.json');
      const data = (await res.json()) as { enemies: EnemyDef[] };
      const validEnemies = data.enemies.filter(
        (e) =>
          e.tier === this.tier &&
          (this.tier === 'elite' ? Math.max(this.floor, 3) : this.floor) >= e.minFloor &&
          this.floor <= e.maxFloor,
      );
      const picked = validEnemies.sort(() => 0.5 - Math.random()).slice(0, this.tier === 'normal' ? 2 : 1);
      this.enemyDefs.set(picked);
      const mapped = picked.map((e) => ({
        name: e.name,
        img: e.img,
        tier: e.tier,
        hp: e.baseMaxHp,
        maxHp: e.baseMaxHp,
        block: e.initialBlock,
      }));
      this.enemies.set(mapped.length > 0 ? mapped : [fallback]);
    } catch {
      this.loadError.set(true);
      this.enemies.set([fallback]);
    } finally {
      this.loadingEnemies.set(false);
    }

    await this.loadCards();

    // Calcular intenciones de los enemigos ANTES de que empiece el turno del jugador
    this.calculateEnemyIntents();
    // Aplicar el escudo que los enemigos van a usar, para que el jugador pueda verlo y restarlo de sus ataques
    this.applyEnemyIntentBlocks();

    this.announce('¡COMBATE!', 'player', 'info');
  }

  private toInstance(card: CardDef): CardInstance {
    return { ...card, uid: `${card.id}-${this.nextUid++}` };
  }

  async loadCards(): Promise<void> {
    this.loadingCards.set(true);
    this.loadCardsError.set(false);
    try {
      const res = await fetch('assets/data/card.json');
      const data = (await res.json()) as { cards: CardDef[] };
      this.cards.set(data.cards);

      const deck = [...this.STARTER_DECK_IDS, ...this.rewards]
        .map((id) => data.cards.find((c) => c.id === id))
        .filter((c): c is CardDef => !!c)
        .map((c) => this.toInstance(c));

      this.drawPile.set(this.shuffle(deck));
      this.hand.set([]);
      this.discardPile.set([]);
      this.exhaustedPile.set([]);
      this.beginRound();
    } catch (e) {
      console.error('Error cargando cartas:', e);
      this.loadCardsError.set(true);
      this.drawPile.set([]);
      this.discardPile.set([]);
    } finally {
      this.loadingCards.set(false);
    }
  }

  private beginRound(): void {
    this.played = 0;
    if (!this.player.block) this.player.block = this.effect('campana_de_alarma');
    this.energy.set(this.MAX_ENERGY + (this.round % 3 === 0 ? this.effect('reloj_de_arena') : 0));
    this.drawCards(this.openingDraw);
  }

  private shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  drawCards(amount: number): void {
    for (let i = 0; i < amount; i++) {
      if (this.hand().length >= this.HAND_SIZE) break;
      if (this.drawPile().length === 0) {
        if (this.discardPile().length === 0) break;
        this.drawPile.set(this.shuffle(this.discardPile()));
        this.discardPile.set([]);
      }
      const [top, ...rest] = this.drawPile();
      this.drawPile.set(rest);
      this.hand.update((h) => [...h, top]);
    }
  }

  /** Selecciona un enemigo haciendo clic sobre su tarjeta */
  selectEnemy(index: number): void {
    if (this.turn() !== 'player' || this.gameStatus() !== 'playing') return;
    const enemy = this.enemies()[index];
    if (!enemy || enemy.hp <= 0) return;
    this.selectedEnemyIndex = index;
  }

  canDraw(): boolean {
    if (
      this.turn() !== 'player' ||
      this.gameStatus() !== 'playing' ||
      this.resolvingCard() ||
      this.loadingCards() ||
      this.loadCardsError()
    )
      return false;
    return (
      this.energy() >= 1 &&
      this.hand().length < this.HAND_SIZE &&
      this.drawPile().length + this.discardPile().length > 0
    );
  }

  deckSize(): number {
    return this.drawPile().length + this.hand().length + this.discardPile().length;
  }

  drawOne(): void {
    if (!this.canDraw()) return;
    this.energy.update((e) => e - 1);
    this.drawCards(1);
    if (this.energy() === 0) void this.endTurn();
  }

  /** Devuelve true si la carta se puede jugar ahora */
  canPlayCard(card: CardInstance): boolean {
    if (this.turn() !== 'player' || this.gameStatus() !== 'playing' || this.resolvingCard()) return false;
    if (this.energy() < card.cost) return false;
    const livingEnemies = this.enemies().filter((e) => e.hp > 0);
    if (card.target === 'enemy' && livingEnemies.length === 0) return false;
    return true;
  }

  /** Jugar una carta: gasta energía, aplica efectos, descarta/agota */
  async playCard(card: CardInstance): Promise<void> {
    if (!this.canPlayCard(card) || !this.hand().some((c) => c.uid === card.uid)) return;

    const targetIndex = this.selectedEnemyIndex;
    if (card.target === 'enemy' && (targetIndex === null || !(this.enemies()[targetIndex]?.hp > 0))) {
      await this.showTargetWarning();
      return;
    }

    this.resolvingCard.set(true);
    this.energy.update((e) => e - card.cost);
    this.playedCardId = card.uid;

    // Quitar de la mano al instante
    this.hand.update((h) => h.filter((c) => c.uid !== card.uid));

    // Aplicar efectos de la carta
    await this.applyCardEffects(card, targetIndex);
    if (card.cost === 0 && this.effect('botas_ligeras')) this.gainBlock(this.effect('botas_ligeras'));
    if (++this.played === 3) this.drawCards(this.effect('tarro_de_cristal'));

    // Agotar o descartar
    if (card.exhaust) {
      this.exhaustedPile.update((d) => [...d, card]);
    } else {
      this.discardPile.update((d) => [...d, card]);
    }

    this.playedCardId = null;
    this.resolvingCard.set(false);

    // Robar cartas que otorgue la carta
    if (card.draw > 0) {
      this.drawCards(card.draw);
    }

    if (!this.enemiesAlive()) {
      this.endCombat('victory');
      return;
    }
    if (this.energy() === 0) await this.endTurn();
  }

  private async showTargetWarning(): Promise<void> {
    if (this.targetToastOpen) return;
    this.targetToastOpen = true;
    try {
      const toast = await this.toastController.create({
        message: 'Debes seleccionar un enemigo para atacar.',
        position: 'top',
        duration: 4000,
        cssClass: 'combat-target-toast',
        buttons: [{ text: 'Entendido', role: 'cancel' }],
      });
      await toast.present();
      await toast.onDidDismiss();
    } finally {
      this.targetToastOpen = false;
    }
  }

  private async applyCardEffects(card: CardInstance, targetIndex: number | null): Promise<void> {
    const living = this.enemies()
      .map((e, i) => ({ entity: e, index: i }))
      .filter((x) => x.entity.hp > 0);

    const attack = card.damage > 0;
    const bonus = this.effect('gema_roja') + this.effect('espada_oxidada');
    const firstHit = this.firstAttack ? this.effect('daga_afilada') : 0;
    if (attack) this.firstAttack = false;
    const damage = (hit: number) => (attack ? card.damage + bonus + (hit === 0 ? firstHit : 0) : 0);
    if (card.target === 'all_enemies') {
      for (const { index } of living) {
        for (let h = 0; h < card.hits; h++) {
          await this.dealDamageToEnemy(index, damage(h));
        }
      }
      if (card.block > 0) this.gainBlock(card.block);
    } else if (card.target === 'enemy') {
      if (targetIndex === null) return;
      for (let h = 0; h < card.hits; h++) {
        await this.dealDamageToEnemy(targetIndex, damage(h));
      }
      if (card.block > 0) this.gainBlock(card.block);
    } else if (card.target === 'self') {
      if (card.block > 0) this.gainBlock(card.block);
    }
  }

  private async dealDamageToEnemy(enemyIndex: number, damage: number): Promise<void> {
    if (damage <= 0 || !this.enemies()[enemyIndex] || this.enemies()[enemyIndex].hp <= 0) return;
    this.attackAnimation.set({ enemyIndex, incoming: false });
    this.enemies.update((ents) => {
      const updated = [...ents];
      const e = updated[enemyIndex];
      if (!e || e.hp <= 0) return updated;

      let remaining = damage;
      let absorbed = 0;
      if (e.block > 0) {
        absorbed = Math.min(e.block, remaining);
        e.block -= absorbed;
        remaining -= absorbed;
      }
      e.hp = Math.max(0, e.hp - remaining);
      if (!e.hp) this.healOnKill();

      // Texto flotante del daño real que llega a vida
      const actualDamage = remaining > 0 ? remaining : 0;
      this.addFloatingDamage({
        id: `float-${this.floatId++}`,
        amount: actualDamage,
        target: 'enemy',
        enemyIndex,
        x: 45 + Math.random() * 10,
        y: 20 + Math.random() * 20,
        isCrit: false,
        isBlock: absorbed > 0,
      });

      return updated;
    });

    await new Promise((r) => setTimeout(r, 320));
    this.attackAnimation.set(null);
    await new Promise((r) => setTimeout(r, 40));
  }

  private healOnKill() {
    this.player.hp = Math.min(this.player.maxHp, this.player.hp + this.effect('calavera_sonriente'));
  }

  private gainBlock(amount: number): void {
    this.player.block += amount;
    this.announce(`🛡 +${amount}`, 'player', 'block');
  }

  enemiesAlive(): boolean {
    return this.enemies().some((e) => e.hp > 0);
  }

  playerAlive(): boolean {
    return this.player.hp > 0;
  }

  /** Terminar turno del jugador -> turno de los enemigos */
  async endTurn(): Promise<void> {
    if (
      this.turn() !== 'player' ||
      this.gameStatus() !== 'playing' ||
      this.resolvingCard() ||
      this.loadingCards() ||
      this.loadCardsError()
    )
      return;

    // La mano se conserva visible (desactivada) durante el turno enemigo;
    // se descarta al empezar de nuevo el turno del jugador.
    // NO se resetea el bloqueo del jugador aquí: se mantiene para que el enemigo lo ataque primero
    this.selectedEnemyIndex = null;

    // Ejecutar las intenciones que YA se mostraron durante el turno del jugador
    const firstAlive = this.enemies().findIndex((e) => e.hp > 0);
    if (firstAlive >= 0) {
      this.announce('Turno enemigo', 'enemy', 'turn', firstAlive);
    }

    this.player.block += this.effect('escudo_de_madera');
    this.turn.set('enemy');
    await this.enemyTurn();
  }

  private calculateEnemyIntents(): void {
    const intents: EnemyIntent[] = this.enemies().map((e, i) => {
      if (e.hp <= 0) {
        return {
          enemyIndex: i,
          action: { id: 'none', name: 'Muerto', type: 'attack' as const },
          damage: 0,
          block: 0,
          isCrit: false,
        };
      }
      const def = this.enemyDefs().find((d) => d.name === e.name);
      const actions = def?.actions ?? [{ id: 'default', name: 'Ataque', type: 'attack' as const, baseDamage: 5 }];
      const action = actions[Math.floor(Math.random() * actions.length)];

      let damage = 0;
      let block = 0;
      let isCrit = false;

      if (action.type === 'attack' || action.type === 'attack_defend') {
        damage = action.baseDamage ?? 0;
        if (def && Math.random() < def.critChance) {
          damage = Math.floor(damage * def.critMultiplier);
          isCrit = true;
        }
      }
      if (action.type === 'defend' || action.type === 'attack_defend') {
        block = action.baseBlock ?? 0;
      }

      return { enemyIndex: i, action, damage, block, isCrit };
    });
    this.enemyIntents.set(intents);
  }

  private async enemyTurn(): Promise<void> {
    if (this.gameStatus() !== 'playing') return;

    // Ejecutar las intenciones que ya se mostraron durante el turno del jugador
    for (const intent of this.enemyIntents()) {
      await new Promise((r) => setTimeout(r, 700));
      await this.executeEnemyAction(intent.enemyIndex, intent.action, intent.damage, intent.block, intent.isCrit);
    }

    this.enemyIntents.set([]);
    this.enemies.update((ents) => ents.map((e) => ({ ...e, block: 0 })));

    if (!this.playerAlive()) {
      this.endCombat('defeat');
      return;
    }

    if (!this.enemiesAlive()) {
      this.endCombat('victory');
      return;
    }

    // Preparar el siguiente turno del jugador:
    this.player.block = 0;
    this.turn.set('player');
    this.round++;
    this.discardPile.update((d) => [...d, ...this.hand()]);
    this.hand.set([]);
    this.beginRound();

    // Calcular y mostrar las NUEVAS intenciones ANTES de que el jugador juegue, en todos los turnos
    this.calculateEnemyIntents();
    // Aplicar de antemano el escudo que los enemigos van a ganar, para que el jugador pueda verlo y restarlo de sus ataques
    this.applyEnemyIntentBlocks();

    this.announce('¡TU TURNO!', 'player', 'turn');
  }

  /** Aplicar a cada enemigo el bloqueo anunciado en su intención, antes de que el jugador ataque */
  private applyEnemyIntentBlocks(): void {
    this.enemies.update((ents) =>
      ents.map((e, i) => {
        const intent = this.enemyIntents().find((x) => x.enemyIndex === i);
        const block = intent?.block ?? 0;
        return { ...e, block: block };
      }),
    );
  }

  private async executeEnemyAction(
    enemyIndex: number,
    action: EnemyActionDef,
    preDamage: number,
    preBlock: number,
    preIsCrit: boolean,
  ): Promise<void> {
    const enemy = this.enemies()[enemyIndex];
    if (!enemy || enemy.hp <= 0) return;

    if (action.type === 'attack' || action.type === 'attack_defend') {
      this.attackAnimation.set({ enemyIndex, incoming: true });
      const finalDamage = preDamage;
      const isCrit = preIsCrit;

      let remaining = finalDamage;
      let absorbed = 0;
      if (this.player.block > 0) {
        absorbed = Math.min(this.player.block, remaining);
        this.player.block -= absorbed;
        remaining -= absorbed;
      }
      this.player.hp = Math.max(0, this.player.hp - remaining);
      const reflected = this.effect('amuleto_de_espinas');
      if (remaining > 0 && reflected && this.playerAlive()) {
        this.enemies.update((list) =>
          list.map((e, i) => (i === enemyIndex ? { ...e, hp: Math.max(0, e.hp - reflected) } : e)),
        );
        if (!this.enemies()[enemyIndex].hp) this.healOnKill();
        this.announce('Espinas · -' + reflected, 'enemy', 'info', enemyIndex);
      }

      // Texto flotante de daño al jugador
      const actualDamage = remaining > 0 ? remaining : 0;
      this.addFloatingDamage({
        id: `float-${this.floatId++}`,
        amount: actualDamage,
        target: 'player',
        x: 45 + Math.random() * 10,
        y: 40 + Math.random() * 20,
        isCrit,
        isBlock: absorbed > 0,
      });

      await new Promise((r) => setTimeout(r, 400));
      this.attackAnimation.set(null);
      await new Promise((r) => setTimeout(r, 40));
    }

    // El bloqueo ya se aplicó al inicio del turno del jugador (applyEnemyIntentBlocks),
    // aquí solo se ejecuta el daño de la intención anunciada.
    if (action.type === 'defend' || action.type === 'attack_defend') {
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  private endCombat(status: GameStatus): void {
    for (const key of ['map.pending', 'map.bonus', 'map.encounter']) localStorage.removeItem(key);
    if (status === 'defeat') localStorage.removeItem('map.rooms');
    this.gameStatus.set(status);
    this.turn.set('enemy');
    if (status === 'victory') {
      const healing = this.effect('anillo_de_sangre');
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + healing);
      // El siguiente combate ya empieza a vida completa. Conserva el valor de la cura como vida temporal.
      localStorage.setItem('map.vitality', String(healing));
      this.gold += this.effect('bolsa_de_monedas');
      localStorage.setItem('map.gold', String(this.gold));
      const extra = this.effect('mapa_arrugado');
      if (extra && this.room !== 'boss') {
        this.choices = this.shuffle(this.cards().filter((c) => c.rarity !== 'starter')).slice(0, 1 + extra);
      }
      this.announce('¡VICTORIA!', 'player', 'victory');
    } else {
      // Derrota: borrar TODO el progreso guardado para empezar de cero
      this.clearSavedProgress();
      this.announce('DERROTA', 'player', 'defeat');
    }
  }

  /** Elimina los datos de la partida guardada (jugador y posición en el mapa) */
  private clearSavedProgress(): void {
    resetRelics();
    localStorage.removeItem('player_data');
    localStorage.removeItem('map.current');
  }

  private addFloatingDamage(dmg: FloatingDamage): void {
    this.floatingDamage.update((f) => [...f, dmg]);
    // Auto-eliminar el texto flotante tras la animación
    setTimeout(() => {
      this.floatingDamage.update((f) => f.filter((x) => x.id !== dmg.id));
    }, 2400);
  }

  /** Mostrar un texto flotante junto al personaje al que le corresponde */
  private announce(text: string, target: 'player' | 'enemy', kind: FloatingMessage['kind'], enemyIndex?: number): void {
    const id = `msg-${this.messageId++}`;
    this.floatingMessages.update((msgs) => [
      ...msgs,
      {
        id,
        text,
        target,
        enemyIndex,
        x: 50 + Math.random() * 20,
        y: 12 + Math.random() * 12,
        kind,
      },
    ]);

    // Auto-eliminar tras la animación
    setTimeout(() => {
      this.floatingMessages.update((msgs) => msgs.filter((m) => m.id !== id));
    }, 3000);
  }

  hpPercent(entity: CombatEntity): number {
    return Math.max(0, Math.min(100, (entity.hp / entity.maxHp) * 100));
  }

  /** Al terminar el combate, navegar según el resultado */
  navigateAfterCombat(): void {
    // El progreso ya se borró en endCombat() al perder
    const route = this.gameStatus() === 'victory' ? '/map' : '/home';
    this.router.navigate([route]);
  }

  takeReward(card: CardDef): void {
    if (!this.choices.includes(card)) return;
    localStorage.setItem('map.rewardCards', [...this.rewards, card.id].join(','));
    this.choices = [];
    this.navigateAfterCombat();
  }

  addCardToDeck(card: CardDef): boolean {
    if (this.deckSize() >= this.MAX_DECK_SIZE) return false;
    this.discardPile.update((d) => [...d, this.toInstance(card)]);
    return true;
  }

  getIntentIcon(type: string): string {
    switch (type) {
      case 'attack':
        return '⚔';
      case 'defend':
        return '🛡';
      case 'attack_defend':
        return '⚔🛡';
      default:
        return '?';
    }
  }
}
