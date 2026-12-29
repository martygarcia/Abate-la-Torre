import type { OnInit } from '@angular/core';
import { Component, inject, isDevMode, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

import { enterBattle, readHealth, resetHealth, saveLife } from '../run-health';
import { MusicService } from '../music.service';
import { relicEffects, resetRelics } from '../relics';

import { type CardDef, type CardInstance, RUN_KEY, effect, restoreCards, rollRewards, saveCards } from './cards';
import { CombatEffects } from './combat-effects';

export type { CardDef, CardInstance } from './cards';

interface CombatEntity {
  poison?: number;
  img?: string;
  tier?: EnemyDef['tier'];
  name: string;
  hp: number;
  maxHp: number;
  block: number;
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
  styleUrls: [
    './game-page.component.scss',
    './arena.scss',
    './hand.scss',
    './effects.scss',
    './aura.scss',
    './rewards.scss',
    './reward-actions.scss',
  ],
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
        (sum, intent) =>
          sum +
          (this.enemies()[intent.enemyIndex]?.hp > (this.enemies()[intent.enemyIndex]?.poison ?? 0)
            ? intent.damage
            : 0),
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
  gold = Number(localStorage.getItem('map.gold')) || 0;
  readonly MAX_ENERGY = 3 + this.effect('cristal_de_energia') + this.effect('corona_dorada');
  energy = signal(this.MAX_ENERGY);

  player: CombatEntity = {
    name: 'Viajero',
    hp: 100,
    maxHp: 100,
    block: 0,
  };

  readonly buffs = new CombatEffects();
  readonly HAND_SIZE = 5 + this.effect('mochila_vieja');
  private readonly openingDraw = this.HAND_SIZE + this.effect('corona_dorada', 1);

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
  private readonly audio = inject(MusicService);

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

    const life = readHealth();
    this.player.maxHp = life.maxHp;
    this.player.hp = life.hp;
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
    if (this.gameStatus() !== 'playing') return;

    // Calcular intenciones de los enemigos ANTES de que empiece el turno del jugador
    this.calculateEnemyIntents();
    // Aplicar el escudo que los enemigos van a usar, para que el jugador pueda verlo y restarlo de sus ataques
    this.applyEnemyIntentBlocks();

    this.announce('¡COMBATE!', 'player', 'info');
  }

  private toInstance(card: CardDef): CardInstance {
    return { ...card, uid: `${card.id}-${this.nextUid++}` };
  }

  private startBattle(): void {
    const { shield, firstEntry } = enterBattle(this.room);
    this.player.block = shield + this.effect('pluma_de_hierro');
    if (shield) this.announce('Hoguera · +' + shield + ' de escudo', 'player', 'block');
    if (firstEntry && this.effect('pocion_eterna')) {
      const armor = Math.random() < 0.5;
      if (armor) this.player.block += 8;
      else {
        this.player.maxHp += 8;
        this.player.hp += 8;
        saveLife(this.player.hp);
      }
      this.announce(armor ? 'Poción · +8 bloqueo' : 'Poción · +8 vida', 'player', 'info');
    }
  }

  async loadCards(): Promise<void> {
    this.loadingCards.set(true);
    this.loadCardsError.set(false);
    try {
      const res = await fetch('assets/data/card.json');
      const data = (await res.json()) as { cards: CardDef[] };
      this.cards.set(data.cards);

      const restored = restoreCards(data.cards, this.room);
      const deck = restored.deck.map((c) => this.toInstance(c));
      this.deck.set(deck);
      if (restored.offers.length) {
        this.rewards.set(restored.offers);
        this.gameStatus.set('victory');
        this.turn.set('enemy');
        return;
      }

      this.startBattle();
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

  private beginRound(bonusEnergy = 0): void {
    this.played = 0;
    if (!this.player.block) this.player.block = this.effect('campana_de_alarma');
    this.energy.set(this.MAX_ENERGY + bonusEnergy + (this.round % 3 === 0 ? this.effect('reloj_de_arena') : 0));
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
    return this.deck().length;
  }

  drawOne(): void {
    if (!this.canDraw()) return;
    this.audio.playEffect('draw');
    this.energy.update((e) => e - 1);
    this.drawCards(1);
    if (this.shouldEndTurn()) void this.endTurn();
  }

  private shouldEndTurn(): boolean {
    return this.energy() === 0 && !this.hand().some((c) => this.canPlayCard(c));
  }

  /** Devuelve true si la carta se puede jugar ahora */
  canPlayCard(card: CardInstance): boolean {
    if (this.turn() !== 'player' || this.gameStatus() !== 'playing' || this.resolvingCard()) return false;
    if (this.energy() < this.buffs.cost(card)) return false;
    const threshold = effect(card, 'requires_hp_below');
    if (threshold && this.player.hp * 100 >= this.player.maxHp * threshold) return false;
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
    const cost = this.buffs.spend(card);
    this.energy.update((e) => e - cost);
    this.playedCardId = card.uid;

    // Quitar de la mano al instante
    this.hand.update((h) => h.filter((c) => c.uid !== card.uid));

    // Aplicar efectos de la carta
    await this.applyCardEffects(card, targetIndex);
    if (cost === 0 && this.effect('botas_ligeras')) this.gainBlock(this.effect('botas_ligeras'));
    if (++this.played === 3) this.drawCards(this.effect('tarro_de_cristal'));

    // Robar antes de descartar evita que una carta gratis se robe a sí misma.
    if (card.draw > 0) this.drawCards(card.draw);

    // Agotar o descartar
    if (card.exhaust) {
      this.exhaustedPile.update((d) => [...d, card]);
    } else {
      this.discardPile.update((d) => [...d, card]);
    }

    this.playedCardId = null;
    this.resolvingCard.set(false);

    if (!this.playerAlive()) this.endCombat('defeat');
    else if (!this.enemiesAlive()) this.endCombat('victory');
    else if (this.shouldEndTurn()) await this.endTurn();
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

  private async applyCardEffects(card: CardInstance, target: number | null): Promise<void> {
    const living = this.enemies().flatMap((enemy, i) => (enemy.hp > 0 ? [i] : []));
    const selected = target === null ? undefined : this.enemies()[target];
    const detonate = effect(card, 'detonate_poison');
    const blast = (selected?.poison ?? 0) * detonate;
    if (selected && detonate) selected.poison = 0;
    const targets =
      card.target === 'all_enemies' || detonate ? living : card.target === 'enemy' && target !== null ? [target] : [];
    const step = effect(card, 'missing_hp_step');
    const damage =
      card.damage +
      blast +
      this.player.block * effect(card, 'block_damage') +
      (step ? Math.floor((this.player.maxHp - this.player.hp) / step) : 0);
    const relicDamage = this.effect('gema_roja') + this.effect('espada_oxidada');
    const firstHit = this.firstAttack ? this.effect('daga_afilada') : 0;
    if (damage > 0) this.firstAttack = false;
    const multiplier = this.buffs.attacked || card.type !== 'attack' ? 1 : this.buffs.firstAttack;
    for (const i of targets) {
      const enemy = this.enemies()[i];
      if (effect(card, 'break_block')) enemy.block = 0;
      const execute = enemy.hp * 100 < enemy.maxHp * effect(card, 'execute_below');
      const base = damage + this.buffs.strength + relicDamage;
      for (let h = 0; h < card.hits && enemy.hp > 0; h++) {
        const hit = damage > 0 ? (base + (h === 0 ? firstHit : 0)) * multiplier * (execute ? 2 : 1) : 0;
        if (hit) await this.dealDamageToEnemy(i, hit);
        if (enemy.hp > 0)
          enemy.poison =
            (enemy.poison ?? 0) * (effect(card, 'multiply_poison') || 1) +
            effect(card, 'poison') +
            (hit ? this.buffs.venom : 0);
      }
    }
    if (targets.length) this.enemies.update((list) => [...list]);
    if (selected && selected.hp <= 0) this.selectedEnemyIndex = null;
    const percent = effect(card, 'block_percent');
    if (card.block || percent)
      this.gainBlock(card.block + Math.floor((this.player.block * percent) / 100) + this.buffs.armor);
    const killed = living.some((i) => this.enemies()[i].hp === 0);
    const bonus = this.buffs.resolve(card) + (killed ? effect(card, 'energy_on_kill') : 0);
    this.energy.update((e) => e + bonus);
    const loss = effect(card, 'lose_hp');
    if (loss) {
      this.player.hp = Math.max(0, this.player.hp - loss);
      saveLife(this.player.hp);
      this.audio.playEffect('hurt');
      this.announce('−' + loss + ' vida', 'player', 'info');
    }
  }

  private async tickPoison(): Promise<void> {
    for (const [i, enemy] of this.enemies().entries()) {
      if (enemy.hp <= 0 || !enemy.poison) continue;
      const amount = enemy.poison--;
      await this.dealDamageToEnemy(i, amount, true);
    }
  }

  private async dealDamageToEnemy(enemyIndex: number, damage: number, bypassBlock = false): Promise<void> {
    if (damage <= 0 || !this.enemies()[enemyIndex] || this.enemies()[enemyIndex].hp <= 0) return;
    this.attackAnimation.set({ enemyIndex, incoming: false });
    if (!bypassBlock) this.audio.playEffect('swing');
    this.enemies.update((ents) => {
      const updated = [...ents];
      const e = updated[enemyIndex];
      if (!e || e.hp <= 0) return updated;

      let remaining = damage;
      let absorbed = 0;
      if (!bypassBlock && e.block > 0) {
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

  private healOnKill(): void {
    this.player.hp = Math.min(
      this.player.maxHp,
      this.player.hp + this.buffs.lifesteal + this.effect('calavera_sonriente'),
    );
    saveLife(this.player.hp);
  }

  private gainBlock(amount: number): void {
    this.player.block += amount;
    if (amount > 0) this.audio.playEffect('guard');
    this.announce(`🛡 +${amount}`, 'player', 'block');
  }

  enemiesAlive(): boolean {
    return this.enemies().some((e) => e.hp > 0);
  }

  playerAlive(): boolean {
    return this.player.hp > 0;
  }

  readonly showTestControls = isDevMode();

  canEndTurn(): boolean {
    return (
      this.turn() === 'player' &&
      this.gameStatus() === 'playing' &&
      !this.resolvingCard() &&
      !this.loadingCards() &&
      !this.loadCardsError()
    );
  }

  winForTesting(): void {
    if (!this.showTestControls || !this.canEndTurn()) return;
    this.enemies.update((enemies) => enemies.map((enemy) => ({ ...enemy, hp: 0 })));
    this.endCombat('victory');
  }

  /** Terminar turno del jugador -> turno de los enemigos */
  async endTurn(): Promise<void> {
    if (!this.canEndTurn()) return;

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

    await this.tickPoison();
    // Ejecutar las intenciones que ya se mostraron durante el turno del jugador
    for (const intent of this.enemyIntents()) {
      if (!this.playerAlive()) break;
      if (this.enemies()[intent.enemyIndex].hp <= 0) continue;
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
    const next = this.buffs.nextTurn(this.player.block);
    this.player.block = next.block;
    this.turn.set('player');
    this.round++;
    this.discardPile.update((d) => [...d, ...this.hand()]);
    this.hand.set([]);
    this.beginRound(next.bonus);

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
      this.audio.playEffect('swing', 0, 0.85);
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
      saveLife(this.player.hp);
      const reflected = this.effect('amuleto_de_espinas');
      if (remaining > 0 && reflected && this.playerAlive()) {
        this.enemies.update((list) =>
          list.map((e, i) => (i === enemyIndex ? { ...e, hp: Math.max(0, e.hp - reflected) } : e)),
        );
        if (!this.enemies()[enemyIndex].hp) this.healOnKill();
        this.audio.playEffect('wound', 0.22);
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

    if (this.playerAlive() && this.buffs.thorns && action.type !== 'defend') {
      await this.dealDamageToEnemy(enemyIndex, this.buffs.thorns);
    }

    // El bloqueo ya se aplicó al inicio del turno del jugador (applyEnemyIntentBlocks),
    // aquí solo se ejecuta el daño de la intención anunciada.
    if (action.type === 'defend' || action.type === 'attack_defend') {
      if (preBlock > 0) this.audio.playEffect('guard', 0, 0.83);
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  private endCombat(status: 'victory' | 'defeat'): void {
    if (this.gameStatus() !== 'playing') return;
    this.gameStatus.set(status);
    this.audio.playEffect(status);
    this.turn.set('enemy');
    if (status === 'victory') {
      const healing = this.effect('anillo_de_sangre');
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + healing);
      saveLife(this.player.hp);
      this.gold += this.effect('bolsa_de_monedas');
      localStorage.setItem('map.gold', String(this.gold));
      const extra = this.room === 'boss' ? 0 : this.effect('mapa_arrugado');
      this.rewards.set(rollRewards(this.cards(), this.tier, Math.random, extra));
      saveCards(this.room, this.deck(), this.rewards());
      this.announce('¡VICTORIA!', 'player', 'victory');
    } else {
      // Derrota: borrar TODO el progreso guardado para empezar de cero
      this.clearSavedProgress();
      this.announce('DERROTA', 'player', 'defeat');
    }
  }

  /** Elimina los datos de la partida guardada (jugador y posición en el mapa) */
  private clearSavedProgress(): void {
    for (const key of ['map.pending', 'map.encounter', 'map.rooms', RUN_KEY]) localStorage.removeItem(key);
    resetRelics();
    resetHealth();
    localStorage.removeItem('player_data');
    localStorage.removeItem('map.current');
  }

  private addFloatingDamage(dmg: FloatingDamage): void {
    // El destello del impacto llega al 30 % de la animación de 320 ms.
    if (dmg.isBlock) this.audio.playEffect('parry', 0.09);
    if (dmg.amount > 0) {
      const heavy = dmg.isCrit || dmg.amount >= 12;
      this.audio.playEffect(dmg.target === 'player' ? 'hurt' : 'wound', 0.1, heavy ? 0.76 : 1);
    }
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

  rewards = signal<CardDef[]>([]);
  selectedReward = signal<CardDef | null>(null);
  readonly rarityLabels = { starter: 'Inicial', common: 'Común', uncommon: 'Poco común', rare: 'Rara' };
  private claimed = false;

  chooseReward(action: 'add' | 'skip'): void {
    if (this.gameStatus() !== 'victory' || this.claimed) return;
    const deck = [...this.deck()];
    if (action === 'add') {
      const card = this.selectedReward();
      if (!card || !this.rewards().includes(card)) return;
      deck.push(this.toInstance(card));
    }
    saveCards(this.room, deck);
    localStorage.removeItem('map.pending');
    localStorage.removeItem('map.encounter');
    this.claimed = true;
    this.deck.set(deck);
    this.rewards.set([]);
    this.navigateAfterCombat();
  }

  navigateAfterCombat(): void {
    const route = this.gameStatus() === 'victory' ? '/map' : '/home';
    void this.router.navigate([route], { replaceUrl: true });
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
