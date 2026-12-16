// scene-balloon.js — Room 3: The Balloon Festival Field.
import { W, H, rr, disc, ring, box, tri, line, grad, star, text, glow, seeded } from './paint.js';

function balloon(c, x, y, r, cols, basket) {
  for (let i = 0; i < cols.length; i++) {
    c.fillStyle = cols[i];
    c.beginPath();
    c.ellipse(x, y, r * (1 - Math.abs(i - (cols.length - 1) / 2) * 0.34), r * 1.12, 0, 0, Math.PI * 2);
    c.fill();
  }
  c.fillStyle = 'rgba(255,255,255,0.20)';
  c.beginPath(); c.ellipse(x - r * 0.38, y - r * 0.42, r * 0.2, r * 0.42, -0.4, 0, Math.PI * 2); c.fill();
  if (basket) {
    line(c, x - r * 0.34, y + r * 1.02, x - 11, y + r * 1.42, '#4a3220', 2);
    line(c, x + r * 0.34, y + r * 1.02, x + 11, y + r * 1.42, '#4a3220', 2);
    rr(c, x - 14, y + r * 1.42, 28, 20, 4); c.fillStyle = '#8a6238'; c.fill();
    line(c, x - 14, y + r * 1.42 + 7, x + 14, y + r * 1.42 + 7, '#6b4a2e', 2.4);
    line(c, x - 14, y + r * 1.42 + 14, x + 14, y + r * 1.42 + 14, '#6b4a2e', 2.4);
  }
}

function cloud(c, x, y, s, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, 34 * s, 15 * s, 0, 0, Math.PI * 2);
  c.ellipse(x - 24 * s, y + 4 * s, 24 * s, 12 * s, 0, 0, Math.PI * 2);
  c.ellipse(x + 26 * s, y + 4 * s, 26 * s, 12 * s, 0, 0, Math.PI * 2);
  c.fill();
}

