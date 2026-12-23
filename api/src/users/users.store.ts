export interface EpisodeResult {
  score: number;
  total: number;
  at: string;
}

/** Leitner box of one word: higher box means longer pause before it returns. */
export interface WordState {
  box: number;
  due: string;
}

/** Who the learner is in their own story. Everything but the basics is optional. */
export interface Profile {
  /** 'zillur' keeps the original story about Zillur, 'own' builds the learner's own. */
  track: 'own' | 'zillur';
  /** Course level; B2 when missing. */
  level?: 'A1' | 'A2' | 'B1' | 'B2';
  first: string;
  last: string;
  /** Herr, Frau or no title (name only). Decides word forms in German. */
  form: 'm' | 'f' | 'd';
  /** Profession pack id. */
  job: string;
  city?: string;
  years?: number;
  employer?: string;
  education?: 'ausbildung' | 'studium' | 'schule' | 'none';
  subject?: string;
  country?: string;
}

export interface User {
  id: string;
  username: string;
  pinHash: string;
  role: 'admin' | 'learner';
  mustChangePin: boolean;
  tokenVersion: number;
  failedAttempts: number;
  lockedUntil: Date | null;
  episodes: Record<string, EpisodeResult>;
  words: Record<string, WordState>;
  /** Experience points from finished episodes. */
  xp: number;
  /** Days (YYYY-MM-DD, learner's time zone) with a finished episode. */
  days: string[];
  profile: Profile | null;
}

export type NewUser = Pick<User, 'username' | 'pinHash' | 'role' | 'mustChangePin'>;

/** Storage contract. MongoDB in production, in memory in tests. */
export abstract class UsersStore {
  abstract count(): Promise<number>;
  abstract list(): Promise<User[]>;
  abstract findById(id: string): Promise<User | null>;
  abstract findByUsername(username: string): Promise<User | null>;
  /** Returns null when the username is taken. */
  abstract create(user: NewUser): Promise<User | null>;
  abstract delete(id: string): Promise<boolean>;
  /** Atomically counts a login attempt and returns the new total. */
  abstract countAttempt(id: string): Promise<number>;
  abstract setLock(id: string, lockedUntil: Date | null, failedAttempts: number): Promise<void>;
  /** Stores a new PIN, clears any lock and signs out older sessions. */
  abstract setPin(id: string, pinHash: string, mustChangePin: boolean): Promise<User | null>;
  /** Stores the latest result, adds the XP and marks the day as active. */
  abstract saveEpisode(id: string, episodeId: string, result: EpisodeResult, xp: number, day: string): Promise<void>;
  abstract setProfile(id: string, profile: Profile): Promise<void>;
  abstract getSetting(key: string): Promise<string | null>;
  abstract setSetting(key: string, value: string | null): Promise<void>;
  abstract saveWords(id: string, words: Record<string, WordState>): Promise<void>;
  /** Returns the session signing secret, creating it on first use. */
  abstract sessionSecret(candidate: string): Promise<string>;
}
