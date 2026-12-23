import { randomUUID } from 'node:crypto';
import { EpisodeResult, NewUser, Profile, User, UsersStore, WordState } from './users.store.js';

export class MemoryUsersStore extends UsersStore {
  private readonly users = new Map<string, User>();
  private secret?: string;
  private readonly settings = new Map<string, string>();

  async count() {
    return this.users.size;
  }
  async list() {
    return [...this.users.values()].map((u) => structuredClone(u));
  }
  async findById(id: string) {
    const user = this.users.get(id);
    return user ? structuredClone(user) : null;
  }
  async findByUsername(username: string) {
    return (await this.list()).find((u) => u.username === username) ?? null;
  }
  async create(data: NewUser) {
    if (await this.findByUsername(data.username)) return null;
    const user: User = {
      ...data,
      id: randomUUID(),
      tokenVersion: 0,
      failedAttempts: 0,
      lockedUntil: null,
      episodes: {},
      words: {},
      xp: 0,
      days: [],
      profile: null,
    };
    this.users.set(user.id, user);
    return structuredClone(user);
  }
  async delete(id: string) {
    return this.users.delete(id);
  }
  async countAttempt(id: string) {
    const user = this.users.get(id);
    return user ? ++user.failedAttempts : 0;
  }
  async setLock(id: string, lockedUntil: Date | null, failedAttempts: number) {
    const user = this.users.get(id);
    if (user) Object.assign(user, { lockedUntil, failedAttempts });
  }
  async setPin(id: string, pinHash: string, mustChangePin: boolean) {
    const user = this.users.get(id);
    if (!user) return null;
    Object.assign(user, { pinHash, mustChangePin, failedAttempts: 0, lockedUntil: null });
    user.tokenVersion += 1;
    return structuredClone(user);
  }
  async saveEpisode(id: string, episodeId: string, result: EpisodeResult, xp: number, day: string) {
    const user = this.users.get(id);
    if (!user) return;
    user.episodes[episodeId] = result;
    user.xp += xp;
    if (!user.days.includes(day)) user.days.push(day);
  }
  async setProfile(id: string, profile: Profile) {
    const user = this.users.get(id);
    if (user) user.profile = structuredClone(profile);
  }
  async getSetting(key: string) {
    return this.settings.get(key) ?? null;
  }
  async setSetting(key: string, value: string | null) {
    if (value === null) this.settings.delete(key);
    else this.settings.set(key, value);
  }
  async saveWords(id: string, words: Record<string, WordState>) {
    const user = this.users.get(id);
    if (user) Object.assign(user.words, words);
  }
  async sessionSecret(candidate: string) {
    return (this.secret ??= candidate);
  }
}
