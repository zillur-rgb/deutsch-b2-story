import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { randomBytes } from 'node:crypto';
import type { CookieOptions, Response } from 'express';
import { User, UsersStore } from '../users/users.store.js';

export const COOKIE = 'sid';
const DAYS = 30;

const cookieOptions = (): CookieOptions => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL),
  path: '/',
});

@Injectable()
export class SessionService {
  private readonly jwt = new JwtService();
  private secret?: Promise<string>;

  constructor(@Inject(UsersStore) private readonly store: UsersStore) {}

  private getSecret() {
    this.secret ??= this.store.sessionSecret(randomBytes(48).toString('base64url')).catch((error) => {
      this.secret = undefined;
      throw error;
    });
    return this.secret;
  }

  async start(res: Response, user: User) {
    const token = await this.jwt.signAsync(
      { sub: user.id, v: user.tokenVersion },
      { secret: await this.getSecret(), expiresIn: `${DAYS}d` },
    );
    res.cookie(COOKIE, token, { ...cookieOptions(), maxAge: DAYS * 86_400_000 });
  }

  end(res: Response) {
    res.clearCookie(COOKIE, cookieOptions());
  }

  async read(token: string): Promise<User | null> {
    const secret = await this.getSecret();
    try {
      const payload = await this.jwt.verifyAsync<{ sub: string; v: number }>(token, { secret });
      const user = await this.store.findById(payload.sub);
      return user && user.tokenVersion === payload.v ? user : null;
    } catch (error) {
      if ((error as Error).name.includes('Token') || (error as Error).name.includes('NotBefore')) return null;
      throw error;
    }
  }
}
