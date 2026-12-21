// Coordenadas del cofre: x a lo largo de la boca, y hacia el suelo, z hacia el fondo.
// Cada cara plana se proyecta en el lienzo. La tapa comparte el eje trasero de la caja.
type Pen = CanvasRenderingContext2D;
type Paint = string | CanvasGradient;
type Point = [number, number];
const half = 164;
const depth = 158;
const brass = ['#713913', '#f2af4a', '#fff3b1', '#c47830', '#713612', '#d9913b'];
const iron = ['#17101c', '#4f4250', '#8c7780', '#392931', '#221722', '#584451'];
const oak = ['#381319', '#77291e', '#b45327', '#63211c', '#351020'];

function gradient(c: Pen, colors: string[], x: number, y: number, w: number, h: number): CanvasGradient {
  const g = c.createLinearGradient(x, y, x + w, y + h);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}

function path(c: Pen, d: string, fill: Paint, edge = '#190e17', weight = 2): void {
  const p = new Path2D(d);
  c.fillStyle = fill;
  c.fill(p);
  c.lineWidth = weight;
  c.strokeStyle = edge;
  c.stroke(p);
}

function plate(c: Pen, x: number, y: number, w: number, h: number, colors = brass): void {
  const across = w < h;
  c.fillStyle = gradient(c, colors, x, y, across ? w : 0, across ? 0 : h);
  c.fillRect(x, y, w, h);
  c.strokeStyle = '#1c1016';
  c.lineWidth = 1.6;
  c.strokeRect(x, y, w, h);
  c.fillStyle = '#ffde9677';
  c.fillRect(x + 1, y + 1, w - 2, 1.3);
}

function stud(c: Pen, x: number, y: number, r = 3.6): void {
  c.fillStyle = gradient(c, brass, x - r, y - r, 2 * r, 2 * r);
  c.strokeStyle = '#170c13';
  c.lineWidth = 1.4;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
  c.stroke();
}

function plank(c: Pen, x: number, y: number, w: number, h: number, seed: number): void {
  c.fillStyle = gradient(c, oak, x, y, 0, h * 1.35);
  c.fillRect(x, y, w, h + 1);
  c.fillStyle = '#1b0711';
  c.fillRect(x, y, w, 2);
  c.fillStyle = '#ffb35677';
  c.fillRect(x, y + 2, w, 1.2);
  // Las vetas son deterministas para que no parpadeen mientras gira la tapa.
  for (let i = 0; i < 24; i++) {
    const u = x + ((i * 71 + seed * 23) % (w - 45));
    const v = y + 4 + ((i * 17 + seed * 5) % (h - 5));
    c.beginPath();
    c.moveTo(u, v);
    c.quadraticCurveTo(u + 14, v + (i % 6) - 3, u + 42, v - 1);
    c.strokeStyle = i % 4 ? '#27081573' : '#ffc16570';
    c.lineWidth = i % 3 === 0 ? 1.5 : 0.7;
    c.stroke();
  }
}

function band(c: Pen, x: number, y: number, h: number): void {
  plate(c, x - 13, y, 26, h, iron);
  c.fillStyle = '#ffd583';
  c.fillRect(x - 11, y, 1.6, h);
  c.fillRect(x + 9, y, 1.6, h);
}

function front(c: Pen): void {
  for (let i = 0; i < 4; i++) plank(c, -half, 1 + i * 31, 328, 31, i);
  for (const x of [-150, -97, 97, 150]) {
    band(c, x, 0, 120);
    for (const y of [26, 67, 103]) stud(c, x, y, 4.6);
  }
  plate(c, -168, 107, 336, 18, iron);
  plate(c, -169, 117, 338, 7);
  plate(c, -168, 0, 336, 15);
  for (const sign of [-1, 1]) {
    c.save();
    c.scale(sign, 1);
    const bronze = gradient(c, brass, 100, 60, 35, 75);
    path(c, 'M168 127H108L121 110H139V92L156 79L168 86Z', bronze);
    path(c, 'M167 0H120L131 15H144V28L157 39L167 30Z', bronze);
    path(c, 'M21 97H69L84 82V92L72 105H26ZM48 88L58 78L68 88L58 98Z', bronze);
    stud(c, 155, 111, 5);
    stud(c, 155, 14, 4);
    c.restore();
  }
}

