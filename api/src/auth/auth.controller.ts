import { Body, Controller, Get, HttpCode, Inject, Post, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { z } from 'zod';
import { ZodPipe } from '../common/zod.pipe.js';
import { User, UsersStore } from '../users/users.store.js';
import { AuthService, publicUser } from './auth.service.js';
import { CurrentUser, OwnPinGuard, SessionGuard } from './guards.js';
import { newSecretSchema, passwordSchema, secretSchema, usernameSchema } from './pin.js';
import { profileSchema } from './profile.js';
import { SessionService } from './session.service.js';

const loginSchema = z.object({ username: usernameSchema, pin: secretSchema });
const setupSchema = z.object({ setupCode: z.string().max(200), username: usernameSchema, pin: newSecretSchema });
const changeSchema = z.object({ currentPin: secretSchema, newPin: newSecretSchema });
const registerSchema = z.object({ invite: z.string().min(1).max(100), username: usernameSchema, password: passwordSchema });

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(AuthService) private readonly auth: AuthService,
    @Inject(SessionService) private readonly sessions: SessionService,
    @Inject(UsersStore) private readonly store: UsersStore,
  ) {}

  @Post('register')
  async register(
    @Body(new ZodPipe(registerSchema)) body: z.infer<typeof registerSchema>,
    @Res({ passthrough: true }) res: Response,
  ) {
    const user = await this.auth.register(body.invite, body.username, body.password);
    await this.sessions.start(res, user);
    return publicUser(user);
  }

  @Post('profile')
  @HttpCode(200)
  @UseGuards(SessionGuard, OwnPinGuard)
  async profile(@CurrentUser() user: User, @Body(new ZodPipe(profileSchema)) body: z.infer<typeof profileSchema>) {
    await this.store.setProfile(user.id, body);
    return publicUser({ ...user, profile: body });
  }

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
