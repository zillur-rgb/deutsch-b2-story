'use client';

import { getSettings } from './settings';
import { onUnlock } from './speech';

let ctx: AudioContext | null = null;

// iPhones start an AudioContext only inside a tap.
if (typeof window !== 'undefined')
  onUnlock(() => {
    try {
      ctx ??= new AudioContext();
      void ctx.resume();
    } catch {
      /* no audio on this device */
    }
  });

function tone(freq: number, at: number, length: number, type: OscillatorType = 'sine', volume = 0.12) {
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  const start = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

function play(notes: [number, number, number, OscillatorType?][]) {
  if (!getSettings().sounds || typeof window === 'undefined') return;
  try {
    for (const [f, at, len, type] of notes) tone(f, at, len, type);
  } catch {
    /* no audio on this device */
  }
}

export const sfx = {
  ok: () => play([[659, 0, 0.12], [988, 0.09, 0.25]]),
  no: () => play([[196, 0, 0.18, 'triangle'], [165, 0.12, 0.28, 'triangle']]),
  tap: () => play([[880, 0, 0.05]]),
  pair: () => play([[784, 0, 0.1], [1047, 0.06, 0.15]]),
  done: () => play([[523, 0, 0.15], [659, 0.12, 0.15], [784, 0.24, 0.15], [1047, 0.36, 0.4]]),
};
