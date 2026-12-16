// main.js — Double Take game flow: rooms, timer, scoring, lens, keyboard.
import { SCENES } from './scenes.js';
import { W, H, vignette } from './paint.js';
import {
  burst, stepParticles, drawParticles, hasParticles,
  drawFoundRing, drawHintRing, drawMissMark, drawKeyboardCursor, launchConfetti,
} from './effects.js';
import { chimeFind, thudMiss, tickWarn, fanfare, unlockNote, hintNote, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [
  { base: $('canvas-left'), over: $('overlay-left'), fig: $('panel-left') },
  { base: $('canvas-right'), over: $('overlay-right'), fig: $('panel-right') },
];
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const store = {
  load() {
    try { return JSON.parse(localStorage.getItem('double-take') || '{}'); }
    catch { return {}; }
  },
  save(data) {
    try { localStorage.setItem('double-take', JSON.stringify(data)); } catch { /* private mode */ }
  },
};
const progress = store.load();
progress.unlocked = Math.max(1, progress.unlocked || 1);
progress.stars = progress.stars || {};
progress.best = progress.best || {};

const game = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  hints: 3,
  timeLeft: 0,
  timeTotal: 0,
  playing: false,
  paused: false,
  lens: false,
  hintAnim: null,
  misses: [],
  cursor: { panel: 0, x: W / 2, y: H / 2, visible: false },
  pointer: null,
  lastTickSecond: -1,
  startedAt: 0,
};

function scene() { return SCENES[game.sceneIndex]; }

function paintPanels() {
  const s = scene();
  panels.forEach((p, i) => {
    const c = p.base.getContext('2d');
    c.clearRect(0, 0, W, H);
    s.paint(c, i === 1);
    vignette(c);
  });
}

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.ceil(sec % 60);
  return `${m}:${String(s === 60 ? 0 : s).padStart(2, '0')}`;
}

function refreshHud() {
  const remain = scene().diffs.length - game.found.size;
  $('remain-num').textContent = String(remain);
  $('remain-label').textContent = remain === 1 ? 'difference remains' : 'differences remain';
  $('score').textContent = String(game.score);
  $('streak').textContent = `×${1 + Math.min(game.streak, 4)}`;
  $('clock').textContent = fmtTime(Math.max(0, game.timeLeft));
  $('clock').classList.toggle('low', game.timeLeft <= 30 && game.playing);
  const fill = $('timer-fill');
  fill.style.width = `${Math.max(0, (game.timeLeft / game.timeTotal) * 100)}%`;
  fill.classList.toggle('low', game.timeLeft <= 30);
  $('btn-hint').textContent = `Hint · ${game.hints}`;
  $('btn-hint').disabled = game.hints <= 0 || !game.playing;
  const pips = $('pips');
  pips.innerHTML = '';
  scene().diffs.forEach((_, i) => {
    const pip = document.createElement('i');
    if (game.found.has(i)) pip.className = 'found';
    pips.appendChild(pip);
  });
}

function say(text, kind) {
  const el = $('message');
  el.textContent = text;
  el.className = kind || '';
}

function startRoom(index, keepScore) {
  game.sceneIndex = index;
  game.found = new Set();
  game.streak = 0;
  game.hints = 3;
  game.timeTotal = scene().seconds;
  game.timeLeft = scene().seconds;
  game.playing = true;
  game.paused = false;
  game.hintAnim = null;
  game.misses = [];
  game.lastTickSecond = -1;
  game.startedAt = performance.now();
  if (!keepScore) game.score = 0;
  $('room-line').textContent = `${scene().title} — ${scene().subtitle}`;
  $('btn-pause').textContent = 'Pause';
  hideVeil();
  paintPanels();
  refreshHud();
  say(`Find all ${scene().diffs.length} differences in ${scene().title}. Click either picture.`);
}

function markFound(i, panelIndex, x, y) {
  game.found.add(i);
  game.streak += 1;
  const mult = 1 + Math.min(game.streak - 1, 4);
  const gained = 100 * mult + Math.ceil(game.timeLeft / 10);
  game.score += gained;
  chimeFind(game.streak);
  burst(scene().diffs[i].x, scene().diffs[i].y, 0);
  burst(scene().diffs[i].x, scene().diffs[i].y, 1);
  const remain = scene().diffs.length - game.found.size;
  if (remain > 0) {
    say(`Found it — ${scene().diffs[i].label}. +${gained} · ${remain} to go.`, 'good');
  }
  refreshHud();
  if (remain === 0) finishRoom(true);
}

