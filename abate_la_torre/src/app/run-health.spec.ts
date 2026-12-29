import { bases, factors, drawSector } from './rest-wheels';
import { enterBattle, readHealth, resetHealth, saveLife, spinRest } from './run-health';

describe('Casillas de la hoguera', () => {
  for (const [name, sectors] of Object.entries({ bases, factors })) {
    it('reparte los 360 grados según la probabilidad de ' + name, () => {
      const draws = Array.from({ length: 100 }, (_, i) => drawSector(sectors, (i + 0.5) / 100));
      let start = 0;
      for (const sector of sectors) {
        expect(sector.start).toBe(start);
        expect(sector.end - sector.start).toBe(sector.chance);
        expect(sector.center).toBeCloseTo((start + sector.chance / 2) * 3.6);
        expect(draws.filter(value => value === sector.value)).toHaveLength(sector.chance);
        expect(drawSector(sectors, sector.start / 100)).toBe(sector.value);
        start = sector.end;
      }
      expect(start).toBe(100);
      expect(drawSector(sectors, 0.95)).toBe(sectors[sectors.length - 1].value);
    });
  }
});

describe('Vida de la partida', () => {
  afterEach(() => localStorage.clear());

  function rest(room = 'b1') {
    localStorage.setItem('map.current', room);
    localStorage.setItem('map.pending', '/rest');
  }

  it('conserva las heridas hasta el jefe y empieza de cero en una partida nueva', () => {
    expect(readHealth().hp).toBe(100);
    saveLife(80);
    expect(enterBattle('b1').hp).toBe(80);
    saveLife(45);
    expect(enterBattle('boss').hp).toBe(45);
    resetHealth();
    expect(readHealth()).toMatchObject({ hp: 100, shield: 0 });
  });

  it('guarda ambas tiradas, incluso si se recarga, y consume el exceso una sola vez', () => {
    saveLife(45);
    rest();
    expect(spinRest('b1', 'base', () => 0.8)?.base).toBe(20);
    expect(spinRest('b1', 'base', () => 0)).toBeNull();
    expect(readHealth().rest?.base).toBe(20);
    expect(spinRest('b1', 'factor', () => 0.9)).toMatchObject({ factor: 3, healed: 55, excess: 5 });
    expect(spinRest('b1', 'factor')).toBeNull();
    expect(readHealth()).toMatchObject({ hp: 100, shield: 5 });
    expect(enterBattle('c1').shield).toBe(5);
    expect(enterBattle('c1').shield).toBe(0);
    saveLife(75);
    expect(enterBattle('d1')).toMatchObject({ hp: 75, shield: 0 });
  });

  it('redondea la curación, suma la Vela después y respeta el Corazón de Piedra', () => {
    localStorage.setItem('map.relics', JSON.stringify({ a1: 'vela_encendida', b2: 'corazon_de_piedra' }));
    saveLife(50);
    rest('c2');
    expect(spinRest('c2', 'factor')).toBeNull();
    spinRest('c2', 'base', () => 0);
    spinRest('c2', 'factor', () => 0.5);
    expect(readHealth()).toMatchObject({ hp: 63, maxHp: 110, shield: 0 });
  });

  it('solo permite jugar en la sala pendiente y respeta el escudo entre hogueras', () => {
    expect(spinRest('a2', 'base')).toBeNull();
    for (const room of ['b1', 'c1']) {
      rest(room);
      spinRest(room, 'base', () => 0);
      spinRest(room, 'factor', () => 0);
    }
    expect(enterBattle('d1').shield).toBe(10);
    expect(enterBattle('e1').shield).toBe(0);
  });
});
