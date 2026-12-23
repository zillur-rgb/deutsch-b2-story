import { heroName } from '@/lib/hero';
import type { Episode, Line, Step } from '@/content/types';

/** All dialogue lines of the story, for listening and speaking practice. */
export function allLines(episodes: Episode[]): Line[] {
  const out: Line[] = [];
  for (const e of episodes)
    for (const s of e.steps) {
      if (s.kind === 'story') out.push(...s.lines);
      if (s.kind === 'roleplay') out.push(...s.turns.map((t) => ({ ...t, who: t.you ? heroName() : t.who })));
    }
  const seen = new Set<string>();
  return out.filter((l) => l.who !== 'Erzähler' && !seen.has(l.de) && seen.add(l.de));
}

const count = (s: string) => s.split(/\s+/).length;

function sample<T>(items: T[], n: number) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

export type Game = 'listen' | 'dictate' | 'speak';

export function makeSession(game: Game, episodes: Episode[]): Step[] {
  const lines = allLines(episodes);
  if (game === 'listen') {
    const pool = lines.filter((l) => count(l.de) >= 3 && count(l.de) <= 14);
    return sample(pool, 8).map((line) => {
      const others = sample(
        pool.filter((l) => l.de !== line.de),
        2,
      ).map((l) => l.de);
      const options = sample([line.de, ...others], 3);
      return { kind: 'listen', line, options, answer: options.indexOf(line.de) };
    });
  }
  if (game === 'dictate') {
    return sample(
      lines.filter((l) => count(l.de) >= 2 && count(l.de) <= 7),
      6,
    ).map((line) => ({ kind: 'dictate', line }));
  }
  return sample(
    lines.filter((l) => count(l.de) >= 2 && count(l.de) <= 10),
    5,
  ).map((line) => ({ kind: 'speak', line }));
}

export { sample };
