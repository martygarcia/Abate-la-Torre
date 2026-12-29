import { bases, factors } from '../rest-wheels';
import { awardFrame, awardLevel, landingAngle, sectorAt } from './wheel-feedback';

describe('Animaciones de la hoguera', () => {
  it('centra cada valor, incluidas las dos casillas de 18 grados', () => {
    for (const sectors of [bases, factors]) {
      for (const sector of sectors) {
        const angle = landingAngle(sectors, sector.value);
        expect(sectorAt(sectors, angle)).toBe(sector);
        expect(sectorAt(sectors, angle - 360)).toBe(sector);
        expect(sectorAt(sectors, angle + sector.chance * 1.8 - 0.1)).toBe(sector);
      }
    }
  });

  it('reserva el efecto máximo para 30 × 5 y conserva diferencias en los demás premios', () => {
    expect([5, 20, 45, 75, 150].map(awardLevel)).toEqual([0, 1, 2, 3, 4]);
    expect(awardLevel(125)).toBe(3);
  });

  it('anima primero el premio, después la curación y finalmente el exceso', () => {
    const roll = { healed: 22, excess: 8 };
    expect(awardFrame(roll, 0).total).toBe(0);
    const middle = awardFrame(roll, 900);
    expect(middle.total).toBe(30);
    expect(middle.life).toBeGreaterThan(0);
    expect(middle.shield).toBe(0);
    const last = awardFrame(roll, 1600);
    expect(last.life).toBe(22);
    expect(last.shield).toBeGreaterThan(0);
    expect(awardFrame(roll, 3000)).toMatchObject({ life: 22, shield: 8, done: true });
  });

  it('salta las barras sin ganancia y no pierde puntos en una tirada máxima', () => {
    expect(awardFrame({ healed: 0, excess: 155 }, 1200)).toMatchObject({ total: 155, shield: 0 });
    expect(awardFrame({ healed: 0, excess: 155 }, 2400)).toMatchObject({ life: 0, shield: 155, done: true });
    expect(awardFrame({ healed: 8, excess: 0 }, 1700)).toMatchObject({ life: 8, shield: 0, done: true });
  });
});
