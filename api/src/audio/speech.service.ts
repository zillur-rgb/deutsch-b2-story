import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, readFile, rename, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream } from 'node:stream/web';
import { Injectable, Logger } from '@nestjs/common';
import { Mp3Encoder } from '@breezystack/lamejs';
import type { InferenceSession, Tensor } from 'onnxruntime-node';
import { speakable, type Piece } from './speakable.js';
import type { Voice } from './voices.js';

/*
 * Free German speech with Supertonic 3 (Supertone Inc., Open RAIL-M), 8-bit version by the sherpa-onnx project.
 * The files are fixed to one revision and checked before use.
 */
const SOURCE =
  'https://huggingface.co/csukuangfj2/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/resolve/cca5a0e6c96e1d2c720986bf7e75fcc81dee3ae4';
const FILES = {
  'duration_predictor.int8.onnx': 'c3eb91414d5ff8a7a239b7fe9e34e7e2bf8a8140d8375ffb14718b1c639325db',
  'text_encoder.int8.onnx': 'c7befd5ea8c3119769e8a6c1486c4edc6a3bc8365c67621c881bbb774b9902ff',
  'vector_estimator.int8.onnx': '20cd86fa5c6effedfda0e7cffe5b0569ca401c440a0c3a1d72bf39286c0db3fd',
  'vocoder.int8.onnx': 'e923d60f53f95eb1ce235f1dc33ec56d9c057823c96fa6f8acf98f32b0da6152',
  'unicode_indexer.bin': '8402ca48e5189a8950138580b0fff64db6f072f24ac07cd54ba8b2fbb9883b30',
  'voice.bin': '67d5209b0ee8ce6c74105ffbe12fe6a7628aea3b4ba2fcb308a4a67938a93ce8',
};
type FileName = keyof typeof FILES;

/** Ten speakers (0–4 women, 5–9 men); a second number makes the voice a little lower or higher. */
export const CAST: Record<Voice, [speaker: number, pitch: number]> = {
  Aoede: [0, 1], // Lena
  Leda: [3, 1], // Nora
  Autonoe: [1, 1], // Ana
  Kore: [4, 1], // Frau Sommer, words
  Sulafat: [2, 1], // Frau Klein
  Gacrux: [4, 0.94], // Frau Weber
  Vindemiatrix: [2, 0.92], // Frau Wagner
  Despina: [0, 0.96], // the learner (f)
  Zephyr: [3, 0.95], // the learner (d)
  Achird: [5, 1], // Zillur, the learner (m)
  Puck: [8, 1], // Karim
  Fenrir: [7, 1], // Jonas
  Charon: [9, 1], // narrator
  Orus: [6, 1], // Herr Brandt
  Algenib: [6, 1.07], // Herr Yilmaz
};

/** Words that came out unclear in the first take; another take was checked with speech recognition. */
const TAKES: Record<string, number> = { 'der Montag.': 1, 'die U-Bahn.': 1, 'die Taste.': 1, 'trennen.': 7 };

const RATE = 44100;
const CHUNK = 512 * 6; // samples per latent frame
const DIM = 144;
const STEPS = 8;
/** Fastest speech in letters per second; learners need time to hear every sound. */
const FASTEST = { sentence: 13.5, item: 11 };

/** Normally distributed numbers that depend only on the seed, so a sentence always sounds the same. */
export function noise(count: number, seed: number): Float32Array {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) out[i] = Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());
  return out;
}

/** How long the piece should take, given what the model proposes. */
export function duration(proposed: number, piece: Piece, pitch: number): number {
  const letters = piece.text.replace(/[^\p{L}]/gu, '').length;
  const slowest = letters / (piece.item ? FASTEST.item : FASTEST.sentence) + 0.45;
  // Never less than proposed: with too little time the model swallows sounds.
  return Math.max(proposed, Math.min(Math.max(proposed, slowest), proposed * 1.5) * pitch);
}

