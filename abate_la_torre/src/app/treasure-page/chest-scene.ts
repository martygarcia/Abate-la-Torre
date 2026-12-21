import { gsap } from 'gsap';

import { tiers } from '../relics';

import { paintChest, paintLock } from './chest-art';
import type { Cue } from './chest-audio';
import { symbols } from './symbols';

type Pen = CanvasRenderingContext2D;

function glow(c: Pen, x: number, y: number, r: number, color: string, power: number): void {
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha *= Math.max(0, Math.min(1, power));
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(0.42, color + '72');
  g.addColorStop(1, color + '00');
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
}

function seal(c: Pen, color: string, progress: number, id: string): void {
  c.save();
  c.translate(300, 245 - 151 * progress);
  const size = 0.25 + progress * 0.75;
  glow(c, 0, 0, 138 * size, color, 0.84);
  c.scale(size * Math.max(0.09, Math.abs(Math.cos(progress * Math.PI * 2))), size);
  for (const [radius, fill] of [
    [65, '#25151c'],
    [62, color],
    [59, '#45211a'],
    [54, '#f8bc54'],
    [51, '#1d1226'],
  ] as const) {
    c.beginPath();
    c.arc(0, 0, radius, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
  }
  c.save();
  c.rotate(progress * 2);
  for (let i = 0; i < 32; i++) {
    c.rotate(Math.PI / 16);
    c.fillStyle = i % 4 ? '#ffe9b2' : color;
    c.fillRect(-1.3, -60, 2.6, i % 4 ? 4 : 9);
  }
  c.restore();
  c.scale(3.35, 3.35);
  c.translate(-12, -12);
  c.shadowColor = color;
  c.shadowBlur = 15;
  c.lineCap = c.lineJoin = 'round';
  c.lineWidth = 1.5;
  c.strokeStyle = color;
  c.stroke(new Path2D(symbols[id]));
  c.restore();
}

function ring(c: Pen, x: number, y: number, r: number, color: string, alpha: number): void {
  c.save();
  c.globalAlpha = alpha;
  c.strokeStyle = color;
  c.lineWidth = 2;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
  c.restore();
}

function particles(c: Pen, level: number, color: string, t: number, burst: boolean): void {
  const count = burst ? 36 + level * 21 : 22;
  c.save();
  c.translate(burst ? 300 : 275, burst ? 224 : 242);
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < count; i++) {
    const p = Math.min(1, t * (1 + (i % 7) * 0.1));
    const a = 2.4 * i;
    const spread = (burst ? 180 : 72) + ((i * 47) % 120);
    const x = Math.cos(a) * p * spread;
    const y = (Math.sin(a) - (burst ? 0.68 : 0.2)) * p * spread + p * p * 112;
    c.globalAlpha = 1 - p;
    c.strokeStyle = i % 3 ? color : '#fffce0';
    c.lineWidth = 1 + (i % 3);
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + Math.cos(a) * 14 * (1 - p), y + Math.sin(a) * 14 * (1 - p));
    c.stroke();
    if (i % 6 === 0) {
      c.fillStyle = 'white';
      c.fillRect(x - 5, y, 10, 1);
      c.fillRect(x, y - 5, 1, 10);
    }
  }
  if (level > 0 && burst) {
    for (let i = 0; i < 50; i++) {
      const a = i * 0.28 + t * 6;
      c.fillStyle = i % 2 ? color : '#fffbe5';
      c.globalAlpha = (1 - t) * 0.95;
      c.fillRect(Math.cos(a) * (65 + i * 2), 35 - i * 3 - t * 80 + Math.sin(a) * 28, 4, 4);
    }
  }
  c.restore();
}

