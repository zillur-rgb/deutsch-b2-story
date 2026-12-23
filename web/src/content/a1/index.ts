import type { Lesson } from '../types';
import type { Persona } from '../own/persona';
import { a1Modul1 } from './modul1';
import { a1Modul2 } from './modul2';
import { a1Modul3 } from './modul3';
import { a1Modul4 } from './modul4';
import { a1Modul5 } from './modul5';
import { a1Modul6 } from './modul6';
import { a1Modul7 } from './modul7';
import { a1Modul8 } from './modul8';

/** A1 (Menschen A1.1 + A1.2): everyday life in Germany, one lesson per book module. */
export const a1Lessons = (p: Persona): Lesson[] => [a1Modul1(p), a1Modul2(p), a1Modul3(p), a1Modul4(p), a1Modul5(p), a1Modul6(p), a1Modul7(p), a1Modul8(p)];

export const a1Upcoming: string[] = [];
