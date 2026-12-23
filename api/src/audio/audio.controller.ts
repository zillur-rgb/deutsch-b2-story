import { createHash } from 'node:crypto';
import {
  BadGatewayException,
  Controller,
  Get,
  Inject,
  Logger,
  Query,
  Res,
  ServiceUnavailableException,
  StreamableFile,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { z } from 'zod';
import { OwnPinGuard, SessionGuard } from '../auth/guards.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { AudioStore } from './audio.store.js';
import { SpeechService } from './speech.service.js';
import { TtsService, TtsUnavailable } from './tts.service.js';
import { VOICES } from './voices.js';

const querySchema = z.object({
  v: z.enum(VOICES),
  t: z.string().trim().min(1).max(900),
});

/** New clips per server instance and day; a guard against runaway costs. */
const DAILY_LIMIT = Number(process.env.TTS_DAILY_LIMIT ?? 2000);

@Controller('audio')
export class AudioController {
  private readonly log = new Logger('Audio');
  private day = '';
  private made = 0;

  constructor(
    @Inject(AudioStore) private readonly store: AudioStore,
    @Inject(TtsService) private readonly tts: TtsService,
    @Inject(SpeechService) private readonly speech: SpeechService,
  ) {}

  @Get('status')
  async status() {
    const engine = this.tts.configured ? 'gemini' : (await this.speech.available()) ? 'supertonic3' : null;
    return { natural: engine !== null, engine };
  }

  /** One fixed sentence per voice, open to everyone: shows that speech works on the live server. */
  @Get('sample')
  sample(@Query(new ZodPipe(querySchema.pick({ v: true }))) q: { v: (typeof VOICES)[number] }, @Res({ passthrough: true }) res: Response) {
    return this.clip({ v: q.v, t: 'Guten Tag! Ich möchte Deutsch sprechen.' }, res);
  }

  @Get()
  @UseGuards(SessionGuard, OwnPinGuard)
  get(@Query(new ZodPipe(querySchema)) q: z.infer<typeof querySchema>, @Res({ passthrough: true }) res: Response) {
    return this.clip(q, res);
  }

  private async clip(q: z.infer<typeof querySchema>, res: Response) {
    const key = createHash('sha256').update(`${this.tts.configured ? '' : 'supertonic3\n'}${q.v}\n${q.t}`).digest('hex').slice(0, 40);
    res.setHeader('cache-control', 'private, max-age=31536000, immutable');
    res.setHeader('etag', `"${key}"`);
    const cached = await this.store.get(key);
    if (cached) return soundFile(cached.wav);

    const today = new Date().toISOString().slice(0, 10);
    if (today !== this.day) [this.day, this.made] = [today, 0];
    if (this.made >= DAILY_LIMIT) throw new ServiceUnavailableException('tts_limit');
    try {
      this.made++;
      if (!this.tts.configured && !(await this.speech.available())) throw new TtsUnavailable('no engine');
      const wav = this.tts.configured ? await this.tts.speak(q.t, q.v) : await this.speech.speak(q.t, q.v);
      await this.store.put(key, { wav, voice: q.v, text: q.t });
      return soundFile(wav);
    } catch (error) {
      res.setHeader('cache-control', 'no-store');
      this.log.error(`${q.v}: ${String(error)}`);
      if (error instanceof TtsUnavailable) throw new ServiceUnavailableException('tts_unavailable');
      throw new BadGatewayException('tts_failed');
    }
  }
}

/** Gemini clips are WAV, our own clips MP3. */
const soundFile = (clip: Buffer) =>
  new StreamableFile(clip, { type: clip.toString('latin1', 0, 4) === 'RIFF' ? 'audio/wav' : 'audio/mpeg', length: clip.length });
