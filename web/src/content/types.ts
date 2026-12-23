export type Lang = 'en' | 'bn' | 'de';

/** An explanation in all three languages. */
export interface Text3 {
  en: string;
  bn: string;
  de: string;
}

/** A German sentence with its translations. */
export interface Sentence {
  de: string;
  en: string;
  bn: string;
}

export interface Line extends Sentence {
  who: string;
}

export interface Word {
  id: string;
  article?: 'der' | 'die' | 'das';
  de: string;
  plural?: string;
  en: string;
  bn: string;
  example: string;
}

export type SceneId = 'fair' | 'kita' | 'office' | 'classroom' | 'cafe' | 'home' | 'salon' | 'agency' | 'clinic' | 'kitchen' | 'warehouse' | 'workshop';

/** A line the learner says in a role play. `extra` adds wrong word tiles. */
export interface Turn extends Line {
  you?: boolean;
  extra?: string[];
}

export type Step =
  /** An illustrated moment of the story, told in the learner's language. */
  | { kind: 'scene'; art: SceneId; text: Text3; line?: Line }
  /** A dialogue that appears line by line, with voices. */
  | { kind: 'story'; lines: Line[] }
  /** Flash cards with new words. */
  | { kind: 'words'; ids: string[] }
  /** A short learning strategy. */
  | { kind: 'tip'; title: Text3; text: Text3; memorize?: (Line & { label: Text3 })[] }
  | { kind: 'rule'; title: Text3; text: Text3; examples: Sentence[] }
  /** Multiple choice. With `audio`, the question is played first. */
  | { kind: 'choice'; question: string; options: string[]; answer: number; why: Text3; audio?: boolean }
  /** Hear a sentence and pick what was said, or answer `question` about it. */
  | { kind: 'listen'; line: Line; options: string[]; answer: number; why?: Text3; question?: Text3 }
  /** Put word tiles in order. With `listen`, the sentence is heard, not read. */
  | { kind: 'build'; prompt?: Text3; answer: string[]; extra?: string[]; listen?: { who?: string } }
  | { kind: 'match'; prompt: Text3; pairs: [string, string][] }
  /** The learner plays Zillur and builds his lines. */
  | { kind: 'roleplay'; title: Text3; turns: Turn[] }
  /** Hear and type. */
  | { kind: 'dictate'; line: Line }
  /** Say a sentence aloud; the browser listens. */
  | { kind: 'speak'; line: Line }
  /** Free writing. `examples` are single sentences to compare with. */
  | { kind: 'write'; task: Text3; model: string; checklist: Text3[]; examples?: string[] }
  /** Match new words with their meaning in the learner's language. */
  | { kind: 'meanings'; ids: string[] }
  /** Type the word that is missing in its example sentence. */
  | { kind: 'recall'; id: string };

export type StepKind = Step['kind'];
export const SCORED: StepKind[] = ['choice', 'listen', 'build', 'match', 'roleplay', 'dictate', 'meanings', 'recall'];

export interface Episode {
  id: string;
  title: string;
  /** Picture for the episode card. */
  art?: SceneId;
  summary: Text3;
  book: Text3;
  steps: Step[];
}

export interface Lesson {
  number: number;
  title: string;
  summary: Text3;
  episodes: Episode[];
  /** The words must be passed in a test before the next lesson opens. */
  vocabTest?: boolean;
}
