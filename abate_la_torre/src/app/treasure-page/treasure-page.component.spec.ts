import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { vi } from 'vitest';

import { runRelics, tiers } from '../relics';

import { TreasurePageComponent } from './treasure-page.component';

describe('Cofre interactivo', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    localStorage.setItem('reduceMotion', 'true');
    localStorage.setItem('map.current', 'b1');
    localStorage.setItem('map.pending', '/treasure');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  function enter(): TreasurePageComponent {
    const fixture = TestBed.createComponent(TreasurePageComponent);
    fixture.detectChanges();
    return fixture.componentInstance;
  }

  for (const [level, roll] of [0.2, 0.64, 0.9, 0.99].entries()) {
    it('entrega automáticamente una reliquia ' + tiers[level].name + ' y la recupera al recargar', () => {
      vi.spyOn(Math, 'random').mockReturnValue(roll);
      const room = enter();
      expect(room.level()).toBe(level);
      expect(room.reward()?.rarity).toBe(tiers[level].id);
      expect(room.phase()).toBe('done');
      expect(runRelics()).toEqual({ b1: room.reward()?.id });
      expect(localStorage.getItem('map.pending')).toBeNull();
      vi.spyOn(Math, 'random').mockReturnValue(1 - roll);
      expect(enter().reward()?.id).toBe(room.reward()?.id);
    });
  }

  it('no entrega premios fuera de una sala pendiente', () => {
    localStorage.removeItem('map.pending');
    const page = enter();
    expect(page.phase()).toBe('done');
    expect(runRelics()).toEqual({});
  });

  it('prueba todas las rarezas con una sola selección sin consumir un cofre real', () => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: { snapshot: { data: { preview: true }, queryParamMap: convertToParamMap({}) } },
    });
    const saved = { a1: 'corona_dorada' };
    localStorage.setItem('map.relics', JSON.stringify(saved));
    const page = enter();
    expect(page.phase()).toBe('ready');
    for (const tier of tiers) {
      page.selectPreview(tier);
      expect(page.reward()?.rarity).toBe(tier.id);
      page.repeatPreview();
      expect(page.reward()?.rarity).toBe(tier.id);
    }
    expect(runRelics()).toEqual(saved);
    expect(localStorage.getItem('map.pending')).toBe('/treasure');
  });
});
