/** Where a learner stopped inside an episode, kept on this device. */
export interface Saved {
  queue: number[];
  pos: number;
  first: Record<number, boolean>;
  xp: number;
  combo: number;
  /** Number of steps when saved; a changed episode starts fresh. */
  steps: number;
}

const key = (user: string, episodeId: string) => `resume:${user}:${episodeId}`;

export function loadResume(user: string, episodeId: string, steps: number): Saved | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key(user, episodeId)) ?? 'null') as Saved | null;
    if (!saved || saved.steps !== steps || saved.pos <= 0 || saved.pos >= saved.queue.length) return null;
    return saved;
  } catch {
    return null;
  }
}

export function saveResume(user: string, episodeId: string, saved: Saved) {
  try {
    localStorage.setItem(key(user, episodeId), JSON.stringify(saved));
  } catch {
    /* private mode: no resume */
  }
}

export function clearResume(user: string, episodeId: string) {
  try {
    localStorage.removeItem(key(user, episodeId));
  } catch {
    /* ignore */
  }
}

/** Step number (1-based) and step count to show on cards, or null. */
export function resumePoint(user: string | undefined, episodeId: string, steps: number) {
  if (!user || typeof window === 'undefined') return null;
  const saved = loadResume(user, episodeId, steps);
  return saved ? { step: saved.pos + 1, of: saved.queue.length } : null;
}
