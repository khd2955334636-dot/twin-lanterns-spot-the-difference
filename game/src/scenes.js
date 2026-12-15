// Twin Lanterns — original hand-placed scenes.
// Each scene is a list of painted elements in a 560x420 picture space.
// A difference patches one element (colour, size, flip), removes it, or
// adds a new one on the right-hand picture. Coordinates are the click target.

const E = (id, type, x, y, s, c, extra = {}) => ({ id, type, x, y, s, c, ...extra });
const D = (id, x, y, r, label, patch) => ({ id, x, y, r, label, patch });

export const LEVELS = [
  {
    name: 'Harbour Dawn', sky: ['#ffd9a0', '#ff9e7d'], ground: '#2e6f8e', groundY: 300,
    elements: [
      E('sun', 'sun', 470, 78, 34, '#fff3b0'),
      E('cloud1', 'cloud', 110, 66, 30, '#ffffff'), E('cloud2', 'cloud', 300, 48, 22, '#ffe8d6'),
      E('bird1', 'bird', 190, 96, 13, '#5b4a68'), E('bird2', 'bird', 238, 118, 10, '#5b4a68'),
      E('hill', 'hill', 60, 300, 150, '#7fb069'), E('lighthouse', 'lighthouse', 84, 196, 58, '#e63946'),
      E('house1', 'house', 196, 258, 44, '#f4a261'), E('house2', 'house', 282, 266, 36, '#e9c46a'),
      E('tree1', 'tree', 356, 262, 40, '#2a9d8f'), E('tree2', 'tree', 150, 276, 30, '#40916c'),
      E('boat1', 'boat', 150, 344, 52, '#bc4749'), E('boat2', 'boat', 330, 366, 62, '#386641'),
      E('boat3', 'boat', 472, 338, 42, '#6a4c93'),
      E('buoy', 'buoy', 248, 398, 15, '#e63946'), E('fish1', 'fish', 420, 398, 16, '#ffd166'),
      E('lantern1', 'lantern', 196, 214, 13, '#ffcf56'), E('lantern2', 'lantern', 282, 228, 11, '#ff8fa3'),
      E('cat', 'cat', 392, 292, 17, '#3d405b'), E('sign', 'sign', 430, 272, 20, '#8a5a44'),
      E('wave1', 'wave', 90, 392, 26, '#a8dadc'), E('wave2', 'wave', 512, 388, 24, '#a8dadc'),
    ],
    diffs: [
      D('d-sun', 470, 78, 40, 'The sun changed colour', { sun: { c: '#ff8fa3' } }),
      D('d-bird', 238, 118, 24, 'A bird vanished', { bird2: { hide: true } }),
      D('d-boat', 330, 366, 52, 'The green boat turned purple', { boat2: { c: '#7b2cbf' } }),
      D('d-lantern', 196, 214, 26, 'A lantern went out', { lantern1: { c: '#8d99ae' } }),
      D('d-cat', 392, 292, 28, 'The cat grew', { cat: { s: 27 } }),
      D('d-buoy', 248, 398, 26, 'The buoy moved', { buoy: { x: 286 } }),
      D('d-extra', 512, 150, 26, 'A balloon appeared', { add: E('balloon', 'balloon', 512, 150, 20, '#ef476f') }),
    ],
  },
  {
    name: 'Market Morning', sky: ['#bde0fe', '#eaf6ff'], ground: '#e9cfa7', groundY: 322,
    elements: [
      E('sun', 'sun', 66, 64, 28, '#ffd60a'),
      E('cloud1', 'cloud', 250, 56, 26, '#ffffff'), E('cloud2', 'cloud', 452, 74, 30, '#ffffff'),
      E('stall1', 'stall', 104, 250, 74, '#e63946'), E('stall2', 'stall', 280, 242, 82, '#2a9d8f'),
      E('stall3', 'stall', 456, 252, 70, '#f4a261'),
      E('crate1', 'crate', 70, 340, 30, '#bc6c25'), E('crate2', 'crate', 150, 348, 26, '#dda15e'),
      E('crate3', 'crate', 404, 344, 30, '#bc6c25'), E('crate4', 'crate', 486, 352, 24, '#606c38'),
      E('fruit1', 'fruit', 104, 318, 15, '#ef476f'), E('fruit2', 'fruit', 280, 310, 16, '#ffd166'),
      E('fruit3', 'fruit', 456, 320, 14, '#06d6a0'),
      E('lantern1', 'lantern', 190, 150, 14, '#ffcf56'), E('lantern2', 'lantern', 370, 140, 14, '#ff8fa3'),
      E('lantern3', 'lantern', 280, 112, 12, '#90e0ef'),
      E('cat', 'cat', 330, 368, 16, '#6d6875'), E('sign', 'sign', 210, 356, 20, '#8a5a44'),
      E('tree', 'tree', 526, 300, 34, '#40916c'), E('bird', 'bird', 150, 110, 11, '#4361ee'),
      E('umbrella', 'umbrella', 60, 176, 30, '#7209b7'),
    ],
    diffs: [
      D('d-stall', 280, 242, 62, 'The middle awning changed', { stall2: { c: '#4361ee' } }),
      D('d-lantern', 370, 140, 26, 'A pink lantern is missing', { lantern2: { hide: true } }),
      D('d-fruit', 104, 318, 26, 'The fruit turned green', { fruit1: { c: '#06d6a0' } }),
      D('d-cat', 330, 368, 27, 'The cat flipped round', { cat: { flip: true } }),
      D('d-sign', 210, 356, 28, 'The sign grew taller', { sign: { s: 30 } }),
      D('d-crate', 486, 352, 26, 'A crate changed colour', { crate4: { c: '#e63946' } }),
      D('d-extra', 500, 150, 26, 'A balloon appeared', { add: E('balloon', 'balloon', 500, 150, 19, '#ffd166') }),
    ],
  },
  {
    name: 'Lantern Garden', sky: ['#1d3557', '#457b9d'], ground: '#1b4332', groundY: 330,
    elements: [
      E('moon', 'moon', 492, 66, 27, '#f1fa8c'),
      E('star1', 'star', 80, 60, 9, '#ffffff'), E('star2', 'star', 200, 40, 7, '#ffe66d'),
      E('star3', 'star', 330, 76, 8, '#ffffff'), E('star4', 'star', 420, 130, 6, '#ffe66d'),
      E('tree1', 'tree', 84, 262, 62, '#2d6a4f'), E('tree2', 'tree', 476, 256, 66, '#40916c'),
      E('house', 'house', 280, 262, 58, '#bc6c25'),
      E('lantern1', 'lantern', 160, 170, 16, '#ffcf56'), E('lantern2', 'lantern', 280, 140, 18, '#ff8fa3'),
      E('lantern3', 'lantern', 400, 170, 16, '#90e0ef'), E('lantern4', 'lantern', 220, 220, 12, '#ffd166'),
      E('flower1', 'flower', 70, 372, 14, '#ef476f'), E('flower2', 'flower', 150, 392, 12, '#ffd166'),
      E('flower3', 'flower', 420, 380, 14, '#c77dff'), E('flower4', 'flower', 500, 366, 12, '#ff8fa3'),
      E('pond', 'pond', 280, 384, 74, '#48cae4'), E('fish', 'fish', 280, 384, 16, '#ff9e00'),
      E('cat', 'cat', 372, 330, 16, '#f1faee'), E('sign', 'sign', 180, 336, 18, '#8a5a44'),
      E('bird', 'bird', 130, 110, 11, '#a8dadc'),
    ],
    diffs: [
      D('d-moon', 492, 66, 34, 'The moon shrank', { moon: { s: 17 } }),
      D('d-star', 200, 40, 22, 'A star went out', { star2: { hide: true } }),
      D('d-lantern', 280, 140, 30, 'The pink lantern turned blue', { lantern2: { c: '#4361ee' } }),
      D('d-flower', 70, 372, 25, 'A flower changed colour', { flower1: { c: '#ffd166' } }),
      D('d-fish', 280, 384, 28, 'The pond fish flipped', { fish: { flip: true } }),
      D('d-cat', 372, 330, 27, 'The cat vanished', { cat: { hide: true } }),
      D('d-extra', 90, 150, 26, 'A firefly balloon appeared', { add: E('balloon', 'balloon', 90, 150, 17, '#06d6a0') }),
    ],
  },
  {
    name: 'Night Train', sky: ['#22223b', '#4a4e69'], ground: '#343a40', groundY: 336,
    elements: [
      E('moon', 'moon', 80, 62, 24, '#f2e9e4'),
      E('star1', 'star', 220, 48, 8, '#ffffff'), E('star2', 'star', 380, 70, 7, '#ffe66d'),
      E('star3', 'star', 500, 44, 9, '#ffffff'),
      E('hill', 'hill', 470, 336, 150, '#2d6a4f'), E('tree1', 'tree', 500, 282, 42, '#40916c'),
      E('tree2', 'tree', 150, 292, 36, '#2d6a4f'),
      E('train', 'train', 270, 282, 96, '#9d0208'),
      E('lamp1', 'lantern', 70, 220, 14, '#ffcf56'), E('lamp2', 'lantern', 470, 214, 14, '#ffcf56'),
      E('sign', 'sign', 70, 330, 22, '#8a5a44'), E('crate', 'crate', 500, 366, 28, '#bc6c25'),
      E('cat', 'cat', 150, 372, 16, '#e0aaff'), E('bird', 'bird', 320, 110, 11, '#cdb4db'),
      E('cloud', 'cloud', 300, 140, 26, '#9a8c98'), E('flower', 'flower', 420, 392, 12, '#ff8fa3'),
    ],
    diffs: [
      D('d-train', 270, 282, 86, 'The train changed colour', { train: { c: '#4361ee' } }),
      D('d-lamp', 470, 214, 26, 'A platform lamp went out', { lamp2: { c: '#6c757d' } }),
      D('d-star', 500, 44, 22, 'A star is missing', { star3: { hide: true } }),
      D('d-cat', 150, 372, 27, 'The cat grew', { cat: { s: 25 } }),
      D('d-sign', 70, 330, 29, 'The sign flipped', { sign: { flip: true } }),
      D('d-cloud', 300, 140, 38, 'The cloud moved', { cloud: { x: 356 } }),
      D('d-extra', 180, 170, 25, 'A balloon appeared', { add: E('balloon', 'balloon', 180, 170, 18, '#ffd166') }),
    ],
  },
  {
    name: 'Bakery Lane', sky: ['#ffe5d9', '#ffcdb2'], ground: '#d8b4a0', groundY: 330,
    elements: [
      E('sun', 'sun', 500, 60, 26, '#ffb703'),
      E('cloud1', 'cloud', 140, 58, 26, '#ffffff'), E('cloud2', 'cloud', 330, 44, 20, '#fff1e6'),
      E('house1', 'bakery', 120, 246, 78, '#e5989b'), E('house2', 'house', 300, 258, 52, '#b5838d'),
      E('house3', 'house', 452, 262, 46, '#6d6875'),
      E('tree', 'tree', 526, 300, 36, '#40916c'), E('tree2', 'tree', 36, 304, 32, '#2a9d8f'),
      E('sign', 'sign', 214, 330, 20, '#8a5a44'), E('cat', 'cat', 380, 366, 16, '#3d405b'),
      E('crate1', 'crate', 90, 366, 28, '#bc6c25'), E('crate2', 'crate', 480, 372, 24, '#dda15e'),
      E('flower1', 'flower', 250, 386, 13, '#ef476f'), E('flower2', 'flower', 440, 398, 11, '#ffd166'),
      E('lantern1', 'lantern', 210, 160, 13, '#ffcf56'), E('lantern2', 'lantern', 390, 150, 13, '#ff8fa3'),
      E('bird', 'bird', 260, 104, 11, '#5b4a68'), E('umbrella', 'umbrella', 330, 330, 28, '#e63946'),
    ],
    diffs: [
      D('d-bakery', 120, 246, 70, 'The bakery turned teal', { house1: { c: '#2a9d8f' } }),
      D('d-lantern', 390, 150, 25, 'A lantern is missing', { lantern2: { hide: true } }),
      D('d-umbrella', 330, 330, 38, 'The umbrella changed colour', { umbrella: { c: '#4361ee' } }),
      D('d-cat', 380, 366, 27, 'The cat flipped', { cat: { flip: true } }),
      D('d-flower', 250, 386, 24, 'A flower grew', { flower1: { s: 21 } }),
      D('d-bird', 260, 104, 23, 'The bird moved', { bird: { x: 310, y: 84 } }),
      D('d-extra', 60, 150, 25, 'A balloon appeared', { add: E('balloon', 'balloon', 60, 150, 18, '#c77dff') }),
    ],
  },
  {
    name: 'Mountain Camp', sky: ['#caf0f8', '#e0fbfc'], ground: '#74c69d', groundY: 326,
    elements: [
      E('sun', 'sun', 76, 62, 27, '#ffd60a'),
      E('cloud1', 'cloud', 300, 54, 27, '#ffffff'), E('cloud2', 'cloud', 478, 84, 22, '#ffffff'),
      E('mountain', 'mountain', 280, 326, 190, '#6c757d'),
      E('tent1', 'tent', 130, 306, 56, '#e76f51'), E('tent2', 'tent', 420, 314, 48, '#2a9d8f'),
      E('tree1', 'tree', 56, 292, 44, '#1b4332'), E('tree2', 'tree', 516, 288, 48, '#2d6a4f'),
      E('tree3', 'tree', 240, 318, 34, '#40916c'),
      E('fire', 'fire', 280, 366, 22, '#fb8500'), E('crate', 'crate', 350, 380, 26, '#bc6c25'),
      E('lantern', 'lantern', 180, 356, 13, '#ffcf56'), E('sign', 'sign', 470, 372, 19, '#8a5a44'),
      E('cat', 'cat', 90, 386, 15, '#6d6875'), E('bird1', 'bird', 180, 104, 12, '#4361ee'),
      E('bird2', 'bird', 226, 128, 9, '#4361ee'), E('flower', 'flower', 510, 400, 12, '#ef476f'),
      E('pond', 'pond', 150, 402, 52, '#48cae4'),
    ],
    diffs: [
      D('d-tent', 130, 306, 52, 'The orange tent turned purple', { tent1: { c: '#7209b7' } }),
      D('d-fire', 280, 366, 32, 'The campfire shrank', { fire: { s: 12 } }),
      D('d-bird', 226, 128, 22, 'A bird vanished', { bird2: { hide: true } }),
      D('d-lantern', 180, 356, 25, 'The lantern went out', { lantern: { c: '#8d99ae' } }),
      D('d-cat', 90, 386, 26, 'The cat moved', { cat: { x: 128 } }),
      D('d-flower', 510, 400, 23, 'A flower changed colour', { flower: { c: '#ffd166' } }),
      D('d-extra', 430, 160, 26, 'A balloon appeared', { add: E('balloon', 'balloon', 430, 160, 19, '#ef476f') }),
      D('d-sign', 470, 372, 27, 'The sign grew', { sign: { s: 28 } }),
    ],
  },
];

export function rightElements(level) {
  const byId = new Map(level.elements.map((e) => [e.id, { ...e }]));
  const added = [];
  for (const diff of level.diffs) {
    for (const [id, patch] of Object.entries(diff.patch)) {
      if (id === 'add') added.push({ ...patch });
      else if (byId.has(id)) Object.assign(byId.get(id), patch);
    }
  }
  return [...byId.values(), ...added].filter((e) => !e.hide);
}
