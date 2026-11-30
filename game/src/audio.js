// Lullock — generated sound: a low warm pad and one soft chime per lock.
// No audio files: every tone is synthesised with WebAudio when the player
// first interacts, and the pad quiets one step per locked tile.
import { TILE_COUNT } from './config.js';

export function createAudio() {
  const audio = {
    ctx: null,
    padGain: null,
    padNodes: [],
    started: false,
    volumeStep: 0,
  };
  audio.ensure = function ensure() {
    if (audio.ctx) {
      if (audio.ctx.state === 'suspended') audio.ctx.resume();
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    audio.ctx = ctx;
    const gain = ctx.createGain();
    gain.gain.value = 0.05;
    gain.connect(ctx.destination);
    audio.padGain = gain;
    // A slow major-seventh pad: three detuned sine voices, very low.
    const freqs = [110.0, 164.81, 220.0, 277.18];
    for (const freq of freqs) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const voice = ctx.createGain();
      voice.gain.value = 0.25;
      osc.connect(voice);
      voice.connect(gain);
      osc.start();
      audio.padNodes.push(osc);
    }
    audio.started = true;
  };
  // One step quieter per locked tile; the last step leaves only a whisper.
  audio.setQuietStep = function setQuietStep(lockedCount) {
    audio.volumeStep = lockedCount;
    if (!audio.padGain || !audio.ctx) return;
    const level = 0.05 * (1 - (lockedCount / TILE_COUNT) * 0.8);
    audio.padGain.gain.linearRampToValueAtTime(level, audio.ctx.currentTime + 1.2);
  };
  audio.chime = function chime() {
    if (!audio.ctx) return;
    const ctx = audio.ctx;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 523.25;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 2.0);
  };
  return audio;
}
