'use client';

import { getSettings } from './settings';

/** Each character of the story speaks with their own natural voice. */
const VOICES: Record<string, { voice: string; male: boolean }> = {
  Zillur: { voice: 'Achird', male: true },
  Lena: { voice: 'Aoede', male: false },
  'Frau Weber': { voice: 'Gacrux', male: false },
  Karim: { voice: 'Puck', male: true },
  Erzähler: { voice: 'Charon', male: true },
  'Herr Brandt': { voice: 'Orus', male: true },
  Nora: { voice: 'Leda', male: false },
  'Frau Klein': { voice: 'Sulafat', male: false },
  'Frau Sommer': { voice: 'Kore', male: false },
};
const DEFAULT = { voice: 'Kore', male: false };
export const voiceOf = (who?: string) => VOICES[who ?? ''] ?? DEFAULT;

export const audioUrl = (text: string, who?: string) =>
  `/api/audio?v=${voiceOf(who).voice}&t=${encodeURIComponent(text.trim())}`;

let natural: Promise<boolean> | null = null;
/** Whether the server can make natural voices. Asked once per visit. */
export function hasNaturalVoices() {
  natural ??= fetch('/api/audio/status')
    .then((r) => (r.ok ? r.json() : { natural: false }))
    .then((s: { natural?: boolean }) => Boolean(s.natural))
    .catch(() => false);
  return natural;
}

let audio: HTMLAudioElement | null = null;
let token = 0; // bumps when the current sound must stop
let seq = 0; // bumps when a running sequence must stop
const failed = new Set<string>();

function halt() {
  token++;
  if (audio) {
    audio.pause();
    audio.removeAttribute('src');
    audio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
}

export function stopSpeaking() {
  seq++;
  halt();
}

/** Speaks one German sentence and resolves when it has finished (or was stopped). */
export function say(text: string, who?: string, options: { slow?: boolean } = {}) {
  seq++;
  return speakOne(text, who, options.slow ?? getSettings().slow);
}

/** Speaks several lines one after another; any other sound stops the sequence. */
export async function sayAll(lines: { text: string; who?: string }[]) {
  const mine = ++seq;
  for (const line of lines) {
    if (mine !== seq) return;
    await speakOne(line.text, line.who, getSettings().slow);
    await new Promise((r) => setTimeout(r, 250));
  }
}

async function speakOne(text: string, who: string | undefined, slow: boolean): Promise<void> {
  halt();
  const mine = token;
  const url = audioUrl(text, who);
  if (!failed.has(url) && (await hasNaturalVoices())) {
    if (mine !== token) return;
    try {
      await playClip(url, slow ? 0.8 : 1, mine);
      return;
    } catch {
      if (mine !== token) return;
      failed.add(url); // the device voice takes over for this sentence
    }
  }
  if (mine === token) await deviceVoice(text, who, slow ? 0.75 : 0.92);
}

function playClip(url: string, rate: number, mine: number) {
  return new Promise<void>((resolve, reject) => {
    const el = new Audio(url);
    el.playbackRate = rate;
    el.preservesPitch = true;
    audio = el;
    el.onended = () => resolve();
    el.onerror = () => reject(new Error('clip'));
    el.onpause = () => {
      if (mine !== token) resolve(); // stopped on purpose
    };
    el.play().catch(reject);
  });
}

/** Loads clips in the background so they play at once later. */
export async function warm(lines: { text: string; who?: string }[]) {
  if (!(await hasNaturalVoices())) return;
  for (const line of lines.slice(0, 12)) {
    await fetch(audioUrl(line.text, line.who), { priority: 'low' } as RequestInit).catch(() => undefined);
  }
}

const GOOD = /natural|neural|premium|enhanced|online|wavenet|google/i;
const MALE = /markus|yannick|viktor|conrad|stefan|hans|klaus|daniel|florian|killian|jonas|männlich|male/i;
const FEMALE = /anna|petra|helena|katja|marlene|vicki|hedda|amala|seraphina|louisa|female|weiblich/i;

function pickVoice(male: boolean) {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('de'));
  const score = (v: SpeechSynthesisVoice) =>
    (GOOD.test(v.name) ? 4 : 0) + ((male ? MALE : FEMALE).test(v.name) ? 2 : 0) + (v.localService ? 0 : 1);
  return voices.sort((a, b) => score(b) - score(a))[0];
}

function deviceVoice(text: string, who: string | undefined, rate: number) {
  return new Promise<void>((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    u.rate = rate;
    const voice = pickVoice(voiceOf(who).male);
    if (voice) u.voice = voice;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}
