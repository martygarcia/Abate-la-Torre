import { Injectable, inject } from '@angular/core';

import { MusicService } from '../music.service';

export type Cue = 'drop' | 'land' | 'strain' | 'rise' | 'open' | 'notch' | 'charge';

// La percusión combina una caída de tono, ruido filtrado y parciales metálicos.
// El contexto se crea únicamente a partir de un gesto del jugador.
@Injectable({ providedIn: 'root' })
export class ChestAudio {
  private readonly music = inject(MusicService);
  private ctx?: AudioContext;
  private bus?: GainNode;
  private noise?: AudioBuffer;

  prepare(): void {
    if (!this.music.silent) this.enable();
  }

  enable(): void {
    if (typeof AudioContext === 'undefined') return;
    try {
      if (!this.ctx) {
        const ctx = new AudioContext();
        this.ctx = ctx;
        this.bus = ctx.createGain();
        this.bus.gain.value = this.music.volume() / 100;
        this.bus.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
        const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        this.noise = noise;
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => this.stop());
    } catch {
      this.stop();
    }
  }

  stop(): void {
    if (this.ctx && this.ctx.state !== 'closed') void this.ctx.close().catch(() => undefined);
    this.ctx = undefined;
    this.bus = undefined;
    this.noise = undefined;
  }

  play(cue: Cue, level: number): void {
    const ctx = this.ctx,
      bus = this.bus,
      noise = this.noise;
    if (!ctx || !bus || !noise || ctx.state === 'closed' || this.music.silent || document.hidden) return;
    const now = ctx.currentTime;
    const note = [293.66, 392, 493.88, 587.33][level];

    function envelope(at: number, volume: number, duration: number, attack: number): GainNode {
      const gain = ctx!.createGain();
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(volume, at + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
      gain.connect(bus!);
      return gain;
    }
    const tone = (
      freq: number,
      volume: number,
      duration: number,
      delay = 0,
      end = freq,
      attack = 0.005,
      type: OscillatorType = 'sine',
    ): void => {
      const at = now + delay;
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, at);
      osc.frequency.exponentialRampToValueAtTime(end, at + duration * 0.65);
      osc.connect(envelope(at, volume, duration, attack));
      osc.start(at);
      osc.stop(at + duration);
    };
    const rush = (freq: number, end: number, volume: number, duration: number, attack = 0.005): void => {
      const src = ctx.createBufferSource();
      src.buffer = noise;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, now);
      filter.frequency.exponentialRampToValueAtTime(end, now + duration);
      src.connect(filter).connect(envelope(now, volume, duration, attack));
      src.start(now);
      src.stop(now + duration);
    };

    // La ruleta usa el mismo golpe de metal en miniatura al cruzar cada división.
    if (cue === 'notch') {
      rush(3900, 900, 0.33, 0.034, 0.001);
      tone(960 + level * 100, 0.16, 0.046, 0, 320, 0.001, 'triangle');
      tone(2600, 0.045, 0.028, 0, 1400, 0.001);
      return;
    }
    if (cue === 'charge') {
      const armor = level === 1;
      rush(armor ? 1200 : 360, armor ? 5200 : 2200, 0.22, 0.61, 0.18);
      tone(armor ? 560 : 275, 0.08, 0.66, 0, armor ? 1460 : 730, 0.13);
      if (armor) tone(1980, 0.06, 0.32, 0.47, 1860);
      return;
    }
    if (cue === 'drop') {
      rush(2100, 230, 0.42, 0.36, 0.22);
      tone(405, 0.13, 0.36, 0, 85, 0.22);
      return;
    }
    if (cue === 'strain') {
      rush(250, 2200, 0.29, 0.36, 0.21);
      tone(note / 2, 0.15, 0.29, 0, note, 0.18);
      tone(note * 1.5, 0.075, 0.3, 0, note * 2, 0.2);
      return;
    }
    if (cue === 'rise') {
      tone(176, 0.66, 0.26, 0, 45);
      rush(3200, 320, 0.66, 0.19);
      for (const ratio of [1, 2.38, 4.07, 5.64]) tone(note * ratio, 0.17 / ratio, 0.46, 0.014);
      tone(1580, 0.052, 0.17, 0.09, 1080);
      tone(2050, 0.045, 0.14, 0.14, 1600);
      tone(95, 0.12, 0.32, 0.08, 285, 0.1);
      rush(310, 3600, 0.25, 0.55, 0.2);
      tone(note / 2, 0.19, 0.54, 0, note, 0.1);
      tone(note * 1.5, 0.16, 0.85, 0.1);
      tone(note * 2, 0.09, 0.95, 0.17);
      return;
    }
    if (cue === 'land') {
      tone(125, 0.62, 0.32, 0, 39);
      rush(640, 110, 0.64, 0.22);
      tone(780, 0.09, 0.15, 0.025, 610);
      tone(1180, 0.05, 0.13, 0.09, 860);
      return;
    }
    rush(4700, 240, 0.53, 0.48);
    tone(222, 0.45, 0.35, 0, 60);
    tone(660, 0.14, 0.72, 0.05);
    tone(988, 0.09, 0.88, 0.09);
    if (level >= 1) {
      for (const [i, f] of [587, 880, 1175, 1760].entries()) tone(f, 0.105, 1.3, 0.14 + i * 0.085);
    }
    if (level >= 2) {
      rush(210, 64, 0.98, 0.96, 0.04);
      tone(102, 0.52, 0.85, 0, 38);
      tone(76, 0.34, 0.58, 0.15, 41);
    }
    if (level === 3) {
      // Acorde abierto con voces ligeramente desafinadas y entrada lenta.
      for (const f of [146.83, 220, 293.66, 369.99, 440, 587.33]) {
        tone(f, 0.09, 2.9, 0.03, f * 1.003, 0.42, 'triangle');
        tone(f * 1.005, 0.065, 2.7, 0.08, f * 0.999, 0.36);
      }
    }
  }
}
