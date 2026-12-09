import { Component, OnInit, signal, computed } from '@angular/core';

interface CombatEntity {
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

interface EnemyDef {
  id: string;
  name: string;
  tier: string;
  minFloor: number;
  maxFloor: number;
  baseMaxHp: number;
  initialBlock: number;
}

@Component({
  selector: 'app-game-page',
  templateUrl: './game-page.component.html',
  styleUrls: ['./game-page.component.scss'],
  standalone: true,
  imports: [],
})
export class GamePageComponent implements OnInit {
  nickname = '';
  floor = 1;
  energy = 3;

  player: CombatEntity = {
    name: 'Viajero',
    hp: 65,
    maxHp: 80,
    block: 6,
  };

  private readonly STARTER_DECK_IDS = [1, 1, 1, 1, 1, 2, 2, 2, 2, 3]; // 10 ids reales
  readonly HAND_SIZE = 5;       // máximo en la mano
  readonly MAX_DECK_SIZE = 10;  // máximo de cartas en tu colección/mazo

  drawPile = signal<CardInstance[]>([]);     // mazo (por robar)
  hand = signal<CardInstance[]>([]);         // mano (máx. 5)
  discardPile = signal<CardInstance[]>([]);  // descarte

  deck = signal<CardInstance[]>([]);
  cards = signal<CardDef[]>([]);
  loadingCards = signal(true);
  loadCardsError = signal(false);

  enemies = signal<CombatEntity[]>([]);
  loadingEnemies = signal(true);
  loadError = signal(false);

  playedCardId: string | null = null;  // antes era number | null
  private nextUid = 0;

  async ngOnInit(): Promise<void> {
    // Cargar datos del usuario desde localStorage (síncrono, disponible inmediatamente)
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

    // Cargar enemigos (async) con estado de carga
    this.loadingEnemies.set(true);
    this.loadError.set(false);
    try {
      //se llama a los enemigos
      const res = await fetch('assets/data/enemies.json');
      const data = (await res.json()) as { enemies: EnemyDef[] };
      
      //se filtra entre los enemigos segun su limite de floor y su tier
      const validEnemies = data.enemies.filter(
        (e) => e.tier === 'normal' && this.floor >= e.minFloor && this.floor <= e.maxFloor
      );

      //se eligen 2 enemigos aleatorios de los validos
      const picked = validEnemies.sort(() => 0.5 - Math.random()).slice(0, 2);

      //se monta los enemigos 
      const mapped = picked.map((e) => ({
        name: e.name,
        hp: e.baseMaxHp,
        maxHp: e.baseMaxHp,
        block: e.initialBlock,
      }));
      this.enemies.set(mapped.length > 0 ? mapped : [{ name: 'Esbirro de la Torre', hp: 40, maxHp: 40, block: 0 }]);
    } catch {
      this.loadError.set(true);
      this.enemies.set([{ name: 'Esbirro de la Torre', hp: 40, maxHp: 40, block: 0 }]);
    } finally {
      this.loadingEnemies.set(false);
    }

    //Carga de cartas 
      await this.loadCards();
  }

   private toInstance(card: CardDef): CardInstance {
    return { ...card, uid: `${card.id}-${this.nextUid++}` };
  }

// ids de las cartas del mazo inicial (un id repetido = varias copias)

async loadCards(): Promise<void> {
  this.loadingCards.set(true);
  this.loadCardsError.set(false);
  try {
    const res = await fetch('assets/data/card.json');
    const data = (await res.json()) as { cards: CardDef[] };

    // las 50 cartas quedan disponibles para recompensas, tienda...
    this.cards.set(data.cards);

    // monta el mazo inicial a partir de la lista de ids
    const deck = this.STARTER_DECK_IDS
      .map((id) => data.cards.find((c) => c.id === id))
      .filter((c): c is CardDef => !!c)
      .map((c) => this.toInstance(c));

    // baraja y reparte: 5 a la mano, 5 se quedan en el mazo
    this.drawPile.set(this.shuffle(deck));
    this.hand.set([]);
    this.discardPile.set([]);
    this.drawCards(this.HAND_SIZE);    console.log("esto es tu mano ")
    console.log(this.hand)
    console.log("esto es tu deck ")
    console.log(this.deck)
  } catch (e) {
    console.error('Error cargando cartas:', e);
    this.loadCardsError.set(true);
    this.drawPile.set([]);
    this.discardPile.set([]);
  } finally {
    this.loadingCards.set(false);
  }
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
    if (this.hand().length >= this.HAND_SIZE) break;   // mano llena

    // si el mazo está vacío, rebaraja el descarte
    if (this.drawPile().length === 0) {
      if (this.discardPile().length === 0) break;      // no queda nada que robar
      this.drawPile.set(this.shuffle(this.discardPile()));
      this.discardPile.set([]);
    }

    const [top, ...rest] = this.drawPile();
    this.drawPile.set(rest);
    this.hand.update((h) => [...h, top]);
  }
}

// true si se puede robar: mano no llena y queda algo en mazo o descarte
canDraw(): boolean {
  return (
    this.hand().length < this.HAND_SIZE &&
    this.drawPile().length + this.discardPile().length > 0
  );
}

// total de cartas de tu mazo (mazo + mano + descarte)
deckSize(): number {
  return this.drawPile().length + this.hand().length + this.discardPile().length;
}

drawOne(): void {
  if (!this.canDraw()) return;
  this.drawCards(1);
}

playCard(card: CardInstance): void {
  this.playedCardId = card.uid;
  setTimeout(() => {
    this.hand.update((h) => h.filter((c) => c.uid !== card.uid));
    if (!card.exhaust) {
      this.discardPile.update((d) => [...d, card]);
    }
    this.playedCardId = null;
    if (card.draw > 0) this.drawCards(card.draw);   // cartas que roban
  }, 350);
}

endTurn(): void {
  this.discardPile.update((d) => [...d, ...this.hand()]);
  this.hand.set([]);
  this.drawCards(this.HAND_SIZE);
}

addCardToDeck(card: CardDef): boolean {
  if (this.deckSize() >= this.MAX_DECK_SIZE) return false;
  this.discardPile.update((d) => [...d, this.toInstance(card)]);
  return true;
}

  //se calcula el % real de vida 
  hpPercent(entity: CombatEntity): number {
    return Math.max(0, Math.min(100, (entity.hp / entity.maxHp) * 100));
  }
}
