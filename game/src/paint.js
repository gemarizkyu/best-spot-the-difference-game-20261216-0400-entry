// paint.js — shared canvas painting helpers for every Twinlight room.
// Rooms are drawn in a 560x420 logical space, once as the original and
// once as the twin; the twin flips seven small details.

export const W = 560;
export const H = 420;

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function disc(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ring(c, x, y, r, stroke, width) {
  c.strokeStyle = stroke;
  c.lineWidth = width || 3;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
}

export function box(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.lineTo(x3, y3);
  c.closePath();
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width) {
  c.strokeStyle = stroke;
  c.lineWidth = width || 2;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function star(c, x, y, r, fill, rot) {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (rot || -Math.PI / 2) + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
}

export function text(c, str, x, y, size, fill, align, weight) {
  c.fillStyle = fill;
  c.font = `${weight || 700} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align || 'center';
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

// Deterministic pseudo-random stream so both panels scatter identically.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function scatterStars(c, seed, count, color, yMax) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * W;
    const y = rnd() * (yMax || 200);
    const r = 0.8 + rnd() * 1.8;
    disc(c, x, y, r, color);
  }
}

// Soft darkened corners so each panel reads like a framed painting.
export function vignette(c) {
  const g = c.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(10,6,24,0.20)');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
}

export function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}