function side(c: Pen): void {
  for (let i = 0; i < 4; i++) plank(c, 0, 1 + i * 31, depth, 31, i);
  plate(c, 0, 0, depth, 15);
  plate(c, 0, 108, depth, 15, iron);
  for (const x of [3, 130]) {
    band(c, x + 12, 0, 123);
    for (const y of [13, 64, 111]) stud(c, x + 12, y, 5);
  }
  path(
    c,
    'M41 49V83Q41 98 57 98H101Q117 98 117 83V49H105V81Q105 86 99 86H60Q53 86 53 81V49Z',
    gradient(c, brass, 40, 52, 0, 47),
  );
  for (const x of [47, 111]) {
    plate(c, x - 12, 31, 24, 28, iron);
    stud(c, x, 46, 7);
  }
  c.fillStyle = '#120d21a6';
  c.fillRect(0, 0, depth, 124);
}

function lid(c: Pen, angle: number): void {
  const cos = Math.cos(angle),
    sin = Math.sin(angle);
  const rotate = (z: number, y: number): Point => [depth + (z - depth) * cos - y * sin, (z - depth) * sin + y * cos];
  const project = ([z, y]: Point): Point => [0.32 * z, y - 0.245 * z];
  const points = [rotate(0, 0)];
  for (let i = 0; i <= 12; i++) {
    const a = (i * Math.PI) / 12;
    points.push(rotate(79 - 79 * Math.cos(a), -20 - 79 * Math.sin(a)));
  }
  points.push(rotate(depth, 0));
  // Testero curvo de la derecha.
  c.save();
  c.transform(0.32, -0.245, 0, 1, half * 0.96, half * 0.08);
  c.translate(depth, 0);
  c.rotate(angle);
  c.translate(-depth, 0);
  const end = new Path2D('M0 0V-20A79 79 0 0 1 158 -20V0Z');
  c.clip(end);
  for (let i = 0; i < 4; i++) plank(c, 0, -100 + i * 25, depth, 25, i + 3);
  c.strokeStyle = '#ad7742';
  c.lineWidth = 18;
  c.stroke(end);
  c.fillStyle = '#180e2399';
  c.fill(end);
  c.restore();

  // Proyecta cada duela, ocultando las que miran hacia atrás.
  const face = (a: Point, b: Point, h: number): boolean => {
    const [x, y] = project(a),
      [u, v] = project(b);
    if (v - y <= ((u - x) * 0.08) / 0.96) return false;
    c.save();
    c.transform(0.96, 0.08, (u - x) / h, (v - y) / h, x, y);
    return true;
  };
  for (let i = points.length - 2; i >= 0; i--) {
    if (!face(points[i + 1], points[i], 21)) continue;
    if (i === 0) {
      plate(c, -168, 0, 336, 21, iron);
      plate(c, -168, 13, 336, 7);
    } else {
      plank(c, -half, 0, 328, 21, i);
    }
    for (const x of [-150, -97, 97, 150]) {
      band(c, x, -0.5, 22);
      if (i % 2 === 0) stud(c, x, 10, 4.4);
    }
    c.fillStyle = 'rgba(15,5,21,' + Math.max(0, 0.48 - i * 0.125) + ')';
    c.fillRect(-half, 0, 328, 21);
    c.restore();
  }
  // Cara inferior unida al borde de la bisagra.
  if (face(points[0], points[points.length - 1], depth)) {
    plate(c, -half, 0, 328, depth, iron);
    plate(c, -156, 7, 312, depth - 14);
    c.fillStyle = gradient(c, ['#1e1124', '#571e2b', '#210d20'], -half, 10, 0, depth - 20);
    c.fillRect(-149, 13, 298, depth - 26);
    for (const x of [-137, 137]) for (const y of [24, 132]) stud(c, x, y);
    path(c, 'M-136 81L-51 63L0 23L51 63L136 81L51 99L0 139L-51 99Z', '#261528', '#986341', 3);
    c.restore();
  }
}