function lightning(c: Pen, color: string, t: number): void {
  c.save();
  c.globalAlpha = Math.sin(t * Math.PI);
  c.shadowColor = color;
  c.shadowBlur = 15;
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? 1 : -1;
    const bolt = c.createRadialGradient(278, 230, 110, 278, 230, 252);
    bolt.addColorStop(0, color);
    bolt.addColorStop(1, color + '00');
    c.beginPath();
    c.moveTo(278, 230);
    for (let j = 1; j <= 16; j++) {
      const noise = Math.sin(113.48 * j + i + Math.floor(t * 5) * 17);
      const x = 278 + side * (j * (i < 2 ? 10 : 17) + 12 * noise);
      const y = 230 - j * (i < 2 ? 13 : 2) + 17 * noise;
      c.lineTo(x, y);
      if (j === 6 || j === 10) {
        c.lineTo(x - 23 * side, y - 28);
        c.lineTo(x - 18 * side, y - 32);
        c.lineTo(x - 31 * side, y - 50);
        c.moveTo(x, y);
      }
    }
    c.strokeStyle = bolt;
    c.lineWidth = 5;
    c.stroke();
    bolt.addColorStop(0.65, '#ffffffaa');
    c.lineWidth = 1.5;
    c.stroke();
  }
  c.restore();
}

function landing(c: Pen, color: string, t: number): void {
  c.save();
  c.translate(300, 342);
  c.scale(1, 0.22);
  const radius = 128 + 155 * (1 - (1 - t) ** 2);
  ring(c, 0, 0, radius, color, (1 - t) ** 2);
  ring(c, 0, 0, radius - 18, color, 0.55 * (1 - t));
  c.restore();
  c.save();
  c.globalAlpha = 1 - t;
  for (let i = 0; i < 32; i++) {
    const side = i % 2 ? 1 : -1;
    const x = 300 + side * (85 + ((i * 29) % 80) + t * (50 + i * 2));
    const y = 347 - (28 + ((i * 19) % 54)) * 4 * t * (1 - t);
    c.fillStyle = i % 3 ? color : '#f9ce87';
    c.fillRect(x, y, 2 + (i % 3), 2);
  }
  c.restore();
}

function gather(c: Pen, color: string, t: number): void {
  c.save();
  c.translate(275, 242);
  c.globalAlpha = Math.sin(t * Math.PI);
  c.strokeStyle = color;
  c.lineWidth = 2;
  for (let i = 0; i < 22; i++) {
    const a = 2.4 * i + t * 0.55;
    const distance = 16 + (1 - t) * (110 + ((i * 47) % 120));
    c.beginPath();
    c.moveTo(Math.cos(a) * distance, Math.sin(a) * distance);
    c.lineTo(Math.cos(a - 0.045) * (distance + 18), Math.sin(a - 0.045) * (distance + 18));
    c.stroke();
  }
  c.restore();
}

function restingPose() {
  return {
    tension: 0,
    shake: 0,
    zoom: 1,
    lid: 0,
    release: 0,
    light: 0,
    crack: 0,
    arrival: 1,
    wave: 1,
    prize: 0,
    lift: 0,
    tilt: 0,
    squash: 0,
    dust: 1,
    charge: 1,
    upgrade: 1,
  };
}

// Los golpes y los destellos usan la misma línea temporal. El lienzo solo
// se vuelve a dibujar mientras la escena se está moviendo.
export class ChestScene {
  private timeline?: gsap.core.Timeline;
  private pose = restingPose();
  private readonly closed = document.createElement('canvas');
  private cachedColor?: string;

  constructor(private readonly c: Pen) {}

  // Durante los saltos solo se mueven los eslabones y el candado respecto a la madera.
  private drawBody(color: string): void {
    if (this.pose.lid !== 0 || this.pose.crack !== 0) {
      paintChest(this.c, color, this.pose.lid * 1.72 + this.pose.crack * 0.145);
      return;
    }
    if (this.cachedColor !== color) {
      this.closed.width = 840;
      this.closed.height = 600;
      const layer = this.closed.getContext('2d');
      if (!layer) return paintChest(this.c, color, 0);
      layer.setTransform(2, 0, 0, 2, 370, 310);
      paintChest(layer, color, 0);
      this.cachedColor = color;
    }
    this.c.drawImage(this.closed, -185, -155, 420, 300);
  }

