// Lullock — puzzle state: the ring of moon-phase tiles and their homes.
// Deterministic: the opening scramble comes from a fixed seed, so every
// session starts from the same quiet arrangement. No score, no timer, no fail.
import { TILE_COUNT, SEED, SNAP_DEGREES } from './config.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createPuzzle() {
  const rand = mulberry32(SEED);
  // Home of tile i sits at angle i * 30 degrees around the ring.
  // The ring starts scrambled by a fixed offset plus a fixed per-tile
  // nudge, so the player always turns the same gentle puzzle.
  const scramble = 137 + Math.floor(rand() * 24);
  const tiles = [];
  for (let i = 0; i < TILE_COUNT; i += 1) {
    const nudge = (rand() - 0.5) * 24;
    tiles.push({ id: i, home: i * (360 / TILE_COUNT), nudge, locked: false });
  }
  return {
    tiles,
    rotation: scramble,
    targetRotation: scramble,
    lockedCount: 0,
    complete: false,
  };
}

function angleDistance(a, b) {
  let d = (a - b) % 360;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d;
}

export function tileAngle(puzzle, tile) {
  return (tile.home + tile.nudge + puzzle.rotation) % 360;
}

export function tileIsHome(puzzle, tile) {
  return Math.abs(angleDistance(tileAngle(puzzle, tile), tile.home)) <= SNAP_DEGREES;
}

// Settle the ring: lock every tile resting on its home. Returns the ids
// that locked on this settle, so the renderer can light their stars and
// the audio can answer with one soft chime each.
export function settleRing(puzzle) {
  const newly = [];
  if (puzzle.complete) return newly;
  for (const tile of puzzle.tiles) {
    if (!tile.locked && tileIsHome(puzzle, tile)) {
      tile.locked = true;
      newly.push(tile.id);
    }
  }
  puzzle.lockedCount = puzzle.tiles.filter((t) => t.locked).length;
  if (puzzle.lockedCount === TILE_COUNT) puzzle.complete = true;
  return newly;
}

export function lockTiles(puzzle, ids) {
  for (const id of ids) {
    const tile = puzzle.tiles[id];
    if (tile && !tile.locked) tile.locked = true;
  }
  puzzle.lockedCount = puzzle.tiles.filter((t) => t.locked).length;
  if (puzzle.lockedCount === TILE_COUNT) puzzle.complete = true;
}

export function dimLevel(puzzle) {
  return puzzle.lockedCount / TILE_COUNT;
}