function chain(c: Pen, release: number, tension: number): void {
  // Los eslabones se tensan hacia el cierre y salen despedidos con la apertura.
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const t = i / 9;
      const x = sign * (26 + 126 * t + release * (65 + 13 * i));
      const y = 20 - 83 * t + (1 - tension) * 13 * Math.sin(t * Math.PI) + release * (release * 180 - 140 + i * 6);
      c.save();
      c.translate(x, y);
      c.rotate(sign * (-0.55 + (1 - tension) * 0.31 * Math.cos(t * Math.PI) + release * (2 + i)));
      c.beginPath();
      c.ellipse(0, 0, 12, i % 2 ? 3 : 7, 0, 0, Math.PI * 2);
      c.strokeStyle = '#100914';
      c.lineWidth = 8;
      c.stroke();
      c.strokeStyle = gradient(c, ['#674127', '#ffe9b2', '#9c744b', '#3c2631', '#936a40'], 0, -10, 0, 20);
      c.lineWidth = 4.5;
      c.stroke();
      c.restore();
    }
  }
}

function lock(c: Pen, color: string, release: number, tension: number): void {
  c.save();
  c.translate(0, 23 + release * 150);
  c.rotate(release * 1.2 + tension * 0.05);
  const gold = gradient(c, brass, -35, -42, 54, 90);
  path(c, 'M-24 -20V-34A24 24 0 0 1 24 -34V-20H12V-34A12 12 0 0 0 -12 -34V-20Z', gold);
  path(c, 'M0 -43L21 -28L44 -22L38 19L0 57L-38 19L-44 -22L-21 -28Z', gold, '#150c18', 4);
  path(c, 'M0 -32L32 -14L27 15L0 42L-27 15L-32 -14Z', '#161020', '#693319');
  path(c, 'M0 -27L26 -11L22 12L0 35L-22 12L-26 -11Z', '#1d1626', color, 1.5);
  for (const x of [-35, 35]) stud(c, x, -15, 3.8);
  c.shadowBlur = 18 + 18 * tension;
  c.shadowColor = color;
  path(c, 'M-4 5A10 10 0 1 1 4 5L8 21H-8Z', color, '#fff7db', 1.5);
  c.restore();
}

export function paintChest(c: Pen, color: string, angle: number): void {
  c.save();
  c.lineJoin = 'round';
  c.fillStyle = '#130d21';
  c.beginPath();
  c.moveTo(-157, -13);
  c.lineTo(-106, -52);
  c.lineTo(208, -26);
  c.lineTo(157, 13);
  c.closePath();
  c.fill();
  c.save();
  c.transform(0.32, -0.245, 0, 1, half * 0.96, half * 0.08);
  side(c);
  c.restore();
  lid(c, angle);
  c.transform(0.96, 0.08, 0, 1, 0, 0);
  if (angle > 0) {
    c.save();
    c.globalAlpha *= Math.min(1, angle / 0.18);
    c.translate(25, -21);
    c.scale(1, 0.42);
    const inner = c.createRadialGradient(0, 0, 4, 0, 0, 184);
    inner.addColorStop(0, '#fff9e9');
    inner.addColorStop(0.6, color + 'bd');
    inner.addColorStop(1, color + '00');
    c.fillStyle = inner;
    c.fillRect(-184, -184, 368, 368);
    c.restore();
  }
  front(c);
  const shade = c.createLinearGradient(-165, -50, 154, 40);
  shade.addColorStop(0, '#22102866');
  shade.addColorStop(0.27, '#fdb05310');
  shade.addColorStop(1, '#13091e87');
  c.fillStyle = shade;
  c.fillRect(-164, 0, 328, 122);
  c.fillStyle = '#ffedd866';
  c.fillRect(-164, 2, 328, 2);
  c.strokeStyle = color;
  c.lineWidth = 1.6;
  c.shadowBlur = 10;
  c.shadowColor = color;
  for (const sign of [-1, 1]) {
    c.save();
    c.scale(sign, 1);
    c.stroke(new Path2D('M50 54l7-10 7 10-7 10zM57 37v34M72 45v16m-5-13 5 5 5-5M122 42v25m-7-8 7-10 7 10'));
    c.restore();
  }
  c.shadowColor = color;
  c.shadowBlur = 16;
  c.fillStyle = color;
  c.fillRect(-160, -2, 320, 3);
  c.restore();
}

export function paintLock(c: Pen, color: string, release: number, tension: number): void {
  if (release < 1) {
    c.save();
    c.lineJoin = 'round';
    c.transform(0.96, 0.08, 0, 1, 0, 0);
    c.globalAlpha *= 1 - release;
    chain(c, release, tension);
    lock(c, color, release, tension);
    c.restore();
  }
}