  stop(): void {
    this.timeline?.kill();
  }

  still(level: number, id?: string): void {
    this.stop();
    this.pose = restingPose();
    if (id) Object.assign(this.pose, { lid: 1, release: 1, prize: 1 });
    this.draw(level, id);
  }

  play(
    finalLevel: number,
    prizeId: string,
    cues: { cue: (event: Cue | 'dark', level: number) => void; finish: () => void },
  ): void {
    this.stop();
    this.pose = restingPose();
    const p = this.pose;
    let visible = 0;
    const tl = gsap.timeline({
      onUpdate: () => this.draw(visible, prizeId),
      onComplete: cues.finish,
      defaults: { ease: 'power2.out' },
    });
    this.timeline = tl;
    const sound = (event: Cue | 'dark', level: number, time: number): void => {
      tl.call(() => cues.cue(event, level), [], time);
    };
    const land = (at: number, level: number): void => {
      sound('land', level, at);
      tl.set(p, { dust: 0, shake: 0.72 }, at)
        .to(p, { dust: 1, duration: 0.42, ease: 'none' }, at)
        .to(p, { squash: 0.065, duration: 0.055 }, at)
        .to(p, { squash: 0, shake: 0, duration: 0.17, ease: 'back.out(1.7)' }, at + 0.055);
    };

    // Entrada y primer rebote. Aún no se ve ninguna pista de la rareza final.
    Object.assign(p, { lift: 195, tilt: -0.12, zoom: 0.86, arrival: 0 });
    this.draw(0);
    sound('drop', 0, 0.02);
    tl.to(p, { arrival: 1, duration: 0.2 }, 0.04).to(
      p,
      { lift: 0, tilt: 0, zoom: 1, duration: 0.34, ease: 'power1.in' },
      0.04,
    );
    land(0.38, 0);
    tl.to(p, { lift: 30, tilt: 0.038, tension: 0.7, duration: 0.14, ease: 'power1.out' }, 0.44).to(
      p,
      { lift: 0, tilt: 0, duration: 0.15, ease: 'power1.in' },
      0.58,
    );

    let settled = 0.73;
    for (let level = 0; level <= finalLevel; level++) {
      // El amago es idéntico hasta que la cerradura cede o absorbe de nuevo la luz.
      const suspense = 0.29 + 0.047 * level;
      const decision = settled + suspense;
      sound('strain', level, settled);
      tl.set(p, { charge: 0 }, settled)
        .to(p, { crack: 1, tension: 1, zoom: 1.04, light: 0.7, duration: suspense * 0.72 }, settled)
        .to(p, { charge: 1, duration: suspense, ease: 'power1.in' }, settled);

      if (level === finalLevel) {
        const boss = level === 3;
        const open = decision + (boss ? 0.48 : 0);
        if (boss) sound('dark', level, settled);
        sound('open', level, open);
        tl.addLabel('open', open)
          .set(p, { wave: 0, light: 1.45, shake: 0.45 + level * 0.25 }, 'open')
          .to(p, { shake: 0, duration: 0.35 }, 'open')
          .to(p, { release: 1, duration: boss ? 0.67 : 0.34 }, 'open')
          .to(p, { lid: 1, crack: 0, zoom: 1, duration: boss ? 0.95 : 0.55, ease: 'back.out(1.12)' }, 'open')
          .to(p, { wave: 1, duration: boss ? 1.52 : 1.02, ease: 'none' }, 'open')
          .to(p, { light: 0, duration: boss ? 1.45 : 0.82 }, 'open')
          .to(p, { prize: 1, duration: boss ? 1.14 : 0.7, ease: 'power3.out' }, 'open+=0.19');
        break;
      }

      // El candado absorbe el destello. La tapa se cierra, cambia de color y salta.
      const leap = decision + 0.085;
      const flight = 0.21 + level * 0.026;
      const tilt = (level % 2 ? 1 : -1) * (0.05 + level * 0.009);
      tl.to(p, { crack: 0, light: 1.3, squash: 0.048, duration: 0.085, ease: 'power2.in' }, decision)
        .call(
          () => {
            visible = level + 1;
            cues.cue('rise', visible);
          },
          [],
          leap,
        )
        .set(p, { upgrade: 0, light: 1.36, shake: 0.36 }, leap)
        .to(p, { upgrade: 1, duration: 0.54, ease: 'none' }, leap)
        .to(p, { shake: 0, squash: 0, tension: 0.25, duration: 0.13 }, leap)
        .to(p, { lift: 40 + level * 8, tilt, duration: flight, ease: 'power1.out' }, leap)
        .to(p, { lift: 0, tilt: 0, duration: flight, ease: 'power1.in' }, leap + flight)
        .to(p, { light: 0, zoom: 1, duration: 0.45 }, leap);
      const contact = leap + 2 * flight;
      land(contact, level + 1);
      settled = contact + 0.2;
    }
  }

