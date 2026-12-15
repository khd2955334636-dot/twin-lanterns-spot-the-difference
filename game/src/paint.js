// Vector painter for Twin Lanterns scenes. Every shape is drawn from code:
// no images, no fonts, no network. Picture space is 560x420.

function circle(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
function rect(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function tri(g, x1, y1, x2, y2, x3, y3, c) {
  g.fillStyle = c; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.closePath(); g.fill();
}
function line(g, x1, y1, x2, y2, c, w = 3) {
  g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}

const painters = {
  sun(g, e) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(g, e.x + Math.cos(a) * e.s * 1.15, e.y + Math.sin(a) * e.s * 1.15,
        e.x + Math.cos(a) * e.s * 1.5, e.y + Math.sin(a) * e.s * 1.5, e.c, 5);
    }
    circle(g, e.x, e.y, e.s, e.c);
    circle(g, e.x - e.s * 0.3, e.y - e.s * 0.1, 3.5, '#7f5539');
    circle(g, e.x + e.s * 0.3, e.y - e.s * 0.1, 3.5, '#7f5539');
  },
  moon(g, e) {
    circle(g, e.x, e.y, e.s, e.c);
    circle(g, e.x + e.s * 0.45, e.y - e.s * 0.25, e.s * 0.82, 'rgba(34,34,59,0.85)');
  },
  star(g, e) {
    g.fillStyle = e.c; g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? e.s * 0.45 : e.s, a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const x = e.x + Math.cos(a) * r, y = e.y + Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath(); g.fill();
  },
  cloud(g, e) {
    circle(g, e.x - e.s, e.y + 4, e.s * 0.62, e.c);
    circle(g, e.x, e.y - e.s * 0.3, e.s * 0.8, e.c);
    circle(g, e.x + e.s, e.y + 4, e.s * 0.58, e.c);
    rect(g, e.x - e.s * 1.4, e.y, e.s * 2.8, e.s * 0.62, e.c);
  },
  bird(g, e) {
    g.strokeStyle = e.c; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath();
    g.arc(e.x - e.s * 0.55, e.y, e.s * 0.62, Math.PI * 1.15, Math.PI * 1.95);
    g.arc(e.x + e.s * 0.55, e.y, e.s * 0.62, Math.PI * 1.05, Math.PI * 1.85);
    g.stroke();
  },
  hill(g, e) { g.fillStyle = e.c; g.beginPath(); g.ellipse(e.x, e.y + 40, e.s, e.s * 0.62, 0, Math.PI, 0); g.fill(); },
  mountain(g, e) {
    tri(g, e.x - e.s, e.y, e.x, e.y - e.s * 1.25, e.x + e.s, e.y, e.c);
    tri(g, e.x - e.s * 0.24, e.y - e.s * 0.95, e.x, e.y - e.s * 1.25, e.x + e.s * 0.24, e.y - e.s * 0.95, '#ffffff');
    tri(g, e.x - e.s * 0.55, e.y, e.x - e.s * 0.18, e.y - e.s * 0.72, e.x + e.s * 0.2, e.y, 'rgba(0,0,0,0.14)');
  },
  tree(g, e) {
    rect(g, e.x - 4, e.y - e.s * 0.2, 8, e.s * 0.75, '#7f5539');
    circle(g, e.x, e.y - e.s * 0.75, e.s * 0.58, e.c);
    circle(g, e.x - e.s * 0.42, e.y - e.s * 0.42, e.s * 0.4, e.c);
    circle(g, e.x + e.s * 0.42, e.y - e.s * 0.42, e.s * 0.4, e.c);
    circle(g, e.x - e.s * 0.2, e.y - e.s * 0.8, 4, '#ef476f');
    circle(g, e.x + e.s * 0.28, e.y - e.s * 0.55, 4, '#ffd166');
  },
  house(g, e) {
    rect(g, e.x - e.s * 0.72, e.y - e.s * 0.5, e.s * 1.44, e.s * 1.05, '#fff6ec');
    tri(g, e.x - e.s * 0.9, e.y - e.s * 0.5, e.x, e.y - e.s * 1.25, e.x + e.s * 0.9, e.y - e.s * 0.5, e.c);
    rect(g, e.x - e.s * 0.18, e.y + e.s * 0.05, e.s * 0.36, e.s * 0.5, '#7f5539');
    rect(g, e.x - e.s * 0.55, e.y - e.s * 0.3, e.s * 0.3, e.s * 0.3, '#ffd60a');
    rect(g, e.x + e.s * 0.27, e.y - e.s * 0.3, e.s * 0.3, e.s * 0.3, '#ffd60a');
  },
  bakery(g, e) {
    painters.house(g, e);
    rect(g, e.x - e.s * 0.8, e.y - e.s * 0.42, e.s * 1.6, e.s * 0.24, '#ffffff');
    for (let i = 0; i < 5; i++) rect(g, e.x - e.s * 0.8 + i * e.s * 0.32, e.y - e.s * 0.42, e.s * 0.16, e.s * 0.24, e.c);
    circle(g, e.x, e.y - e.s * 0.95, e.s * 0.2, '#ffd166');
    circle(g, e.x, e.y - e.s * 0.95, e.s * 0.11, '#bc6c25');
  },
  lighthouse(g, e) {
    tri(g, e.x - e.s * 0.42, e.y + e.s, e.x - e.s * 0.24, e.y - e.s, e.x + e.s * 0.24, e.y - e.s, '#ffffff');
    tri(g, e.x + e.s * 0.42, e.y + e.s, e.x - e.s * 0.24, e.y - e.s, e.x + e.s * 0.24, e.y - e.s, '#ffffff');
    rect(g, e.x - e.s * 0.33, e.y - e.s * 0.35, e.s * 0.66, e.s * 0.42, e.c);
    rect(g, e.x - e.s * 0.28, e.y + e.s * 0.38, e.s * 0.56, e.s * 0.4, e.c);
    rect(g, e.x - e.s * 0.3, e.y - e.s * 1.28, e.s * 0.6, e.s * 0.3, '#343a40');
    circle(g, e.x, e.y - e.s * 1.13, e.s * 0.17, '#ffd60a');
    tri(g, e.x - e.s * 0.42, e.y - e.s * 1.28, e.x, e.y - e.s * 1.62, e.x + e.s * 0.42, e.y - e.s * 1.28, e.c);
  },
  boat(g, e) {
    tri(g, e.x - e.s, e.y, e.x + e.s, e.y, e.x + e.s * 0.62, e.y + e.s * 0.52, e.c);
    tri(g, e.x - e.s, e.y, e.x - e.s * 0.62, e.y + e.s * 0.52, e.x + e.s * 0.62, e.y + e.s * 0.52, e.c);
    line(g, e.x, e.y, e.x, e.y - e.s * 1.35, '#7f5539', 4);
    tri(g, e.x + 3, e.y - e.s * 1.32, e.x + 3, e.y - 4, e.x + e.s * 0.78, e.y - 4, '#ffffff');
    tri(g, e.x - 3, e.y - e.s * 1.1, e.x - 3, e.y - 4, e.x - e.s * 0.6, e.y - 4, '#ffe5d9');
    tri(g, e.x, e.y - e.s * 1.35, e.x + e.s * 0.42, e.y - e.s * 1.22, e.x, e.y - e.s * 1.08, '#e63946');
  },
  stall(g, e) {
    rect(g, e.x - e.s * 0.8, e.y, e.s * 1.6, e.s * 0.85, '#fff6ec');
    for (let i = 0; i < 6; i++) {
      const x = e.x - e.s * 0.95 + i * e.s * 0.32;
      tri(g, x, e.y - e.s * 0.15, x + e.s * 0.16, e.y - e.s * 0.72, x + e.s * 0.32, e.y - e.s * 0.15, i % 2 ? '#ffffff' : e.c);
    }
    line(g, e.x - e.s * 0.85, e.y - e.s * 0.1, e.x - e.s * 0.85, e.y + e.s * 0.9, '#7f5539', 5);
    line(g, e.x + e.s * 0.85, e.y - e.s * 0.1, e.x + e.s * 0.85, e.y + e.s * 0.9, '#7f5539', 5);
    rect(g, e.x - e.s * 0.85, e.y + e.s * 0.42, e.s * 1.7, 8, '#bc6c25');
  },
  crate(g, e) {
    rect(g, e.x - e.s * 0.7, e.y - e.s * 0.55, e.s * 1.4, e.s * 1.1, e.c);
    g.strokeStyle = 'rgba(0,0,0,0.28)'; g.lineWidth = 3;
    g.strokeRect(e.x - e.s * 0.7, e.y - e.s * 0.55, e.s * 1.4, e.s * 1.1);
    line(g, e.x - e.s * 0.7, e.y - e.s * 0.55, e.x + e.s * 0.7, e.y + e.s * 0.55, 'rgba(0,0,0,0.22)', 3);
    line(g, e.x + e.s * 0.7, e.y - e.s * 0.55, e.x - e.s * 0.7, e.y + e.s * 0.55, 'rgba(0,0,0,0.22)', 3);
  },
  fruit(g, e) {
    for (const [dx, dy, c] of [[-0.8, 0.3, e.c], [0, -0.25, '#ffb703'], [0.8, 0.3, '#ef476f'], [-0.4, -0.7, '#06d6a0'], [0.45, -0.7, e.c]]) {
      circle(g, e.x + dx * e.s, e.y + dy * e.s, e.s * 0.52, c);
    }
  },
  lantern(g, e) {
    line(g, e.x, e.y - e.s * 2.1, e.x, e.y - e.s * 0.9, 'rgba(60,40,60,0.55)', 2);
    g.fillStyle = e.c; g.beginPath();
    g.ellipse(e.x, e.y, e.s * 0.78, e.s, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(120,60,20,0.45)'; g.lineWidth = 2;
    for (const k of [-0.45, 0, 0.45]) {
      g.beginPath(); g.ellipse(e.x, e.y, Math.abs(k) * e.s + 2, e.s, 0, 0, Math.PI * 2); g.stroke();
    }
    rect(g, e.x - e.s * 0.4, e.y - e.s * 1.12, e.s * 0.8, 5, '#7f5539');
    rect(g, e.x - e.s * 0.4, e.y + e.s * 0.98, e.s * 0.8, 5, '#7f5539');
    line(g, e.x, e.y + e.s * 1.1, e.x, e.y + e.s * 1.55, '#e63946', 3);
  },
  cat(g, e) {
    const f = e.flip ? -1 : 1;
    g.fillStyle = e.c; g.beginPath();
    g.ellipse(e.x, e.y + e.s * 0.35, e.s * 0.95, e.s * 0.62, 0, 0, Math.PI * 2); g.fill();
    circle(g, e.x + f * e.s * 0.72, e.y - e.s * 0.28, e.s * 0.55, e.c);
    tri(g, e.x + f * e.s * 0.32, e.y - e.s * 0.68, e.x + f * e.s * 0.42, e.y - e.s * 1.12, e.x + f * e.s * 0.72, e.y - e.s * 0.74, e.c);
    tri(g, e.x + f * e.s * 0.78, e.y - e.s * 0.76, e.x + f * e.s * 1.05, e.y - e.s * 1.1, e.x + f * e.s * 1.16, e.y - e.s * 0.6, e.c);
    g.strokeStyle = e.c; g.lineWidth = e.s * 0.28; g.lineCap = 'round'; g.beginPath();
    g.arc(e.x - f * e.s * 0.95, e.y + e.s * 0.1, e.s * 0.55, f > 0 ? Math.PI * 0.9 : -Math.PI * 0.4, f > 0 ? Math.PI * 1.65 : Math.PI * 0.35, f < 0);
    g.stroke();
    circle(g, e.x + f * e.s * 0.9, e.y - e.s * 0.34, 2.6, '#ffffff');
  },
  sign(g, e) {
    const f = e.flip ? -1 : 1;
    rect(g, e.x - 3, e.y - e.s * 0.4, 6, e.s * 1.5, '#7f5539');
    g.fillStyle = e.c; g.beginPath();
    g.moveTo(e.x - f * e.s * 0.9, e.y - e.s * 1.05);
    g.lineTo(e.x + f * e.s * 0.55, e.y - e.s * 1.05);
    g.lineTo(e.x + f * e.s * 1.05, e.y - e.s * 0.68);
    g.lineTo(e.x + f * e.s * 0.55, e.y - e.s * 0.3);
    g.lineTo(e.x - f * e.s * 0.9, e.y - e.s * 0.3);
    g.closePath(); g.fill();
    circle(g, e.x, e.y - e.s * 0.68, 4, '#ffd166');
  },
  balloon(g, e) {
    g.fillStyle = e.c; g.beginPath();
    g.ellipse(e.x, e.y - e.s * 0.4, e.s * 0.82, e.s, 0, 0, Math.PI * 2); g.fill();
    circle(g, e.x - e.s * 0.3, e.y - e.s * 0.75, e.s * 0.2, 'rgba(255,255,255,0.65)');
    tri(g, e.x - 5, e.y + e.s * 0.62, e.x + 5, e.y + e.s * 0.62, e.x, e.y + e.s * 0.9, e.c);
    g.strokeStyle = 'rgba(60,40,60,0.6)'; g.lineWidth = 2; g.beginPath();
    g.moveTo(e.x, e.y + e.s * 0.9);
    g.quadraticCurveTo(e.x + 12, e.y + e.s * 1.5, e.x - 4, e.y + e.s * 2.2);
    g.stroke();
  },
  umbrella(g, e) {
    g.fillStyle = e.c; g.beginPath();
    g.arc(e.x, e.y, e.s, Math.PI, 0); g.closePath(); g.fill();
    for (let i = 0; i < 4; i++) {
      const x = e.x - e.s + (i + 0.5) * e.s * 0.5;
      circle(g, x, e.y, e.s * 0.25, i % 2 ? '#ffffff' : e.c);
    }
    line(g, e.x, e.y - e.s, e.x, e.y + e.s * 1.15, '#7f5539', 4);
    g.strokeStyle = '#7f5539'; g.lineWidth = 4; g.beginPath();
    g.arc(e.x + 8, e.y + e.s * 1.15, 8, Math.PI, Math.PI * 2); g.stroke();
  },
  flower(g, e) {
    line(g, e.x, e.y + e.s * 0.4, e.x, e.y + e.s * 1.5, '#2d6a4f', 3.5);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      circle(g, e.x + Math.cos(a) * e.s * 0.62, e.y + Math.sin(a) * e.s * 0.62, e.s * 0.46, e.c);
    }
    circle(g, e.x, e.y, e.s * 0.42, '#ffd60a');
  },
  pond(g, e) {
    g.fillStyle = e.c; g.beginPath();
    g.ellipse(e.x, e.y, e.s, e.s * 0.34, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 3;
    g.beginPath(); g.ellipse(e.x - e.s * 0.3, e.y - 3, e.s * 0.34, e.s * 0.12, 0, Math.PI * 1.05, Math.PI * 1.8); g.stroke();
    g.beginPath(); g.ellipse(e.x + e.s * 0.38, e.y + 4, e.s * 0.28, e.s * 0.1, 0, Math.PI * 1.05, Math.PI * 1.8); g.stroke();
  },
  fish(g, e) {
    const f = e.flip ? -1 : 1;
    g.fillStyle = e.c; g.beginPath();
    g.ellipse(e.x, e.y, e.s, e.s * 0.55, 0, 0, Math.PI * 2); g.fill();
    tri(g, e.x - f * e.s * 0.85, e.y, e.x - f * e.s * 1.55, e.y - e.s * 0.62, e.x - f * e.s * 1.55, e.y + e.s * 0.62, e.c);
    circle(g, e.x + f * e.s * 0.55, e.y - e.s * 0.14, 3, '#22223b');
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 2.5; g.beginPath();
    g.arc(e.x + f * e.s * 0.25, e.y, e.s * 0.42, -Math.PI / 2, Math.PI / 2, f < 0); g.stroke();
  },
  buoy(g, e) {
    tri(g, e.x - e.s * 0.7, e.y + e.s * 0.7, e.x, e.y - e.s * 0.9, e.x + e.s * 0.7, e.y + e.s * 0.7, e.c);
    rect(g, e.x - e.s * 0.42, e.y - e.s * 0.08, e.s * 0.84, e.s * 0.3, '#ffffff');
    circle(g, e.x, e.y - e.s * 1.05, 5, '#ffd60a');
  },
  wave(g, e) {
    g.strokeStyle = e.c; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath();
    for (let i = 0; i <= 24; i++) {
      const x = e.x - e.s + (i / 24) * e.s * 2;
      const y = e.y + Math.sin((i / 24) * Math.PI * 3) * 5;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
  },
  train(g, e) {
    rect(g, e.x - e.s * 1.55, e.y - e.s * 0.55, e.s * 2.5, e.s * 0.95, e.c);
    rect(g, e.x + e.s * 0.95, e.y - e.s * 0.95, e.s * 0.85, e.s * 1.35, e.c);
    rect(g, e.x + e.s * 1.12, e.y - e.s * 1.45, e.s * 0.34, e.s * 0.55, '#343a40');
    circle(g, e.x + e.s * 1.3, e.y - e.s * 1.7, e.s * 0.22, 'rgba(255,255,255,0.8)');
    circle(g, e.x + e.s * 1.55, e.y - e.s * 1.95, e.s * 0.3, 'rgba(255,255,255,0.65)');
    for (let i = 0; i < 4; i++) rect(g, e.x - e.s * 1.35 + i * e.s * 0.58, e.y - e.s * 0.38, e.s * 0.4, e.s * 0.42, '#ffd60a');
    rect(g, e.x + e.s * 1.1, e.y - e.s * 0.78, e.s * 0.5, e.s * 0.45, '#ffd60a');
    circle(g, e.x + e.s * 1.72, e.y + e.s * 0.05, e.s * 0.14, '#fff3b0');
    for (const dx of [-1.25, -0.45, 0.35, 1.25]) {
      circle(g, e.x + dx * e.s, e.y + e.s * 0.58, e.s * 0.27, '#212529');
      circle(g, e.x + dx * e.s, e.y + e.s * 0.58, e.s * 0.11, '#adb5bd');
    }
    line(g, e.x - e.s * 1.9, e.y + e.s * 0.88, e.x + e.s * 2.05, e.y + e.s * 0.88, '#adb5bd', 4);
  },
  tent(g, e) {
    tri(g, e.x - e.s, e.y + e.s * 0.62, e.x, e.y - e.s * 0.85, e.x + e.s, e.y + e.s * 0.62, e.c);
    tri(g, e.x - e.s * 0.34, e.y + e.s * 0.62, e.x, e.y - e.s * 0.18, e.x + e.s * 0.34, e.y + e.s * 0.62, '#343a40');
    line(g, e.x, e.y - e.s * 0.85, e.x, e.y - e.s * 1.25, '#7f5539', 3);
    tri(g, e.x, e.y - e.s * 1.25, e.x + e.s * 0.42, e.y - e.s * 1.12, e.x, e.y - e.s * 0.98, '#ffd166');
  },
  fire(g, e) {
    line(g, e.x - e.s, e.y + e.s * 0.7, e.x + e.s, e.y + e.s * 0.45, '#7f5539', 6);
    line(g, e.x + e.s, e.y + e.s * 0.7, e.x - e.s, e.y + e.s * 0.45, '#99582a', 6);
    tri(g, e.x - e.s * 0.55, e.y + e.s * 0.55, e.x, e.y - e.s * 1.15, e.x + e.s * 0.55, e.y + e.s * 0.55, e.c);
    tri(g, e.x - e.s * 0.3, e.y + e.s * 0.55, e.x, e.y - e.s * 0.55, e.x + e.s * 0.3, e.y + e.s * 0.55, '#ffd60a');
  },
};

export function paintPicture(g, level, elements) {
  const grad = g.createLinearGradient(0, 0, 0, 420);
  grad.addColorStop(0, level.sky[0]);
  grad.addColorStop(1, level.sky[1]);
  g.fillStyle = grad;
  g.fillRect(0, 0, 560, 420);
  g.fillStyle = level.ground;
  g.fillRect(0, level.groundY, 560, 420 - level.groundY);
  g.fillStyle = 'rgba(255,255,255,0.16)';
  g.fillRect(0, level.groundY, 560, 5);
  for (const e of elements) (painters[e.type] || painters.circle)?.(g, e);
}
