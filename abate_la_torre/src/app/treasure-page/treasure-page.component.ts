import type { ElementRef, OnDestroy } from '@angular/core';
import { Component, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { environment } from '../../environments/environment';
import { MusicService } from '../music.service';
import type { Relic } from '../relics';
import { availableTiers, claimChest, relics, runRelics, tiers } from '../relics';

import { ChestAudio } from './chest-audio';
import { ChestScene } from './chest-scene';

@Component({
  selector: 'app-treasure-page',
  templateUrl: './treasure-page.component.html',
  styleUrls: [
    './treasure-page.component.scss',
    './treasure-controls.scss',
    './treasure-effects.scss',
    './treasure-preview.scss',
  ],
  imports: [RouterLink],
})
export class TreasurePageComponent implements OnDestroy {
  private readonly route = inject(ActivatedRoute).snapshot;
  readonly chestPreview = environment.chestPreview;
  readonly preview = this.chestPreview && this.route.data['preview'] === true;
  readonly exitPath = this.route.queryParamMap.get('desde') === 'tesoro' ? '/treasure' : '/home';
  readonly tiers = tiers;
  readonly target = signal<(typeof tiers)[number] | undefined>(undefined);
  private readonly stage = viewChild.required<ElementRef<HTMLCanvasElement>>('stage');
  private readonly audio = inject(ChestAudio);
  private scene?: ChestScene;
  private readonly saved: Record<string, string> = this.preview ? {} : runRelics();
  private readonly restored = relics.find((r) => r.id === this.saved[localStorage.getItem('map.current') ?? '']);
  readonly reward = signal(this.restored);
  readonly phase = signal<'ready' | 'busy' | 'done'>(
    this.preview ? 'ready' : this.restored || localStorage.getItem('map.pending') !== '/treasure' ? 'done' : 'busy',
  );
  readonly level = signal(
    Math.max(
      0,
      tiers.findIndex((t) => t.id === this.restored?.rarity),
    ),
  );
  readonly tier = computed(() => tiers[this.level()]);
  private readonly music = inject(MusicService);
  readonly muted = signal(this.music.silent);
  readonly odds = availableTiers(Object.values(this.saved));
  readonly total = this.odds.reduce((sum, t) => sum + t.weight, 0);
  readonly embers = Array.from({ length: 24 }, (_, i) => i);
  readonly animatedName = signal(false);
  readonly finale = signal<'dark' | 'burst' | null>(null);

  constructor() {
    afterNextRender(() => {
      if (typeof CanvasRenderingContext2D !== 'undefined') {
        const context = this.stage().nativeElement.getContext('2d');
        if (context) this.scene = new ChestScene(context);
      }
      if (this.phase() !== 'busy') {
        this.scene?.still(this.level(), this.restored?.id);
        return;
      }
      // Solo las salas pendientes consumen el sorteo. Recargar muestra el premio guardado.
      const prize = claimChest();
      if (prize) this.open(prize);
      else {
        this.scene?.still(0);
        this.phase.set('done');
      }
    });
  }

  toggleSound(): void {
    this.muted.update((m) => !m);
    this.music.setMuted(this.muted(), !this.preview);
    if (!this.preview) localStorage.setItem('treasure.muted', String(this.muted()));
    if (this.muted()) this.audio.stop();
    else this.audio.enable();
  }

  selectPreview(tier: (typeof tiers)[number]): void {
    if (!this.preview || this.phase() === 'busy') return;
    const pool = this.odds.find((t) => t.id === tier.id)?.pool;
    if (!pool?.length) return;
    this.target.set(tier);
    this.open(pool[Math.floor(Math.random() * pool.length)]);
  }

  repeatPreview(): void {
    const target = this.target();
    if (target) this.selectPreview(target);
  }

  private open(prize: Relic): void {
    this.phase.set('busy');
    this.reward.set(undefined);
    this.level.set(0);
    if (!this.muted()) this.audio.enable();
    const reduced =
      localStorage.getItem('reduceMotion') === 'true' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const finalLevel = tiers.findIndex((t) => t.id === prize.rarity);
    const finish = (): void => {
      this.finale.set(null);
      this.animatedName.set(!reduced);
      this.reward.set(prize);
      this.phase.set('done');
    };
    if (reduced || !this.scene) {
      this.level.set(finalLevel);
      this.scene?.still(finalLevel, prize.id);
      this.audio.play('open', finalLevel);
      finish();
      return;
    }

    this.scene.play(finalLevel, prize.id, {
      cue: (event, level) => {
        if (event === 'dark') {
          this.finale.set('dark');
          return;
        }
        if (event === 'rise') this.level.set(level);
        if (event === 'open') this.finale.set('burst');
        this.audio.play(event, level);
      },
      finish,
    });
  }

  ngOnDestroy(): void {
    this.scene?.stop();
    this.audio.stop();
    if (this.preview) this.music.restorePreferences();
  }
}
