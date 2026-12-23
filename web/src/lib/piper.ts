'use client';

/*
 * Offline German voices with Piper (https://github.com/rhasspy/piper), free and
 * running on the learner's own phone:
 * - the speech engine (onnxruntime-web) comes from jsdelivr,
 * - the German pronunciation module (espeak-ng, trimmed to German) is in /public/piper,
 * - two voices (Thorsten, male; Kerstin, female) are downloaded once from Hugging Face
 *   into the browser's Cache Storage, only after the learner asks for it.
 */

const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/';
const HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/de/de_DE/';
const CACHE = 'piper-voices-v1';
const FLAG = 'piper';

export const PIPER_VOICES = {
  male: `${HF}thorsten/medium/de_DE-thorsten-medium.onnx`,
  female: `${HF}kerstin/low/de_DE-kerstin-low.onnx`,
} as const;
type Gender = keyof typeof PIPER_VOICES;
/** About what the first download costs, in MB (engine + voices). */
export const PIPER_MB = 140;

// Minimal shapes of the two libraries loaded at run time.
interface OrtTensor {
  data: Float32Array;
}
interface OrtSession {
  run(feeds: Record<string, unknown>): Promise<Record<string, OrtTensor>>;
}
interface Ort {
  env: { wasm: { wasmPaths: string; numThreads: number } };
  Tensor: new (type: string, data: unknown, dims?: number[]) => unknown;
  InferenceSession: { create(model: ArrayBuffer, options: object): Promise<OrtSession> };
}
interface PhonemizeModule {
  callMain(args: string[]): void;
}
type CreatePhonemize = (m: object) => Promise<PhonemizeModule>;
declare global {
  interface Window {
    ort?: Ort;
    createPiperPhonemize?: CreatePhonemize;
  }
}
interface VoiceConfig {
  audio: { sample_rate: number };
  espeak: { voice: string };
  inference: { noise_scale: number; length_scale: number; noise_w: number };
  speaker_id_map?: Record<string, number>;
}

/** Whether the learner has turned the offline voices on (and downloaded them). */
export function piperOn() {
  try {
    return typeof window !== 'undefined' && localStorage.getItem(FLAG) === 'on';
  } catch {
    return false;
  }
}

function setOn(on: boolean) {
  try {
    if (on) localStorage.setItem(FLAG, 'on');
    else localStorage.removeItem(FLAG);
  } catch {
    /* ignore */
  }
}

const scripts = new Map<string, Promise<void>>();
function loadScript(src: string) {
  let p = scripts.get(src);
  if (!p) {
    p = new Promise<void>((resolve, reject) => {
      const el = document.createElement('script');
      el.src = src;
      el.async = true;
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve();
      el.onerror = () => {
        scripts.delete(src);
        reject(new Error(`load ${src}`));
      };
      document.head.appendChild(el);
    });
    scripts.set(src, p);
  }
  return p;
}

/** Fetches a file with progress and keeps it in Cache Storage. */
async function cached(url: string, onBytes?: (n: number) => void): Promise<Response> {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(url);
  if (hit) return hit;
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`download ${url}: ${res.status}`);
  const reader = res.body.getReader();
  const parts: BlobPart[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    onBytes?.(value.length);
  }
  const blob = new Blob(parts);
  await cache.put(url, new Response(blob, { headers: { 'content-type': 'application/octet-stream' } }));
  return new Response(blob);
}

/** Downloads everything the offline voices need; progress goes from 0 to 1. */
export async function installPiper(progress: (share: number) => void) {
  const expected = PIPER_MB * 1_000_000;
  let got = 0;
  const count = (n: number) => {
    got += n;
    progress(Math.min(0.99, got / expected));
  };
  for (const g of Object.keys(PIPER_VOICES) as Gender[]) {
    await cached(`${PIPER_VOICES[g]}.json`);
    await cached(PIPER_VOICES[g], count);
  }
  await engine();
  // The engine's own .wasm (about 11 MB) is loaded and kept by the browser on first use.
  await synthesize('Hallo!', true, false);
  setOn(true);
  progress(1);
}

export async function removePiper() {
  setOn(false);
  clips.forEach((url) => URL.revokeObjectURL(url));
  clips.clear();
  sessions.clear();
  await caches.delete(CACHE).catch(() => undefined);
}

