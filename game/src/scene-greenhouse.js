// scene-greenhouse.js — Room 4: The Glass Greenhouse.
import { W, H, rr, disc, ring, box, tri, line, grad, star, text, glow, seeded } from './paint.js';

function leaf(c, x, y, len, ang, fill) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  c.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  c.fill();
  c.restore();
}

function potPlant(c, x, y, s, leafCol, flowerCol, flowers) {
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    leaf(c, x, y - 18 * s, 44 * s, a, leafCol);
  }
  for (let i = 0; i < flowers; i++) {
    const a = -Math.PI / 2 + (i - (flowers - 1) / 2) * 0.7;
    const fx = x + Math.cos(a) * 40 * s;
    const fy = y - 18 * s + Math.sin(a) * 40 * s;
    for (let p = 0; p < 5; p++) {
      const pa = (p / 5) * Math.PI * 2;
      disc(c, fx + Math.cos(pa) * 6 * s, fy + Math.sin(pa) * 6 * s, 5.4 * s, flowerCol);
    }
    disc(c, fx, fy, 4 * s, '#f6c453');
  }
  c.fillStyle = '#b45a3c';
  c.beginPath();
  c.moveTo(x - 23 * s, y - 18 * s);
  c.lineTo(x + 23 * s, y - 18 * s);
  c.lineTo(x + 16 * s, y + 20 * s);
  c.lineTo(x - 16 * s, y + 20 * s);
  c.closePath();
  c.fill();
  box(c, x - 26 * s, y - 28 * s, 52 * s, 11 * s, '#c96f4a');
  box(c, x - 26 * s, y - 28 * s, 52 * s, 3.4 * s, '#e08a5f');
}

