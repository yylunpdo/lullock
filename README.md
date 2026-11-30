# Lullock — The Moonpool

[![make.fun · u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95.svg)](https://make.fun/c/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![rank](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/yylunpdo/lullock/rank.svg)](https://make.fun/c/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![reward](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/yylunpdo/lullock/reward.svg)](https://make.fun/c/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)

**Lullock: the bedtime puzzle that dims you to sleep** — an entry for the [make.fun](https://make.fun) bounty of the same name.

## The game

The Moonpool is one slow rotating puzzle: twelve moon-phase tiles ring a
still pool. Drag the ring — or press the left and right arrow keys — to turn
it gently. When a tile settles on its home it locks with a soft chime and a
lit star. Every lock dims the scene one step and quiets the pad one step.
Lock all twelve and the full moon rises, then a short breathing cue closes
the session: four slow breaths, about five seconds in and five seconds out,
and a quiet "goodnight".

There is no score, no timer, no fail state and no fast action. The whole
point is a calm wind down for an adult who plays to switch off.

## How to play

Serve the `game/` directory with any static HTTP server and open
`index.html` in desktop Chrome. No install, no network: every script is a
file under `game/`, and all sound is synthesised live with WebAudio.

```sh
cd game && python3 -m http.server 8000
# open http://127.0.0.1:8000/index.html
```

- Drag the ring, or press `←` / `→`, to turn it slowly.
- A tile locks when it rests on its home; the ring eases, never snaps.
- `?shot=start` opens the bright start, `?shot=dim` a half-dimmed scene,
  `?shot=breathe` the closing breathing cue.

## Structure

- `game/index.html` — the page: canvas, calm low-contrast styling.
- `game/src/config.js` — constants: tile count, seed, breath timings, palette.
- `game/src/puzzle.js` — the ring state: deterministic scramble, homes, locking.
- `game/src/render.js` — the pool, the moon tiles, the stars, the dimming veil.
- `game/src/audio.js` — the generated pad and the soft lock chime (WebAudio).
- `game/src/breathe.js` — the four-breath closing cue.
- `game/src/input.js` — drag and arrow-key turning with eased rotation.
- `game/src/main.js` — wires it all together.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` with `buildDossier` from
  `vendor/makefun-game.ts`.
- `screenshots/` — real renders of the game: the bright start, the dimmed
  middle, and the breathing cue.

## License

MIT — see [LICENSE](LICENSE).
