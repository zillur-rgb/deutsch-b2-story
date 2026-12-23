import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  NotFoundException,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { z } from 'zod';
import { publicUser } from '../auth/auth.service.js';
import { AdminGuard, CurrentUser, OwnPinGuard, SessionGuard } from '../auth/guards.js';
import { hashPin, newSecretSchema, usernameSchema } from '../auth/pin.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { User, UsersStore } from './users.store.js';

const createSchema = z.object({ username: usernameSchema, pin: newSecretSchema });
const resetSchema = z.object({ pin: newSecretSchema });

const inviteSchema = z.object({ code: z.string().trim().min(6).max(100).nullable() });

/** The invite code that lets people sign up by themselves. */
@Controller('admin/invite')
@UseGuards(SessionGuard, OwnPinGuard, AdminGuard)
export class InviteController {
  constructor(@Inject(UsersStore) private readonly store: UsersStore) {}

  @Get()
  async get() {
    return { code: await this.store.getSetting('inviteCode') };
  }

  @Post()
  @HttpCode(200)
  async set(@Body(new ZodPipe(inviteSchema)) body: z.infer<typeof inviteSchema>) {
    await this.store.setSetting('inviteCode', body.code);
    return { code: body.code };
  }
}

/** Account management. PINs set here are temporary. */
@Controller('admin/users')
@UseGuards(SessionGuard, OwnPinGuard, AdminGuard)
export class AdminController {
  constructor(@Inject(UsersStore) private readonly store: UsersStore) {}

  @Get()
  async list() {
    return (await this.store.list()).map((u) => ({
      ...publicUser(u),
      locked: Boolean(u.lockedUntil && u.lockedUntil.getTime() > Date.now()),
      episodesDone: Object.keys(u.episodes).length,
      job: u.profile?.job ?? null,
    }));
  }

  @Post()
  async create(@Body(new ZodPipe(createSchema)) body: z.infer<typeof createSchema>) {
    const user = await this.store.create({
      username: body.username,
      pinHash: await hashPin(body.pin),
      role: 'learner',
      mustChangePin: true,
    });
    if (!user) throw new ConflictException('username_taken');
    return publicUser(user);
  }

  @Post(':id/pin')
  @HttpCode(204)
  async resetPin(
    @CurrentUser() admin: User,
    @Param('id') id: string,
    @Body(new ZodPipe(resetSchema)) body: z.infer<typeof resetSchema>,
  ) {
    if (id === admin.id) throw new BadRequestException('use_change_pin');
    if (!(await this.store.setPin(id, await hashPin(body.pin), true))) throw new NotFoundException('no_user');
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@CurrentUser() admin: User, @Param('id') id: string) {
    if (id === admin.id) throw new BadRequestException('cannot_delete_self');
    if (!(await this.store.delete(id))) throw new NotFoundException('no_user');
  }
}
