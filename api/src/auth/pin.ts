import bcrypt from 'bcryptjs';
import { z } from 'zod';

export const MAX_ATTEMPTS = 5;
export const LOCK_MINUTES = 15;

const tooEasy = (pin: string) => /^(\d)\1{5}$/.test(pin) || pin === '123456' || pin === '654321';

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9._-]{3,30}$/);
export const pinSchema = z.string().regex(/^\d{6}$/);
export const newPinSchema = pinSchema.refine((pin) => !tooEasy(pin));

export const hashPin = (pin: string) => bcrypt.hash(pin, 12);
export const pinMatches = (pin: string, hash: string) => bcrypt.compare(pin, hash);
