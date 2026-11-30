// Lullock — input: drag the ring or press the arrow keys.
// The ring turns at a gentle pace and eases to rest; on rest the tiles
// settle and any tile on its home locks with a soft chime.
import { ROTATION_STEP_DEGREES } from './config.js';
import { settleRing } from './puzzle.js';

export function createInput(canvas, puzzle, audio, onLock, onComplete) {
  let dragging = false;
  let lastX = 0;
  let restTimer = 0;

  function settle() {
    const newly = settleRing(puzzle);
    if (newly.length > 0) {
      for (const id of newly) {
        void id;
        audio.chime();
      }
      audio.setQuietStep(puzzle.lockedCount);
      onLock(newly);
      if (puzzle.complete) onComplete();
    }
  }

  function scheduleSettle() {
    window.clearTimeout(restTimer);
    restTimer = window.setTimeout(settle, 450);
  }

  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    lastX = event.clientX;
    audio.ensure();
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    lastX = event.clientX;
    // Gentle: a full drag across the canvas turns the ring one tile.
    puzzle.targetRotation += dx * 0.12;
    scheduleSettle();
  });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    scheduleSettle();
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      audio.ensure();
      puzzle.targetRotation += event.key === 'ArrowRight' ? ROTATION_STEP_DEGREES : -ROTATION_STEP_DEGREES;
      scheduleSettle();
    }
  });

  // Eased rotation: the ring glides toward its target, never snaps.
  function tick() {
    const diff = puzzle.targetRotation - puzzle.rotation;
    puzzle.rotation += diff * 0.08;
    if (Math.abs(diff) < 0.05) puzzle.rotation = puzzle.targetRotation;
    window.requestAnimationFrame(tick);
  }
  window.requestAnimationFrame(tick);
  return { settle };
}
