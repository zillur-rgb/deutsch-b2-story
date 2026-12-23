import { CAST } from './hero';
import { basicIssues, grammarIssues, type Issue } from './sentence';

export interface Result {
  issues: Issue[];
  /** Whether the grammar service answered. */
  reached: boolean;
}

/** Names that the learner has confirmed, on this device. */
const KEY = 'names';
export function names(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[];
  } catch {
    return [];
  }
}
export function addName(name: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...new Set([...names(), name])].slice(-200)));
  } catch {
    /* private mode */
  }
}

const cache = new Map<string, Issue[]>();
const KNOWN = ['Bangladesch', 'Dhaka', 'Dortmund', 'B2', 'IT', 'Homelab', 'Linux', 'Docker', 'telc', 'Jobcenter'];

export async function checkText(text: string, options: Parameters<typeof basicIssues>[1], extra: string[] = []): Promise<Result> {
  const basic = basicIssues(text, options);
  const known = [...KNOWN, ...CAST, ...names(), ...extra];
  const key = `${text}\n${names().join()}`;
  try {
    let grammar = cache.get(key);
    if (!grammar) cache.set(key, (grammar = await grammarIssues(text, known)));
    // Both may find the same mistake: show it once.
    const twice = (g: Issue) => basic.some((b) => b.wrong && g.wrong && (b.wrong.includes(g.wrong) || g.wrong.includes(b.wrong)));
    return { issues: [...basic, ...grammar.filter((g) => !twice(g))], reached: true };
  } catch {
    return { issues: basic, reached: false };
  }
}