/** Cuts the silence at both ends, leaving a short breath. */
export function trim(pcm: Float32Array): Float32Array {
  let peak = 0;
  for (const v of pcm) peak = Math.max(peak, Math.abs(v));
  const limit = Math.max(peak * 0.015, 1e-4);
  let a = 0;
  let b = pcm.length;
  while (a < b && Math.abs(pcm[a]) < limit) a++;
  while (b > a && Math.abs(pcm[b - 1]) < limit) b--;
  return pcm.subarray(Math.max(0, a - RATE * 0.05), Math.min(pcm.length, b + RATE * 0.08));
}

/** Joins the pieces with their pauses, applies the pitch and evens out the loudness. */
export function join16(parts: { pcm: Float32Array; pause: number }[], pitch: number): Int16Array {
  let peak = 0.01;
  for (const { pcm } of parts) for (const v of pcm) peak = Math.max(peak, Math.abs(v));
  const gain = (0.85 / peak) * 32767;
  const lead = Math.round(RATE * 0.08);
  const sizes = parts.map((p) => Math.floor((p.pcm.length - 1) / pitch) + Math.round(p.pause * RATE));
  const out = new Int16Array(lead + sizes.reduce((x, y) => x + y, 0) + lead);
  let at = lead;
  parts.forEach(({ pcm }, n) => {
    const count = Math.floor((pcm.length - 1) / pitch);
    for (let i = 0; i < count; i++) {
      const x = i * pitch;
      const k = Math.floor(x);
      const v = (pcm[k] + (pcm[k + 1] - pcm[k]) * (x - k)) * gain;
      out[at + i] = Math.max(-32768, Math.min(32767, Math.round(v)));
    }
    at += sizes[n];
  });
  return out;
}

export function toMp3(pcm: Int16Array): Buffer {
  const encoder = new Mp3Encoder(1, RATE, 64);
  const parts: Uint8Array[] = [];
  for (let i = 0; i < pcm.length; i += 1152) parts.push(Uint8Array.from(encoder.encodeBuffer(pcm.subarray(i, i + 1152))));
  parts.push(Uint8Array.from(encoder.flush()));
  return Buffer.concat(parts);
}

interface Engine {
  ort: typeof import('onnxruntime-node');
  length: InferenceSession;
  encoder: InferenceSession;
  estimator: InferenceSession;
  vocoder: InferenceSession;
  index: Int32Array;
  styles: Float32Array;
}

@Injectable()
export class SpeechService {
  private readonly log = new Logger('Speech');
  private readonly dir = process.env.VOICE_DIR ?? join(tmpdir(), 'supertonic-3');
  private runtime?: Promise<typeof import('onnxruntime-node') | null>;
  private engine?: Promise<Engine>;
  private queue: Promise<unknown> = Promise.resolve();

  /** Whether the speech engine runs on this server. */
  async available() {
    return process.env.SPEECH !== 'off' && (await this.ort()) !== null;
  }

  private ort() {
    this.runtime ??= import('onnxruntime-node')
      .then((m) => m.default ?? m)
      .catch((e: unknown) => {
        this.log.error(`Speech engine missing: ${String(e)}`);
        return null;
      });
    return this.runtime;
  }

  /** A text as MP3. Texts are made one after another. */
  speak(text: string, voice: Voice): Promise<Buffer> {
    const job = this.queue.then(() => this.make(text, voice));
    this.queue = job.catch(() => undefined);
    return job;
  }

  private async make(text: string, voice: Voice) {
    const engine = await this.load();
    const [speaker, pitch] = CAST[voice];
    const parts: { pcm: Float32Array; pause: number }[] = [];
    for (const piece of speakable(text)) parts.push({ pcm: trim(await this.piece(engine, piece, speaker, pitch)), pause: piece.pause });
    if (!parts.length) throw new Error('nothing to say');
    return toMp3(join16(parts, pitch));
  }

