import { z } from 'zod';

/** Free text that goes into German sentences: letters, digits and simple punctuation only. */
const text = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .regex(/^[\p{L}\p{M}0-9 .,'&()\-/+]*$/u)
    .transform((s) => s.replace(/\s+/g, ' '));
const optional = (max: number) =>
  text(max)
    .optional()
    .transform((s) => (s ? s : undefined));

export const profileSchema = z.object({
  track: z.enum(['own', 'zillur']),
  level: z.enum(['A1', 'A2', 'B1', 'B2']).optional(),
  first: text(30).pipe(z.string().min(1)),
  last: text(40).pipe(z.string().min(1)),
  form: z.enum(['m', 'f', 'd']),
  job: z.string().regex(/^[a-z-]{2,20}$/),
  city: optional(40),
  years: z.number().int().min(0).max(45).optional(),
  employer: optional(60),
  education: z.enum(['ausbildung', 'studium', 'schule', 'none']).optional(),
  subject: optional(60),
  country: optional(40),
});