  private draw(level: number, id?: string): void {
    const p = this.pose,
      c = this.c;
    const color = tiers[level].color;
    c.save();
    c.scale(c.canvas.width / 600, c.canvas.height / 420);
    c.clearRect(0, 0, 600, 420);
    c.translate(300, 235);
    c.scale(p.zoom, p.zoom);
    c.translate(-300, -235);
    const pulse = p.shake * Math.sin(p.shake * 24);
    c.translate(pulse * 8, p.shake * 6);
    c.save();
    c.translate(300, 340 + 18 * p.lid);
    // La sombra se queda en el suelo y se contrae con la altura.
    const shadow = Math.max(0.28, 1 - p.lift / 175);
    c.scale(shadow, 0.21 * shadow);
    glow(c, 0, 0, 264, color, 0.32 + p.light * 0.5);
    c.fillStyle = '#080415d9';
    c.globalAlpha = shadow;
    c.beginPath();
    c.ellipse(0, 0, 197 - 20 * p.lid, 104, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    if (p.dust < 1) landing(c, color, p.dust);

    if (p.wave < 1 && level === 3) {
      c.save();
      c.globalAlpha = 1 - p.wave;
      const beam = c.createLinearGradient(0, 0, 0, 260);
      beam.addColorStop(0, '#ffb52e00');
      beam.addColorStop(1, '#fff5a0');
      c.fillStyle = beam;
      for (let i = -5; i <= 5; i++) {
        c.beginPath();
        c.moveTo(300 + i * 26, 260);
        c.lineTo(292 + i * 53, 0);
        c.lineTo(324 + i * 53, 0);
        c.fill();
      }
      c.restore();
    }

    glow(c, 300, 184, 204, color, 0.23 + p.light * 0.5);
    c.save();
    c.globalAlpha = p.arrival;
    c.translate(275, 219 + 45 * p.lid - p.lift);
    c.rotate(p.tilt);
    c.translate(0, 124 * p.squash);
    const size = 1 - 0.21 * p.lid;
    c.scale(size * (1 + p.squash * 0.45), size * (1 - p.squash));
    this.drawBody(color);
    paintLock(c, color, p.release, p.tension);
    glow(c, 0, 22, 74, color, p.light * 0.82);
    c.restore();
    if (p.charge < 1) gather(c, color, p.charge);
    if (p.upgrade < 1) {
      const progress = p.upgrade;
      glow(c, 275, 241, 210, color, 0.8 * (1 - progress));
      ring(c, 275, 241, 28 + 215 * (1 - (1 - progress) ** 2), color, 1 - progress);
      particles(c, level, color, progress, false);
      if (level >= 2) lightning(c, color, progress);
    }
    if (p.wave < 1) {
      glow(c, 300, 217, 248, color, p.light);
      particles(c, level, color, p.wave, true);
      if (level >= 2) lightning(c, color, p.wave);
      if (level === 3) ring(c, 300, 217, 35 + 320 * p.wave, color, 1 - p.wave);
    }
    if (id && p.prize > 0) seal(c, color, p.prize, id);
    c.restore();
  }
}