export const sceneGreenhouse = {
  id: 'greenhouse',
  title: 'The Glass Greenhouse',
  subtitle: 'Room 4 · green on green',
  seconds: 120,
  diffs: [
    { x: 118, y: 120, r: 38, label: 'a butterfly changed its wings' },
    { x: 300, y: 92, r: 36, label: 'the hanging fern lost a frond' },
    { x: 470, y: 140, r: 38, label: 'the watering can turned red' },
    { x: 150, y: 300, r: 40, label: 'the big plant grew a third flower' },
    { x: 330, y: 316, r: 36, label: 'a snail appeared on the path' },
    { x: 472, y: 320, r: 40, label: 'the cactus flower opened' },
    { x: 252, y: 196, r: 34, label: 'one pane of glass cracked' },
  ],
  paint(c, twin) {
    box(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#cfe8d8'], [0.6, '#a8d4b8'], [1, '#7fb08c']]));
    glow(c, 84, 54, 90, 'rgba(255,240,180,0.8)');
    disc(c, 84, 54, 24, '#fff0b4');
    // glasshouse frame
    c.strokeStyle = 'rgba(46,94,78,0.85)'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(24, 330); c.lineTo(24, 130); c.quadraticCurveTo(280, 6, 536, 130);
    c.lineTo(536, 330); c.stroke();
    for (const gx of [128, 232, 336, 440]) {
      const topY = 130 - Math.sin(((gx - 24) / 512) * Math.PI) * 62;
      line(c, gx, topY, gx, 330, 'rgba(46,94,78,0.55)', 3.4);
    }
    line(c, 24, 226, 536, 226, 'rgba(46,94,78,0.45)', 3);
    // cracked pane (twin only)
    if (twin) {
      c.strokeStyle = 'rgba(240,250,255,0.95)'; c.lineWidth = 2;
      const cx = 252; const cy = 196;
      for (const [dx, dy] of [[-26, -18], [22, -24], [28, 12], [-8, 28], [-30, 8]]) {
        line(c, cx, cy, cx + dx, cy + dy, 'rgba(240,250,255,0.95)', 2);
        line(c, cx + dx * 0.55, cy + dy * 0.55, cx + dx * 0.8, cy + dy * 0.3, 'rgba(240,250,255,0.8)', 1.6);
      }
      disc(c, cx, cy, 3, 'rgba(240,250,255,0.95)');
    }
    // hanging fern (frond count)
    line(c, 300, 40, 300, 74, '#2e5e4e', 3);
    c.fillStyle = '#8a6238';
    c.beginPath(); c.ellipse(300, 84, 26, 13, 0, 0, Math.PI); c.fill();
    const fronds = twin ? 6 : 7;
    for (let i = 0; i < fronds; i++) {
      const a = Math.PI * (0.12 + (i / Math.max(1, fronds - 1)) * 0.76);
      const ex = 300 + Math.cos(a) * 52;
      const ey = 88 + Math.sin(a) * 46;
      c.strokeStyle = '#2e7d4f'; c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(300, 86);
      c.quadraticCurveTo(300 + Math.cos(a) * 34, 92 + Math.sin(a) * 22, ex, ey); c.stroke();
      leaf(c, ex, ey, 17, a + 0.5, '#3f9e63');
    }
    // butterfly (wing colour)
    const wing = twin ? '#7d5ba6' : '#e2853d';
    c.fillStyle = wing;
    c.beginPath(); c.ellipse(104, 108, 17, 11, -0.6, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(132, 108, 17, 11, 0.6, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(106, 128, 13, 9, 0.5, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(130, 128, 13, 9, -0.5, 0, Math.PI * 2); c.fill();
    disc(c, 104, 106, 4, 'rgba(255,255,255,0.8)');
    disc(c, 132, 106, 4, 'rgba(255,255,255,0.8)');
    c.fillStyle = '#33241a';
    c.beginPath(); c.ellipse(118, 118, 4.4, 15, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#33241a'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(118, 104); c.quadraticCurveTo(108, 92, 100, 90); c.stroke();
    c.beginPath(); c.moveTo(118, 104); c.quadraticCurveTo(128, 92, 136, 90); c.stroke();
    // bench shelves with small pots
    box(c, 52, 238, 190, 9, '#6b4a2e');
    potPlant(c, 92, 222, 0.62, '#2e7d4f', '#e8a0b4', 2);
    potPlant(c, 158, 222, 0.58, '#3f9e63', '#f6c453', 3);
    potPlant(c, 218, 222, 0.62, '#2e6e5e', '#c96f7a', 2);
    box(c, 348, 238, 164, 9, '#6b4a2e');
    potPlant(c, 386, 222, 0.6, '#3f9e63', '#a8c8e8', 2);
    // watering can on right shelf (colour swap)
    const canCol = twin ? '#c2433a' : '#38618c';
    rr(c, 448, 196, 46, 40, 8); c.fillStyle = canCol; c.fill();
    tri(c, 448, 208, 420, 186, 450, 226, canCol);
    disc(c, 418, 184, 8, canCol);
    c.strokeStyle = canCol; c.lineWidth = 6;
    c.beginPath(); c.arc(500, 214, 15, -Math.PI / 2, Math.PI / 2); c.stroke();
    c.beginPath(); c.arc(471, 196, 17, Math.PI, 0); c.stroke();
    for (const [dx, dy] of [[410, 198], [404, 212], [414, 224]]) disc(c, dx, dy, 2.6, '#7ec3e8');
    // stone path + snail (twin only)
    c.fillStyle = '#9db89a';
    c.beginPath(); c.moveTo(238, 420); c.lineTo(272, 330); c.lineTo(330, 330); c.lineTo(392, 420);
    c.closePath(); c.fill();
    const rnd = seeded(9);
    for (let i = 0; i < 14; i++) {
      const t = rnd();
      const px = 262 + rnd() * 96 + t * 22;
      const py = 338 + t * 74;
      c.fillStyle = 'rgba(240,246,235,0.5)';
      c.beginPath(); c.ellipse(px, py, 15 + t * 9, 6 + t * 3, 0, 0, Math.PI * 2); c.fill();
    }
    if (twin) {
      c.fillStyle = '#d9b45c';
      c.beginPath(); c.ellipse(330, 322, 20, 8, 0, 0, Math.PI * 2); c.fill();
      disc(c, 322, 308, 14, '#b45a3c');
      ring(c, 322, 308, 8.4, '#8a3d24', 3);
      ring(c, 322, 308, 3.6, '#8a3d24', 2.4);
      line(c, 346, 316, 354, 302, '#d9b45c', 3.4);
      line(c, 342, 316, 346, 300, '#d9b45c', 3.4);
      disc(c, 355, 300, 3.2, '#33241a'); disc(c, 347, 298, 3.2, '#33241a');
    }
    // big plant left (flower count) + cactus right (flower opens)
    potPlant(c, 150, 352, 1.35, '#2e7d4f', '#e2574c', twin ? 3 : 2);
    rr(c, 438, 368, 68, 34, 6); c.fillStyle = '#b45a3c'; c.fill();
    box(c, 432, 358, 80, 13, '#c96f4a');
    c.fillStyle = '#2e8f5e';
    rr(c, 458, 268, 30, 94, 15); c.fill();
    rr(c, 428, 300, 20, 44, 10); c.fill();
    rr(c, 498, 288, 20, 52, 10); c.fill();
    for (let y = 282; y < 356; y += 16) {
      line(c, 464, y, 464, y + 7, 'rgba(255,255,255,0.55)', 2.2);
      line(c, 480, y + 6, 480, y + 13, 'rgba(255,255,255,0.55)', 2.2);
    }
    if (twin) {
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2;
        disc(c, 473 + Math.cos(a) * 11, 258 + Math.sin(a) * 11, 8, '#e8a0b4');
      }
      disc(c, 473, 258, 6, '#f6c453');
    } else {
      c.fillStyle = '#c96f7a';
      c.beginPath(); c.ellipse(473, 260, 8, 13, 0, 0, Math.PI * 2); c.fill();
      tri(c, 466, 270, 480, 270, 473, 282, '#2e7d4f');
    }
    // ground tufts
    const rnd2 = seeded(23);
    for (let i = 0; i < 42; i++) {
      const x = rnd2() * W; const y = 352 + rnd2() * 60;
      line(c, x, y, x - 3, y - 11, '#4a8c5a', 2.2);
      line(c, x, y, x + 3, y - 13, '#5ba86e', 2.2);
    }
    text(c, 'EST. 1911', 280, 404, 13, 'rgba(46,94,78,0.65)');
  },
};
