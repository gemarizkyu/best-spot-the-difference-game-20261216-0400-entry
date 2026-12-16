// scene-rink.js — Room 6: The Village Ice Rink (final, hardest tells).
import { W, H, rr, disc, ring, box, tri, line, grad, star, text, glow, scatterStars, seeded } from './paint.js';

function pine(c, x, y, s, snow) {
  box(c, x - 4 * s, y - 16 * s, 8 * s, 18 * s, '#4a3220');
  const tiers = [[46, 0], [36, 30], [25, 58]];
  for (const [half, up] of tiers) {
    tri(c, x - half * s, y - 12 * s - up * s, x + half * s, y - 12 * s - up * s,
      x, y - 58 * s - up * s, '#2e5e4e');
    if (snow) {
      tri(c, x - half * 0.55 * s, y - 34 * s - up * s, x + half * 0.55 * s, y - 34 * s - up * s,
        x, y - 58 * s - up * s, 'rgba(240,248,255,0.85)');
    }
  }
}

function skater(c, x, y, coat, hat, scarf, flip) {
  const d = flip ? -1 : 1;
  line(c, x, y - 34, x - 13 * d, y - 2, '#33284a', 6);
  line(c, x, y - 34, x + 17 * d, y - 12, '#33284a', 6);
  line(c, x - 20 * d, y, x - 4 * d, y, '#c8ccd2', 3);
  line(c, x + 10 * d, y - 10, x + 26 * d, y - 10, '#c8ccd2', 3);
  c.fillStyle = coat;
  c.beginPath();
  c.moveTo(x - 11, y - 66); c.lineTo(x + 11, y - 66);
  c.lineTo(x + 14, y - 30); c.lineTo(x - 14, y - 30);
  c.closePath(); c.fill();
  line(c, x - 8, y - 60, x - 26 * d, y - 44, coat, 7);
  line(c, x + 8, y - 60, x + 27 * d, y - 72, coat, 7);
  disc(c, x, y - 76, 11, '#f2c9a0');
  c.fillStyle = hat;
  c.beginPath(); c.arc(x, y - 80, 11.5, Math.PI, 0); c.fill();
  box(c, x - 12, y - 82, 24, 5, hat);
  disc(c, x, y - 93, 4.6, '#f2e6c9');
  if (scarf) {
    box(c, x - 10, y - 68, 20, 7, scarf);
    box(c, x - 16 * d - 4, y - 64, 8, 20, scarf);
  }
}

