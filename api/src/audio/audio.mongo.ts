import { Inject, Injectable } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/mongoose';
import mongoose, { type Connection, type Model } from 'mongoose';
import { AudioStore, Clip } from './audio.store.js';

const { Schema } = mongoose;

interface ClipDoc {
  _id: string;
  wav: Buffer;
  voice: string;
  text: string;
}

const clipSchema = new Schema<ClipDoc>(
  {
    _id: { type: String, required: true },
    wav: { type: Buffer, required: true },
    voice: { type: String, required: true },
    text: { type: String, required: true },
  },
  { timestamps: true },
);

@Injectable()
export class MongoAudioStore extends AudioStore {
  private readonly clips: Model<ClipDoc>;

  constructor(@Inject(getConnectionToken()) connection: Connection) {
    super();
    this.clips = connection.model<ClipDoc>('AudioClip', clipSchema);
  }

  async get(key: string): Promise<Clip | null> {
    const doc = await this.clips.findById(key).lean<{ wav: { buffer: ArrayBuffer } | Buffer }>();
    if (!doc) return null;
    const raw = doc.wav;
    // lean() gives a BSON Binary; turn it back into a Buffer.
    const wav = Buffer.isBuffer(raw) ? raw : Buffer.from((raw as { buffer: ArrayBuffer }).buffer);
    return { wav };
  }

  async put(key: string, clip: Clip & { voice: string; text: string }) {
    await this.clips.updateOne(
      { _id: key },
      { $setOnInsert: { wav: clip.wav, voice: clip.voice, text: clip.text } },
      { upsert: true },
    );
  }
}
