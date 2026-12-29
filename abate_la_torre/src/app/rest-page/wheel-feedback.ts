import type { Sector } from '../rest-wheels';
import type { RestRoll } from '../run-health';

export function landingAngle(sectors: Sector[], value?: number): number {
  const sector = sectors.find(item => item.value === value);
  return sector ? 1800 - sector.center : -sectors[0].center;
}

// El número del centro y el clic se calculan con el mismo ángulo que ve el jugador.
export function sectorAt(sectors: Sector[], angle: number): Sector {
  const percent = ((-angle % 360 + 360) % 360) / 3.6;
  return sectors.find(sector => percent < sector.end) ?? sectors[0];
}

export function awardLevel(points: number): number {
  if (points >= 150) return 4;
  if (points >= 75) return 3;
  if (points >= 40) return 2;
  if (points >= 16) return 1;
  return 0;
}

export function hitLevel(chance: number): number {
  return chance <= 5 ? 3 : chance <= 10 ? 2 : chance < 25 ? 1 : 0;
}

export function label(value: number, factor: boolean): string {
  return (factor ? '×' : '') + (value === 1.5 ? '1,5' : value);
}

function progress(elapsed: number, duration: number): number {
  const t = Math.min(1, Math.max(0, elapsed / duration));
  return t * (2 - t);
}

// Solo interpola la vista. El sorteo se guarda una vez, antes de girar.
export function awardFrame(roll: Pick<RestRoll, 'healed' | 'excess'>, ms: number) {
  const points = roll.healed + roll.excess;
  const countTime = points >= 150 ? 860 : 560;
  const lifeTime = roll.healed ? 720 : 0;
  const armorTime = roll.excess ? 780 : 0;
  // La corona ocupa toda la pantalla. Dejar que se desvanezca antes de cargar las barras.
  const elapsed = ms - (points >= 150 ? 1540 : countTime);
  const done = elapsed >= lifeTime + armorTime;
  const phase = done ? 'done' : elapsed < 0 ? 'count' : elapsed < lifeTime ? 'life' : 'shield';
  return {
    phase, done,
    total: Math.round(points * progress(ms, countTime)),
    life: roll.healed * progress(elapsed, 720),
    shield: roll.excess * progress(elapsed - lifeTime, 780),
  };
}
