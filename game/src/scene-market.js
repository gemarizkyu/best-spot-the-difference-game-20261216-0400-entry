// scene-market.js — Room 5: The Lantern Night Market.
import { W, H, rr, disc, ring, box, tri, line, grad, star, text, glow, scatterStars } from './paint.js';

function lantern(c, x, y, r, col, glyph) {
  glow(c, x, y, r * 2.1, 'rgba(246,180,83,0.30)');
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, r * 0.82, r, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 1.8;
  for (const f of [-0.55, -0.28, 0, 0.28, 0.55]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(f) * r * 1.5 + 2, r, 0, 0, Math.PI * 2); c.stroke();
  }
  box(c, x - r * 0.42, y - r - 5, r * 0.84, 7, '#8a2f2a');
  box(c, x - r * 0.42, y + r - 2, r * 0.84, 7, '#8a2f2a');
  line(c, x, y + r + 5, x, y + r + 20, '#e2a13d', 3);
  if (glyph) text(c, glyph, x, y + 1, r * 0.95, 'rgba(255,244,214,0.92)');
}

function stall(c, x, y, w, awnCols, goods) {
  box(c, x, y, w, 92, '#4a2e20');
  box(c, x - 6, y + 44, w + 12, 12, '#6b4226');
  for (let i = 0; i < awnCols.length; i++) {
    const sw = (w + 24) / awnCols.length;
    tri(c, x - 12 + i * sw, y - 34, x - 12 + (i + 1) * sw, y - 34, x - 12 + (i + 0.5) * sw, y + 6, awnCols[i]);
    disc(c, x - 12 + (i + 0.5) * sw, y + 6, sw * 0.32, awnCols[i]);
  }
  line(c, x + 4, y - 30, x + 4, y + 44, '#33241a', 5);
  line(c, x + w - 4, y - 30, x + w - 4, y + 44, '#33241a', 5);
  goods(c, x, y, w);
}

