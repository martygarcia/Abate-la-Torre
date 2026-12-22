import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import catalog from '../../assets/data/card.json';

import {
  type CardDef,
  type CardInstance,
  restoreCards,
  rollRewards,
  RUN_KEY,
  savedCards,
  saveCards,
  STARTER_DECK,
} from './cards';
import { GamePageComponent } from './game-page.component';

const cards = catalog.cards as CardDef[];
const card = (id: number): CardInstance => ({ ...cards.find((c) => c.id === id)!, uid: String(id) });

describe('Cartas de la torre', () => {
  let game: GamePageComponent;
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    game = TestBed.runInInjectionContext(() => new GamePageComponent());
    game.loadingCards.set(false);
    game.cards.set(cards);
    game.deck.set(STARTER_DECK.map(card));
    game.enemies.set([{ name: 'Guardia', hp: 100, maxHp: 100, block: 0 }]);
    game.selectEnemy(0);
    vi.spyOn(game, 'navigateAfterCombat').mockImplementation(() => undefined);
  });
  afterEach(() => {
    localStorage.clear();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  async function play(id: number) {
    const c = card(id);
    game.hand.set([...game.hand(), c]);
    expect(game.canPlayCard(c)).toBe(true);
    const playing = game.playCard(c);
    await vi.runAllTimersAsync();
    await playing;
  }

  it('solo inicia con cinco golpes, cuatro defensas y un impacto', () => {
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
    expect(cards.filter((c) => c.pool === 'starter').map((c) => c.id)).toEqual([1, 2, 3]);
    expect(cards.slice(3).every((c) => c.pool === 'reward')).toBe(true);
    expect(restoreCards(cards, 'a1').deck.map((c) => c.id)).toEqual([1, 1, 1, 1, 1, 2, 2, 2, 2, 3]);
    localStorage.setItem(RUN_KEY, '{');
    expect(restoreCards(cards, 'a1').deck.length).toBe(10);
  });

  it.each([
    ['normal', 70, 25, 5],
    ['elite', 30, 50, 20],
    ['boss', 0, 30, 70],
  ] as const)('respeta probabilidades y ofrece tres cartas distintas en %s', (tier, common, uncommon, rare) => {
    const counts = { common: 0, uncommon: 0, rare: 0, starter: 0 };
    for (let i = 0; i < 100; i++) {
      const offers = rollRewards(cards, tier, () => (i + 0.5) / 100);
      expect(new Set(offers.map((c) => c.id)).size).toBe(3);
      expect(offers.every((c) => c.pool === 'reward')).toBe(true);
      counts[offers[0].rarity]++;
    }
    expect(counts).toEqual({ common, uncommon, rare, starter: 0 });
  });

  it('permite jugar la siguiente carta gratis con cero energía y después pasa turno', async () => {
    const end = vi.spyOn(game, 'endTurn').mockResolvedValue();
    game.energy.set(2);
    game.hand.set([card(57)]);
    await play(77);
    expect(game.energy()).toBe(0);
    expect(end).not.toHaveBeenCalled();
    expect(game.buffs.cost(card(57))).toBe(0);
    const playing = game.playCard(game.hand()[0]);
    await vi.runAllTimersAsync();
    await playing;
    expect(game.enemies()[0].hp).toBe(44);
    expect(game.buffs.cost(card(57))).toBe(3);
    expect(end).toHaveBeenCalledOnce();
  });

  it('permite jugar una carta gratuita recién robada', () => {
    game.energy.set(1);
    game.drawPile.set([card(75)]);
    game.drawOne();
    expect(game.turn()).toBe('player');
    expect(game.canPlayCard(game.hand()[0])).toBe(true);
  });

  it('resuelve el veneno antes del ataque, ignora el bloqueo y permite reclamar solo una vez', async () => {
    game.enemies()[0].block = 100;
    game.enemies()[0].hp = 5;
    game.enemyIntents.set([
      { enemyIndex: 0, damage: 100, block: 0, isCrit: false, action: { id: 'golpe', type: 'attack', name: 'Golpe' } },
    ]);
    await play(61);
    const ending = game.endTurn();
    await vi.runAllTimersAsync();
    await ending;
    expect(game.enemies()[0].poison).toBe(4);
    expect(game.player.hp).toBe(100);
    expect(game.gameStatus()).toBe('victory');
    expect(restoreCards(cards, game.room).offers).toEqual(game.rewards());
    game.selectedReward.set(game.rewards()[0]);
    game.chooseReward('add');
    game.chooseReward('add');
    expect(savedCards()?.offers).toEqual([]);
    expect(savedCards()?.deck.length).toBe(11);
    expect(restoreCards(cards, 'b1').deck[10]).toEqual(game.selectedReward());
  });

  it.each([25, 26, 100])('añade y recupera la recompensa sin perder ninguna de las %i cartas', (size) => {
    game.gameStatus.set('victory');
    const ids = [...STARTER_DECK, ...Array<number>(size - STARTER_DECK.length).fill(59)];
    game.deck.set(ids.map(card));
    game.rewards.set([card(90), card(51), card(61)]);
    game.selectedReward.set(game.rewards()[0]);
    game.chooseReward('add');
    expect(game.navigateAfterCombat).toHaveBeenCalledOnce();
    expect(restoreCards(cards, 'b1').deck.map((c) => c.id)).toEqual([...ids, 90]);
  });

  it('al saltar conserva también las cartas agotadas', () => {
    game.gameStatus.set('victory');
    game.exhaustedPile.set([card(75)]);
    game.deck.update((deck) => [...deck, card(75)]);
    game.chooseReward('skip');
    expect(savedCards()?.deck).toEqual([...STARTER_DECK, 75]);
  });

  it('duplica el veneno y lo consume para dañar a todos', async () => {
    game.energy.set(8);
    game.enemies.update((list) => [...list, { ...list[0], name: 'Otro' }]);
    await play(63);
    await play(65);
    expect(game.enemies()[0].poison).toBe(8);
    await play(66);
    expect(game.enemies().map((e) => e.hp)).toEqual([70, 76]);
    expect(game.enemies()[0].poison).toBe(0);
  });

  it('suma fuerza y veneno en cada golpe, conserva los poderes y reinicia descuentos', async () => {
    game.energy.set(10);
    await play(83);
    await play(85);
    await play(45);
    expect(game.enemies()[0]).toMatchObject({ hp: 64, poison: 4 });
    await play(79);
    await play(78);
    const ending = game.endTurn();
    await vi.runAllTimersAsync();
    await ending;
    expect(game.energy()).toBe(5);
    expect(game.buffs.free).toBe(0);
    expect(game.buffs.strength).toBe(2);
    expect(game.enemies()[0]).toMatchObject({ hp: 60, poison: 3 });
    expect(game.exhaustedPile().length).toBe(2);
  });

  it('combina bloqueo porcentual y embestida', async () => {
    game.energy.set(4);
    await play(68);
    await play(72);
    await play(71);
    expect(game.player.block).toBe(16);
    expect(game.enemies()[0].hp).toBe(84);
  });

  it('elimina el mazo al morir por un coste de vida', async () => {
    saveCards('a1', game.deck());
    game.player.hp = 5;
    await play(91);
    expect(game.gameStatus()).toBe('defeat');
    expect(savedCards()).toBeNull();
  });

  it('las espinas pueden ganar el combate sin recibir daño', async () => {
    game.enemies()[0].hp = 4;
    game.enemyIntents.set([
      { enemyIndex: 0, damage: 5, block: 0, isCrit: false, action: { id: 'golpe', type: 'attack', name: 'Golpe' } },
    ]);
    await play(70);
    const ending = game.endTurn();
    await vi.runAllTimersAsync();
    await ending;
    expect(game.gameStatus()).toBe('victory');
    expect(game.player.hp).toBe(100);
    expect(game.rewards()).toHaveLength(3);
  });

  it('conserva el bloqueo durante un turno y suma el beneficio permanente', async () => {
    game.energy.set(8);
    await play(88);
    await play(73);
    await game.endTurn();
    expect(game.player.block).toBe(18);
    const next = game.endTurn();
    await vi.runAllTimersAsync();
    await next;
    expect(game.player.block).toBe(6);
  });

  it('rompe el escudo y recupera energía una sola vez por masacre', async () => {
    game.enemies()[0].block = 100;
    await play(53);
    expect(game.enemies()[0]).toMatchObject({ block: 0, hp: 93 });
    const enemy = { name: 'Otro', maxHp: 10, hp: 10, block: 0 };
    game.enemies.update((list) => [...list, { ...enemy }, { ...enemy }]);
    await play(58);
    expect(game.energy()).toBe(1);
    expect(game.enemies().map((e) => e.hp)).toEqual([79, 0, 0]);
  });

  it('aplica preparación, maná infinito y el umbral de último aliento', async () => {
    game.player.hp = 30;
    expect(game.canPlayCard(card(82))).toBe(false);
    game.player.hp = 29;
    expect(game.canPlayCard(card(82))).toBe(true);
    await play(76);
    expect(game.buffs.cost(card(81))).toBe(1);
    await play(81);
    expect(game.energy()).toBe(2);
    await play(90);
    await play(43);
    expect(game.energy()).toBe(2);
    expect(game.buffs.free).toBe(0);
    await game.endTurn();
    expect(game.energy()).toBe(4);
  });
});
