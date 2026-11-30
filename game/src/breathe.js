// Lullock — breathing cue: four slow breaths that close the session.
// About five seconds in, five seconds out, with the words on screen.
// No timer is shown anywhere else in the game; this is the only paced part.
import { BREATH_COUNT, BREATH_IN_MS, BREATH_OUT_MS } from './config.js';

export function createBreathing() {
  return {
    active: false,
    breath: 0,
    phase: 'in',
    phaseStart: 0,
    done: false,
  };
}

export function startBreathing(breathing, now) {
  breathing.active = true;
  breathing.breath = 1;
  breathing.phase = 'in';
  breathing.phaseStart = now;
  breathing.done = false;
}

export function breathingPhase(breathing, now) {
  if (!breathing.active || breathing.done) return breathing;
  const elapsed = now - breathing.phaseStart;
  const phaseMs = breathing.phase === 'in' ? BREATH_IN_MS : BREATH_OUT_MS;
  if (elapsed < phaseMs) return breathing;
  if (breathing.phase === 'in') {
    breathing.phase = 'out';
    breathing.phaseStart = now;
  } else if (breathing.breath < BREATH_COUNT) {
    breathing.breath += 1;
    breathing.phase = 'in';
    breathing.phaseStart = now;
  } else {
    breathing.done = true;
  }
  return breathing;
}

// 0 at the start of a breath, 1 at its end; the renderer's moon-circle
// grows on "in" and shrinks on "out".
export function breathProgress(breathing, now) {
  const phaseMs = breathing.phase === 'in' ? BREATH_IN_MS : BREATH_OUT_MS;
  const p = Math.min(1, Math.max(0, (now - breathing.phaseStart) / phaseMs));
  return breathing.phase === 'in' ? p : 1 - p;
}

export function breathLabel(breathing) {
  if (breathing.done) return 'goodnight';
  return breathing.phase === 'in' ? 'breathe in' : 'breathe out';
}
