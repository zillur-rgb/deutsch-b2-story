export interface Clip {
  wav: Buffer;
}

/** Cache of generated speech, so each sentence is generated only once. */
export abstract class AudioStore {
  abstract get(key: string): Promise<Clip | null>;
  abstract put(key: string, clip: Clip & { voice: string; text: string }): Promise<void>;
}

export class MemoryAudioStore extends AudioStore {
  private readonly clips = new Map<string, Clip>();
  async get(key: string) {
    return this.clips.get(key) ?? null;
  }
  async put(key: string, clip: Clip) {
    this.clips.set(key, { wav: clip.wav });
  }
}
