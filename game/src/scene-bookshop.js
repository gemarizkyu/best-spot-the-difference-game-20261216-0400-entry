// scene-bookshop.js — Room 2: The Rainy Bookshop.
import { W, H, rr, disc, ring, box, tri, line, grad, star, text, glow, seeded } from './paint.js';

function bookRow(c, x, y, n, seed, skipAt) {
  const cols = ['#a63d40', '#38618c', '#5b8c5a', '#d9a441', '#7d5ba6', '#c96f5a', '#4a7d7a', '#8c5a38'];
  const rnd = seeded(seed);
  let bx = x;
  for (let i = 0; i < n; i++) {
    const bw = 13 + rnd() * 8;
    const bh = 44 + rnd() * 22;
    if (i !== skipAt) {
      box(c, bx, y - bh, bw, bh, cols[i % cols.length]);
      box(c, bx + 2, y - bh + 7, bw - 4, 3, 'rgba(255,255,255,0.45)');
      box(c, bx + 2, y - 12, bw - 4, 3, 'rgba(0,0,0,0.25)');
    }
    bx += bw + 2.5;
  }
  return bx;
}

export const sceneBookshop = {
  id: 'bookshop',
  title: 'The Rainy Bookshop',
  subtitle: 'Room 2 · a quieter hunt',
  seconds: 140,
  diffs: [
    { x: 96, y: 96, r: 36, label: 'the hanging sign lost its owl' },
    { x: 300, y: 128, r: 34, label: 'one book vanished from the top shelf' },
    { x: 472, y: 104, r: 38, label: 'the umbrella changed colour' },
    { x: 150, y: 262, r: 34, label: 'the reading lamp shade flipped' },
    { x: 386, y: 252, r: 36, label: 'the teapot grew a second spout of steam' },
    { x: 84, y: 368, r: 38, label: 'the puddle reflection lost a star' },
    { x: 500, y: 344, r: 36, label: 'the ladder gained a rung' },
  ],
  paint(c, twin) {
    box(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#3a2e4a'], [0.7, '#2c2338'], [1, '#1f1929']]));
    // rain-streaked window backdrop, right
    rr(c, 392, 36, 140, 190, 10); c.fillStyle = '#22354d'; c.fill();
    const rnd = seeded(77);
    for (let i = 0; i < 46; i++) {
      const x = 398 + rnd() * 128;
      const y = 42 + rnd() * 170;
      line(c, x, y, x - 3, y + 13, 'rgba(170,205,235,0.5)', 1.6);
    }
    c.strokeStyle = '#171021'; c.lineWidth = 7; rr(c, 392, 36, 140, 190, 10); c.stroke();
    line(c, 462, 36, 462, 226, '#171021', 5);
    line(c, 392, 131, 532, 131, '#171021', 5);
    // umbrella in the window corner (colour swap)
    const umb = twin ? '#c2433a' : '#e2a13d';
    c.fillStyle = umb;
    c.beginPath(); c.arc(472, 112, 42, Math.PI, 0); c.closePath(); c.fill();
    for (let i = -2; i <= 2; i++) line(c, 472, 112, 472 + i * 19, 76 + Math.abs(i) * 7, 'rgba(0,0,0,0.22)', 2.4);
    line(c, 472, 70, 472, 150, '#d8cbb2', 4);
    c.strokeStyle = '#d8cbb2'; c.lineWidth = 4;
    c.beginPath(); c.arc(480, 150, 8, 0, Math.PI); c.stroke();
    disc(c, 472, 66, 4, '#d8cbb2');
    // hanging sign with owl (owl vanishes)
    line(c, 96, 0, 96, 44, '#0f0a18', 4);
    rr(c, 42, 44, 108, 104, 12); c.fillStyle = '#241a33'; c.fill();
    c.strokeStyle = '#c9a86a'; c.lineWidth = 3; rr(c, 42, 44, 108, 104, 12); c.stroke();
    if (!twin) {
      c.fillStyle = '#8a6a45';
      c.beginPath(); c.ellipse(96, 96, 24, 30, 0, 0, Math.PI * 2); c.fill();
      disc(c, 86, 82, 10, '#f2e6c9'); disc(c, 106, 82, 10, '#f2e6c9');
      disc(c, 86, 82, 4.6, '#241a12'); disc(c, 106, 82, 4.6, '#241a12');
      tri(c, 91, 92, 101, 92, 96, 100, '#e2a13d');
      tri(c, 76, 62, 84, 50, 90, 64, '#8a6a45');
      tri(c, 116, 62, 108, 50, 102, 64, '#8a6a45');
      c.fillStyle = '#cbba97';
      c.beginPath(); c.ellipse(96, 108, 13, 16, 0, 0, Math.PI * 2); c.fill();
    }
    text(c, 'BOOKS', 96, twin ? 96 : 134, twin ? 24 : 17, '#e8cf9e');
    if (twin) star(c, 96, 124, 8, '#c9a86a');
    // tall shelves, centre
    box(c, 178, 58, 196, 252, '#2a1f16');
    const shelfYs = [140, 216, 292];
    shelfYs.forEach((sy, si) => {
      box(c, 186, sy, 180, 8, '#4a3421');
      bookRow(c, 192, sy, 10, 100 + si * 37, twin && si === 0 ? 5 : -1);
    });
    box(c, 178, 58, 196, 10, '#4a3421');
    glow(c, 276, 70, 90, 'rgba(246,196,83,0.16)');
    // reading lamp (shade flips up/down)
    line(c, 150, 330, 150, 268, '#171021', 6);
    disc(c, 150, 334, 22, '#171021');
    glow(c, 150, 252, 66, 'rgba(246,196,83,0.4)');
    if (twin) {
      c.fillStyle = '#38618c';
      c.beginPath();
      c.moveTo(120, 230); c.lineTo(180, 230); c.lineTo(166, 264); c.lineTo(134, 264);
      c.closePath(); c.fill();
      disc(c, 150, 262, 8, '#ffe6a3');
    } else {
      c.fillStyle = '#38618c';
      c.beginPath();
      c.moveTo(134, 224); c.lineTo(166, 224); c.lineTo(186, 262); c.lineTo(114, 262);
      c.closePath(); c.fill();
      box(c, 114, 258, 72, 5, '#2c4a6e');
      disc(c, 150, 266, 8, '#ffe6a3');
    }
    // armchair + open book
    rr(c, 196, 316, 118, 66, 18); c.fillStyle = '#7d3b4a'; c.fill();
    rr(c, 186, 292, 34, 84, 16); c.fillStyle = '#8f4656'; c.fill();
    rr(c, 292, 292, 34, 84, 16); c.fillStyle = '#8f4656'; c.fill();
    rr(c, 216, 300, 80, 44, 12); c.fillStyle = '#a35568'; c.fill();
    c.fillStyle = '#f2e6c9';
    c.beginPath(); c.moveTo(256, 332); c.quadraticCurveTo(232, 320, 216, 330);
    c.lineTo(216, 352); c.quadraticCurveTo(236, 344, 256, 354); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(256, 332); c.quadraticCurveTo(280, 320, 296, 330);
    c.lineTo(296, 352); c.quadraticCurveTo(276, 344, 256, 354); c.closePath(); c.fill();
    line(c, 256, 332, 256, 354, '#c9b18c', 2);
    // side table with teapot (extra steam curl)
    box(c, 348, 300, 84, 10, '#4a3421');
    line(c, 358, 310, 352, 378, '#33241a', 6);
    line(c, 422, 310, 428, 378, '#33241a', 6);
    c.fillStyle = '#4a7d7a';
    c.beginPath(); c.ellipse(386, 278, 30, 22, 0, 0, Math.PI * 2); c.fill();
    tri(c, 412, 268, 434, 254, 416, 284, '#4a7d7a');
    c.strokeStyle = '#4a7d7a'; c.lineWidth = 6;
    c.beginPath(); c.arc(356, 276, 13, Math.PI * 0.6, Math.PI * 1.5); c.stroke();
    disc(c, 386, 254, 7, '#38625e');
    c.strokeStyle = 'rgba(235,242,250,0.85)'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(380, 240); c.quadraticCurveTo(372, 226, 382, 214); c.stroke();
    if (twin) {
      c.beginPath(); c.moveTo(398, 240); c.quadraticCurveTo(406, 226, 396, 212); c.stroke();
    }
    disc(c, 350, 292, 9, '#e8e0d0');
    box(c, 342, 288, 16, 8, '#a63d40');
    // floor + puddle by the door (star reflection)
    box(c, 0, 382, W, 38, '#241a2e');
    for (let x = 0; x < W; x += 64) line(c, x, 382, x + 30, 420, 'rgba(255,255,255,0.05)', 2);
    c.fillStyle = '#33506e';
    c.beginPath(); c.ellipse(84, 394, 62, 15, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(170,205,235,0.35)';
    c.beginPath(); c.ellipse(70, 390, 34, 7, 0, 0, Math.PI * 2); c.fill();
    if (!twin) star(c, 104, 394, 7, '#f2e6c9');
    star(c, 56, 398, 5, 'rgba(242,230,201,0.8)');
    // rolling ladder, right (extra rung)
    line(c, 476, 238, 448, 392, '#6b4a2e', 7);
    line(c, 528, 238, 500, 392, '#6b4a2e', 7);
    const rungs = twin ? [262, 288, 314, 340, 366] : [262, 292, 322, 352];
    for (const ry of rungs) {
      const t = (ry - 238) / 154;
      line(c, 476 - 28 * t, ry, 528 - 28 * t, ry, '#8a6238', 6);
    }
    disc(c, 448, 398, 9, '#171021'); disc(c, 500, 398, 9, '#171021');
    // stacked books bottom-left + cat silhouette on shelf top
    box(c, 26, 356, 58, 14, '#38618c'); box(c, 32, 342, 48, 14, '#a63d40');
    box(c, 38, 328, 38, 14, '#d9a441');
    c.fillStyle = '#171021';
    c.beginPath(); c.ellipse(330, 50, 26, 11, 0, 0, Math.PI * 2); c.fill();
    disc(c, 308, 44, 11, '#171021');
    tri(c, 300, 38, 302, 28, 308, 36, '#171021');
    tri(c, 312, 36, 318, 28, 319, 38, '#171021');
  },
};
