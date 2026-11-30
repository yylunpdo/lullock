// Lullock — The Moonpool: shared constants for the bedtime puzzle.
// One slow rotating puzzle: 12 moon-phase tiles ring a still pool.
// Each tile locked home dims the scene one step and quiets the pad one step.
// Twelve locked tiles raise the full moon and open the breathing cue.
export const TILE_COUNT = 12;
export const SEED = 20261130;
export const SNAP_DEGREES = 5;
export const ROTATION_STEP_DEGREES = 10;
export const BREATH_COUNT = 4;
export const BREATH_IN_MS = 5000;
export const BREATH_OUT_MS = 5000;
export const DIM_PER_LOCK = 0.055;
export const BASE_BRIGHTNESS = 1.0;
export const CANVAS_WIDTH = 1120;
export const CANVAS_HEIGHT = 700;
export const PALETTE = {
  skyTop: '#2e3d5c',
  skyBottom: '#1a2338',
  pool: '#22344f',
  poolGlow: '#3d5a7a',
  tile: '#d9d4c5',
  tileLocked: '#f2e9c9',
  gold: '#e8c96a',
  star: '#f5e9b8',
  text: '#e9e4d4',
  textDim: '#b9bfae',
};
export const PHASE_GLYPHS = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘', '🌑', '🌒', '🌓', '🌔'];
