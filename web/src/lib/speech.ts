'use client';

import { getSettings } from './settings';
import { getHero } from './hero';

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
  'Frau Hansen': { voice: 'Kore', male: false },
  Jonas: { voice: 'Fenrir', male: true },
  'Frau Wagner': { voice: 'Vindemiatrix', male: false },
  Ana: { voice: 'Autonoe', male: false },
  'Herr Yilmaz': { voice: 'Algenib', male: true },
};
const DEFAULT = { voice: 'Kore', male: false };
const HERO_VOICES = {
  m: { voice: 'Achird', male: true },
  f: { voice: 'Despina', male: false },
  d: { voice: 'Zephyr', male: false },
};
export function voiceOf(who?: string) {
  const hero = getHero();
  if (who && who === hero.name) return hero.original ? VOICES.Zillur : HERO_VOICES[hero.form];
  return VOICES[who ?? ''] ?? DEFAULT;
}

/** Which speech engine the server uses; part of the address so browsers don't keep old clips. */
let engine = '';

export const audioUrl = (text: string, who?: string) =>
  `/api/audio?v=${voiceOf(who).voice}&e=${engine}&t=${encodeURIComponent(text.trim())}`;

let natural: Promise<boolean> | null = null;
/** The answer of hasNaturalVoices() once it is known. */
let naturalNow: boolean | null = null;
/** Whether the server can make natural voices. Asked once per visit. */
export function hasNaturalVoices() {
  natural ??= fetch('/api/audio/status')
    .then((r) => (r.ok ? r.json() : { natural: false }))
    .then((s: { natural?: boolean; engine?: string | null }) => {
      engine = s.engine ?? '';
      return Boolean(s.natural);
    })
    .catch(() => false)
    .then((n) => (naturalNow = n));
  return natural;
}

/*
 * iPhones only allow sound that starts directly inside a tap. So:
 * - one audio element is reused for every clip and unlocked by the first tap,
 * - the device voice is also unlocked by the first tap,
 * - and a tap never waits for the network before it starts speaking.
 */
const SILENCE =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
let player: HTMLAudioElement | null = null;
let unlocked = false;
const unlockHooks: (() => void)[] = [];
/** Runs fn inside the first tap (used by the sound effects). */
export const onUnlock = (fn: () => void) => (unlocked ? fn() : unlockHooks.push(fn));

function getPlayer() {
  player ??= new Audio();
  player.setAttribute('playsinline', '');
  return player;
}

export function unlockAudio() {
  if (unlocked || typeof window === 'undefined') return;
  unlocked = true;
  try {
    const el = getPlayer();
    el.src = SILENCE;
    void el.play().catch(() => undefined);
  } catch {
    /* ignore */
  }
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    window.speechSynthesis.speak(u);
  }
  for (const fn of unlockHooks.splice(0)) fn();
}

if (typeof window !== 'undefined') {
  void hasNaturalVoices();
  // Voices that an earlier version stored on the phone (about 130 MB) are no longer needed.
  if ('caches' in window) void caches.delete('piper-voices-v1').catch(() => undefined);
  for (const ev of ['pointerdown', 'touchend', 'keydown'] as const)
    window.addEventListener(ev, unlockAudio, { capture: true, passive: true });
}

let audio: HTMLAudioElement | null = null;
let token = 0; // bumps when the current sound must stop
let seq = 0; // bumps when a running sequence must stop
const failed = new Set<string>();

function halt() {
  token++;
  if (audio) {
    audio.pause();
    audio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    const s = window.speechSynthesis;
    // cancel() when nothing is playing makes the next speak() silent on some iPhones.
    if (s.speaking || s.pending) s.cancel();
  }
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
  unlockAudio();
  halt();
  const mine = token;
  const url = audioUrl(text, who);
  // Decide without waiting when we can, so the sound still starts inside the tap.
  const useClip = !failed.has(url) && (naturalNow ?? (await hasNaturalVoices()));
  if (useClip) {
    if (mine !== token) return;
    try {
      await playClip(url, slow ? 0.8 : 1, mine);
      return;
    } catch {
      if (mine !== token) return;
      failed.add(url); // the device voice takes over for this sentence, for a while
      setTimeout(() => failed.delete(url), 20_000);
    }
  }
  if (mine === token) await deviceVoice(text, who, slow ? 0.75 : 0.92);
}

function playClip(url: string, rate: number, mine: number) {
  return new Promise<void>((resolve, reject) => {
    const el = getPlayer();
    el.onended = el.onerror = el.onpause = null;
    el.src = url;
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
    let over = false;
    const end = () => {
      if (over) return;
      over = true;
      resolve();
    };
    u.onend = end;
    u.onerror = end;
    // Some phones never report the end: give up after a generous time.
    setTimeout(end, 1500 + (text.length * 120) / rate);
    const synth = window.speechSynthesis;
    if (synth.paused) synth.resume();
    synth.speak(u);
  });
}
