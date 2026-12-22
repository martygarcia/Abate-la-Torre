import catalogue from '../assets/data/relic.json';

export const tiers = [
  { id: 'common', name: 'Común', weight: 55, color: '#e5f4ff' },
  { id: 'uncommon', name: 'Poco común', weight: 28, color: '#69ffc6' },
  { id: 'rare', name: 'Rara', weight: 14, color: '#cf93ff' },
  { id: 'boss', name: 'Jefe', weight: 3, color: '#ffce54' },
];

export const relics = catalogue.relics;
export type Relic = (typeof relics)[number];

export function availableTiers(owned: string[]): ((typeof tiers)[number] & { pool: Relic[] })[] {
  return tiers
    .map((tier) => ({
      ...tier,
      pool: relics.filter((r) => r.rarity === tier.id && !owned.includes(r.id)),
    }))
    .filter((tier) => tier.pool.length);
}

export function drawRelic(owned: string[], random = Math.random): Relic | undefined {
  const available = availableTiers(owned);
  let roll = random() * available.reduce((sum, t) => sum + t.weight, 0);
  for (const tier of available) {
    roll -= tier.weight;
    if (roll < 0) return tier.pool[Math.floor(random() * tier.pool.length)];
  }
  return undefined;
}

export function runRelics(): Record<string, string> {
  try {
    const saved = JSON.parse(localStorage.getItem('map.relics') ?? '{}');
    return Object.fromEntries(Object.entries(saved).filter(([, id]) => relics.some((r) => r.id === id))) as Record<
      string,
      string
    >;
  } catch {
    return {};
  }
}

export function claimChest(): Relic | undefined {
  if (localStorage.getItem('map.pending') !== '/treasure') return undefined;
  const room = localStorage.getItem('map.current') ?? '';
  const saved = runRelics();
  const prize = relics.find((r) => r.id === saved[room]) ?? drawRelic(Object.values(saved));
  if (prize) {
    saved[room] = prize.id;
    localStorage.setItem('map.relics', JSON.stringify(saved));
  }
  localStorage.removeItem('map.pending');
  return prize;
}

export function resetRelics(): void {
  for (const key of ['map.relics', 'map.gold', 'map.rewardCards', 'map.vitality']) localStorage.removeItem(key);
}

// Cada valor procede del catálogo, incluida la doble bonificación de la corona.
export function relicEffects(): (id: string, index?: number) => number {
  const owned = Object.values(runRelics());
  const equipped = relics.filter((r) => owned.includes(r.id));
  return (id: string, index = 0): number => {
    const effect = equipped.find((r) => r.id === id)?.effect;
    return (Array.isArray(effect) ? effect[index] : effect)?.value ?? 0;
  };
}
