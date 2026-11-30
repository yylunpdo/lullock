// Lullock — renderer: the still pool, the ring of moon tiles, the stars,
// the rising full moon and the breathing circle, all drawn on one canvas.
// The scene dims smoothly with each lock; nothing flashes or startles.
import { PALETTE, TILE_COUNT, CANVAS_WIDTH, CANVAS_HEIGHT } from './config.js';
import { tileAngle, dimLevel } from './puzzle.js';
import { breathProgress, breathLabel } from './breathe.js';

function moonPhaseArc(ctx, x, y, r, phase) {
  // phase 0..11 around the ring: draw a disc whose lit part grows and
  // shrinks like the moon, using two overlapping circles.
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = '#e9e2c8';
  ctx.fill();
  ctx.clip();
  const lit = Math.abs(phase - 6) / 6;
  ctx.beginPath();
  const offset = (1 - lit) * r * 1.6 * (phase <= 6 ? 1 : -1);
  ctx.arc(x + offset, y, r, 0, Math.PI * 2);
  ctx.fillStyle = '#5a5f6e';
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(233,228,212,0.5)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

export function drawScene(ctx, puzzle, breathing, now) {
  const w = CANVAS_WIDTH;
  const h = CANVAS_HEIGHT;
  const dim = dimLevel(puzzle);
  const cx = w / 2;
  const cy = h / 2 + 10;
  const ringR = 235;

  // Sky: darker with every lock.
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(1, PALETTE.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Stars: one lights for each locked tile.
  for (let i = 0; i < TILE_COUNT; i += 1) {
    const sx = 60 + ((i * 97) % (w - 120));
    const sy = 40 + ((i * 53) % 90);
    const lit = i < puzzle.lockedCount;
    ctx.globalAlpha = lit ? 0.95 : 0.25;
    ctx.fillStyle = PALETTE.star;
    ctx.beginPath();
    ctx.arc(sx, sy, lit ? 3.5 : 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // The full moon rises as tiles lock, full and high at twelve.
  const moonY = 120 - dim * 55;
  const moonR = 26 + dim * 22;
  ctx.globalAlpha = 0.35 + dim * 0.65;
  ctx.fillStyle = '#f2e9c9';
  ctx.beginPath();
  ctx.arc(w - 150, moonY, moonR, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.12 + dim * 0.1;
  ctx.beginPath();
  ctx.arc(w - 150, moonY, moonR + 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // The still pool.
  ctx.fillStyle = PALETTE.pool;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 330, 250, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(61,90,122,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 330, 250, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(233,228,212,0.18)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 20, 260, 190, 0, 0.15, Math.PI - 0.15);
  ctx.stroke();

  // The ring of moon-phase tiles.
  for (const tile of puzzle.tiles) {
    const angle = ((tileAngle(puzzle, tile) - 90) * Math.PI) / 180;
    const x = cx + Math.cos(angle) * ringR;
    const y = cy + Math.sin(angle) * ringR * 0.78;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillStyle = tile.locked ? PALETTE.tileLocked : PALETTE.tile;
    ctx.globalAlpha = tile.locked ? 1 : 0.82;
    ctx.beginPath();
    ctx.roundRect(-26, -26, 52, 52, 12);
    ctx.fill();
    ctx.strokeStyle = tile.locked ? PALETTE.gold : 'rgba(233,228,212,0.4)';
    ctx.lineWidth = tile.locked ? 2.5 : 1;
    ctx.stroke();
    ctx.restore();
    moonPhaseArc(ctx, x, y, 15, tile.id);
    if (tile.locked) {
      ctx.fillStyle = PALETTE.gold;
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✦', x, y - 34);
    }
  }

  // Centre of the pool: the count of lit stars, and the hint.
  // While the breathing cue is open it owns the centre instead.
  if (!breathing.active) {
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = 'center';
    ctx.font = '600 30px Georgia, serif';
    ctx.fillText('The Moonpool', cx, cy - 8);
    ctx.font = '16px Georgia, serif';
    ctx.fillStyle = PALETTE.textDim;
    const stars = '✦ '.repeat(puzzle.lockedCount) + '· '.repeat(TILE_COUNT - puzzle.lockedCount);
    ctx.fillText(stars.trim(), cx, cy + 22);
    ctx.font = '15px Georgia, serif';
    ctx.fillText('drag the ring slowly · or press ← → · settle each moon on its home', cx, cy + 52);
  }

  // The dimming veil: a little darker with every lock, never a jump.
  ctx.fillStyle = `rgba(8, 10, 22, ${(dim * 0.55).toFixed(3)})`;
  ctx.fillRect(0, 0, w, h);

  // Breathing cue: a soft circle that grows and shrinks with the breath.
  if (breathing.active) {
    const p = breathProgress(breathing, now);
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 60 + p * 70, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = PALETTE.text;
    ctx.font = '600 34px Georgia, serif';
    ctx.fillText(breathLabel(breathing), cx, cy + 12);
    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = PALETTE.textDim;
    ctx.fillText(
      breathing.done ? 'the moon is full · sleep well' : `breath ${breathing.breath} of 4 · slow and easy`,
      cx,
      cy + 150,
    );
    ctx.globalAlpha = 1;
  }

  // Title and footer stay readable as the scene darkens.
  ctx.fillStyle = PALETTE.text;
  ctx.textAlign = 'left';
  ctx.font = '600 22px Georgia, serif';
  ctx.fillText('Lullock', 28, 40);
  ctx.font = '14px Georgia, serif';
  ctx.fillStyle = PALETTE.textDim;
  ctx.fillText('a bedtime puzzle that dims you to sleep · no score, no timer', 28, h - 24);
  ctx.textAlign = 'right';
  ctx.fillText('drag or ← → to turn the ring', w - 28, h - 24);
}