function markMiss(panelIndex, x, y) {
  game.streak = 0;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.misses.push({ panel: panelIndex, x, y, at: performance.now() });
  thudMiss();
  const fig = panels[panelIndex].fig;
  fig.classList.remove('shake');
  void fig.offsetWidth;
  fig.classList.add('shake');
  say('Not there — the twins agree at that spot. −5 seconds, streak reset.', 'bad');
  refreshHud();
  if (game.timeLeft <= 0) finishRoom(false);
}

function guess(panelIndex, x, y) {
  if (!game.playing || game.paused) return;
  const diffs = scene().diffs;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (game.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + 14 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) markFound(best, panelIndex, x, y);
  else markMiss(panelIndex, x, y);
}

function useHint() {
  if (!game.playing || game.paused || game.hints <= 0) return;
  const remaining = scene().diffs
    .map((d, i) => i)
    .filter((i) => !game.found.has(i));
  if (!remaining.length) return;
  game.hints -= 1;
  game.score = Math.max(0, game.score - 50);
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  game.hintAnim = { index: pick, started: performance.now() };
  hintNote();
  say('The amber ring is closing on a difference… (−50)', '');
  refreshHud();
}

function starsFor(timeLeft, total, hintsUsed) {
  if (timeLeft > total * 0.45 && hintsUsed === 0) return 3;
  if (timeLeft > total * 0.2) return 2;
  return 1;
}

function finishRoom(won) {
  game.playing = false;
  const s = scene();
  if (won) {
    const bonus = Math.ceil(game.timeLeft) * 5;
    game.score += bonus;
    const stars = starsFor(game.timeLeft, game.timeTotal, 3 - game.hints);
    progress.stars[s.id] = Math.max(progress.stars[s.id] || 0, stars);
    progress.best[s.id] = Math.max(progress.best[s.id] || 0, game.score);
    const wasLocked = game.sceneIndex + 1 >= progress.unlocked && game.sceneIndex + 1 < SCENES.length;
    progress.unlocked = Math.max(progress.unlocked, Math.min(SCENES.length, game.sceneIndex + 2));
    store.save(progress);
    fanfare();
    if (wasLocked) setTimeout(unlockNote, 650);
    launchConfetti($('confetti'));
    refreshHud();
    const last = game.sceneIndex === SCENES.length - 1;
    showVeil(`
      <h2>${last ? 'Every room, doubled and done!' : 'Room cleared!'}</h2>
      <div class="stars">${'★'.repeat(stars)}<span class="dim">${'★'.repeat(3 - stars)}</span></div>
      <p>All ${s.diffs.length} differences found in <b>${s.title}</b> with
      ${fmtTime(game.timeLeft)} to spare. Time bonus +${bonus} · score <b>${game.score}</b>.</p>
      <div class="veil-row">
        ${last ? '' : '<button class="veil-btn primary" id="veil-next" type="button">Next room →</button>'}
        <button class="veil-btn" id="veil-replay" type="button">Replay room</button>
        <button class="veil-btn" id="veil-rooms" type="button">All rooms</button>
      </div>`);
    wireVeilButtons();
    say(`Room cleared — ${stars} star${stars > 1 ? 's' : ''}. Score ${game.score}.`, 'good');
  } else {
    thudMiss();
    refreshHud();
    showVeil(`
      <h2>Time's up in ${s.title}</h2>
      <p>The amber rings show the ${s.diffs.length - game.found.size} difference(s)
      still hiding. Study them, then hunt again — the twins never move.</p>
      <div class="veil-row">
        <button class="veil-btn primary" id="veil-replay" type="button">Try again</button>
        <button class="veil-btn" id="veil-rooms" type="button">All rooms</button>
      </div>`);
    wireVeilButtons();
    say('Time up — amber rings reveal what was hiding.', 'bad');
  }
}

function showVeil(html) {
  $('veil-card').innerHTML = html;
  $('veil').hidden = false;
}

function hideVeil() {
  $('veil').hidden = true;
}

function wireVeilButtons() {
  const next = $('veil-next');
  if (next) next.addEventListener('click', () => startRoom(game.sceneIndex + 1, true));
  const replay = $('veil-replay');
  if (replay) replay.addEventListener('click', () => startRoom(game.sceneIndex, false));
  const rooms = $('veil-rooms');
  if (rooms) rooms.addEventListener('click', showRooms);
}

