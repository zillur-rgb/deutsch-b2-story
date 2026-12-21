import { Body, Controller, Get, HttpCode, Inject, Post, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { z } from 'zod';
import { ZodPipe } from '../common/zod.pipe.js';
import { User } from '../users/users.store.js';
import { AuthService, publicUser } from './auth.service.js';
import { CurrentUser, SessionGuard } from './guards.js';
import { newPinSchema, pinSchema, usernameSchema } from './pin.js';
import { SessionService } from './session.service.js';

const loginSchema = z.object({ username: usernameSchema, pin: pinSchema });
const setupSchema = z.object({ setupCode: z.string().max(200), username: usernameSchema, pin: newPinSchema });
const changeSchema = z.object({ currentPin: pinSchema, newPin: newPinSchema });

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(AuthService) private readonly auth: AuthService,
    @Inject(SessionService) private readonly sessions: SessionService,
  ) {}

  @Get('status')
  async status() {
    return { needsSetup: await this.auth.needsSetup() };
  }

  @Post('setup')
  async setup(
    @Body(new ZodPipe(setupSchema)) body: z.infer<typeof setupSchema>,
    @Res({ passthrough: true }) res: Response,
  ) {
    const user = await this.auth.setup(body.setupCode, body.username, body.pin);
    await this.sessions.start(res, user);
    return publicUser(user);
  }

  @Post('login')
  @HttpCode(200)
  async login(
    @Body(new ZodPipe(loginSchema)) body: z.infer<typeof loginSchema>,
    @Res({ passthrough: true }) res: Response,
  ) {
    const user = await this.auth.login(body.username, body.pin);
    await this.sessions.start(res, user);
    return publicUser(user);
  }

  @Post('logout')
  @HttpCode(204)
  logout(@Res({ passthrough: true }) res: Response) {
    this.sessions.end(res);
  }

  @Get('me')
  @UseGuards(SessionGuard)
  me(@CurrentUser() user: User) {
    return publicUser(user);
  }

  @Post('pin')
  @HttpCode(200)
  @UseGuards(SessionGuard)
  async changePin(
    @CurrentUser() user: User,
    @Body(new ZodPipe(changeSchema)) body: z.infer<typeof changeSchema>,
    @Res({ passthrough: true }) res: Response,
  ) {
    const updated = await this.auth.changePin(user, body.currentPin, body.newPin);
    await this.sessions.start(res, updated);
    return publicUser(updated);
  }
}
