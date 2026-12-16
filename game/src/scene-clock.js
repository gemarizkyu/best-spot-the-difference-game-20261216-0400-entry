// scene-clock.js — Room 1: The Clockmaker's Workshop (gentle opener).
import { W, H, rr, disc, ring, box, tri, line, grad, star, text, glow } from './paint.js';

function gear(c, x, y, r, teeth, fill, hole) {
  c.fillStyle = fill;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.fillRect(r * 0.82, -r * 0.13, r * 0.34, r * 0.26);
    c.restore();
  }
  disc(c, x, y, r, fill);
  disc(c, x, y, r * 0.42, hole);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    disc(c, x + Math.cos(a) * r * 0.68, y + Math.sin(a) * r * 0.68, r * 0.13, hole);
  }
}

function clockFace(c, x, y, r, hourA, minA) {
  disc(c, x, y, r + 7, '#6b4226');
  disc(c, x, y, r, '#f6ead2');
  ring(c, x, y, r, '#8a5a33', 3);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    line(c, x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82,
      x + Math.cos(a) * r * (big ? 0.68 : 0.76), y + Math.sin(a) * r * (big ? 0.68 : 0.76),
      '#4a3220', big ? 4 : 2);
  }
  line(c, x, y, x + Math.cos(hourA) * r * 0.52, y + Math.sin(hourA) * r * 0.52, '#33241a', 6);
  line(c, x, y, x + Math.cos(minA) * r * 0.78, y + Math.sin(minA) * r * 0.78, '#33241a', 4);
  disc(c, x, y, 5, '#b8862f');
}

