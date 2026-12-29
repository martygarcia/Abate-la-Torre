// Cada intervalo porcentual define tanto el sorteo como el arco visible.
function sectors(entries: [value: number, chance: number][]) {
  let end = 0;
  const result = entries.map(([value, chance]) => {
    const start = end;
    end += chance;
    return { value, chance, start, end, center: (start + chance / 2) * 3.6 };
  });
  if (end !== 100) throw new Error('Las probabilidades deben sumar 100 %');
  return result;
}

export const bases = sectors([
  [5, 30],
  [10, 25],
  [15, 18],
  [20, 13],
  [25, 9],
  [30, 5],
]);

export const factors = sectors([
  [1, 40],
  [1.5, 28],
  [2, 17],
  [3, 10],
  [5, 5],
]);

export type Sector = (typeof bases)[number];

export function drawSector(wheel: Sector[], roll: number): number {
  return wheel.find(sector => roll < sector.end / 100)!.value;
}
