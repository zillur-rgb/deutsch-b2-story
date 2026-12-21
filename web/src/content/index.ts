import { episode1, episode2, episode3 } from './lesson1a';
import { episode4, episode5, episode6 } from './lesson1b';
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
];

/** Lessons of the story that are not written yet. */
export const upcoming = ['Bei der Berufsberatung', 'Auf Jobsuche', 'Stellenangebote und Bewerbungen', 'Im Gespräch mit Kollegen', 'Kontakte mit Kunden'];

export const episodes: Episode[] = lessons.flatMap((l) => l.episodes);
export const episodeById = new Map(episodes.map((e) => [e.id, e]));
export * from './types';
export * from './words';