export const sceneClock = {
  id: 'clock',
  title: "The Clockmaker's Workshop",
  subtitle: 'Room 1 · warm-up hunt',
  seconds: 150,
  diffs: [
    { x: 438, y: 92, r: 44, label: 'the wall clock tells a different time' },
    { x: 128, y: 118, r: 34, label: 'the cuckoo has flown its door' },
    { x: 280, y: 52, r: 40, label: 'the shop sign changed its word' },
    { x: 96, y: 268, r: 36, label: 'a hanging weight is missing' },
    { x: 322, y: 330, r: 42, label: 'the bench gear turned teal' },
    { x: 478, y: 352, r: 38, label: 'the workshop cat opened its eyes' },
    { x: 508, y: 196, r: 34, label: 'the window moon became a sun' },
  ],
  paint(c, twin) {
    box(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#274b4a'], [0.72, '#1d3a3c'], [1, '#152a2e']]));
    for (let y = 24; y < 320; y += 34) line(c, 0, y, W, y, 'rgba(255,255,255,0.045)', 2);
    box(c, 0, 332, W, 88, '#5a3d24');
    for (let x = 8; x < W; x += 72) line(c, x, 332, x - 18, 420, 'rgba(0,0,0,0.22)', 3);
    line(c, 0, 332, W, 332, '#7a5636', 4);
    // sign
    rr(c, 196, 28, 168, 48, 10); c.fillStyle = '#3d2a18'; c.fill();
    rr(c, 202, 34, 156, 36, 7); c.fillStyle = '#e8cf9e'; c.fill();
    text(c, twin ? 'TOCK & SONS' : 'TICK & SONS', 280, 53, 21, '#4a3220');
    // cuckoo clock, left
    tri(c, 70, 92, 128, 48, 186, 92, '#6b4226');
    rr(c, 82, 90, 92, 104, 6); c.fillStyle = '#8a5a33'; c.fill();
    rr(c, 104, 100, 48, 40, 18); c.fillStyle = '#2c1d10'; c.fill();
    if (!twin) {
      disc(c, 128, 122, 13, '#e2574c');
      disc(c, 128, 108, 9, '#f2a65a');
      tri(c, 136, 108, 148, 112, 136, 116, '#f6c453');
      disc(c, 131, 106, 2.4, '#241a12');
      tri(c, 116, 130, 104, 146, 126, 138, '#c2433a');
    }
    clockFace(c, 128, 168, 21, -2.2, -0.5);
    // hanging weights under cuckoo (3 vs 2)
    const weights = twin ? [76, 116] : [76, 96, 116];
    for (const wx of [76, 96, 116]) line(c, wx, 194, wx, 246, '#c9a86a', 2);
    for (const wx of weights) {
      rr(c, wx - 8, 246, 16, 42, 7); c.fillStyle = '#b8862f'; c.fill();
      disc(c, wx, 246, 5, '#8a6420');
    }
    disc(c, 150, 252, 13, '#d9b45c');
    line(c, 128, 194, 150, 240, '#c9a86a', 2);
    // shelf with jars and books, centre-left
    box(c, 196, 196, 150, 8, '#6b4226');
    const jarCols = ['#7fb5a8', '#e2a13d', '#c96f5a', '#8fa8c8'];
    jarCols.forEach((col, i) => {
      const jx = 208 + i * 34;
      rr(c, jx, 160, 24, 36, 5); c.fillStyle = col; c.fill();
      box(c, jx + 3, 152, 18, 9, '#4a3220');
      disc(c, jx + 12, 180, 6, 'rgba(255,255,255,0.35)');
    });
    box(c, 196, 268, 150, 8, '#6b4226');
    const bookCols = ['#a63d40', '#38618c', '#5b8c5a', '#d9a441', '#7d5ba6', '#c96f5a', '#4a7d7a'];
    bookCols.forEach((col, i) => {
      const bh = 40 + (i % 3) * 7;
      box(c, 204 + i * 19, 268 - bh, 15, bh, col);
      box(c, 204 + i * 19, 268 - bh + 6, 15, 3, 'rgba(255,255,255,0.4)');
    });
    // big wall clock (time differs)
    if (twin) clockFace(c, 438, 92, 40, 2.4, 1.1);
    else clockFace(c, 438, 92, 40, -2.35, -0.85);
    // window with moon / sun
    rr(c, 472, 158, 72, 84, 8); c.fillStyle = '#12283e'; c.fill();
    ring(c, 508, 196, 40, '#6b4226', 1);
    c.strokeStyle = '#6b4226'; c.lineWidth = 6; rr(c, 472, 158, 72, 84, 8); c.stroke();
    line(c, 508, 158, 508, 242, '#6b4226', 4);
    if (twin) {
      glow(c, 508, 196, 44, 'rgba(246,196,83,0.45)');
      disc(c, 508, 196, 17, '#f6c453');
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        line(c, 508 + Math.cos(a) * 21, 196 + Math.sin(a) * 21,
          508 + Math.cos(a) * 28, 196 + Math.sin(a) * 28, '#f6c453', 3);
      }
    } else {
      disc(c, 514, 190, 16, '#f2e6c9');
      disc(c, 506, 184, 14, '#12283e');
      star(c, 488, 222, 5, '#f2e6c9');
      star(c, 528, 222, 4, '#f2e6c9');
    }
    // work bench
    box(c, 196, 316, 252, 16, '#7a5636');
    box(c, 210, 332, 14, 62, '#5a3d24');
    box(c, 420, 332, 14, 62, '#5a3d24');
    gear(c, 252, 300, 24, 9, '#c9a86a', '#3a2a18');
    gear(c, 322, 330, 34, 11, twin ? '#2e8f86' : '#b8862f', '#2c2013');
    gear(c, 388, 302, 19, 8, '#a87f45', '#3a2a18');
    // tools + lamp on bench
    line(c, 214, 312, 238, 292, '#c8ccd2', 5);
    disc(c, 212, 314, 6, '#8a5a33');
    line(c, 404, 314, 424, 294, '#c8ccd2', 4);
    glow(c, 452, 282, 58, 'rgba(246,196,83,0.35)');
    tri(c, 434, 288, 452, 258, 470, 288, '#e2a13d');
    disc(c, 452, 290, 7, '#ffe6a3');
    line(c, 452, 290, 452, 316, '#4a3220', 4);
    // cat asleep on a rug (eyes open in twin)
    c.fillStyle = '#7d3b4a';
    c.beginPath(); c.ellipse(478, 392, 66, 17, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e8e0d0';
    c.beginPath(); c.ellipse(478, 368, 44, 24, 0, 0, Math.PI * 2); c.fill();
    disc(c, 442, 356, 19, '#e8e0d0');
    tri(c, 428, 344, 432, 328, 442, 342, '#e8e0d0');
    tri(c, 448, 340, 458, 328, 460, 346, '#e8e0d0');
    tri(c, 432, 341, 434, 333, 440, 340, '#e2a0a8');
    if (twin) {
      disc(c, 436, 355, 3.4, '#2e5e4e');
      disc(c, 450, 355, 3.4, '#2e5e4e');
      disc(c, 443, 362, 2.6, '#c96f7a');
    } else {
      line(c, 431, 355, 441, 355, '#6b5a4a', 2.4);
      line(c, 446, 355, 456, 355, '#6b5a4a', 2.4);
      disc(c, 443, 362, 2.6, '#c96f7a');
      text(c, 'z', 420, 330, 17, 'rgba(240,230,210,0.85)');
      text(c, 'z', 408, 314, 13, 'rgba(240,230,210,0.6)');
    }
    c.strokeStyle = '#d8cbb2'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.arc(508, 362, 20, 0.4, 2.4); c.stroke();
    // stool + scattered screws
    disc(c, 120, 356, 34, '#6b4226');
    line(c, 100, 366, 92, 402, '#4a3220', 6);
    line(c, 140, 366, 148, 402, '#4a3220', 6);
    gear(c, 120, 348, 15, 8, '#c9a86a', '#5a3d24');
    c.fillStyle = 'rgba(125,59,74,0.55)';
    c.beginPath(); c.ellipse(310, 404, 130, 13, 0, 0, Math.PI * 2); c.fill();
    disc(c, 176, 398, 4, '#c8ccd2'); disc(c, 196, 406, 3, '#c8ccd2');
    disc(c, 66, 404, 3.4, '#c8ccd2');
  },
};
