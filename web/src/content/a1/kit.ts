import type { Sentence, Text3 } from '../types';

export const s = (de: string, en: string, bn: string): Sentence => ({ de, en, bn });
export const t = (en: string, bn: string, de: string): Text3 => ({ en, bn, de });

/** Where the matching exercises are in Menschen A1.1 / A1.2. */
export const book = (band: '1.1' | '1.2', lektion: number, pages: string, topicEn: string, topicBn: string, topicDe: string): Text3 =>
  t(
    `In your book (Menschen A${band}, Lektion ${lektion}, Kursbuch p. ${pages}) and in the Arbeitsbuch for Lektion ${lektion}, now do the exercises on ${topicEn}.`,
    `এবার বইয়ে (Menschen A${band}, Lektion ${lektion}, Kursbuch পৃ. ${pages}) আর Arbeitsbuch-এর Lektion ${lektion}-এ ${topicBn} অনুশীলনগুলো করুন।`,
    `Machen Sie jetzt im Buch (Menschen A${band}, Lektion ${lektion}, Kursbuch S. ${pages}) und im Arbeitsbuch die Übungen zu ${topicDe}.`,
  );

export const modulBook = (band: '1.1' | '1.2', pages: string): Text3 =>
  t(
    `Now do the Modul-Plus pages ${pages} in your Kursbuch (Menschen A${band}).`,
    `এবার Kursbuch-এর (Menschen A${band}) Modul-Plus পৃষ্ঠা ${pages} করুন।`,
    `Machen Sie jetzt die Modul-Plus-Seiten ${pages} im Kursbuch.`,
  );

export const WAGNER = 'Frau Wagner';
export const ANA = 'Ana';
export const KLEIN = 'Frau Klein';
export const YILMAZ = 'Herr Yilmaz';
export const LENA = 'Lena';