export const sceneMarket = {
  id: 'market',
  title: 'The Lantern Night Market',
  subtitle: 'Room 5 · busy, bright, sneaky',
  seconds: 110,
  diffs: [
    { x: 280, y: 78, r: 40, label: 'the centre lantern changed its glyph' },
    { x: 92, y: 150, r: 36, label: 'a lantern went dark' },
    { x: 468, y: 150, r: 36, label: 'the string lights lost a bulb' },
    { x: 128, y: 300, r: 40, label: 'one dumpling steamer stack shrank' },
    { x: 300, y: 288, r: 38, label: 'the mask stall swapped a face' },
    { x: 462, y: 306, r: 40, label: 'the goldfish bowl gained a fish' },
    { x: 210, y: 384, r: 36, label: 'the cat statue raised the other paw' },
  ],
  paint(c, twin) {
    box(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#191233'], [0.62, '#2a1a47'], [1, '#1c1233']]));
    scatterStars(c, 515, 70, 'rgba(255,244,214,0.8)', 190);
    disc(c, 516, 44, 19, '#f2e6c9');
    disc(c, 508, 38, 16, '#191233');
    // rooftops silhouette
    c.fillStyle = '#120b26';
    c.beginPath();
    c.moveTo(0, 232); c.lineTo(70, 196); c.lineTo(150, 232); c.lineTo(230, 202);
    c.lineTo(330, 232); c.lineTo(420, 198); c.lineTo(560, 232); c.lineTo(560, 420);
    c.lineTo(0, 420); c.closePath(); c.fill();
    // lantern strings
    c.strokeStyle = 'rgba(20,12,40,0.9)'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(0, 44); c.quadraticCurveTo(280, 116, 560, 40); c.stroke();
    c.beginPath(); c.moveTo(0, 128); c.quadraticCurveTo(280, 186, 560, 124); c.stroke();
    const row1 = [
      [64, 66, '#c2433a', '福'], [152, 84, '#e2853d', '喜'],
      [280, 92, '#c2433a', twin ? '月' : '日'],
      [404, 82, '#e2a13d', '春'], [492, 62, '#c2433a', '福'],
    ];
    for (const [x, y, col, g] of row1) { line(c, x, y - 34, x, y - 22, '#120b26', 2.4); lantern(c, x, y, 25, col, g); }
    // second row; left lantern dark in twin
    const row2 = [[92, 156], [196, 172], [364, 170], [468, 154]];
    row2.forEach(([x, y], i) => {
      line(c, x, y - 26, x, y - 16, '#120b26', 2.2);
      if (twin && i === 0) lantern(c, x, y, 19, '#4a3a52', '');
      else lantern(c, x, y, 19, i % 2 ? '#e2a13d' : '#c96f4a', '');
    });
    // string bulbs right (one missing in twin)
    for (let i = 0; i < 7; i++) {
      if (twin && i === 4) continue;
      const x = 404 + i * 22;
      const y = 196 + Math.sin(i * 0.9) * 7;
      glow(c, x, y, 15, 'rgba(255,226,140,0.5)');
      disc(c, x, y, 4.4, '#ffe28c');
    }
    // left stall: dumpling steamers (stack height)
    stall(c, 44, 252, 168, ['#c2433a', '#f2e6c9', '#c2433a', '#f2e6c9', '#c2433a'], (cc, x, y) => {
      const stacks = twin ? [3, 2, 4] : [3, 4, 4];
      stacks.forEach((n, si) => {
        const sx = x + 26 + si * 52;
        for (let i = 0; i < n; i++) {
          rr(cc, sx - 21, y + 38 - i * 15, 42, 14, 6);
          cc.fillStyle = i === n - 1 ? '#d9b45c' : '#c9a86a'; cc.fill();
          line(cc, sx - 21, y + 45 - i * 15, sx + 21, y + 45 - i * 15, 'rgba(0,0,0,0.18)', 2);
        }
        cc.strokeStyle = 'rgba(240,246,255,0.75)'; cc.lineWidth = 3; cc.lineCap = 'round';
        cc.beginPath(); cc.moveTo(sx - 6, y + 26 - n * 15);
        cc.quadraticCurveTo(sx - 12, y + 12 - n * 15, sx - 4, y - n * 15); cc.stroke();
      });
      text(cc, 'DUMPLINGS', x + 84, y + 76, 14, '#f2e6c9');
    });
    // centre stall: masks (one face swaps)
    stall(c, 232, 242, 140, ['#38618c', '#f2e6c9', '#38618c', '#f2e6c9'], (cc, x, y) => {
      const faces = twin ? ['happy', 'fox', 'sad'] : ['happy', 'cat', 'sad'];
      faces.forEach((kind, i) => {
        const mx = x + 28 + i * 44;
        const my = y + 26;
        if (kind === 'fox') {
          tri(cc, mx - 15, my - 8, mx - 18, my - 30, mx - 2, my - 16, '#e2853d');
          tri(cc, mx + 15, my - 8, mx + 18, my - 30, mx + 2, my - 16, '#e2853d');
          cc.fillStyle = '#e2853d';
          cc.beginPath(); cc.ellipse(mx, my, 17, 20, 0, 0, Math.PI * 2); cc.fill();
          tri(cc, mx - 10, my + 8, mx + 10, my + 8, mx, my + 22, '#f2e6c9');
          disc(cc, mx - 7, my - 4, 2.8, '#241a12'); disc(cc, mx + 7, my - 4, 2.8, '#241a12');
          disc(cc, mx, my + 14, 3, '#241a12');
        } else if (kind === 'cat') {
          tri(cc, mx - 14, my - 10, mx - 16, my - 28, mx - 2, my - 17, '#f2e6c9');
          tri(cc, mx + 14, my - 10, mx + 16, my - 28, mx + 2, my - 17, '#f2e6c9');
          disc(cc, mx, my, 18, '#f2e6c9');
          disc(cc, mx - 7, my - 3, 2.8, '#241a12'); disc(cc, mx + 7, my - 3, 2.8, '#241a12');
          tri(cc, mx - 3, my + 4, mx + 3, my + 4, mx, my + 8, '#c96f7a');
          line(cc, mx - 16, my + 5, mx - 7, my + 6, '#8a7a5a', 1.8);
          line(cc, mx + 16, my + 5, mx + 7, my + 6, '#8a7a5a', 1.8);
        } else {
          disc(cc, mx, my, 18, kind === 'happy' ? '#f6c453' : '#a8c8e8');
          disc(cc, mx - 7, my - 4, 2.8, '#241a12'); disc(cc, mx + 7, my - 4, 2.8, '#241a12');
          cc.strokeStyle = '#241a12'; cc.lineWidth = 2.6; cc.lineCap = 'round';
          cc.beginPath();
          if (kind === 'happy') cc.arc(mx, my + 3, 8, 0.25, Math.PI - 0.25);
          else cc.arc(mx, my + 15, 8, Math.PI + 0.4, -0.4);
          cc.stroke();
        }
      });
      text(cc, 'MASKS', x + 70, y + 76, 14, '#f2e6c9');
    });
    // right stall: goldfish bowls (extra fish)
    stall(c, 392, 252, 140, ['#5b8c5a', '#f2e6c9', '#5b8c5a', '#f2e6c9'], (cc, x, y) => {
      const bowls = [[x + 38, y + 30], [x + 100, y + 30]];
      bowls.forEach(([bx, by], bi) => {
        cc.fillStyle = 'rgba(150,205,235,0.5)';
        cc.beginPath(); cc.ellipse(bx, by, 27, 21, 0, 0, Math.PI * 2); cc.fill();
        cc.strokeStyle = 'rgba(220,242,255,0.85)'; cc.lineWidth = 2.6;
        cc.beginPath(); cc.ellipse(bx, by, 27, 21, 0, 0, Math.PI * 2); cc.stroke();
        const fish = bi === 1 && twin ? 3 : 2;
        const spots = [[-9, 2], [9, -5], [2, 9]];
        for (let f = 0; f < fish; f++) {
          const [fx, fy] = spots[f];
          cc.fillStyle = f % 2 ? '#f2e6c9' : '#e2574c';
          cc.beginPath(); cc.ellipse(bx + fx, by + fy, 8, 4.6, 0, 0, Math.PI * 2); cc.fill();
          tri(cc, bx + fx + 7, by + fy, bx + fx + 14, by + fy - 5, bx + fx + 14, by + fy + 5, f % 2 ? '#f2e6c9' : '#e2574c');
          disc(cc, bx + fx - 5, by + fy - 1, 1.6, '#241a12');
        }
      });
      text(cc, 'GOLDFISH', x + 70, y + 76, 14, '#f2e6c9');
    });
    // ground + lucky cat statue (raised paw swaps)
    box(c, 0, 386, W, 34, '#170f2e');
    for (let x = 12; x < W; x += 46) {
      c.fillStyle = 'rgba(255,226,140,0.10)';
      c.beginPath(); c.ellipse(x, 402, 17, 5, 0, 0, Math.PI * 2); c.fill();
    }
    rr(c, 178, 398, 64, 14, 4); c.fillStyle = '#8a2f2a'; c.fill();
    c.fillStyle = '#f2e6c9';
    c.beginPath(); c.ellipse(210, 376, 24, 25, 0, 0, Math.PI * 2); c.fill();
    disc(c, 210, 344, 18, '#f2e6c9');
    tri(c, 196, 334, 198, 318, 207, 330, '#f2e6c9');
    tri(c, 224, 334, 222, 318, 213, 330, '#f2e6c9');
    disc(c, 203, 342, 2.8, '#241a12'); disc(c, 217, 342, 2.8, '#241a12');
    disc(c, 210, 349, 2.6, '#c96f7a');
    ring(c, 210, 358, 9, '#c2433a', 4);
    disc(c, 210, 368, 6, '#f6c453');
    c.strokeStyle = '#f2e6c9'; c.lineWidth = 11; c.lineCap = 'round';
    c.beginPath();
    if (twin) { c.moveTo(230, 368); c.lineTo(244, 338); }
    else { c.moveTo(190, 368); c.lineTo(176, 338); }
    c.stroke();
    disc(c, twin ? 245 : 175, 334, 8, '#f2e6c9');
    // crates + stools
    box(c, 56, 372, 40, 30, '#6b4226'); line(c, 56, 372, 96, 402, '#4a2e20', 3);
    line(c, 96, 372, 56, 402, '#4a2e20', 3);
    for (const gx of [128, 268, 392, 516]) {
      glow(c, gx, 404, 20, 'rgba(246,180,83,0.35)');
      disc(c, gx, 404, 6, '#ffb020');
    }
    disc(c, 330, 388, 17, '#8a2f2a'); box(c, 322, 398, 16, 14, '#5a1f1c');
    disc(c, 448, 390, 15, '#38618c'); box(c, 441, 399, 14, 13, '#26425e');
  },
};
