import { episode1, episode2, episode3 } from './lesson1a';
import { episode4, episode5, episode6 } from './lesson1b';
import { l2e1, l2e2, l2e3, l2e4 } from './lesson2a';
import { l2e5, l2e6, l2test } from './lesson2b';
import { l3e1, l3e2, l3e3, l3e4 } from './lesson3a';
import { l3e5, l3e6, l3test } from './lesson3b';
import { a1Lessons, a1Upcoming } from './a1';
import { a2Lessons } from './a2';
import { enrich } from './b2/extra';
import { ownLesson2, ownLesson3 } from './own/later';
import { ownLesson1 } from './own/lesson1';
import { ownLesson4 } from './own/lesson4';
import { makePersona, type Profile } from './own/persona';
import type { Episode, Lesson, Text3 } from './types';

export const lessons: Lesson[] = [
  {
    number: 1,
    title: 'Ein neuer Beruf',
    summary: {
      en: 'Zillur has finished his learning plan and starts looking for an IT job.',
      bn: 'Zillur তার শেখার পরিকল্পনা শেষ করে IT চাকরি খোঁজা শুরু করেছে।',
      de: 'Zillur hat seinen Lernplan geschafft und sucht eine Stelle in der IT.',
    },
    episodes: [episode1, episode2, episode3, episode4, episode5, episode6],
  },
  {
    number: 2,
    title: 'Berufliche Ziele',
    summary: {
      en: 'Zillur gets career advice, names his strengths and plans his next steps; Karim starts the recognition of his degree.',
      bn: 'Zillur ক্যারিয়ার পরামর্শ নেয়, নিজের শক্তির কথা বলে আর পরবর্তী পদক্ষেপ ঠিক করে; Karim তার ডিগ্রির স্বীকৃতির কাজ শুরু করে।',
      de: 'Zillur lässt sich beraten, nennt seine Stärken und plant die nächsten Schritte. Karim lässt seinen Abschluss anerkennen.',
    },
    episodes: [l2e1, l2e2, l2e3, l2e4, l2e5, l2e6, l2test],
  },
  {
    number: 3,
    title: 'Auf Jobsuche',
    summary: {
      en: 'Zillur writes his job-wanted ad, registers for a course on the phone, and dreams and plans with his friends.',
      bn: 'Zillur নিজের চাকরির বিজ্ঞাপন লেখে, ফোনে কোর্সে নিবন্ধন করে, আর বন্ধুদের সাথে স্বপ্ন দেখে ও পরিকল্পনা করে।',
      de: 'Zillur schreibt sein Stellengesuch, meldet sich telefonisch für einen Kurs an und schmiedet mit Freunden Pläne.',
    },
    episodes: [l3e1, l3e2, l3e3, l3e4, l3e5, l3e6, l3test],
  },
];

/** Lessons of the story that are not written yet. */
export const upcoming = ['Im Gespräch mit Kollegen', 'Kontakte mit Kunden'];

export const episodes: Episode[] = lessons.flatMap((l) => l.episodes);
export const episodeById = new Map(episodes.map((e) => [e.id, e]));

export interface Course {
  lessons: Lesson[];
  episodes: Episode[];
  upcoming: string[];
}

/** Zillur in the original story, for lessons written as templates. */
const zillur = makePersona({
  track: 'zillur',
  first: 'Zillur',
  last: 'Rahman',
  form: 'm',
  job: 'it-admin',
  city: 'Dortmund',
  years: 3,
  employer: 'lingoking',
  education: 'studium',
  subject: 'Computer Science and Engineering',
  country: 'Bangladesch',
});
const originalLessons = [...lessons, ownLesson4(zillur)].map(enrich);
const original: Course = { lessons: originalLessons, episodes: originalLessons.flatMap((l) => l.episodes), upcoming };

/** The original story about Zillur, or the learner's own story built from their profile. */
export function courseFor(profile: Profile | null | undefined): Course {
  if (profile?.level === 'A1' || profile?.level === 'A2') {
    // Everyday-life levels: the profession is not used, but a persona needs one.
    const persona = makePersona(PACKS.some((k) => k.id === profile.job) ? profile : { ...profile, job: 'it-admin' });
    const lessons = profile.level === 'A1' ? a1Lessons(persona) : a2Lessons(persona);
    return { lessons, episodes: lessons.flatMap((l) => l.episodes), upcoming: profile.level === 'A1' ? a1Upcoming : [] };
  }
  if (!profile || profile.track === 'zillur') return original;
  const persona = makePersona(profile);
  const own = [ownLesson1(persona), ownLesson2(persona), ownLesson3(persona), ownLesson4(persona)].map(enrich);
  return { lessons: own, episodes: own.flatMap((l) => l.episodes), upcoming };
}

export { makePersona, type Profile };
export type { Level } from './own/persona';

/** The course levels. Only levels with lessons can be chosen. */
export const LEVELS: { id: 'A1' | 'A2' | 'B1' | 'B2'; ready: boolean; about: Text3 }[] = [
  { id: 'A1', ready: true, about: { en: 'Beginner: everyday life and culture', bn: 'শুরু: দৈনন্দিন জীবন ও সংস্কৃতি', de: 'Anfänger: Alltag und Kultur' } },
  { id: 'A2', ready: true, about: { en: 'Basics: everyday life and culture', bn: 'ভিত্তি: দৈনন্দিন জীবন ও সংস্কৃতি', de: 'Grundlagen: Alltag und Kultur' } },
  { id: 'B1', ready: false, about: { en: 'Everyday life and first steps at work', bn: 'দৈনন্দিন জীবন ও কাজের প্রথম ধাপ', de: 'Alltag und erste Schritte im Beruf' } },
  { id: 'B2', ready: true, about: { en: 'German for work (Deutsch-Test für den Beruf)', bn: 'কাজের জন্য জার্মান (Deutsch-Test für den Beruf)', de: 'Deutsch für den Beruf (DTB B2)' } },
];
export const levelOf = (profile: Profile | null | undefined) => profile?.level ?? 'B2';
import { PACKS } from './own/packs';
export { PACKS };
export * from './types';
export * from './words';
