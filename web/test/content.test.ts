import { describe, expect, it } from 'vitest';
import { courseFor, episodes as originalEpisodes, PACKS, wordById, words } from '../src/content';
import type { Episode } from '../src/content/types';

// Every story a learner can get: the original, and each profession with each form of address.
const variants: [string, Episode[]][] = [['original', courseFor(null).episodes]];
for (const pack of PACKS)
  for (const form of ['m', 'f', 'd'] as const)
    for (const extra of [{}, { years: 1, employer: 'Siemens', city: 'Köln' }, { years: 0 }])
      variants.push([
        `${pack.id}/${form}/${JSON.stringify(extra)}`,
        courseFor({ track: 'own', first: form === 'f' ? 'Lena' : 'Rafi', last: 'Rahman', form, job: pack.id, ...extra }).episodes,
      ]);
for (const form of ['m', 'f', 'd'] as const)
  for (const extra of [{}, { city: 'Köln', country: 'Syrien' }])
    variants.push([
      `A1/${form}/${JSON.stringify(extra)}`,
      courseFor({ track: 'own', level: 'A1', first: form === 'f' ? 'Ana' : 'Rafi', last: 'Rahman', form, job: 'it-admin', ...extra }).episodes,
    ]);
for (const form of ['m', 'f', 'd'] as const)
  for (const extra of [{}, { city: 'Köln', country: 'Syrien' }])
    variants.push([
      `A2/${form}/${JSON.stringify(extra)}`,
      courseFor({ track: 'own', level: 'A2', first: form === 'f' ? 'Ana' : 'Rafi', last: 'Rahman', form, job: 'it-admin', ...extra }).episodes,
    ]);
const episodes = originalEpisodes;
import { review, isDue } from '../src/lib/review';
import { optionOrder, shuffled } from '../src/lib/shuffle';
import { closeEnough, streak } from '../src/lib/streak';
import { allLines, makeSession } from '../src/lib/practice';

describe.each(variants)('lesson content: %s', (_, episodes) => {
  it('fills every gap of the template', () => {
    const text = JSON.stringify(episodes);
    expect(text).not.toMatch(/\{[a-zA-Z]+\}/);
    expect(text).not.toContain('"ME"');
    expect(text).not.toContain('undefined');
  });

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
      if (step.kind === 'listen' && !step.question) expect(step.options[step.answer]).toBe(step.line.de);
      if (step.kind === 'roleplay') expect(step.turns.some((t) => t.you)).toBe(true);
      if (step.kind === 'build') expect(step.prompt || step.listen).toBeTruthy();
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

describe.each(variants)('tiles: %s', (_, episodes) => {
  it('never shows a sentence already solved', () => {
    for (const step of episodes.flatMap((e) => e.steps)) {
      const tiles =
        step.kind === 'build'
          ? { all: [...step.answer, ...(step.extra ?? [])], answer: step.answer, seed: step.answer.join(' ') }
          : null;
      const turns =
        step.kind === 'roleplay'
          ? step.turns
              .filter((t) => t.you)
              .map((t) => ({ all: [...t.de.split(' '), ...(t.extra ?? [])], answer: t.de.split(' '), seed: t.de }))
          : [];
      for (const t of [...(tiles ? [tiles] : []), ...turns]) {
        const order = shuffled(t.all, t.seed).slice(0, t.answer.length).join(' ');
        expect(order, t.seed).not.toBe(t.answer.join(' '));
      }
    }
  });
});

describe('helpers', () => {
  it('puts the right answer in every place equally often', () => {
    const first = [0, 0, 0];
    for (let i = 0; i < 3000; i++) first[optionOrder(['a', 'b', 'c']).indexOf(0)]++;
    for (const n of first) expect(n).toBeGreaterThan(850);
    expect(optionOrder(['richtig', 'falsch'])).toEqual([0, 1]);
  });

  it('accepts small typos in dictations but not wrong words', () => {
    expect(closeEnough('ich wohne in dortmund', 'Ich wohne in Dortmund.')).toBe('exact');
    expect(closeEnough('Ich wone in Dortmund', 'Ich wohne in Dortmund.')).toBe('close');
    expect(closeEnough('Ich arbeite in Köln', 'Ich wohne in Dortmund.')).toBe('wrong');
  });

  it('writes German forms that fit the form of address', () => {
    const lesson = (form: 'm' | 'f' | 'd', job = 'koch') =>
      JSON.stringify(courseFor({ track: 'own', first: 'Rafi', last: 'Rahman', form, job }).episodes.slice(0, 2));
    expect(lesson('m')).toContain('Ich bin Koch.');
    expect(lesson('f')).toContain('Ich bin Köchin.');
    expect(lesson('f')).toContain('Suchen Sie eine Köchin?');
    expect(lesson('m')).toContain('Suchen Sie einen Koch?');
    expect(lesson('d', 'pflege')).toContain('Ich bin Pflegefachkraft.');
    expect(lesson('m')).toContain('Ich bin Koch mit fünf Jahren Berufserfahrung.');
    // No masculine job forms in a woman's story, in any lesson.
    for (const pack of PACKS) {
      const all = JSON.stringify(courseFor({ track: 'own', first: 'Mitu', last: 'Akter', form: 'f', job: pack.id }).episodes);
      expect(all, pack.id).not.toMatch(new RegExp(`\\b(als|Ich bin) ${pack.noun.m}\\b`));
    }
  });

  it('counts a streak that is still alive from yesterday', () => {
    const now = new Date(2026, 11, 21, 12);
    expect(streak(['2026-12-19', '2026-12-20'], now)).toBe(2);
    expect(streak(['2026-12-19', '2026-12-20', '2026-12-21'], now)).toBe(3);
    expect(streak(['2026-12-18'], now)).toBe(0);
  });

  it('builds practice sessions from the story', () => {
    expect(allLines(episodes).length).toBeGreaterThan(30);
    for (const s of makeSession('listen', episodes)) if (s.kind === 'listen') expect(s.options[s.answer]).toBe(s.line.de);
    expect(makeSession('speak', episodes).length).toBe(5);
    expect(makeSession('dictate', episodes).length).toBe(6);
  });

  it('repeats known words later and unknown words at once', () => {
    const now = new Date('2026-01-01T00:00:00Z');
    const known = review(undefined, true, now);
    expect(known.box).toBe(1);
    expect(isDue(known, now)).toBe(false);
    expect(isDue(review(known, false, now), now)).toBe(true);
  });
});
