import { describe, expect, it } from 'vitest';
import { episodes, wordById, words } from '../src/content';
import { review, isDue } from '../src/lib/review';
import { shuffled } from '../src/lib/shuffle';

describe('lesson content', () => {
  it('uses unique ids that the API accepts', () => {
    const ids = [...episodes.map((e) => e.id), ...words.map((w) => w.id)];
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]{1,60}$/);
  });

  it('has valid answers and known words', () => {
    for (const step of episodes.flatMap((e) => e.steps)) {
      if (step.kind === 'choice') expect(step.options[step.answer]).toBeDefined();
      if (step.kind === 'words') for (const id of step.ids) expect(wordById.has(id), id).toBe(true);
      if (step.kind === 'match') expect(new Set(step.pairs.map((p) => p[1])).size).toBe(step.pairs.length);
    }
  });

  it('has no empty translation', () => {
    const walk = (value: unknown): void => {
      if (typeof value === 'string') expect(value.trim()).not.toBe('');
      else if (value && typeof value === 'object') Object.values(value).filter((v) => v !== undefined).forEach(walk);
    };
    walk(episodes);
    walk(words);
  });
});

describe('helpers', () => {
  it('never shows a sentence already solved', () => {
    for (const step of episodes.flatMap((e) => e.steps)) {
      if (step.kind !== 'build') continue;
      expect(shuffled(step.answer, step.answer.join(' ')).join(' ')).not.toBe(step.answer.join(' '));
    }
  });

  it('repeats known words later and unknown words at once', () => {
    const now = new Date('2026-01-01T00:00:00Z');
    const known = review(undefined, true, now);
    expect(known.box).toBe(1);
    expect(isDue(known, now)).toBe(false);
    expect(isDue(review(known, false, now), now)).toBe(true);
  });
});
