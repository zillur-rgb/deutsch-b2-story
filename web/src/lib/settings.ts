'use client';

import { useSyncExternalStore } from 'react';

export interface Settings {
  /** Short sounds for right and wrong answers. */
  sounds: boolean;
  /** Plays German more slowly (0.8×). */
  slow: boolean;
  /** Hides German text in the story until it has been heard once. */
  listenFirst: boolean;
}

const DEFAULTS: Settings = { sounds: true, slow: false, listenFirst: false };
const KEY = 'settings';
let current: Settings = DEFAULTS;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    current = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    /* private mode or broken value: defaults */
  }
}

export function getSettings(): Settings {
  load();
  return current;
}

export function setSettings(patch: Partial<Settings>) {
  current = { ...getSettings(), ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    /* the change lasts for this visit */
  }
  listeners.forEach((l) => l());
}

export function useSettings(): Settings {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    getSettings,
    () => DEFAULTS,
  );
}
