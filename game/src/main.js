// Twin Lanterns — an original spot-the-difference game.
// Two near-identical painted pictures sit side by side. Click a difference
// on either picture (or steer the crosshair with the arrow keys and press
// Enter) to ring it on both. Find them all before the lanterns burn down.

import { LEVELS, rightElements } from './scenes.js';
import { paintPicture } from './paint.js';
import { unlockAudio, playFound, playMiss, playHint, playWin, playLose, setMuted, isMuted } from './audio.js';

const W = 1280, H = 720;
const PIC_W = 560, PIC_H = 420;
const LEFT = { x: 46, y: 196 }, RIGHT = { x: 674, y: 196 };
const canvas = document.getElementById('game');
const g = canvas.getContext('2d');
const status = document.getElementById('status');
const params = new URLSearchParams(location.search);

const DIFFS = [
  { name: 'Cozy', time: 240, radius: 1.25, mistakes: 8, hints: 3, scoreMul: 1 },
  { name: 'Classic', time: 180, radius: 1, mistakes: 5, hints: 2, scoreMul: 1.5 },
  { name: 'Lantern Master', time: 120, radius: 0.8, mistakes: 3, hints: 1, scoreMul: 2.5 },
];

const state = {
  screen: 'title', // title | play | win | lose | complete
  level: 0, diff: 1, found: new Set(), score: 0, totalScore: 0,
  mistakes: 0, hintsLeft: 2, streak: 0, timeLeft: 180, startedAt: 0,
  message: '', messageUntil: 0, hintId: null, hintUntil: 0,
  shakeUntil: 0, particles: [], rings: [], floaters: [], misses: [], winFxAt: 0, cross: { x: 280, y: 210, side: 0, shown: false },
  unlocked: 1, best: Number(localStorage.getItem('twin-lanterns-best') || 0),
};

function level() { return LEVELS[state.level]; }
function remaining() { return level().diffs.length - state.found.size; }
function say(text) { status.textContent = text; }
function flash(text, ms = 2600) { state.message = text; state.messageUntil = performance.now() + ms; say(text); }

function startLevel(index, keepTotal = true) {
  state.level = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.found = new Set();
  state.mistakes = 0;
  state.streak = 0;
  state.hintsLeft = DIFFS[state.diff].hints;
  state.timeLeft = DIFFS[state.diff].time;
  state.score = 0;
  if (!keepTotal) state.totalScore = 0;
  state.hintId = null;
  state.particles = [];
  state.rings = [];
  state.floaters = [];
  state.misses = [];
  state.screen = 'play';
  state.startedAt = performance.now();
  flash(`${level().name}: find ${level().diffs.length} differences.`);
}

function burst(x, y, colour) {
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 190;
    state.particles.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70,
      life: 0.75 + Math.random() * 0.5, born: performance.now(),
      colour: [colour, '#ffd166', '#06d6a0', '#ff8fa3'][i % 4], r: 3 + Math.random() * 4,
    });
  }
}

function guess(px, py) {
  if (state.screen !== 'play') return;
  unlockAudio();
  const hit = level().diffs.find((d) =>
    !state.found.has(d.id) &&
    Math.hypot(px - d.x, py - d.y) <= d.r * DIFFS[state.diff].radius);
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    const gained = Math.round((100 + state.streak * 25 + Math.max(0, state.timeLeft)) * DIFFS[state.diff].scoreMul);
    state.score += gained;
    state.rings.push({ x: hit.x, y: hit.y, r: hit.r, born: performance.now() });
    burst(LEFT.x + hit.x, LEFT.y + hit.y, '#ffd166');
    burst(RIGHT.x + hit.x, RIGHT.y + hit.y, '#06d6a0');
    state.floaters.push({ x: LEFT.x + hit.x, y: LEFT.y + hit.y - hit.r, text: `+${gained}`, colour: '#06d6a0', born: performance.now() });
    state.floaters.push({ x: RIGHT.x + hit.x, y: RIGHT.y + hit.y - hit.r, text: `+${gained}`, colour: '#ffd166', born: performance.now() });
    playFound(state.streak);
    flash(`${hit.label}! +${gained} — ${remaining()} to go.`);
    if (remaining() === 0) winLevel();
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.shakeUntil = performance.now() + 320;
    state.misses.push({ x: px, y: py, born: performance.now() });
    state.floaters.push({ x: LEFT.x + px, y: LEFT.y + py - 24, text: '−5s', colour: '#ff5d73', born: performance.now() });
    state.floaters.push({ x: RIGHT.x + px, y: RIGHT.y + py - 24, text: '−5s', colour: '#ff5d73', born: performance.now() });
    playMiss();
    const left = DIFFS[state.diff].mistakes - state.mistakes;
    flash(left > 0 ? `Not a difference. −5s, ${left} mistakes left.` : 'Not a difference.');
    if (left <= 0) loseLevel('Too many wrong guesses — the lanterns went out.');
  }
}

