import { createWriteStream } from 'node:fs';
import { mkdir, rename, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream } from 'node:stream/web';
import { Injectable, Logger } from '@nestjs/common';
import { Mp3Encoder } from '@breezystack/lamejs';
import type { InferenceSession } from 'onnxruntime-node';
import type { Voice } from './voices.js';

const HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/de/de_DE';

interface Model {
  path: string;
  rate: number;
  /** How many sounds the model knows; higher ids crash it. */
  symbols: number;
  bytes: number;
  /** Speaking time factor that makes this speaker clear for learners. */
  pace: number;
}
const MODELS = {
  thorsten: { path: 'thorsten/medium/de_DE-thorsten-medium.onnx', rate: 22050, symbols: 256, bytes: 63_000_000, pace: 1.05 },
  karlsson: { path: 'karlsson/low/de_DE-karlsson-low.onnx', rate: 16000, symbols: 130, bytes: 63_000_000, pace: 1.12 },
  kerstin: { path: 'kerstin/low/de_DE-kerstin-low.onnx', rate: 16000, symbols: 130, bytes: 63_000_000, pace: 1.08 },
  eva: { path: 'eva_k/x_low/de_DE-eva_k-x_low.onnx', rate: 16000, symbols: 130, bytes: 20_500_000, pace: 1.08 },
} satisfies Record<string, Model>;
type Speaker = keyof typeof MODELS;

/** Four speakers, some a little higher or lower, so that each character sounds different. */
export const CAST: Record<Voice, [Speaker, number]> = {
  Achird: ['thorsten', 1],
  Charon: ['thorsten', 0.94],
  Fenrir: ['thorsten', 1.07],
  Orus: ['karlsson', 1],
  Puck: ['karlsson', 1.09],
  Algenib: ['karlsson', 0.94],
  Despina: ['kerstin', 1.05],
  Zephyr: ['kerstin', 1],
  Kore: ['kerstin', 0.97],
  Gacrux: ['kerstin', 0.93],
  Vindemiatrix: ['kerstin', 0.9],
  Autonoe: ['eva', 1],
  Aoede: ['eva', 1.07],
  Leda: ['eva', 1.12],
  Sulafat: ['eva', 0.94],
};

const OUT_RATE = 24000;

/** Drops sounds the model was not trained with (the cedilla of "ç" in the small models). */
export function knownIds(ids: number[], symbols: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < ids.length; i++) {
    if (ids[i] < symbols) out.push(ids[i]);
    else i++; // each sound is followed by a separator: drop both
  }
  return out;
}

/** Resamples to OUT_RATE, evens out the loudness and changes the pitch by the given factor. */
export function shape(pcm: Float32Array, rate: number, pitch: number): Int16Array {
  let peak = 0.01;
  for (const s of pcm) peak = Math.max(peak, Math.abs(s));
  const gain = (0.85 / peak) * 32767;
  const step = (rate * pitch) / OUT_RATE;
  const at = (i: number) => pcm[Math.min(pcm.length - 1, Math.max(0, i))];
  const out = new Int16Array(Math.floor(pcm.length / step));
  for (let i = 0; i < out.length; i++) {
    const x = i * step;
    const k = Math.floor(x);
    const f = x - k;
    const [a, b, c, d] = [at(k - 1), at(k), at(k + 1), at(k + 2)];
    const v = b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
    out[i] = Math.max(-32768, Math.min(32767, Math.round(v * gain)));
  }
  return out;
}

export function toMp3(pcm: Int16Array): Buffer {
  const encoder = new Mp3Encoder(1, OUT_RATE, 56);
  const parts: Uint8Array[] = [];
  for (let i = 0; i < pcm.length; i += 1152) parts.push(Uint8Array.from(encoder.encodeBuffer(pcm.subarray(i, i + 1152))));
  parts.push(Uint8Array.from(encoder.flush()));
  return Buffer.concat(parts);
}

/** Free German speech made on the server with Piper (https://github.com/rhasspy/piper). */
@Injectable()
export class PiperService {
  private readonly log = new Logger('Piper');
  private readonly dir = process.env.PIPER_DIR ?? join(tmpdir(), 'piper');
  private readonly sessions = new Map<Speaker, Promise<InferenceSession>>();
  private engine?: Promise<typeof import('onnxruntime-node') | null>;
  private queue: Promise<unknown> = Promise.resolve();

  /** Whether the speech engine runs on this server. */
  async available() {
    return process.env.PIPER !== 'off' && (await this.ort()) !== null;
  }

  private ort() {
    this.engine ??= import('onnxruntime-node')
      .then((m) => m.default ?? m)
      .catch((e: unknown) => {
        this.log.error(`Speech engine missing: ${String(e)}`);
        return null;
      });
    return this.engine;
  }

  /** One sentence as MP3. Sentences are made one after another. */
  speak(text: string, voice: Voice): Promise<Buffer> {
    const job = this.queue.then(() => this.make(text, voice));
    this.queue = job.catch(() => undefined);
    return job;
  }

  private async make(text: string, voice: Voice) {
    const ort = await this.ort();
    if (!ort) throw new Error('no engine');
    const [speaker, pitch] = CAST[voice];
    const model = MODELS[speaker];
    const session = await this.session(speaker);
    const { phonemize } = (await import('piper-phonemize')).default;
    const ids = knownIds(await phonemize(text), model.symbols);
    const int64 = (list: number[], dims: number[]) => new ort.Tensor('int64', BigInt64Array.from(list.map(BigInt)), dims);
    const { output } = await session.run({
      input: int64(ids, [1, ids.length]),
      input_lengths: int64([ids.length], [1]),
      // The pitch change also changes the speed; the length makes up for it.
      scales: new ort.Tensor('float32', Float32Array.from([0.4, model.pace * pitch, 0.5]), [3]),
    });
    return toMp3(shape(output.data as Float32Array, model.rate, pitch));
  }

  private session(speaker: Speaker) {
    let s = this.sessions.get(speaker);
    if (!s) {
      s = (async () => {
        const ort = (await this.ort())!;
        return ort.InferenceSession.create(await this.file(MODELS[speaker]), { logSeverityLevel: 3 });
      })();
      s.catch((e: unknown) => {
        this.log.error(`${speaker}: ${String(e)}`);
        this.sessions.delete(speaker);
      });
      this.sessions.set(speaker, s);
    }
    return s;
  }

  /** Path of the voice file; downloaded on first use. */
  private async file(model: Model) {
    const path = join(this.dir, model.path.split('/').at(-1)!);
    const size = (p: string) => stat(p).then((f) => f.size, () => 0);
    if ((await size(path)) > model.bytes) return path;
    await mkdir(this.dir, { recursive: true });
    const res = await fetch(`${HF}/${model.path}`, { signal: AbortSignal.timeout(60_000) });
    if (!res.ok || !res.body) throw new Error(`voice download ${res.status}`);
    const part = `${path}.${process.pid}.part`;
    await pipeline(Readable.fromWeb(res.body as ReadableStream), createWriteStream(part));
    if ((await size(part)) < model.bytes) {
      await rm(part, { force: true });
      throw new Error('voice download incomplete');
    }
    await rename(part, path);
    return path;
  }
}
