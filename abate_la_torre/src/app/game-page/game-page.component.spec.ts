import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { GamePageComponent } from './game-page.component';

describe('GamePageComponent', () => {
  let component: GamePageComponent;
  let fixture: ComponentFixture<GamePageComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GamePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the portrait of each enemy in combat order', async () => {
    await fixture.whenStable();
    const paths = ['assets/enemies/limo_acido.png', 'assets/enemies/guardian_roto.png'];
    component.loadingEnemies.set(false);
    component.enemies.set(paths.map((img) => ({ name: img, img, hp: 10, maxHp: 10, block: 0 })));
    fixture.detectChanges();

    const portraits = fixture.nativeElement.querySelectorAll('.enemy-avatar img') as NodeListOf<HTMLImageElement>;
    expect(Array.from(portraits, (image) => image.getAttribute('src'))).toEqual(paths);
  });

  it('shows tier auras only on living elites and bosses', async () => {
    await fixture.whenStable();
    const enemy = { hp: 10, maxHp: 10, block: 0 };
    component.loadingEnemies.set(false);
    component.enemies.set([
      { ...enemy, name: 'Normal', tier: 'normal' },
      { ...enemy, name: 'Elite', tier: 'elite' },
      { ...enemy, name: 'Boss', tier: 'boss' },
      { ...enemy, name: 'Defeated', tier: 'boss', hp: 0 },
    ]);
    fixture.detectChanges();

    const avatars = fixture.nativeElement.querySelectorAll('.enemy-avatar') as NodeListOf<HTMLElement>;
    expect(Array.from(avatars, (avatar) => avatar.dataset['aura'])).toEqual([undefined, 'elite', 'boss', undefined]);
  });

  it('ends the turn after spending the last energy on a draw', () => {
    const endTurn = vi.spyOn(component, 'endTurn').mockResolvedValue();
    component.loadingCards.set(false);
    component.loadCardsError.set(false);
    component.energy.set(1);
    component.hand.set([]);
    component.drawPile.set([
      {
        uid: 'test-1',
        id: 1,
        name: 'Carta',
        pool: 'starter',
        effects: [],
        cost: 1,
        desc: '',
        type: 'skill',
        rarity: 'starter',
        target: 'self',
        damage: 0,
        block: 0,
        draw: 0,
        hits: 1,
        exhaust: false,
        upgraded: false,
      },
    ]);

    component.drawOne();

    expect(component.energy()).toBe(0);
    expect(endTurn).toHaveBeenCalledOnce();
    expect(component.hand().length).toBe(1);
  });

  it('keeps the turn controls visible while cards are loading', async () => {
    component.loadingCards.set(true);
    await fixture.whenStable();

    const draw = fixture.nativeElement.querySelector('.draw-btn') as HTMLButtonElement;
    const endTurn = fixture.nativeElement.querySelector('.end-turn-btn') as HTMLButtonElement;
    expect(draw).toBeTruthy();
    expect(endTurn).toBeTruthy();
    expect(draw.disabled).toBe(true);
    expect(endTurn.disabled).toBe(true);
  });
});