function showRooms() {
  game.playing = false;
  const cards = SCENES.map((s, i) => {
    const locked = i >= progress.unlocked;
    const stars = progress.stars[s.id] || 0;
    return `<button class="room-card" type="button" data-room="${i}" ${locked ? 'disabled' : ''}>
      <b>${locked ? '🔒 ' : ''}${s.title}</b>
      <span>${s.subtitle} · ${s.diffs.length} differences · ${fmtTime(s.seconds)}</span>
      <div class="card-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    </button>`;
  }).join('');
  showVeil(`
    <h2>The Twinlight Rooms</h2>
    <p>Six rooms, each painted twice — with seven quiet lies in the twin.
    Find them all before the light runs out. Misses cost 5 seconds,
    streaks multiply your score, and the lens (L) magnifies either picture.</p>
    <div class="room-grid">${cards}</div>`);
  document.querySelectorAll('[data-room]').forEach((btn) => {
    btn.addEventListener('click', () => startRoom(Number(btn.dataset.room), false));
  });
}

function togglePause() {
  if (!game.playing) return;
  game.paused = !game.paused;
  $('btn-pause').textContent = game.paused ? 'Resume' : 'Pause';
  if (game.paused) {
    showVeil(`<h2>Paused</h2><p>The twins wait, perfectly still.</p>
      <div class="veil-row"><button class="veil-btn primary" id="veil-resume" type="button">Resume</button>
      <button class="veil-btn" id="veil-rooms" type="button">All rooms</button></div>`);
    $('veil-resume').addEventListener('click', togglePause);
    $('veil-rooms').addEventListener('click', showRooms);
  } else {
    hideVeil();
  }
}

function panelPoint(event, panelIndex) {
  const rect = panels[panelIndex].over.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

panels.forEach((p, i) => {
  p.over.addEventListener('pointerdown', (event) => {
    const pt = panelPoint(event, i);
    game.cursor = { panel: i, x: pt.x, y: pt.y, visible: false };
    guess(i, pt.x, pt.y);
  });
  p.over.addEventListener('pointermove', (event) => {
    const pt = panelPoint(event, i);
    game.pointer = { panel: i, x: pt.x, y: pt.y };
  });
  p.over.addEventListener('pointerleave', () => { game.pointer = null; });
});

$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', togglePause);
$('btn-rooms').addEventListener('click', showRooms);
$('btn-lens').addEventListener('click', () => {
  game.lens = !game.lens;
  $('btn-lens').setAttribute('aria-pressed', String(game.lens));
  say(game.lens ? 'Lens on — hover either picture to magnify it.' : 'Lens off.', '');
});
$('btn-mute').addEventListener('click', () => {
  const now = setMuted(!isMuted());
  $('btn-mute').setAttribute('aria-pressed', String(now));
  $('btn-mute').textContent = now ? 'Muted' : 'Sound';
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'm') $('btn-mute').click();
  else if (key === 'l') $('btn-lens').click();
  else if (key === 'tab') {
    event.preventDefault();
    game.cursor.panel = 1 - game.cursor.panel;
    game.cursor.visible = true;
  } else if (key.startsWith('arrow')) {
    event.preventDefault();
    const step = event.shiftKey ? 26 : 11;
    if (key === 'arrowleft') game.cursor.x -= step;
    if (key === 'arrowright') game.cursor.x += step;
    if (key === 'arrowup') game.cursor.y -= step;
    if (key === 'arrowdown') game.cursor.y += step;
    game.cursor.x = Math.max(8, Math.min(W - 8, game.cursor.x));
    game.cursor.y = Math.max(8, Math.min(H - 8, game.cursor.y));
    game.cursor.visible = true;
  } else if (key === 'enter' || key === ' ') {
    if (game.cursor.visible) {
      event.preventDefault();
      guess(game.cursor.panel, game.cursor.x, game.cursor.y);
    }
  }
});

function drawLens(c, panelIndex) {
  if (!game.lens || !game.pointer || game.pointer.panel !== panelIndex) return;
  const { x, y } = game.pointer;
  const R = 74;
  const zoom = 2.1;
  const src = panels[panelIndex].base;
  c.save();
  c.beginPath();
  c.arc(x, y, R, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = '#101828';
  c.fillRect(x - R, y - R, R * 2, R * 2);
  c.drawImage(src, x - R / zoom, y - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
    x - R, y - R, R * 2, R * 2);
  c.restore();
  c.strokeStyle = '#c9a86a';
  c.lineWidth = 5;
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.85)';
  c.lineWidth = 1.8;
  c.beginPath(); c.arc(x, y, R - 5, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#8a6238';
  c.lineWidth = 11;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x + R * 0.72, y + R * 0.72);
  c.lineTo(x + R * 1.18, y + R * 1.18);
  c.stroke();
}

