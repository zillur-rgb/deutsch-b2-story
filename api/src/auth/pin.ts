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

/** A password: 8 to 72 characters (bcrypt's limit), not only digits. */
export const passwordSchema = z
  .string()
  .min(8)
  .max(72)
  .refine((p) => !/^\d+$/.test(p) && p.trim().length >= 8);
/** What a login accepts: an old 6-digit PIN or a password. */
export const secretSchema = z.union([pinSchema, passwordSchema]);
/** A new secret: a good PIN or a password. */
export const newSecretSchema = z.union([newPinSchema, passwordSchema]);

export const hashPin = (pin: string) => bcrypt.hash(pin, 12);
export const pinMatches = (pin: string, hash: string) => bcrypt.compare(pin, hash);
