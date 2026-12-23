import type { Line, SceneId, Sentence, Step, Text3, Turn } from '../types';
import { ME } from '../own/persona';

/* Short builders, so that a lesson file reads like a script. Texts are always German, English, Bangla
   for sentences and English, Bangla, German for explanations. */

export const s = (de: string, en: string, bn: string): Sentence => ({ de, en, bn });
export const t = (en: string, bn: string, de: string): Text3 => ({ en, bn, de });
/** A line of dialogue. */
export const l = (who: string, de: string, en: string, bn: string): Line => ({ who, de, en, bn });
/** A line the learner says in the story. */
export const me = (de: string, en: string, bn: string): Line => l(ME, de, en, bn);
/** A line the learner builds in a role play; the last arguments are wrong tiles. */
export const you = (de: string, en: string, bn: string, ...extra: string[]): Turn => ({ who: ME, you: true, de, en, bn, extra });

export const scene = (art: SceneId, en: string, bn: string, de: string): Step => ({ kind: 'scene', art, text: t(en, bn, de) });
export const story = (...lines: Line[]): Step => ({ kind: 'story', lines });
export const words = (...ids: string[]): Step => ({ kind: 'words', ids });
export const rule = (title: Text3, text: Text3, ...examples: Sentence[]): Step => ({ kind: 'rule', title, text, examples });
export const tip = (title: Text3, text: Text3, memorize?: [Text3, Sentence][]): Step => ({
  kind: 'tip',
  title,
  text,
  ...(memorize ? { memorize: memorize.map(([label, line]) => ({ label, who: ME, ...line })) } : {}),
});
export const match = (prompt: Text3, ...pairs: [string, string][]): Step => ({ kind: 'match', prompt, pairs });
/** The first option is the right one; the player shuffles them. */
export const choice = (question: string, options: string[], en: string, bn: string, de: string): Step => ({
  kind: 'choice',
  question,
  options,
  answer: 0,
  why: t(en, bn, de),
});
/** Pick the sentence you hear. */
export const listen = (line: Line, ...wrong: string[]): Step => ({ kind: 'listen', line, options: [line.de, ...wrong], answer: 0 });
/** Listen and answer a question; the first option is right. */
export const hear = (line: Line, question: Text3, ...options: string[]): Step => ({ kind: 'listen', line, question, options, answer: 0 });
export const build = (en: string, bn: string, sentence: string, ...extra: string[]): Step => ({
  kind: 'build',
  prompt: t(`Build: "${en}"`, `সাজান: "${bn}"`, 'Bauen Sie den Satz.'),
  answer: sentence.split(' '),
  extra,
});
export const buildHeard = (who: string, sentence: string, ...extra: string[]): Step => ({
  kind: 'build',
  listen: { who },
  answer: sentence.split(' '),
  extra,
});
export const role = (title: Text3, ...turns: Turn[]): Step => ({ kind: 'roleplay', title, turns });
export const dictate = (line: Line): Step => ({ kind: 'dictate', line });
export const speak = (de: string, en: string, bn: string): Step => ({ kind: 'speak', line: me(de, en, bn) });
export const write = (task: Text3, model: string, ...checklist: Text3[]): Step => ({ kind: 'write', task, model, checklist });

export const book = (lektion: number, pages: string, topicEn: string, topicBn: string, topicDe: string): Text3 =>
  t(
    `In your book (Pluspunkt Deutsch A2, Lektion ${lektion}, Kursbuch p. ${pages}) and in the Arbeitsbuch for Lektion ${lektion}, now do the exercises on ${topicEn}.`,
    `এবার বইয়ে (Pluspunkt Deutsch A2, Lektion ${lektion}, Kursbuch পৃ. ${pages}) আর Arbeitsbuch-এর Lektion ${lektion}-এ ${topicBn} অনুশীলনগুলো করুন।`,
    `Machen Sie jetzt im Buch (Pluspunkt Deutsch A2, Lektion ${lektion}, Kursbuch S. ${pages}) und im Arbeitsbuch die Übungen zu ${topicDe}.`,
  );
export const stationBook = (n: number, pages: string): Text3 =>
  t(
    `Now do Station ${n} in your Kursbuch (Pluspunkt Deutsch A2, p. ${pages}). It also trains for the exam (DTZ).`,
    `এবার Kursbuch-এর (Pluspunkt Deutsch A2) Station ${n} করুন, পৃ. ${pages}। এতে পরীক্ষার (DTZ) প্রস্তুতিও আছে।`,
    `Machen Sie jetzt Station ${n} im Kursbuch (Pluspunkt Deutsch A2, S. ${pages}) – auch als Training für die Prüfung (DTZ).`,
  );

export const NARR = 'Erzähler';
export const WAGNER = 'Frau Wagner';
export const ANA = 'Ana';
export const KLEIN = 'Frau Klein';
export const YILMAZ = 'Herr Yilmaz';
export const LENA = 'Lena';
export const KARIM = 'Karim';
export const JONAS = 'Jonas';
export const NORA = 'Nora';
export const BRANDT = 'Herr Brandt';
export const WEBER = 'Frau Weber';
export const SOMMER = 'Frau Sommer';
export const HANSEN = 'Frau Hansen';