let ortReady: Promise<Ort> | null = null;
function engine() {
  ortReady ??= (async () => {
    await Promise.all([loadScript(`${ORT}ort.wasm.min.js`), loadScript('/piper/piper_phonemize.js')]);
    const ort = window.ort;
    if (!ort || !window.createPiperPhonemize) throw new Error('engine');
    ort.env.wasm.wasmPaths = ORT;
    ort.env.wasm.numThreads = 1; // no shared memory on a normal page
    return ort;
  })().catch((e) => {
    ortReady = null;
    throw e;
  });
  return ortReady;
}

const sessions = new Map<Gender, Promise<{ session: OrtSession; config: VoiceConfig }>>();
function voice(g: Gender) {
  let v = sessions.get(g);
  if (!v) {
    v = (async () => {
      const ort = await engine();
      const config = (await (await cached(`${PIPER_VOICES[g]}.json`)).json()) as VoiceConfig;
      const model = await (await cached(PIPER_VOICES[g])).arrayBuffer();
      const session = await ort.InferenceSession.create(model, { executionProviders: ['wasm'] });
      return { session, config };
    })();
    v.catch(() => sessions.delete(g));
    sessions.set(g, v);
  }
  return v;
}

let phonemizeFiles: Promise<{ wasm: ArrayBuffer; data: ArrayBuffer }> | null = null;
async function phonemize(text: string, espeakVoice: string): Promise<number[]> {
  phonemizeFiles ??= Promise.all([
    fetch('/piper/piper_phonemize.wasm').then((r) => r.arrayBuffer()),
    fetch('/piper/piper_phonemize.data').then((r) => r.arrayBuffer()),
  ]).then(([wasm, data]) => ({ wasm, data }));
  const files = await phonemizeFiles;
  const create = window.createPiperPhonemize!;
  return new Promise<number[]>((resolve, reject) => {
    void create({
      // A fresh module each time: the program exits after one run.
      wasmBinary: files.wasm,
      getPreloadedPackage: () => files.data,
      locateFile: (url: string) => `/piper/${url}`,
      print: (out: string) => {
        try {
          resolve((JSON.parse(out) as { phoneme_ids: number[] }).phoneme_ids);
        } catch (e) {
          reject(e as Error);
        }
      },
      printErr: () => undefined,
    })
      .then((m) =>
        m.callMain(['-l', espeakVoice, '--input', JSON.stringify([{ text }]), '--espeak_data', '/espeak-ng-data']),
      )
      .catch(reject);
  });
}

/** Turns German text into a WAV file. */
async function synthesize(text: string, male: boolean, slow: boolean): Promise<Blob> {
  const ort = await engine();
  const { session, config } = await voice(male ? 'male' : 'female');
  const ids = await phonemize(text.trim(), config.espeak.voice);
  const { noise_scale, length_scale, noise_w } = config.inference;
  const feeds: Record<string, unknown> = {
    input: new ort.Tensor('int64', BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
    input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
    scales: new ort.Tensor('float32', Float32Array.from([noise_scale, length_scale * (slow ? 1.25 : 1), noise_w]), [3]),
  };
  if (config.speaker_id_map && Object.keys(config.speaker_id_map).length)
    feeds.sid = new ort.Tensor('int64', BigInt64Array.from([BigInt(0)]), [1]);
  const { output } = await session.run(feeds);
  return toWav(output.data, config.audio.sample_rate);
}

/** 16-bit mono WAV from float samples. */
export function toWav(pcm: Float32Array, sampleRate: number): Blob {
  const buf = new ArrayBuffer(44 + pcm.length * 2);
  const v = new DataView(buf);
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF');
  v.setUint32(4, 36 + pcm.length * 2, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, sampleRate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, 'data');
  v.setUint32(40, pcm.length * 2, true);
  for (let i = 0; i < pcm.length; i++) {
    const s = Math.max(-1, Math.min(1, pcm[i]));
    v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([buf], { type: 'audio/wav' });
}

/** Finished sentences, so a repeated tap plays at once (newest last). */
const clips = new Map<string, string>();
/** A playable URL for one sentence, made on the phone. */
export async function piperClip(text: string, male: boolean, slow: boolean): Promise<string> {
  const key = `${male ? 'm' : 'f'}${slow ? 's' : ''}|${text}`;
  const hit = clips.get(key);
  if (hit) {
    clips.delete(key);
    clips.set(key, hit);
    return hit;
  }
  const url = URL.createObjectURL(await synthesize(text, male, slow));
  clips.set(key, url);
  if (clips.size > 80) {
    const [oldKey, oldUrl] = clips.entries().next().value as [string, string];
    clips.delete(oldKey);
    URL.revokeObjectURL(oldUrl);
  }
  return url;
}
