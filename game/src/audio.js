// audio.js — tiny WebAudio chimes, no audio files needed.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type, gain) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain || 0.16, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setMuted(value) {
  muted = value;
  return muted;
}

export function isMuted() {
  return muted;
}

// A find rings higher as the streak climbs: pentatonic ladder.
export function chimeFind(streak) {
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
  const base = scale[Math.min(streak, scale.length - 1)];
  tone(base, 0, 0.34, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.1);
  tone(base * 2, 0.13, 0.36, 'triangle', 0.07);
}

export function thudMiss() {
  tone(146.83, 0, 0.22, 'triangle', 0.16);
  tone(110, 0.05, 0.26, 'sine', 0.13);
}

export function tickWarn() {
  tone(987.77, 0, 0.07, 'square', 0.035);
}

export function fanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
  notes.forEach((n, i) => tone(n, i * 0.11, 0.42, 'triangle', 0.15));
}

export function hintNote() {
  tone(880, 0, 0.18, 'sine', 0.1);
  tone(1174.66, 0.1, 0.26, 'sine', 0.09);
}

export function unlockNote() {
  tone(659.25, 0, 0.2, 'sine', 0.12);
  tone(987.77, 0.12, 0.32, 'sine', 0.12);
}
