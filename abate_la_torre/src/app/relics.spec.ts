import { claimChest, drawRelic, relics, runRelics } from './relics';

describe('Cofres', () => {
  afterEach(() => localStorage.clear());

  it('distribuye 100 tiradas entre las cuatro rarezas', () => {
    const results = Array.from({ length: 100 }, (_, i) => drawRelic([], () => (i + 0.5) / 100)?.rarity);
    expect(['common', 'uncommon', 'rare', 'boss'].map((r) => results.filter((x) => x === r).length)).toEqual([
      55, 28, 14, 3,
    ]);
  });

  it('redistribuye pesos al agotar una rareza y nunca duplica', () => {
    const owned = relics.slice(0, -1).map((r) => r.id);
    expect(drawRelic(owned, () => 0)?.rarity).toBe('boss');
    expect(drawRelic(relics.map((r) => r.id))).toBeUndefined();
  });

  it('solo concede un premio por sala y conserva el descanso', () => {
    expect(claimChest()).toBeUndefined();
    localStorage.setItem('map.bonus', 'rest');
    for (const room of ['a1', 'a1', 'b1']) {
      localStorage.setItem('map.current', room);
      localStorage.setItem('map.pending', '/treasure');
      claimChest();
      claimChest();
    }
    expect(new Set(Object.values(runRelics())).size).toBe(2);
    expect(localStorage.getItem('map.bonus')).toBe('rest');
    expect(localStorage.getItem('map.pending')).toBeNull();
  });
});
