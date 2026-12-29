import { Component, computed, effect, inject, signal, type OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MusicService } from '../music.service';
import { relicEffects } from '../relics';
import { bases, factors, type Sector } from '../rest-wheels';
import { readHealth, spinRest, type RestRoll } from '../run-health';
import { ChestAudio } from '../treasure-page/chest-audio';
import { CampSceneComponent } from './camp-scene';
import { RestBurstComponent } from './rest-burst';
import { awardFrame, awardLevel, hitLevel, label, landingAngle, sectorAt } from './wheel-feedback';

type WheelId = 'base' | 'factor';

@Component({
  selector: 'app-rest-page',
  templateUrl: './rest-page.component.html',
  styleUrls: ['./rest-page.component.scss', './wheels.scss', './meters.scss', './wheel-hit.scss'],
  imports: [RouterLink, CampSceneComponent, RestBurstComponent],
  providers: [ChestAudio],
  host: { '(document:visibilitychange)': 'syncAudio()' },
})
export class RestPageComponent implements OnDestroy {
  private readonly room = localStorage.getItem('map.current') ?? '';
  private readonly savedLife = readHealth();
  private readonly saved = this.savedLife.rest?.room === this.room ? this.savedLife.rest : undefined;
  private readonly audio = inject(ChestAudio);
  private readonly music = inject(MusicService);
  private raf?: number;

  readonly pending = !!this.room && localStorage.getItem('map.pending') === '/rest';
  readonly candle = relicEffects()('vela_encendida');
  readonly life = signal(this.savedLife);
  readonly roll = signal(this.saved);
  readonly spinning = signal<WheelId | null>(null);
  readonly landed = signal<WheelId | null>(null);
  readonly featured = signal<WheelId>(this.saved ? 'factor' : 'base');
  readonly counting = signal<ReturnType<typeof awardFrame> | null>(null);
  readonly busy = signal(false);
  readonly label = label;
  readonly hitLevel = hitLevel;
  readonly round = Math.round;
  readonly level = computed(() => {
    const roll = this.roll();
    return roll ? awardLevel(roll.base * roll.factor) : 0;
  });
  // Mantener la misma escala durante el giro evita que un escudo anterior parezca perder puntos.
  private readonly previousShield = this.savedLife.shield - (this.saved?.excess ?? 0);
  readonly shieldScale = this.previousShield + bases[bases.length - 1].value *
    factors[factors.length - 1].value + this.candle;
  readonly showingTotal = computed(() => !this.busy() ||
    (!!this.counting() && this.counting()?.phase !== 'count'));
  readonly meters = computed(() => {
    const end = this.life();
    const frame = this.counting();
    return {
      hp: frame ? this.savedLife.hp + frame.life : end.hp,
      shield: frame ? this.savedLife.shield + frame.shield : end.shield,
    };
  });

  readonly wheels = [
    this.makeWheel('base', 'Vida base', bases),
    this.makeWheel('factor', 'Multiplicador', factors),
  ];

  constructor() {
    // El interruptor general también corta la cola de los efectos largos.
    effect(() => {
      if (!this.music.enabled() && this.music.silent) this.audio.stop();
      else if (this.music.enabled() && this.busy()) this.audio.prepare();
    });
  }

  syncAudio(): void {
    if (document.hidden) this.audio.stop();
    else if (this.busy()) this.audio.prepare();
  }

  private makeWheel(id: WheelId, title: string, sectors: Sector[]) {
    const stops = sectors.map(({ start, end }, i) => {
      const color = i === sectors.length - 1 ? 'var(--rare)' : i % 2 ? 'var(--light)' : 'var(--shade)';
      return color + ' ' + start + '% ' + end + '%';
    });
    const angle = signal(landingAngle(sectors, this.saved?.[id]));
    return {
      id, title, sectors, angle,
      current: computed(() => sectorAt(sectors, angle())),
      background: 'conic-gradient(' + stops.join(', ') + ')',
    };
  }

  spin(): void {
    if (!this.pending || this.busy() || this.roll()?.factor) return;
    const wheel = this.wheels[this.roll() ? 1 : 0];
    const result = spinRest(this.room, wheel.id);
    if (!result) return;

    this.music.activate();
    this.audio.prepare();
    const reduced = document.documentElement.classList.contains('still') ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const start = wheel.angle();
    const end = landingAngle(wheel.sectors, result[wheel.id]);
    this.landed.set(null);
    if (reduced) {
      wheel.angle.set(end);
      this.roll.set(result);
      this.featured.set('factor');
      this.life.set(readHealth());
      this.audio.play('land', 0);
      return;
    }

    this.busy.set(true);
    this.spinning.set(wheel.id);
    this.audio.play('drop', 0);
    const started = performance.now();
    const rotate = (now: number) => {
      const t = Math.min(1, Math.max(0, now - started) / 2350);
      const before = wheel.current();
      wheel.angle.set(start + (end - start) * (1 - (1 - t) ** 2.4));
      const sector = wheel.current();
      if (before !== sector) this.audio.play('notch', wheel.id === 'base' ? 0 : 2);
      if (t < 1) {
        this.raf = requestAnimationFrame(rotate);
        return;
      }
      this.spinning.set(null);
      this.landed.set(wheel.id);
      this.roll.set(result);
      const hit = hitLevel(sector.chance);
      this.audio.play(hit ? 'rise' : 'land', hit);
      this.finish(result, now);
    };
    this.raf = requestAnimationFrame(rotate);
  }

  private finish(result: RestRoll, landedAt: number): void {
    const reveal = (now: number) => {
      const elapsed = now - landedAt;
      if (elapsed < (result.factor ? 330 : 600)) {
        this.raf = requestAnimationFrame(reveal);
        return;
      }
      if (!result.factor) {
        this.featured.set('factor');
        this.busy.set(false);
        return;
      }

      const previous = this.counting()?.phase;
      if (!previous) {
        this.life.set(readHealth());
        if (this.level() >= 2) this.audio.play('open', this.level() - 1);
      }
      const frame = awardFrame(result, elapsed - 330);
      if (frame.phase !== previous && (frame.phase === 'shield' || frame.phase === 'life')) {
        this.audio.play('charge', frame.phase === 'shield' ? 1 : 0);
      }
      this.counting.set(frame);
      if (!frame.done) this.raf = requestAnimationFrame(reveal);
      else this.busy.set(false);
    };
    this.raf = requestAnimationFrame(reveal);
  }

  ngOnDestroy(): void {
    if (this.raf !== undefined) cancelAnimationFrame(this.raf);
    this.audio.stop();
  }
}
