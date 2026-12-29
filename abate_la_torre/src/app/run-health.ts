import { relicEffects } from './relics';
import { bases, drawSector, factors } from './rest-wheels';

const KEY = 'run.health';

export interface RestRoll {
  room: string;
  base: number;
  factor: number;
  candle: number;
  healed: number;
  excess: number;
}

interface Progress {
  wounds: number;
  shield: number;
  battle?: string;
  rest?: RestRoll;
}

function progress(): Progress {
  try {
    const data: Progress = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (data && Number.isInteger(data.wounds) && data.wounds >= 0 &&
        Number.isInteger(data.shield) && data.shield >= 0) return data;
  } catch {
    // Una partida antigua puede no tener datos de vida válidos.
  }
  return { wounds: 0, shield: 0 };
}

function store(data: Progress): void {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function resetHealth(): void {
  localStorage.removeItem(KEY);
  localStorage.removeItem('map.bonus');
}

// Guardar heridas permite aumentar una sola vez la vida al conseguir el Corazón.
export function readHealth() {
  return healthFrom(progress());
}

function healthFrom(data: Progress) {
  const maxHp = 100 + relicEffects()('corazon_de_piedra');
  return { hp: Math.max(1, maxHp - data.wounds), maxHp, shield: data.shield, rest: data.rest };
}

export function saveLife(hp: number): void {
  if (hp <= 0) return; // La derrota borra la partida.
  const data = progress();
  data.wounds = Math.max(0, healthFrom(data).maxHp - hp);
  store(data);
}

// Solo se guarda el excedente aún sin entregar. Nunca se copia el bloqueo del jugador.
export function enterBattle(room: string) {
  const data = progress();
  const health = healthFrom(data);
  const firstEntry = data.battle !== room;
  store({ wounds: data.wounds, shield: 0, battle: room });
  return { ...health, firstEntry };
}

export function spinRest(room: string, wheel: 'base' | 'factor', random = Math.random): RestRoll | null {
  if (!room || localStorage.getItem('map.current') !== room || localStorage.getItem('map.pending') !== '/rest') {
    return null;
  }
  const data = progress();
  const previous = data.rest?.room === room ? data.rest : undefined;
  if (wheel === 'base') {
    if (previous) return null;
    data.rest = {
      room, base: drawSector(bases, random()), factor: 0,
      candle: relicEffects()('vela_encendida'), healed: 0, excess: 0,
    };
    store(data);
    return data.rest;
  }
  if (!previous || previous.factor) return null;
  const factor = drawSector(factors, random());
  const amount = Math.round(previous.base * factor) + previous.candle;
  const { maxHp, hp } = healthFrom(data);
  const healed = Math.min(amount, maxHp - hp);
  const excess = amount - healed;
  data.rest = { ...previous, factor, healed, excess };
  data.wounds = maxHp - hp - healed;
  data.shield += excess;
  // El premio y la segunda tirada se guardan juntos antes de empezar la animación.
  store(data);
  localStorage.removeItem('map.pending');
  return data.rest;
}
