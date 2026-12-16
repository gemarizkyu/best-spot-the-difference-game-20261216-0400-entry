// effects.js — particles, marker rings, hint rings and confetti.

const parts = [];
let confetti = [];
let confettiCtx = null;
let confettiRunning = false;

export function burst(x, y, panel) {
  const cols = ['#ffd166', '#7be0a3', '#8ecae6', '#ff8fab', '#ffffff'];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.24;
    const sp = 1.1 + Math.random() * 2.6;
    parts.push({
      panel, x, y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.7,
      life: 1, decay: 0.013 + Math.random() * 0.012,
      r: 2 + Math.random() * 3.2,
      col: cols[i % cols.length],
    });
  }
}

export function stepParticles() {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.055;
    p.life -= p.decay;
    if (p.life <= 0) parts.splice(i, 1);
  }
}

export function drawParticles(c, panel) {
  for (const p of parts) {
    if (p.panel !== panel) continue;
    c.globalAlpha = Math.max(0, p.life);
    c.fillStyle = p.col;
    c.beginPath();
    c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;
}

export function hasParticles() {
  return parts.length > 0;
}

// A found difference: double ring plus a check badge, drawn on both panels.
export function drawFoundRing(c, x, y, r, pulse) {
  const rr2 = r * (0.82 + 0.1 * pulse);
  c.strokeStyle = 'rgba(20,40,30,0.55)';
  c.lineWidth = 7;
  c.beginPath(); c.arc(x, y, rr2, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#2ee66b';
  c.lineWidth = 4.4;
  c.beginPath(); c.arc(x, y, rr2, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.9)';
  c.lineWidth = 1.8;
  c.beginPath(); c.arc(x, y, rr2 - 4.4, 0, Math.PI * 2); c.stroke();
  const bx = x + rr2 * 0.72;
  const by = y - rr2 * 0.72;
  c.fillStyle = '#17b856';
  c.beginPath(); c.arc(bx, by, 11, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#ffffff';
  c.lineWidth = 2.6;
  c.beginPath(); c.arc(bx, by, 11, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#ffffff';
  c.lineWidth = 3;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(bx - 5, by + 0.5);
  c.lineTo(bx - 1.4, by + 4.4);
  c.lineTo(bx + 5.4, by - 4.4);
  c.stroke();
}

// A hint: a big amber ring that shrinks onto the difference, then fades.
export function drawHintRing(c, x, y, progress) {
  const r = 150 - 104 * progress;
  const alpha = progress < 0.75 ? 0.95 : 0.95 * (1 - (progress - 0.75) / 0.25);
  c.strokeStyle = `rgba(255,176,32,${alpha})`;
  c.lineWidth = 5;
  c.setLineDash([14, 9]);
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  c.setLineDash([]);
  c.strokeStyle = `rgba(255,255,255,${alpha * 0.85})`;
  c.lineWidth = 2;
  c.beginPath(); c.arc(x, y, r - 6, 0, Math.PI * 2); c.stroke();
}

export function drawMissMark(c, x, y, age) {
  const s = 13 + age * 10;
  c.strokeStyle = `rgba(255,70,70,${1 - age})`;
  c.lineWidth = 4.6;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - s, y - s); c.lineTo(x + s, y + s);
  c.moveTo(x + s, y - s); c.lineTo(x - s, y + s);
  c.stroke();
}

export function drawKeyboardCursor(c, x, y, t) {
  const r = 24 + Math.sin(t * 5) * 2.4;
  c.strokeStyle = 'rgba(255,255,255,0.95)';
  c.lineWidth = 3;
  c.setLineDash([7, 6]);
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  c.setLineDash([]);
  c.strokeStyle = '#ffb020';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x - 8, y); c.lineTo(x + 8, y);
  c.moveTo(x, y - 8); c.lineTo(x, y + 8);
  c.stroke();
}

export function launchConfetti(canvas) {
  confettiCtx = canvas.getContext('2d');
  const cols = ['#ffd166', '#7be0a3', '#8ecae6', '#ff8fab', '#c39bff', '#ffffff'];
  confetti = [];
  for (let i = 0; i < 170; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: -30 - Math.random() * canvas.height * 0.55,
      w: 6 + Math.random() * 7,
      h: 9 + Math.random() * 9,
      vy: 2.1 + Math.random() * 2.8,
      vx: -1.1 + Math.random() * 2.2,
      rot: Math.random() * Math.PI,
      vr: -0.09 + Math.random() * 0.18,
      col: cols[i % cols.length],
    });
  }
  if (!confettiRunning) {
    confettiRunning = true;
    requestAnimationFrame(stepConfetti);
  }
}

function stepConfetti() {
  const c = confettiCtx;
  if (!c) { confettiRunning = false; return; }
  c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  let alive = false;
  for (const p of confetti) {
    p.y += p.vy;
    p.x += p.vx + Math.sin(p.y * 0.02) * 0.7;
    p.rot += p.vr;
    if (p.y < c.canvas.height + 30) alive = true;
    c.save();
    c.translate(p.x, p.y);
    c.rotate(p.rot);
    c.fillStyle = p.col;
    c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    c.restore();
  }
  if (alive) requestAnimationFrame(stepConfetti);
  else {
    c.clearRect(0, 0, c.canvas.width, c.canvas.height);
    confettiRunning = false;
  }
}