function winLevel() {
  const bonus = Math.round(state.timeLeft * 5 * DIFFS[state.diff].scoreMul);
  state.score += bonus;
  state.totalScore += state.score;
  state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length, state.level + 2));
  if (state.totalScore > state.best) {
    state.best = state.totalScore;
    localStorage.setItem('twin-lanterns-best', String(state.best));
  }
  state.screen = state.level === LEVELS.length - 1 ? 'complete' : 'win';
  playWin();
  for (let i = 0; i < 5; i++) burst(180 + i * 230, 240 + (i % 2) * 90, '#ffd166');
  say(`Level complete. Time bonus ${bonus}. Score ${state.score}.`);
}

function loseLevel(reason) {
  state.screen = 'lose';
  state.loseReason = reason;
  playLose();
  say(reason);
}

function useHint() {
  if (state.screen !== 'play' || state.hintsLeft <= 0) return;
  const open = level().diffs.filter((d) => !state.found.has(d.id));
  if (!open.length) return;
  const pick = open[Math.floor(Math.random() * open.length)];
  state.hintsLeft -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2400;
  state.score = Math.max(0, state.score - 50);
  playHint();
  flash('A lantern glows near one difference… (−50)');
}

// ---------- drawing helpers ----------
function rr(x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
function text(str, x, y, size, colour = '#fff6ec', align = 'center', weight = 700) {
  g.fillStyle = colour;
  g.font = `${weight} ${size}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  g.textAlign = align; g.textBaseline = 'middle';
  g.fillText(str, x, y);
}
function button(x, y, w, h, label, fill, colour = '#241432') {
  rr(x, y, w, h, 14); g.fillStyle = fill; g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2; g.stroke();
  text(label, x + w / 2, y + h / 2 + 1, 21, colour);
  return { x, y, w, h, label };
}
let buttons = [];

function drawBackground(now) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#241432'); grad.addColorStop(0.6, '#3a1c5c'); grad.addColorStop(1, '#141021');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    const x = (i * 173) % W, y = (i * 97) % 300;
    g.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(now / 900 + i));
    g.fillStyle = '#ffe9b8'; g.beginPath(); g.arc(x, y, i % 5 === 0 ? 2.4 : 1.3, 0, Math.PI * 2); g.fill();
  }
  g.globalAlpha = 1;
  // hanging lanterns
  for (let i = 0; i < 7; i++) {
    const x = 90 + i * 185, sway = Math.sin(now / 1100 + i * 1.7) * 7, y = 8 + (i % 2) * 10; const dim = x > 430 && x < 850 ? 0.35 : 1; g.globalAlpha = dim;
    g.strokeStyle = 'rgba(255,230,180,0.4)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + sway, y); g.stroke();
    const glow = g.createRadialGradient(x + sway, y + 20, 2, x + sway, y + 20, 52);
    glow.addColorStop(0, 'rgba(255,190,80,0.5)'); glow.addColorStop(1, 'rgba(255,190,80,0)');
    g.fillStyle = glow; g.beginPath(); g.arc(x + sway, y + 20, 52, 0, Math.PI * 2); g.fill();
    g.fillStyle = ['#ffcf56', '#ff8fa3', '#90e0ef'][i % 3];
    g.beginPath(); g.ellipse(x + sway, y + 18, 12, 15, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
  }
}

function drawPicture(origin, elements, now) {
  g.save();
  rr(origin.x - 8, origin.y - 8, PIC_W + 16, PIC_H + 16, 18);
  g.fillStyle = '#fff6ec'; g.fill();
  g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 24; g.shadowOffsetY = 8;
  rr(origin.x, origin.y, PIC_W, PIC_H, 12); g.clip();
  g.translate(origin.x, origin.y);
  paintPicture(g, level(), elements);
  // found markers
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) continue;
    const ring = state.rings.find((r) => r.x === d.x && r.y === d.y);
    const age = ring ? Math.min(1, (now - ring.born) / 380) : 1;
    const pop = age < 1 ? 0.55 + 0.65 * (1 - Math.pow(1 - age, 3)) : 1;
    const pulse = pop * (1 + Math.sin(now / 260) * 0.04);
    g.strokeStyle = '#06d6a0'; g.lineWidth = 5;
    g.beginPath(); g.arc(d.x, d.y, d.r * 0.92 * pulse, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 2;
    g.beginPath(); g.arc(d.x, d.y, d.r * 0.92 * pulse + 4, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#06d6a0';
    g.beginPath(); g.arc(d.x + d.r * 0.72, d.y - d.r * 0.72, 11, 0, Math.PI * 2); g.fill();
    text('✓', d.x + d.r * 0.72, d.y - d.r * 0.72 + 1, 14, '#ffffff');
  }
  for (const m of state.misses) {
    if (now - m.born > 900) continue;
    g.globalAlpha = 1 - (now - m.born) / 900;
    g.strokeStyle = '#ff5d73'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(m.x - 14, m.y - 14); g.lineTo(m.x + 14, m.y + 14);
    g.moveTo(m.x + 14, m.y - 14); g.lineTo(m.x - 14, m.y + 14);
    g.stroke(); g.globalAlpha = 1;
  }
  // hint glow
  if (state.hintId && now < state.hintUntil) {
    const d = level().diffs.find((v) => v.id === state.hintId);
    if (d && !state.found.has(d.id)) {
      const a = 0.35 + 0.3 * Math.sin(now / 130);
      g.strokeStyle = `rgba(255,209,102,${a + 0.3})`; g.lineWidth = 4; g.setLineDash([9, 7]);
      g.beginPath(); g.arc(d.x, d.y, d.r + 26 + Math.sin(now / 130) * 6, 0, Math.PI * 2); g.stroke();
      g.setLineDash([]);
    }
  }
  g.restore();
}

function drawHud(now) {
  text('🏮 Twin Lanterns', 46, 104, 34, '#ffd166', 'left', 800);
  text(`${level().name}  ·  Level ${state.level + 1}/${LEVELS.length}  ·  ${DIFFS[state.diff].name}`, 46, 140, 19, '#e9defc', 'left', 600);

  // remaining counter — the heart of the game
  rr(500, 76, 280, 84, 18); g.fillStyle = 'rgba(36,20,50,0.92)'; g.fill();
  g.strokeStyle = '#ffd166'; g.lineWidth = 2.5; g.stroke();
  text(`${remaining()}`, 640, 108, 46, '#ffd166', 'center', 800);
  text(remaining() === 1 ? 'difference left' : 'differences left', 640, 144, 17, '#fff6ec', 'center', 600);
  // progress dots
  const total = level().diffs.length;
  for (let i = 0; i < total; i++) {
    g.fillStyle = i < state.found.size ? '#06d6a0' : 'rgba(255,255,255,0.28)';
    g.beginPath(); g.arc(640 - (total - 1) * 13 + i * 26, 178, 7, 0, Math.PI * 2); g.fill();
  }

  const mm = Math.floor(state.timeLeft / 60), ss = Math.floor(state.timeLeft % 60);
  const urgent = state.timeLeft <= 20 && state.screen === 'play';
  text(`⏱ ${mm}:${String(ss).padStart(2, '0')}`, 1010, 98, 32, urgent ? '#ff8fa3' : '#fff6ec', 'center', 800);
  text(`Score ${state.score}`, 1010, 132, 20, '#ffd166', 'center', 700);
  const hearts = '♥'.repeat(Math.max(0, DIFFS[state.diff].mistakes - state.mistakes)) +
    '♡'.repeat(Math.min(state.mistakes, DIFFS[state.diff].mistakes));
  text(hearts, 1180, 98, 24, '#ff8fa3', 'center', 700);
  text(`Streak ×${state.streak}`, 1180, 132, 18, '#e9defc', 'center', 600);

  if (state.message && now < state.messageUntil) {
    rr(340, 636, 600, 42, 21); g.fillStyle = 'rgba(20,16,33,0.78)'; g.fill();
    text(state.message, 640, 658, 19, '#fff6ec');
  }
  buttons = [
    button(46, 640, 150, 48, `💡 Hint (${state.hintsLeft})`, state.hintsLeft ? '#ffd166' : '#8d99ae'),
    button(212, 640, 150, 48, '↻ Restart', '#e9defc'),
    button(918, 640, 150, 48, isMuted() ? '🔇 Sound' : '🔊 Sound', '#e9defc'),
    button(1084, 640, 150, 48, '☰ Levels', '#e9defc'),
  ];
  text('Click either picture · Arrow keys + Enter · H hint · R restart · M mute', 640, 700, 15, 'rgba(233,222,252,0.75)', 'center', 500);
}

function drawCrosshair() {
  if (!state.cross.shown || state.screen !== 'play') return;
  const o = state.cross.side === 0 ? LEFT : RIGHT;
  const x = o.x + state.cross.x, y = o.y + state.cross.y;
  g.strokeStyle = '#ffd166'; g.lineWidth = 3;
  g.beginPath(); g.arc(x, y, 20, 0, Math.PI * 2); g.stroke();
  g.beginPath();
  g.moveTo(x - 30, y); g.lineTo(x - 10, y); g.moveTo(x + 10, y); g.lineTo(x + 30, y);
  g.moveTo(x, y - 30); g.lineTo(x, y - 10); g.moveTo(x, y + 10); g.lineTo(x, y + 30);
  g.stroke();
  circleDot(x, y);
}
function circleDot(x, y) { g.fillStyle = '#ffd166'; g.beginPath(); g.arc(x, y, 3.5, 0, Math.PI * 2); g.fill(); }

function drawParticles(now) {
  state.particles = state.particles.filter((p) => now - p.born < p.life * 1000);
  for (const p of state.particles) {
    const t = (now - p.born) / 1000;
    g.globalAlpha = Math.max(0, 1 - t / p.life);
    g.fillStyle = p.colour;
    g.beginPath();
    g.arc(p.x + p.vx * t, p.y + p.vy * t + 260 * t * t, p.r, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

function overlayPanel(title, lines, btns) {
  g.fillStyle = 'rgba(16,10,28,0.72)'; g.fillRect(0, 0, W, H);
  rr(340, 150, 600, 430, 26); g.fillStyle = '#fff6ec'; g.fill();
  g.strokeStyle = '#ffd166'; g.lineWidth = 4; g.stroke();
  text(title, 640, 212, 42, '#3a1c5c', 'center', 800);
  lines.forEach((line, i) => text(line, 640, 272 + i * 36, 21, '#4a3a5c', 'center', 600));
  buttons = btns.map((b, i) =>
    button(640 - 150, 430 + i * 64 - (btns.length - 1) * 32, 300, 54, b.label, b.fill || '#ffd166'));
  buttons.forEach((b, i) => { b.action = btns[i].action; });
}

function drawTitle(now) {
  // live preview of level 1 behind the panel, some rings already found
  const keep = state.found;
  state.found = new Set(level().diffs.slice(0, 3).map((d) => d.id));
  drawPicture(LEFT, level().elements, now);
  drawPicture(RIGHT, rightElements(level()), now);
  state.found = keep;
  overlayPanel('🏮 Twin Lanterns', [
    'Spot the difference between the twin pictures.',
    'Click a difference on either side to ring it.',
    'Find them all before the lanterns burn down!',
    state.best ? `Best total score: ${state.best}` : 'Six painted places are waiting for you.',
  ], [
    { label: '▶  Start — Harbour Dawn', action: () => startLevel(0, false) },
    { label: `Difficulty: ${DIFFS[state.diff].name}  (tap to change)`, fill: '#e9defc', action: () => { state.diff = (state.diff + 1) % DIFFS.length; } },
    { label: 'Choose a level', fill: '#cdb4db', action: () => { state.screen = 'levels'; } },
  ]);
}

function drawLevels() {
  g.fillStyle = 'rgba(16,10,28,0.72)'; g.fillRect(0, 0, W, H);
  rr(240, 110, 800, 500, 26); g.fillStyle = '#fff6ec'; g.fill();
  g.strokeStyle = '#ffd166'; g.lineWidth = 4; g.stroke();
  text('Choose a place', 640, 162, 38, '#3a1c5c', 'center', 800);
  text(`Difficulty: ${DIFFS[state.diff].name} — press D to change`, 640, 202, 19, '#4a3a5c', 'center', 600);
  buttons = [];
  LEVELS.forEach((lv, i) => {
    const x = 300 + (i % 3) * 240, y = 240 + Math.floor(i / 3) * 150;
    const locked = i + 1 > state.unlocked;
    const b = button(x, y, 220, 120, '', locked ? '#cfc4d8' : ['#ffd166', '#ffcf9f', '#90e0ef', '#cdb4db', '#ffc8dd', '#b7e4c7'][i]);
    text(locked ? '🔒' : `${i + 1}`, x + 110, y + 34, 30, '#3a1c5c', 'center', 800);
    text(lv.name, x + 110, y + 72, 20, '#3a1c5c', 'center', 700);
    text(`${lv.diffs.length} differences`, x + 110, y + 98, 16, '#6a5a7c', 'center', 600);
    b.action = locked ? null : () => startLevel(i, false);
    buttons.push(b);
  });
  const back = button(490, 552, 300, 44, '← Back', '#e9defc');
  back.action = () => { state.screen = 'title'; };
  buttons.push(back);
}

function frame(now) {
  if (state.screen === 'play') {
    state.timeLeft = Math.max(0, state.timeLeft - 1 / 60);
    if (state.timeLeft <= 0) loseLevel('Time ran out — the lanterns burned down.');
  }
  drawBackground(now);
  const shake = now < state.shakeUntil ? Math.sin(now / 18) * 6 : 0;
  g.save(); g.translate(shake, 0);
  if (state.screen === 'title') drawTitle(now);
  else if (state.screen === 'levels') {
    drawPicture(LEFT, level().elements, now);
    drawPicture(RIGHT, rightElements(level()), now);
    drawLevels();
  } else {
    drawHud(now);
    drawPicture(LEFT, level().elements, now);
    drawPicture(RIGHT, rightElements(level()), now);
    drawCrosshair();
    if (state.screen === 'win') {
      overlayPanel('🎉 Picture complete!', [
        `${'★'.repeat(state.mistakes === 0 ? 3 : state.mistakes <= 2 ? 2 : 1)}${'☆'.repeat(state.mistakes === 0 ? 0 : state.mistakes <= 2 ? 1 : 2)}  ${level().name} solved with ${Math.ceil(state.timeLeft)}s to spare.`,
        `Level score ${state.score} · Total ${state.totalScore}`,
        `Next: ${LEVELS[state.level + 1].name}`,
      ], [
        { label: '▶  Next place', action: () => startLevel(state.level + 1) },
        { label: 'Replay this place', fill: '#e9defc', action: () => { state.totalScore -= state.score; startLevel(state.level); } },
        { label: 'Choose a level', fill: '#cdb4db', action: () => { state.screen = 'levels'; } },
      ]);
    } else if (state.screen === 'complete') {
      overlayPanel('🏆 Lantern Master!', [
        '★★★  Every twin picture solved. The festival can begin!',
        `Final total ${state.totalScore} · Best ${state.best}`,
      ], [
        { label: '▶  Play again', action: () => startLevel(0, false) },
        { label: 'Choose a level', fill: '#cdb4db', action: () => { state.screen = 'levels'; } },
      ]);
    } else if (state.screen === 'lose') {
      overlayPanel('🌙 The lanterns went out', [
        state.loseReason || 'Try again.',
        `You found ${state.found.size} of ${level().diffs.length} differences.`,
      ], [
        { label: '↻  Try again', action: () => startLevel(state.level) },
        { label: 'Choose a level', fill: '#cdb4db', action: () => { state.screen = 'levels'; } },
      ]);
    }
  }
  if ((state.screen === 'win' || state.screen === 'complete') && now - state.winFxAt > 420) {
    state.winFxAt = now;
    burst(200 + Math.random() * 880, 170 + Math.random() * 120, '#ffd166');
  }
  drawParticles(now);
  state.floaters = state.floaters.filter((f) => now - f.born < 1150);
  for (const f of state.floaters) {
    const t = (now - f.born) / 1150;
    g.globalAlpha = 1 - t * t;
    text(f.text, f.x, f.y - t * 58, 30, f.colour, 'center', 800);
  }
  g.globalAlpha = 1;
  g.restore();
  requestAnimationFrame(frame);
}

// ---------- input ----------
function toGame(ev) {
  const r = canvas.getBoundingClientRect();
  const scale = Math.min(r.width / W, r.height / H);
  const ox = (r.width - W * scale) / 2, oy = (r.height - H * scale) / 2;
  return { x: (ev.clientX - r.left - ox) / scale, y: (ev.clientY - r.top - oy) / scale };
}
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  const scale = Math.min(canvas.width / W, canvas.height / H);
  g.setTransform(scale, 0, 0, scale, (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
}
addEventListener('resize', resize);
resize();

canvas.addEventListener('pointerdown', (ev) => {
  unlockAudio();
  const p = toGame(ev);
  const btn = buttons.find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  if (btn) {
    if (btn.action) btn.action();
    else if (btn.label.startsWith('💡')) useHint();
    else if (btn.label.startsWith('↻')) startLevel(state.level);
    else if (btn.label.includes('Sound')) setMuted(!isMuted());
    else if (btn.label.startsWith('☰')) state.screen = 'levels';
    return;
  }
  if (state.screen !== 'play') return;
  for (const [side, o] of [[0, LEFT], [1, RIGHT]]) {
    const px = p.x - o.x, py = p.y - o.y;
    if (px >= 0 && px <= PIC_W && py >= 0 && py <= PIC_H) {
      state.cross = { x: px, y: py, side, shown: true };
      guess(px, py);
      return;
    }
  }
});

addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  unlockAudio();
  if (k.startsWith('arrow')) {
    ev.preventDefault();
    state.cross.shown = true;
    const step = ev.shiftKey ? 26 : 11;
    if (k === 'arrowleft') state.cross.x -= step;
    if (k === 'arrowright') state.cross.x += step;
    if (k === 'arrowup') state.cross.y -= step;
    if (k === 'arrowdown') state.cross.y += step;
    if (state.cross.x < 0 && state.cross.side === 1) { state.cross.side = 0; state.cross.x = PIC_W - 6; }
    if (state.cross.x > PIC_W && state.cross.side === 0) { state.cross.side = 1; state.cross.x = 6; }
    state.cross.x = Math.max(0, Math.min(PIC_W, state.cross.x));
    state.cross.y = Math.max(0, Math.min(PIC_H, state.cross.y));
  } else if (k === 'enter' || k === ' ') {
    ev.preventDefault();
    if (state.screen === 'title') startLevel(0, false);
    else if (state.screen === 'win') startLevel(state.level + 1);
    else if (state.screen === 'lose') startLevel(state.level);
    else if (state.screen === 'complete') startLevel(0, false);
    else guess(state.cross.x, state.cross.y);
  } else if (k === 'h') useHint();
  else if (k === 'r' && state.screen === 'play') startLevel(state.level);
  else if (k === 'm') setMuted(!isMuted());
  else if (k === 'd' && (state.screen === 'title' || state.screen === 'levels')) {
    state.diff = (state.diff + 1) % DIFFS.length;
  } else if (/^[1-6]$/.test(k)) {
    const i = Number(k) - 1;
    if (i + 1 <= state.unlocked) startLevel(i, false);
  } else if (k === 'escape') state.screen = 'title';
});

// Screenshot staging: ?shot=play|title|win|levels&level=N stages a real
// mid-game state (some differences found, several still hidden) so the
// entry screenshots show the game exactly as it plays.
const shot = params.get('shot');
if (shot) {
  const lv = Math.max(0, Math.min(LEVELS.length - 1, Number(params.get('level') || 0)));
  state.unlocked = LEVELS.length;
  if (shot === 'play') {
    startLevel(lv, false);
    const n = Number(params.get('found') || 3);
    for (const d of level().diffs.slice(0, n)) {
      state.found.add(d.id);
      state.rings.push({ x: d.x, y: d.y, r: d.r, born: performance.now() });
    }
    state.score = 1240; state.streak = n; state.timeLeft = 132;
    state.floaters.push({ x: LEFT.x + level().diffs[n-1].x, y: LEFT.y + level().diffs[n-1].y - 40, text: '+320', colour: '#06d6a0', born: performance.now() });
    flash(`${level().diffs[n - 1].label}! +320 — ${remaining()} to go.`, 60000);
  } else if (shot === 'win') {
    startLevel(lv, false);
    for (const d of level().diffs) state.found.add(d.id);
    state.timeLeft = 74; state.score = 2860; state.totalScore = 2860; state.best = 2860;
    state.screen = lv === LEVELS.length - 1 ? 'complete' : 'win';
  } else if (shot === 'levels') {
    state.screen = 'levels';
  }
}

requestAnimationFrame(frame);
