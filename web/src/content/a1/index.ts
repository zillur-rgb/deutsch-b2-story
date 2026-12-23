import type { Lesson } from '../types';
import type { Persona } from '../own/persona';
import { a1Modul1 } from './modul1';

/** A1 (Menschen A1.1 + A1.2): everyday life in Germany, one lesson per book module. */
export const a1Lessons = (p: Persona): Lesson[] => [a1Modul1(p)];

export const a1Upcoming = [
  'Einkaufen und Dinge',
  'Freizeit und Essen',
  'Unterwegs und Alltag',
  'Stadt und Wohnen',
  'Termine, Pläne, Gesundheit',
  'Menschen und Regeln',
  'Kleidung, Wetter, Feste',
];
