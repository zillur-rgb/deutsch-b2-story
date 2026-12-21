import { Body, Controller, Get, HttpCode, Inject, Put, UseGuards } from '@nestjs/common';
import { z } from 'zod';
import { CurrentUser, OwnPinGuard, SessionGuard } from '../auth/guards.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { User, UsersStore } from '../users/users.store.js';

// Ids become MongoDB field names, so only a safe alphabet is allowed.
const id = z.string().regex(/^[a-z0-9-]{1,60}$/);
const episodeSchema = z
  .object({
    episodeId: id,
    score: z.number().int().min(0),
    total: z.number().int().min(0).max(200),
    xp: z.number().int().min(0).max(1000).default(0),
    day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  })
  .refine((r) => r.score <= r.total);
const wordsSchema = z.object({
  words: z
    .record(id, z.object({ box: z.number().int().min(0).max(5), due: z.iso.datetime() }))
    .refine((w) => Object.keys(w).length >= 1 && Object.keys(w).length <= 200),
});

@Controller('progress')
@UseGuards(SessionGuard, OwnPinGuard)
export class ProgressController {
  constructor(@Inject(UsersStore) private readonly store: UsersStore) {}

  @Get()
  get(@CurrentUser() user: User) {
    return { episodes: user.episodes, words: user.words, xp: user.xp, days: user.days.slice(-400) };
  }

  @Put('episodes')
  @HttpCode(204)
  async saveEpisode(@CurrentUser() user: User, @Body(new ZodPipe(episodeSchema)) body: z.infer<typeof episodeSchema>) {
    const { episodeId, score, total, xp } = body;
    const day = body.day ?? new Date().toISOString().slice(0, 10);
    await this.store.saveEpisode(user.id, episodeId, { score, total, at: new Date().toISOString() }, xp, day);
  }

  @Put('words')
  @HttpCode(204)
  async saveWords(@CurrentUser() user: User, @Body(new ZodPipe(wordsSchema)) body: z.infer<typeof wordsSchema>) {
    await this.store.saveWords(user.id, body.words);
  }
}
