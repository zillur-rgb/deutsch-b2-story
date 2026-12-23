import {
  ConflictException,
  ForbiddenException,
  HttpException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { timingSafeEqual, createHash } from 'node:crypto';
import { User, UsersStore } from '../users/users.store.js';
import { hashPin, LOCK_MINUTES, MAX_ATTEMPTS, pinMatches } from './pin.js';

const digest = (value: string) => createHash('sha256').update(value).digest();
// Compared when the username is unknown, so both cases take similar time.
const DUMMY_HASH = '$2b$12$C6UzMDM.H6dfI/f/IKcEeO3CjrYPYp1jcwUbiXk6HsIXGzsYtl8sO';

export const publicUser = (u: User) => ({
  id: u.id,
  username: u.username,
  role: u.role,
  mustChangePin: u.mustChangePin,
  profile: u.profile,
});

@Injectable()
export class AuthService {
  constructor(@Inject(UsersStore) private readonly store: UsersStore) {}

  async needsSetup() {
    return (await this.store.count()) === 0;
  }

  async setup(setupCode: string, username: string, pin: string) {
    const expected = process.env.SETUP_CODE;
    if (!expected || expected.length < 8 || !timingSafeEqual(digest(setupCode), digest(expected))) {
      throw new ForbiddenException('wrong_setup_code');
    }
    if (!(await this.needsSetup())) throw new ConflictException('already_set_up');
    const user = await this.store.create({
      username,
      pinHash: await hashPin(pin),
      role: 'admin',
      mustChangePin: false,
    });
    if (!user) throw new ConflictException('username_taken');
    return user;
  }

  /** A new learner signs up with the invite code the admin has set. */
  async register(invite: string, username: string, password: string) {
    const expected = await this.store.getSetting('inviteCode');
    if (!expected || !timingSafeEqual(digest(invite.trim()), digest(expected))) {
      throw new ForbiddenException('wrong_invite');
    }
    const user = await this.store.create({
      username,
      pinHash: await hashPin(password),
      role: 'learner',
      mustChangePin: false,
    });
    if (!user) throw new ConflictException('username_taken');
    return user;
  }

  /** Checks a PIN and locks the account after too many wrong tries. */
  async login(username: string, pin: string) {
    const user = await this.store.findByUsername(username);
    if (!user) {
      await pinMatches(pin, DUMMY_HASH);
      throw new UnauthorizedException('wrong_login');
    }
    await this.checkPin(user, pin);
    return user;
  }

  async checkPin(user: User, pin: string) {
    const now = Date.now();
    if (user.lockedUntil && user.lockedUntil.getTime() > now) throw new HttpException('locked', 429);
    if (user.lockedUntil) await this.store.setLock(user.id, null, 0);

    // Counted before the comparison, so parallel guesses cannot slip through.
    const attempt = await this.store.countAttempt(user.id);
    if (attempt > MAX_ATTEMPTS) throw new HttpException('locked', 429);

    if (await pinMatches(pin, user.pinHash)) {
      await this.store.setLock(user.id, null, 0);
      return;
    }
    if (attempt === MAX_ATTEMPTS) {
      await this.store.setLock(user.id, new Date(now + LOCK_MINUTES * 60_000), attempt);
      throw new HttpException('locked', 429);
    }
    throw new UnauthorizedException('wrong_login');
  }

  async changePin(user: User, currentPin: string, newPin: string) {
    await this.checkPin(user, currentPin);
    const updated = await this.store.setPin(user.id, await hashPin(newPin), false);
    return updated!;
  }
}
