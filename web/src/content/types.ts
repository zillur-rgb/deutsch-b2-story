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

export type Step =
  | { kind: 'story'; lines: Line[] }
  | { kind: 'words'; ids: string[] }
  | { kind: 'rule'; title: Text3; text: Text3; examples: Sentence[] }
  | { kind: 'choice'; question: string; options: string[]; answer: number; why: Text3 }
  | { kind: 'build'; prompt: Text3; answer: string[] }
  | { kind: 'match'; prompt: Text3; pairs: [string, string][] }
  | { kind: 'write'; task: Text3; model: string; checklist: Text3[] };

export interface Episode {
  id: string;
  title: string;
  summary: Text3;
  book: Text3;
  steps: Step[];
}

export interface Lesson {
  number: number;
  title: string;
  summary: Text3;
  episodes: Episode[];
}
