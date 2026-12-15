[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khd2955334636-dot/twin-lanterns-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khd2955334636-dot/twin-lanterns-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Twin Lanterns — Spot the Difference

An original spot-the-difference game built for the make.fun bounty
"Make the best spot the difference game".

Two near-identical painted pictures sit side by side. Click a difference
on either picture to ring it on both, and find them all before the
lanterns burn down.

## Play

Open `game/index.html` in a desktop browser — it plays fully offline,
with no network requests, no images and no fonts. Every scene is drawn
from code (`game/src/scenes.js` + `game/src/paint.js`).

- **Mouse:** click a difference on either picture.
- **Keyboard:** arrow keys move the crosshair (Shift = faster),
  Enter/Space marks a guess, H = hint, R = restart, M = mute,
  1–6 = jump to an unlocked level, D = difficulty, Esc = title.

## Features

- Six original places: Harbour Dawn, Market Morning, Lantern Garden,
  Night Train, Bakery Lane and Mountain Camp — each with 7–8 differences
  (colour changes, vanished objects, flipped cats, moved buoys, surprise
  balloons…).
- A big "differences left" counter with progress dots, countdown timer,
  streak scoring, mistake hearts, limited hints and time bonuses.
- Three difficulties (Cozy / Classic / Lantern Master) that change time,
  click radius, mistakes, hints and score multiplier.
- Level unlocking, best-score saving, particle bursts, screen shake,
  hanging-lantern ambience and WebAudio chimes (no audio files).

## Entry layout

- `main.ts` — Node 22 program that copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` via `vendor/makefun-game.ts`
  (the make.fun kit library, unmodified).
- `game/` — the static game. `screenshots/` — real renders of it.
- Run locally: `node serve.ts`, then open http://localhost:8080
- Build the dossier: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

MIT licensed — see `LICENSE`.
