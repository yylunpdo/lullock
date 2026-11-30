// Lullock — The Moonpool: entry point that wires puzzle, input, sound,
// renderer and the closing breathing cue together.
// ?shot=start shows the bright opening, ?shot=dim a half-dimmed scene,
// ?shot=breathe the breathing cue, so the maker can take honest screenshots.
import { CANVAS_WIDTH, CANVAS_HEIGHT } from './config.js';
import { createPuzzle, lockTiles } from './puzzle.js';
import { createAudio } from './audio.js';
import { createBreathing, startBreathing, breathingPhase } from './breathe.js';
import { createInput } from './input.js';
import { drawScene } from './render.js';

const canvas = document.getElementById('pool');
const ctx = canvas.getContext('2d');
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

const puzzle = createPuzzle();
const audio = createAudio();
const breathing = createBreathing();

function openBreathing(now) {
  if (!breathing.active) startBreathing(breathing, now);
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot === 'dim') {
  // Seven moons home: the scene already dimmed, the pad already quieter.
  lockTiles(puzzle, [0, 1, 2, 3, 4, 5, 6]);
} else if (shot === 'breathe') {
  lockTiles(puzzle, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  openBreathing(performance.now());
}

createInput(canvas, puzzle, audio, () => {}, () => openBreathing(performance.now()));

// Test hook: the maker checks the session state without touching the game.
window.__lullock = { puzzle, breathing };

function frame(now) {
  breathingPhase(breathing, now);
  drawScene(ctx, puzzle, breathing, now);
  window.requestAnimationFrame(frame);
}
window.requestAnimationFrame(frame);
