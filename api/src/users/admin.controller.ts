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
import { hashPin, newPinSchema, usernameSchema } from '../auth/pin.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { User, UsersStore } from './users.store.js';

const createSchema = z.object({ username: usernameSchema, pin: newPinSchema });
const resetSchema = z.object({ pin: newPinSchema });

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
