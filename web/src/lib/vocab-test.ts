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

/** wait: do the episode first · open · passed · repeat: failed, do the episode again first */
export type TestState = 'wait' | 'open' | 'passed' | 'repeat';
export function stateOf(test: VocabTest, done: Done): TestState {
  const episode = done[test.episode.id];
  const result = done[test.id];
  if (result && result.score >= needed(result.total)) return 'passed';
  if (!episode) return 'wait';
  if (result && episode.at <= result.at) return 'repeat';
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