export const sceneRink = {
  id: 'rink',
  title: 'The Village Ice Rink',
  subtitle: 'Room 6 · the final freeze',
  seconds: 100,
  diffs: [
    { x: 96, y: 108, r: 38, label: 'the church clock lost a hand' },
    { x: 282, y: 84, r: 36, label: 'one festoon bulb turned blue' },
    { x: 470, y: 120, r: 40, label: 'the big pine lost its snow cap' },
    { x: 150, y: 308, r: 40, label: 'a skater lost her scarf' },
    { x: 330, y: 322, r: 38, label: 'the snowman gained a button' },
    { x: 472, y: 316, r: 40, label: 'the cocoa stall sign flipped its cup' },
    { x: 250, y: 296, r: 38, label: 'a crack appeared in the ice' },
  ],
  paint(c, twin) {
    box(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#1d2b52'], [0.52, '#33507e'], [0.72, '#b8d4ea'], [1, '#e8f2fa']]));
    scatterStars(c, 88, 60, 'rgba(255,255,255,0.85)', 150);
    disc(c, 52, 46, 17, '#f2e6c9');
    disc(c, 45, 40, 14, '#1d2b52');
    // church with clock (minute hand vanishes)
    box(c, 58, 148, 76, 104, '#e8e0d0');
    tri(c, 48, 150, 96, 104, 144, 150, '#7d3b4a');
    box(c, 84, 66, 24, 52, '#e8e0d0');
    tri(c, 80, 68, 96, 34, 112, 68, '#5a2a36');
    line(c, 96, 34, 96, 20, '#f6c453', 3);
    line(c, 89, 27, 103, 27, '#f6c453', 3);
    disc(c, 96, 108, 21, '#f6ead2');
    ring(c, 96, 108, 21, '#4a3220', 3.4);
    line(c, 96, 108, 96, 94, '#33241a', 4);
    if (!twin) line(c, 96, 108, 108, 114, '#33241a', 3.2);
    disc(c, 96, 108, 3.4, '#b8862f');
    rr(c, 84, 196, 24, 56, 11); c.fillStyle = '#4a3220'; c.fill();
    rr(c, 64, 168, 16, 26, 7); c.fillStyle = '#f6c453'; c.fill();
    rr(c, 112, 168, 16, 26, 7); c.fillStyle = '#f6c453'; c.fill();
    glow(c, 72, 181, 30, 'rgba(246,196,83,0.4)');
    glow(c, 120, 181, 30, 'rgba(246,196,83,0.4)');
    // houses row
    const houses = [[168, '#c96f5a'], [238, '#38618c'], [308, '#d9a441']];
    houses.forEach(([hx, col], i) => {
      box(c, hx, 186, 60, 66, col);
      tri(c, hx - 7, 188, hx + 30, 152, hx + 67, 188, '#f0f6fb');
      tri(c, hx - 7, 188, hx + 30, 152, hx + 67, 188, 'rgba(0,0,0,0)');
      rr(c, hx + 22, 216, 17, 36, 3); c.fillStyle = '#33241a'; c.fill();
      rr(c, hx + 7, 198, 14, 16, 3); c.fillStyle = '#ffe6a3'; c.fill();
      rr(c, hx + 40, 198, 14, 16, 3); c.fillStyle = i === 1 ? '#2c3e57' : '#ffe6a3'; c.fill();
      box(c, hx + 42, 158, 11, 22, '#8a5a4a');
      disc(c, hx + 52, 148, 7, 'rgba(240,248,255,0.75)');
      disc(c, hx + 60, 136, 9, 'rgba(240,248,255,0.55)');
    });
    // festoon lights across (one bulb blue)
    c.strokeStyle = 'rgba(16,24,48,0.9)'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(140, 66); c.quadraticCurveTo(300, 122, 452, 62); c.stroke();
    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const x = 140 + 312 * t;
      const y = 66 + 2 * t * (1 - t) * 52 - t * 4 + 8;
      const blue = twin && i === 5;
      glow(c, x, y, 17, blue ? 'rgba(110,180,255,0.65)' : 'rgba(255,226,140,0.55)');
      disc(c, x, y, 5, blue ? '#6eb4ff' : '#ffe28c');
    }
    // big pine (snow cap) + small pines
    pine(c, 470, 252, 1.5, !twin);
    pine(c, 404, 258, 0.95, true);
    pine(c, 532, 262, 0.85, true);
    for (const [bx, by, col] of [[452, 168, '#e2574c'], [486, 190, '#f6c453'], [468, 214, '#7ec3e8']]) {
      disc(c, bx, by, 5.4, col);
    }
    star(c, 470, 96, 10, '#f6c453');
    // snow ground + rink oval
    box(c, 0, 252, W, 168, '#eef5fb');
    c.fillStyle = '#cfe6f5';
    c.beginPath(); c.ellipse(262, 336, 236, 74, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#a8cce4'; c.lineWidth = 4;
    c.beginPath(); c.ellipse(262, 336, 236, 74, 0, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.4;
    for (const [sx, sy, ex, ey] of [[90, 356, 210, 330], [300, 382, 440, 356], [150, 392, 300, 398]]) {
      c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo((sx + ex) / 2, sy - 16, ex, ey); c.stroke();
    }
    // ice crack (twin only)
    if (twin) {
      c.strokeStyle = 'rgba(70,120,165,0.9)'; c.lineWidth = 2.4; c.lineCap = 'round';
      const cx = 250; const cy = 296;
      for (const [dx, dy] of [[-34, -8], [-14, 14], [18, 16], [36, -6], [4, -18]]) {
        line(c, cx, cy, cx + dx, cy + dy, 'rgba(70,120,165,0.9)', 2.4);
      }
      ring(c, cx, cy, 7, 'rgba(70,120,165,0.7)', 2);
    }
    // skaters (scarf vanishes)
    skater(c, 150, 344, '#c2433a', '#38618c', twin ? null : '#f6c453', false);
    skater(c, 238, 372, '#38618c', '#c2433a', '#f2e6c9', true);
    skater(c, 410, 352, '#5b8c5a', '#7d5ba6', '#e8a0b4', false);
    // snowman (extra button)
    disc(c, 330, 352, 27, '#ffffff');
    disc(c, 330, 312, 19, '#ffffff');
    disc(c, 330, 282, 14, '#ffffff');
    disc(c, 325, 279, 2.4, '#241a12'); disc(c, 335, 279, 2.4, '#241a12');
    tri(c, 330, 283, 346, 287, 330, 290, '#e2853d');
    box(c, 312, 262, 36, 7, '#241a12');
    box(c, 318, 238, 24, 26, '#241a12');
    box(c, 318, 256, 24, 7, '#c2433a');
    line(c, 316, 306, 288, 286, '#6b4a2e', 4.4);
    line(c, 344, 306, 372, 290, '#6b4a2e', 4.4);
    const buttons = twin ? [306, 322, 338] : [310, 330];
    for (const by of buttons) disc(c, 330, by, 3.6, '#241a12');
    box(c, 314, 292, 32, 8, '#38618c');
    // cocoa stall (cup on sign flips)
    box(c, 442, 318, 96, 62, '#6b4226');
    tri(c, 434, 320, 490, 282, 546, 320, '#c2433a');
    tri(c, 458, 320, 490, 282, 522, 320, '#f2e6c9');
    rr(c, 452, 330, 76, 34, 6); c.fillStyle = '#f6ead2'; c.fill();
    text(c, 'COCOA', 490, 342, 14, '#7d3b4a');
    if (twin) {
      rr(c, 478, 350, 24, 11, 3); c.fillStyle = '#38618c'; c.fill();
      c.strokeStyle = '#38618c'; c.lineWidth = 3;
      c.beginPath(); c.arc(476, 355, 5, Math.PI / 2, Math.PI * 1.5); c.stroke();
    } else {
      rr(c, 478, 348, 24, 12, 3); c.fillStyle = '#38618c'; c.fill();
      c.strokeStyle = '#38618c'; c.lineWidth = 3;
      c.beginPath(); c.arc(504, 354, 5, -Math.PI / 2, Math.PI / 2); c.stroke();
      c.strokeStyle = 'rgba(150,120,90,0.8)'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(486, 344); c.quadraticCurveTo(482, 338, 487, 333); c.stroke();
    }
    // falling snow
    const rnd = seeded(31);
    for (let i = 0; i < 80; i++) {
      disc(c, rnd() * W, rnd() * H, 1 + rnd() * 2.2, 'rgba(255,255,255,0.75)');
    }
  },
};
