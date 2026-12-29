import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import cards from '../../assets/data/card.json';
import { readHealth, saveLife, spinRest } from '../run-health';
import { resetRelics, runRelics } from '../relics';

import { GamePageComponent } from './game-page.component';

describe('Reliquias en combate', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  async function battle(...ids: string[]) {
    localStorage.setItem('map.relics', JSON.stringify({ ...ids }));
    localStorage.setItem('map.pending', '/game');
    vi.stubGlobal('fetch', async (url: string) => ({
      json: async () => (url.endsWith('card.json') ? cards : { enemies: [] }),
    }));
    const game = TestBed.runInInjectionContext(() => new GamePageComponent());
    await game.ngOnInit();
    return game;
  }

  it('aplica el excedente una vez y no guarda el bloqueo que queda en combate', async () => {
    localStorage.setItem('map.current', 'a1');
    localStorage.setItem('map.pending', '/rest');
    saveLife(95);
    spinRest('a1', 'base', () => 0.4); // 10
    spinRest('a1', 'factor', () => 0.75); // ×2
    localStorage.setItem('map.current', 'b1');
    const first = await battle();
    expect(first.player.hp).toBe(100);
    expect(first.player.block).toBe(15);
    first.player.block += 12;
    first.winForTesting();
    expect(first.gameStatus()).toBe('victory');
    localStorage.setItem('map.current', 'c1');
    const next = await battle();
    expect(next.player.block).toBe(0);
  });

  it('combina energía, robo, bloqueo y vida sin el antiguo bloqueo fijo de la hoguera', async () => {
    localStorage.setItem('map.bonus', 'rest');
    const game = await battle(
      'corona_dorada',
      'cristal_de_energia',
      'mochila_vieja',
      'pluma_de_hierro',
      'campana_de_alarma',
      'corazon_de_piedra',
      'reloj_de_arena',
    );
    expect(game.player.hp).toBe(110);
    expect(game.player.block).toBe(4);
    expect(game.energy()).toBe(5);
    expect(game.hand()).toHaveLength(5);
    game.enemyIntents.set([]);
    await game.endTurn();
    expect(game.player.block).toBe(3);
    game.enemyIntents.set([]);
    await game.endTurn();
    expect(game.energy()).toBe(6);
  });

  it('aplica la daga solo al primer ataque y conserva el oro y la recompensa al vencer', async () => {
    const game = await battle(
      'daga_afilada',
      'gema_roja',
      'espada_oxidada',
      'bolsa_de_monedas',
      'mapa_arrugado',
      'anillo_de_sangre',
    );
    const attack = game.hand().find((c) => c.id === 1) ?? game.drawPile().find((c) => c.id === 1)!;
    game.hand.set([attack, { ...attack, uid: 'second' }]);
    game.enemies.set([{ hp: 21, maxHp: 21, name: 'Prueba', block: 0 }]);
    game.player.hp = 74;
    game.selectEnemy(0);
    await game.playCard(attack);
    expect(game.enemies()[0].hp).toBe(8);
    await game.playCard(game.hand()[0]);
    expect(game.gameStatus()).toBe('victory');
    expect(game.rewards()).toHaveLength(4);
    expect(new Set(game.rewards().map((c) => c.id)).size).toBe(4);
    const reloaded = await battle('mapa_arrugado', 'bolsa_de_monedas');
    expect(reloaded.rewards()).toEqual(game.rewards());
    expect(reloaded.gameStatus()).toBe('victory');
    expect(localStorage.getItem('map.gold')).toBe('15');
    expect(readHealth().hp).toBe(80);
    expect(reloaded.player.hp).toBe(80);
    resetRelics();
    expect(runRelics()).toEqual({});
    expect(localStorage.getItem('map.gold')).toBeNull();
  });
});
