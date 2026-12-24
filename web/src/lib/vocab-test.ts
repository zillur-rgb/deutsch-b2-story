import { wordsOf } from '@/content/b2/extra';
import type { Episode, Lesson } from '@/content/types';

/** The vocabulary test of a lesson: one part for each episode (two when it has many words). */
export interface VocabTest {
  id: string;
  lesson: number;
  /** The episode to repeat when the test is failed. */
  episode: Episode;
  words: string[];
  part: number;
  parts: number;
}
type Done = Record<string, { score: number; total: number; at: string }>;

const MAX = 12;
export const needed = (total: number) => Math.ceil(total * 0.8);

/** At least so many words are asked; short tests are filled with words from earlier ones. */
const MIN = 10;
export function questionsFor(tests: VocabTest[], index: number, random: () => number = Math.random): string[] {
  const mix = (ids: string[]) => ids.map((id) => [random(), id] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const own = tests[index].words;
  const earlier = [...new Set(tests.slice(0, index).flatMap((x) => x.words))].filter((id) => !own.includes(id));
  return mix([...own, ...mix(earlier).slice(0, Math.max(0, MIN - own.length))]);
}

export function testsOf(lesson: Lesson): VocabTest[] {
  if (!lesson.vocabTest) return [];
  const seen = new Set<string>();
  return lesson.episodes.flatMap((episode) => {
    const ids = wordsOf(episode).filter((id) => !seen.has(id) && seen.add(id));
    if (!ids.length) return [];
    const parts = Math.ceil(ids.length / MAX);
    const [l, e] = episode.id.split('-');
    return Array.from({ length: parts }, (_, i) => ({
      id: `${l}-vt-${e}${parts > 1 ? `-${i + 1}` : ''}`,
      lesson: lesson.number,
      episode,
      words: ids.slice(Math.round((i * ids.length) / parts), Math.round(((i + 1) * ids.length) / parts)),
      part: i + 1,
      parts,
    }));
  });
}

/** Until then the test asked for whole sentences; a failed result of that kind does not count. */
const NEW_TEST = '2026-12-24T16:00:00.000Z';

/** wait: do the episode first · open · passed · repeat: failed, do the episode again first */
export type TestState = 'wait' | 'open' | 'passed' | 'repeat';
export function stateOf(test: VocabTest, done: Done): TestState {
  const episode = done[test.episode.id];
  const result = done[test.id];
  if (result && result.score >= needed(result.total)) return 'passed';
  if (!episode) return 'wait';
  if (result && result.at > NEW_TEST && episode.at <= result.at) return 'repeat';
  return 'open';
}

/** A lesson opens when all vocabulary tests before it are passed. Lessons that were already started stay open. */
export function isOpen(lessons: Lesson[], index: number, done: Done): boolean {
  if (lessons[index].episodes.some((e) => done[e.id])) return true;
  return lessons.slice(0, index).every((l) => testsOf(l).every((x) => stateOf(x, done) === 'passed'));
}

/** What to do next: an episode, or a vocabulary test. */
export function nextUp(lessons: Lesson[], done: Done): { episode?: Episode; test?: VocabTest } {
  for (const [i, l] of lessons.entries()) {
    if (!isOpen(lessons, i, done)) break;
    const episode = l.episodes.find((e) => !done[e.id]);
    if (episode) return { episode };
  }
  for (const l of lessons)
    for (const test of testsOf(l)) {
      const s = stateOf(test, done);
      if (s === 'open') return { test };
      if (s === 'repeat') return { episode: test.episode };
    }
  return {};
}