function drawOverlays(now) {
  panels.forEach((p, i) => {
    const c = p.over.getContext('2d');
    c.clearRect(0, 0, W, H);
    const pulse = 0.5 + 0.5 * Math.sin(now / 260);
    scene().diffs.forEach((d, di) => {
      if (game.found.has(di)) drawFoundRing(c, d.x, d.y, d.r, pulse);
      else if (!game.playing && game.timeLeft <= 0 && !$('veil').hidden && shot !== 'rooms') {
        drawHintRing(c, d.x, d.y, 0.92);
      }
    });
    if (game.hintAnim) {
      const progress2 = (now - game.hintAnim.started) / 1900;
      if (progress2 >= 1) game.hintAnim = null;
      else {
        const d = scene().diffs[game.hintAnim.index];
        drawHintRing(c, d.x, d.y, progress2);
      }
    }
    game.misses = game.misses.filter((m) => now - m.at < 650);
    for (const m of game.misses) {
      if (m.panel === i) drawMissMark(c, m.x, m.y, (now - m.at) / 650);
    }
    drawParticles(c, i);
    if (game.cursor.visible && game.cursor.panel === i && game.playing) {
      drawKeyboardCursor(c, game.cursor.x, game.cursor.y, now / 1000);
    }
    drawLens(c, i);
  });
}

let lastFrame = performance.now();
function loop(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (game.playing && !game.paused && !shot) {
    game.timeLeft -= dt;
    const whole = Math.ceil(game.timeLeft);
    if (whole !== game.lastTickSecond) {
      game.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) tickWarn();
      refreshHud();
    }
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      refreshHud();
      finishRoom(false);
    }
  }
  if (hasParticles()) stepParticles();
  drawOverlays(now);
  requestAnimationFrame(loop);
}

// Screenshot staging: deterministic mid-hunt frames for the dossier.
function stageShot() {
  if (shot === 'cover') {
    startRoom(4, false);
    [0, 2, 5].forEach((i) => game.found.add(i));
    game.score = 1450; game.streak = 3; game.timeLeft = 74;
    game.cursor = { panel: 1, x: 300, y: 288, visible: true };
    say('Found it — the goldfish bowl gained a fish. +450 · 4 to go.', 'good');
  } else if (shot === 'lens') {
    startRoom(2, false);
    [1, 4].forEach((i) => game.found.add(i));
    game.score = 820; game.streak = 2; game.timeLeft = 96;
    game.lens = true;
    $('btn-lens').setAttribute('aria-pressed', 'true');
    game.pointer = { panel: 1, x: 468, y: 196 };
    game.hintAnim = { index: 6, started: performance.now() - 1450 };
    say('Lens on — the amber ring is closing on a difference…', '');
  } else if (shot === 'rooms') {
    progress.unlocked = SCENES.length;
    progress.stars = { clock: 3, bookshop: 2, balloon: 3, greenhouse: 1, market: 2 };
    startRoom(0, false);
    showRooms();
    game.timeLeft = game.timeTotal;
  } else if (shot === 'solved') {
    startRoom(5, false);
    scene().diffs.forEach((_, i) => game.found.add(i));
    game.score = 2380; game.streak = 7; game.timeLeft = 41;
    launchConfetti($('confetti'));
    showVeil(`<h2>Room cleared!</h2>
      <div class="stars">★★★</div>
      <p>All 7 differences found in <b>The Village Ice Rink</b> with 0:41 to spare.
      Time bonus +205 · score <b>2380</b>.</p>
      <div class="veil-row"><button class="veil-btn" type="button">Replay room</button>
      <button class="veil-btn" type="button">All rooms</button></div>`);
    say('Room cleared — 3 stars. Score 2380.', 'good');
  } else if (params.has('room')) {
    const idx = Math.max(0, Math.min(SCENES.length - 1, Number(params.get('room')) || 0));
    progress.unlocked = SCENES.length;
    startRoom(idx, false);
    [0, 3].forEach((i) => game.found.add(i));
    game.score = 640; game.streak = 2;
    game.timeLeft = Math.round(game.timeTotal * 0.62);
    refreshHud();
    return;
  } else {
    startRoom(0, false);
    return;
  }
  refreshHud();
}

stageShot();
requestAnimationFrame(loop);