  private async piece(e: Engine, piece: Piece, speaker: number, pitch: number): Promise<Float32Array> {
    const float = (data: Float32Array, dims: number[]) => new e.ort.Tensor('float32', data, dims);
    const ids = [...`<de>${piece.text.normalize('NFKD')}</de>`].map((c) => e.index[c.codePointAt(0)!] ?? -1).filter((id) => id >= 0);
    const n = ids.length;
    const text_ids = new e.ort.Tensor('int64', BigInt64Array.from(ids.map(BigInt)), [1, n]);
    const text_mask = float(new Float32Array(n).fill(1), [1, 1, n]);
    const TTL = 50 * 256;
    const DP = 8 * 16;
    const style_ttl = float(e.styles.slice(speaker * TTL, (speaker + 1) * TTL), [1, 50, 256]);
    const style_dp = float(e.styles.slice(10 * TTL + speaker * DP, 10 * TTL + (speaker + 1) * DP), [1, 8, 16]);

    const { duration: d } = await e.length.run({ text_ids, style_dp, text_mask });
    const seconds = duration((d.data as Float32Array)[0], piece, pitch);
    const { text_emb } = await e.encoder.run({ text_ids, style_ttl, text_mask });
    const frames = Math.ceil((seconds * RATE) / CHUNK);
    const seed = createHash('sha256').update(piece.text).digest().readUInt32LE(0) + (TAKES[piece.text] ?? 0);
    let latent: Tensor = float(noise(DIM * frames, seed), [1, DIM, frames]);
    const latent_mask = float(new Float32Array(frames).fill(1), [1, 1, frames]);
    const total_step = float(Float32Array.of(STEPS), [1]);
    for (let step = 0; step < STEPS; step++) {
      const out = await e.estimator.run({
        noisy_latent: latent, text_emb, style_ttl, latent_mask, text_mask, total_step,
        current_step: float(Float32Array.of(step), [1]),
      });
      latent = out.denoised_latent;
    }
    const { wav_tts } = await e.vocoder.run({ latent });
    return (wav_tts.data as Float32Array).slice(0, Math.floor(seconds * RATE));
  }

  private load() {
    if (!this.engine) {
      this.engine = (async () => {
        const ort = await this.ort();
        if (!ort) throw new Error('no engine');
        await mkdir(this.dir, { recursive: true });
        const paths = Object.fromEntries(
          await Promise.all((Object.keys(FILES) as FileName[]).map(async (f) => [f, await this.file(f)] as const)),
        ) as Record<FileName, string>;
        const open = (f: FileName) => ort.InferenceSession.create(paths[f], { logSeverityLevel: 3 });
        const [length, encoder, estimator, vocoder, index, voice] = await Promise.all([
          open('duration_predictor.int8.onnx'),
          open('text_encoder.int8.onnx'),
          open('vector_estimator.int8.onnx'),
          open('vocoder.int8.onnx'),
          readFile(paths['unicode_indexer.bin']),
          readFile(paths['voice.bin']),
        ]);
        const bytes = (b: Buffer, from = 0) => new Uint8Array(b.subarray(from)).buffer;
        // voice.bin: six 64-bit sizes, then all speakers' styles.
        return { ort, length, encoder, estimator, vocoder, index: new Int32Array(bytes(index)), styles: new Float32Array(bytes(voice, 48)) };
      })();
      this.engine.catch((e: unknown) => {
        this.log.error(String(e));
        this.engine = undefined;
      });
    }
    return this.engine;
  }

  /** Path of a model file; downloaded on first use. */
  private async file(name: FileName) {
    const path = join(this.dir, name);
    if (await stat(path).then(() => true, () => false)) return path;
    const res = await fetch(`${SOURCE}/${name}`, { signal: AbortSignal.timeout(50_000) });
    if (!res.ok || !res.body) throw new Error(`voice download ${res.status}`);
    const part = `${path}.${process.pid}.part`;
    await pipeline(Readable.fromWeb(res.body as ReadableStream), createWriteStream(part));
    const hash = createHash('sha256');
    await pipeline(createReadStream(part), hash);
    if (hash.digest('hex') !== FILES[name]) {
      await rm(part, { force: true });
      throw new Error(`voice file ${name} is damaged`);
    }
    await rename(part, path);
    return path;
  }
}
