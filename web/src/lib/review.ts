/** Leitner spaced repetition: days of pause for each box. */
export const PAUSE_DAYS = [0, 1, 2, 4, 7, 14];

export interface WordState {
  box: number;
  due: string;
}

export function review(state: WordState | undefined, knew: boolean, now = new Date()): WordState {
  const box = knew ? Math.min((state?.box ?? 0) + 1, PAUSE_DAYS.length - 1) : 0;
  const due = new Date(now.getTime() + PAUSE_DAYS[box] * 86_400_000);
  return { box, due: due.toISOString() };
}

export const isDue = (state: WordState | undefined, now = new Date()) => !state || new Date(state.due) <= now;
