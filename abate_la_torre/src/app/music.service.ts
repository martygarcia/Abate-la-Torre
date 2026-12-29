import { Injectable, type OnDestroy, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';

import { CombatSounds, type CombatSound } from './combat-sounds';

interface Track {
  name: string;
  source: AudioBufferSourceNode;
  gain: GainNode;
}

@Injectable({ providedIn: 'root' })
export class MusicService implements OnDestroy {
  private readonly router = inject(Router);
  private context?: AudioContext;
  private master?: GainNode;
  private effects?: CombatSounds;
  private current?: Track;
  private readonly fading = new Set<AudioBufferSourceNode>();
  private pending?: AbortController;
  private theme = 'home';
  private muted = this.savedMute();
  private requested = false;
  readonly enabled = signal(false);
  readonly inTreasure = signal(false);
  readonly failed = signal(false);
  readonly volume = signal(this.savedVolume());

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      const path = this.router.parseUrl(event.urlAfterRedirects).root.children['primary']?.segments[0]?.path;
      const theme = path === 'test-cofres' ? 'treasure' : path;
      if (!theme || theme === this.theme) return;
      this.theme = theme;
      this.inTreasure.set(theme === 'treasure');
      this.effects?.stop();
      this.pending?.abort();
      if (!this.enabled()) this.stopTracks();
      if (this.requested) void this.loadTheme();
    });
  }

  private savedVolume(): number {
    const value = Number(localStorage.getItem('music.volume') ?? 30);
    return Number.isFinite(value) && value >= 0 && value <= 100 ? value : 30;
  }

  private savedMute(): boolean {
    return (localStorage.getItem('music.muted') ?? localStorage.getItem('treasure.muted')) === 'true';
  }

  restorePreferences(): void {
    this.muted = this.savedMute();
    this.setVolume(this.savedVolume(), false);
  }

  get silent(): boolean {
    return this.muted || this.volume() === 0;
  }

  activate(): void {
    if (this.silent || this.requested || document.hidden || typeof AudioContext === 'undefined') return;
    this.failed.set(false);
    try {
      if (!this.context) {
        this.context = new AudioContext();
        this.master = this.context.createGain();
        this.master.gain.value = this.volume() / 100;
        this.master.connect(this.context.destination);
        this.context.onstatechange = () => this.syncPlayback();
      }
      this.requested = true;
      this.updateVisibility();
      void this.loadTheme();
    } catch {
      this.onFailure();
    }
  }

  setMuted(muted: boolean, persist = true): void {
    this.muted = muted;
    if (persist) localStorage.setItem('music.muted', String(muted));
    if (muted) {
      this.requested = false;
      this.updateVisibility();
    } else if (!this.volume()) {
      this.setVolume(30, persist);
    } else if (this.requested) {
      this.updateVisibility();
    } else {
      this.activate();
    }
  }

  setVolume(percent: number, persist = true): void {
    this.volume.set(percent);
    if (persist) localStorage.setItem('music.volume', String(percent));
    this.master?.gain.setTargetAtTime(percent / 100, this.master.context.currentTime, 0.02);
    if (this.silent) {
      this.requested = false;
      this.updateVisibility();
    } else {
      this.activate();
    }
  }

  playEffect(effect: CombatSound, delay = 0, rate = 1): void {
    if (this.theme !== 'game' || document.hidden) return;
    this.activate();
    if (this.requested) void this.effects?.play(effect, delay, rate);
  }

  updateVisibility(): void {
    const context = this.context;
    if (!context) return;
    if (document.hidden || !this.requested) {
      this.effects?.stop();
      this.enabled.set(false);
      void context.suspend().catch(() => this.onFailure());
    } else {
      void context.resume().then(() => this.syncPlayback()).catch(() => this.onFailure());
    }
  }

  private syncPlayback(): void {
    this.enabled.set(this.requested && !document.hidden && this.context?.state === 'running');
  }

  private async loadTheme(): Promise<void> {
    const name = this.theme;
    const context = this.context;
    const master = this.master;
    if (!context || !master || this.current?.name === name) return;
    if (name === 'game') this.effects ??= new CombatSounds(master);

    this.pending?.abort();
    const request = new AbortController();
    this.pending = request;
    try {
      const response = await fetch(`assets/music/${name}.mp3`, { signal: request.signal });
      if (!response.ok) throw new Error(response.statusText);
      const buffer = await context.decodeAudioData(await response.arrayBuffer());
      // La ruta puede haber cambiado durante la decodificación.
      if (request.signal.aborted) return;
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      const gain = context.createGain();
      source.connect(gain).connect(master);
      const now = context.currentTime;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(1, now + 0.8);
      source.start(now);
      if (this.current) {
        const previous = this.current;
        const level = previous.gain.gain;
        const volume = level.value;
        level.cancelScheduledValues(now);
        level.setValueAtTime(volume, now);
        level.linearRampToValueAtTime(0, now + 0.8);
        this.fading.add(previous.source);
        previous.source.onended = () => this.fading.delete(previous.source);
        previous.source.stop(now + 0.8);
      }
      this.current = { name, source, gain };
    } catch {
      if (!request.signal.aborted) this.onFailure();
    }
  }

  private stopTracks(): void {
    for (const source of this.fading) source.stop();
    this.fading.clear();
    this.current?.source.stop();
    this.current = undefined;
  }

  private onFailure(): void {
    this.pending?.abort();
    this.effects?.stop();
    this.stopTracks();
    this.requested = false;
    this.enabled.set(false);
    this.failed.set(true);
  }

  ngOnDestroy(): void {
    this.pending?.abort();
    this.effects?.stop();
    void this.context?.close();
  }
}
