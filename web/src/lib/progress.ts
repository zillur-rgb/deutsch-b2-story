'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import type { WordState } from './review';

export interface Progress {
  episodes: Record<string, { score: number; total: number; at: string }>;
  words: Record<string, WordState>;
  xp: number;
  days: string[];
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [error, setError] = useState<unknown>(null);
  const load = useCallback(() => {
    api<Progress>('/progress')
      .then((p) => setProgress({ ...p, xp: p.xp ?? 0, days: p.days ?? [] }))
      .catch(setError);
  }, []);
  useEffect(load, [load]);
  return { progress, error, reload: load };
}
