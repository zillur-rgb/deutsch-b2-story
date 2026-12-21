import { Injectable, Logger } from '@nestjs/common';

export class TtsUnavailable extends Error {}

const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models';
// Tried in order; the first that the API accepts is remembered.
const MODELS = ['gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];

type Part = { inlineData?: { mimeType?: string; data?: string } };

/** Wraps raw 16-bit mono PCM in a WAV header. */
export function pcmToWav(pcm: Buffer, rate: number): Buffer {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(rate, 24);
  header.writeUInt32LE(rate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

/** Natural German speech from Google's Gemini text-to-speech. */
@Injectable()
export class TtsService {
  private readonly log = new Logger('TTS');
  private model?: string;
  private shape = 0;

  get configured() {
    return Boolean(process.env.GEMINI_API_KEY);
  }

  async speak(text: string, voice: string): Promise<Buffer> {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new TtsUnavailable('no key');
    const models = this.model ? [this.model] : process.env.TTS_MODEL ? [process.env.TTS_MODEL, ...MODELS] : MODELS;
    const shapes = [
      { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } }, languageCode: 'de-DE' },
      { voiceConfig: { voice } },
      { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
    ];
    let last = '';
    for (const model of models) {
      for (let s = this.shape; s < shapes.length; s++) {
        const res = await fetch(`${ENDPOINT}/${model}:generateContent`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text }] }],
            generationConfig: { responseModalities: ['AUDIO'], speechConfig: shapes[s] },
          }),
          signal: AbortSignal.timeout(45_000),
        });
        if (res.ok) {
          const body = (await res.json()) as { candidates?: { content?: { parts?: Part[] } }[] };
          const part = body.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
          if (!part?.inlineData?.data) throw new Error('TTS answer had no audio');
          this.model = model;
          this.shape = s;
          return toWav(part.inlineData.data, part.inlineData.mimeType ?? '');
        }
        last = `${model} ${res.status} ${(await res.text()).slice(0, 300)}`;
        if (res.status === 404) break; // unknown model: try the next one
        if (res.status !== 400) break;
      }
      if (!last.includes(' 404 ') && !last.includes(' 400 ')) break;
    }
    this.log.error(`Gemini TTS failed: ${last}`);
    throw new Error('TTS failed');
  }
}

function toWav(base64: string, mime: string): Buffer {
  const bytes = Buffer.from(base64, 'base64');
  if (bytes.subarray(0, 4).toString() === 'RIFF') return bytes;
  const rate = Number(/rate=(\d+)/.exec(mime)?.[1] ?? 24000);
  return pcmToWav(bytes, rate);
}
