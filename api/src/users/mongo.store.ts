import { Inject, Injectable } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/mongoose';
// mongoose is CommonJS: only its default export is reliable from ES modules.
import mongoose, { type Connection, type Model } from 'mongoose';
import { EpisodeResult, NewUser, Profile, User, UsersStore, WordState } from './users.store.js';

const { isValidObjectId, Schema } = mongoose;

type UserDoc = Omit<User, 'id'> & { _id: unknown };

const userSchema = new Schema<UserDoc>(
  {
    username: { type: String, required: true, unique: true },
    pinHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'learner'], required: true },
    mustChangePin: { type: Boolean, default: false },
    tokenVersion: { type: Number, default: 0 },
    failedAttempts: { type: Number, default: 0 },
    lockedUntil: { type: Date, default: null },
    episodes: { type: Schema.Types.Mixed, default: {} },
    words: { type: Schema.Types.Mixed, default: {} },
    xp: { type: Number, default: 0 },
    days: { type: [String], default: [] },
    profile: { type: Schema.Types.Mixed, default: null },
  },
  { timestamps: true, minimize: false },
);

const settingSchema = new Schema<{ key: string; value: string }>({
  key: { type: String, required: true, unique: true },
  value: { type: String, required: true },
});

const toUser = (doc: UserDoc): User => ({
  id: String(doc._id),
  username: doc.username,
  pinHash: doc.pinHash,
  role: doc.role,
  mustChangePin: doc.mustChangePin,
  tokenVersion: doc.tokenVersion,
  failedAttempts: doc.failedAttempts,
  lockedUntil: doc.lockedUntil,
  episodes: doc.episodes ?? {},
  words: doc.words ?? {},
  xp: doc.xp ?? 0,
  days: doc.days ?? [],
  profile: doc.profile ?? null,
});

@Injectable()
export class MongoUsersStore extends UsersStore {
  private readonly users: Model<UserDoc>;
  private readonly settings: Model<{ key: string; value: string }>;

  constructor(@Inject(getConnectionToken()) connection: Connection) {
    super();
    this.users = connection.model<UserDoc>('User', userSchema);
    this.settings = connection.model<{ key: string; value: string }>('Setting', settingSchema);
  }

  async count() {
    return this.users.countDocuments();
  }
  async list() {
    const docs = await this.users.find().sort({ username: 1 }).lean<UserDoc[]>();
    return docs.map(toUser);
  }
  async findById(id: string) {
    if (!isValidObjectId(id)) return null;
    const doc = await this.users.findById(id).lean<UserDoc>();
    return doc ? toUser(doc) : null;
  }
  async findByUsername(username: string) {
    const doc = await this.users.findOne({ username }).lean<UserDoc>();
    return doc ? toUser(doc) : null;
  }
  async create(data: NewUser) {
    await this.users.init(); // the unique index must exist first
    try {
      const doc = await this.users.create(data);
      return toUser(doc.toObject() as UserDoc);
    } catch (error) {
      if ((error as { code?: number }).code === 11000) return null;
      throw error;
    }
  }
  async delete(id: string) {
    if (!isValidObjectId(id)) return false;
    return (await this.users.deleteOne({ _id: id })).deletedCount === 1;
  }
  async countAttempt(id: string) {
    const doc = await this.users
      .findByIdAndUpdate(id, { $inc: { failedAttempts: 1 } }, { returnDocument: 'after' })
      .lean<UserDoc>();
    return doc?.failedAttempts ?? 0;
  }
  async setLock(id: string, lockedUntil: Date | null, failedAttempts: number) {
    await this.users.updateOne({ _id: id }, { lockedUntil, failedAttempts });
  }
  async setPin(id: string, pinHash: string, mustChangePin: boolean) {
    if (!isValidObjectId(id)) return null;
    const doc = await this.users
      .findByIdAndUpdate(
        id,
        {
          $set: { pinHash, mustChangePin, failedAttempts: 0, lockedUntil: null },
          $inc: { tokenVersion: 1 },
        },
        { returnDocument: 'after' },
      )
      .lean<UserDoc>();
    return doc ? toUser(doc) : null;
  }
  async saveEpisode(id: string, episodeId: string, result: EpisodeResult, xp: number, day: string) {
    await this.users.updateOne(
      { _id: id },
      { $set: { [`episodes.${episodeId}`]: result }, $inc: { xp }, $addToSet: { days: day } },
    );
  }
  async setProfile(id: string, profile: Profile) {
    if (!isValidObjectId(id)) return;
    await this.users.updateOne({ _id: id }, { $set: { profile } });
  }
  async getSetting(key: string) {
    const doc = await this.settings.findOne({ key }).lean<{ value: string }>();
    return doc?.value ?? null;
  }
  async setSetting(key: string, value: string | null) {
    if (value === null) await this.settings.deleteOne({ key });
    else await this.settings.updateOne({ key }, { $set: { value } }, { upsert: true });
  }
  async saveWords(id: string, words: Record<string, WordState>) {
    const set = Object.fromEntries(Object.entries(words).map(([k, v]) => [`words.${k}`, v]));
    await this.users.updateOne({ _id: id }, { $set: set });
  }
  async sessionSecret(candidate: string) {
    await this.settings.init();
    const doc = await this.settings
      .findOneAndUpdate(
        { key: 'sessionSecret' },
        { $setOnInsert: { value: candidate } },
        { upsert: true, returnDocument: 'after' },
      )
      .lean<{ value: string }>();
    return doc!.value;
  }
}
