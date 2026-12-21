export const STARTER_DECK = [1, 1, 1, 1, 1, 2, 2, 2, 2, 3] as const;
export const RUN_KEY = 'run.cards';

type EffectType =
  | 'lose_hp'
  | 'break_block'
  | 'execute_below'
  | 'missing_hp_step'
  | 'energy_on_kill'
  | 'poison'
  | 'multiply_poison'
  | 'detonate_poison'
  | 'thorns'
  | 'block_damage'
  | 'block_percent'
  | 'retain_block'
  | 'gain_energy'
  | 'discount'
  | 'next_card_free'
  | 'reserve'
  | 'requires_hp_below'
  | 'strength'
  | 'armor'
  | 'venom'
  | 'lifesteal'
  | 'first_attack'
  | 'turn_block'
  | 'rhythm'
  | 'turn_energy';

export interface CardDef {
  id: number;
  name: string;
  cost: number;
  desc: string;
  type: 'attack' | 'skill' | 'power';
  rarity: 'starter' | 'common' | 'uncommon' | 'rare';
  pool: 'starter' | 'reward' | 'both';
  target: 'enemy' | 'self' | 'all_enemies';
  damage: number;
  block: number;
  draw: number;
  hits: number;
  exhaust: boolean;
  upgraded: boolean;
  effects: { type: EffectType; value: number }[];
}

export interface CardInstance extends CardDef {
  uid: string;
}

export function effect(card: CardDef, type: EffectType): number {
  return card.effects.find((e) => e.type === type)?.value ?? 0;
}

const weights = {
  normal: [70, 25, 5],
  elite: [30, 50, 20],
  boss: [0, 30, 70],
};

export function rollRewards(cards: CardDef[], tier: keyof typeof weights, random = Math.random, extra = 0): CardDef[] {
  const pools = (['common', 'uncommon', 'rare'] as const).map((rarity, i) => ({
    weight: weights[tier][i],
    cards: cards.filter((c) => c.pool !== 'starter' && c.rarity === rarity),
  }));
  const rewards: CardDef[] = [];
  while (rewards.length < 3 + extra) {
    const available = pools.filter((p) => p.cards.length && p.weight);
    if (!available.length) break;
    let roll = random() * available.reduce((sum, p) => sum + p.weight, 0);
    const pool = available.find((p) => (roll -= p.weight) < 0) ?? available[available.length - 1];
    rewards.push(pool.cards.splice(Math.floor(random() * pool.cards.length), 1)[0]);
  }
  return rewards;
}

// Persistir solo identificadores. Las copias agotadas vuelven en el siguiente combate.
interface RunCards {
  deck: number[];
  room: string;
  offers: number[];
}

export function savedCards(): RunCards | null {
  try {
    const data = JSON.parse(localStorage.getItem(RUN_KEY) ?? 'null') as RunCards | null;
    if (
      data &&
      Array.isArray(data.deck) &&
      data.deck.length >= STARTER_DECK.length &&
      data.deck.every(Number.isInteger) &&
      typeof data.room === 'string' &&
      Array.isArray(data.offers) &&
      data.offers.every(Number.isInteger) &&
      [0, 3, 4].includes(data.offers.length)
    )
      return data;
  } catch {
    // Una partida antigua o dañada puede volver al mazo inicial.
  }
  return null;
}

export function saveCards(room: string, deck: CardDef[], offers: CardDef[] = []): void {
  const state: RunCards = { room, deck: deck.map((c) => c.id), offers: offers.map((c) => c.id) };
  localStorage.setItem(RUN_KEY, JSON.stringify(state));
}

export function restoreCards(cards: CardDef[], room: string): { deck: CardDef[]; offers: CardDef[] } {
  const saved = savedCards();
  const byId = new Map(cards.map((c) => [c.id, c]));
  const valid = saved && saved.deck.every((id) => byId.has(id));
  const ids = valid ? saved.deck : STARTER_DECK;
  const deck = ids.map((id) => {
    const card = byId.get(id);
    if (!card || (!valid && card.pool === 'reward')) throw new Error('Carta inicial inválida');
    return card;
  });
  // Las partidas anteriores al mazo unificado guardaban las cartas del Mapa Arrugado aparte.
  if (!saved) {
    for (const id of (localStorage.getItem('map.rewardCards') ?? '').split(',')) {
      const reward = byId.get(Number(id));
      if (reward && reward.pool !== 'starter') deck.push(reward);
    }
  }
  const offers =
    valid && saved.room === room
      ? saved.offers.map((id) => byId.get(id)).filter((c): c is CardDef => !!c && c.pool !== 'starter')
      : [];
  return { deck, offers };
}