export const sceneBalloon = {
  id: 'balloon',
  title: 'The Balloon Festival',
  subtitle: 'Room 3 · wider skies, smaller tells',
  seconds: 130,
  diffs: [
    { x: 150, y: 118, r: 52, label: 'the big balloon lost a stripe' },
    { x: 402, y: 84, r: 38, label: 'a bird joined the flock' },
    { x: 500, y: 196, r: 36, label: 'the small balloon swapped its colours' },
    { x: 96, y: 316, r: 38, label: 'the tent flag changed shape' },
    { x: 292, y: 330, r: 36, label: 'one bunting pennant turned gold' },
    { x: 452, y: 348, r: 38, label: 'the picnic basket lost its lid' },
    { x: 250, y: 210, r: 34, label: 'the cloud hid a tiny balloon' },
  ],
  paint(c, twin) {
    box(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#7ec3e8'], [0.55, '#bfe3f2'], [0.78, '#f6e3bb'], [1, '#a8c686']]));
    glow(c, 492, 58, 84, 'rgba(255,226,140,0.75)');
    disc(c, 492, 58, 27, '#ffe28c');
    cloud(c, 92, 58, 0.9, 'rgba(255,255,255,0.92)');
    cloud(c, 330, 44, 0.7, 'rgba(255,255,255,0.85)');
    cloud(c, 250, 210, 1.05, 'rgba(255,255,255,0.95)');
    if (!twin) balloon(c, 250, 196, 15, ['#c2433a', '#f2e6c9', '#38618c'], false);
    cloud(c, 452, 150, 0.62, 'rgba(255,255,255,0.8)');
    // birds (one extra in twin)
    const birds = twin ? [[368, 76], [402, 62], [434, 80], [402, 98]] : [[368, 76], [402, 62], [434, 80]];
    c.strokeStyle = '#33506e'; c.lineWidth = 2.6; c.lineCap = 'round';
    for (const [bx, by] of birds) {
      c.beginPath(); c.arc(bx - 7, by, 7, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
      c.beginPath(); c.arc(bx + 7, by, 7, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
    }
    // hero balloon (stripe count changes)
    if (twin) balloon(c, 150, 118, 56, ['#f6c453', '#c2433a', '#38618c'], true);
    else balloon(c, 150, 118, 56, ['#38618c', '#c2433a', '#f6c453', '#c2433a', '#38618c'], true);
    disc(c, 150, 206, 5, '#4a3220');
    // mid + small balloons (small swaps colours)
    balloon(c, 356, 168, 34, ['#5b8c5a', '#f2e6c9', '#2e6e5e'], true);
    if (twin) balloon(c, 500, 196, 26, ['#38618c', '#f2e6c9', '#7d5ba6'], true);
    else balloon(c, 500, 196, 26, ['#7d5ba6', '#f2e6c9', '#38618c'], true);
    balloon(c, 64, 216, 20, ['#e2853d', '#f6c453', '#c2433a'], true);
    // hills + field
    c.fillStyle = '#8fbc72';
    c.beginPath(); c.ellipse(90, 356, 240, 66, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#7cab5e';
    c.beginPath(); c.ellipse(480, 362, 260, 72, 0, Math.PI, 0); c.fill();
    box(c, 0, 356, W, 64, '#86b468');
    const rnd = seeded(41);
    for (let i = 0; i < 90; i++) {
      const x = rnd() * W; const y = 360 + rnd() * 54;
      disc(c, x, y, 1.8, i % 3 ? '#f6e3bb' : '#e8a0b4');
    }
    // striped tent (flag shape changes)
    tri(c, 34, 356, 96, 272, 158, 356, '#f2e6c9');
    for (let i = 0; i < 4; i++) {
      tri(c, 52 + i * 26, 356, 96, 272, 66 + i * 26, 356, i % 2 ? '#f2e6c9' : '#c2433a');
    }
    tri(c, 78, 356, 96, 312, 114, 356, '#4a3220');
    line(c, 96, 272, 96, 246, '#4a3220', 3.4);
    if (twin) {
      tri(c, 96, 246, 128, 254, 96, 262, '#38618c');
    } else {
      rr(c, 96, 246, 30, 17, 3); c.fillStyle = '#38618c'; c.fill();
      star(c, 111, 254, 5, '#f6c453');
    }
    // bunting between poles (one pennant gold)
    line(c, 196, 356, 196, 286, '#6b4a2e', 5);
    line(c, 388, 356, 388, 286, '#6b4a2e', 5);
    c.strokeStyle = '#4a3220'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(196, 290); c.quadraticCurveTo(292, 330, 388, 290); c.stroke();
    const penCols = ['#c2433a', '#38618c', '#5b8c5a', '#7d5ba6', '#e2853d', '#38618c', '#c2433a'];
    penCols.forEach((col, i) => {
      const t = (i + 0.5) / penCols.length;
      const x = 196 + 192 * t;
      const y = 290 + 2 * t * (1 - t) * 40;
      tri(c, x - 11, y, x + 11, y, x, y + 24, twin && i === 3 ? '#f6c453' : col);
    });
    text(c, 'FEST', 292, 356, 15, 'rgba(74,50,32,0.75)');
    // picnic blanket + basket (lid vanishes)
    c.fillStyle = '#c96f7a';
    c.beginPath(); c.moveTo(404, 392); c.lineTo(516, 392); c.lineTo(536, 416); c.lineTo(386, 416);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 4; i++) box(c, 398 + i * 34, 392, 15, 24, 'rgba(255,255,255,0.30)');
    rr(c, 428, 356, 48, 34, 6); c.fillStyle = '#a87f45'; c.fill();
    line(c, 428, 368, 476, 368, '#8a6238', 3);
    line(c, 428, 380, 476, 380, '#8a6238', 3);
    if (!twin) {
      rr(c, 424, 344, 56, 14, 6); c.fillStyle = '#8a6238'; c.fill();
      c.strokeStyle = '#6b4a2e'; c.lineWidth = 4;
      c.beginPath(); c.arc(452, 344, 17, Math.PI, 0); c.stroke();
    } else {
      disc(c, 442, 352, 9, '#c2433a'); disc(c, 460, 350, 9, '#f6c453');
      disc(c, 452, 342, 8, '#5b8c5a');
    }
    disc(c, 502, 382, 11, '#f2e6c9');
    disc(c, 502, 382, 6, '#e2a13d');
    // fence + sunflowers right edge
    for (let x = 520; x < W; x += 18) box(c, x, 318, 9, 44, '#8a6238');
    box(c, 516, 330, 44, 6, '#6b4a2e');
    for (const [fx, fy] of [[530, 300], [548, 316]]) {
      line(c, fx, fy + 12, fx, fy + 44, '#4a7d3a', 4);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        disc(c, fx + Math.cos(a) * 10, fy + Math.sin(a) * 10, 6, '#f6c453');
      }
      disc(c, fx, fy, 8, '#6b4226');
    }
  },
};
