import { episode1, episode2, episode3 } from './lesson1a';
import { episode4, episode5, episode6 } from './lesson1b';
import { l2e1, l2e2, l2e3, l2e4 } from './lesson2a';
import { l2e5, l2e6, l2test } from './lesson2b';
import type { Episode, Lesson } from './types';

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
];

/** Lessons of the story that are not written yet. */
export const upcoming = ['Auf Jobsuche', 'Stellenangebote und Bewerbungen', 'Im Gespräch mit Kollegen', 'Kontakte mit Kunden'];

export const episodes: Episode[] = lessons.flatMap((l) => l.episodes);
export const episodeById = new Map(episodes.map((e) => [e.id, e]));
export * from './types';
export * from './words';
