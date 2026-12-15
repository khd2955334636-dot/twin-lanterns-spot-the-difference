// Tiny WebAudio chimes, created on first user gesture. No audio files.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, at, dur, type = 'sine', gain = 0.08) {
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ctx.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(ctx.currentTime + at);
  osc.stop(ctx.currentTime + at + dur + 0.02);
}

export function unlockAudio() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx?.state === 'suspended') ctx.resume();
}

export function playFound(streak = 0) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16);
  tone(base * 1.5, 0.09, 0.22);
}
export function playMiss() { tone(180, 0, 0.18, 'triangle', 0.06); }
export function playHint() { tone(990, 0, 0.14); tone(1320, 0.12, 0.2); }
export function playWin() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.32)); }
export function playLose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle')); }
