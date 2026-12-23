/** Turns written German into short pieces that a speech engine reads well: numbers and short forms as words, lists with pauses. */

export interface Piece {
  text: string;
  /** Silence after the piece, in seconds. */
  pause: number;
  /** A single word or list item: spoken a little slower. */
  item: boolean;
}

const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];

export function cardinal(n: number): string {
  if (n < 20) return ONES[n];
  if (n < 100) return (n % 10 ? `${n % 10 === 1 ? 'ein' : ONES[n % 10]}und` : '') + TENS[Math.floor(n / 10)];
  if (n < 1000) return `${n < 200 ? 'ein' : ONES[Math.floor(n / 100)]}hundert${n % 100 ? cardinal(n % 100) : ''}`;
  if (n < 1_000_000) {
    const k = Math.floor(n / 1000);
    return `${k === 1 ? 'ein' : cardinal(k).replace(/eins$/, 'ein')}tausend${n % 1000 ? cardinal(n % 1000) : ''}`;
  }
  return String(n);
}

const year = (n: number) =>
  n >= 1100 && n < 2000 ? `${cardinal(Math.floor(n / 100))}hundert${n % 100 ? cardinal(n % 100) : ''}` : cardinal(n);

function ordinal(n: number, ending: string): string {
  const special: Record<number, string> = { 1: 'erst', 3: 'dritt', 7: 'siebt', 8: 'acht' };
  return (special[n] ?? `${cardinal(n)}${n < 20 ? 't' : 'st'}`) + ending;
}

const digits = (s: string) => [...s.replace(/\D/g, '')].map((d) => ONES[Number(d)]).join(' ');
const beforeNoun = (n: number) => (n === 1 ? 'ein' : cardinal(n));

const MONTHS = 'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember';

/** Short forms, written the way they are spoken. */
const SPOKEN: [RegExp, string][] = [
  [/\b2nd-Level/g, 'Second-Level'],
  [/\bMicrosoft-365-/g, 'Microsoft dreihundertfünfundsechzig '],
  [/\bz\. ?B\./g, 'zum Beispiel'],
  [/\bd\. ?h\./g, 'das heißt'],
  [/\bca\./g, 'circa'],
  [/\busw\./g, 'und so weiter'],
  [/\bbzw\./g, 'beziehungsweise'],
  [/\b2-Zi\.-Whg\./g, 'Zwei-Zimmer-Wohnung'],
  [/\bqm\b|m²/g, 'Quadratmeter'],
  [/\bWLAN\b/g, 'Weh-Lahn'],
  [/\bDHCP\b/g, 'De Ha Zeh Peh'],
  [/\bDNS\b/g, 'De En Ess'],
  [/\bVHS\b/g, 'Vau Ha Ess'],
  [/\bAWS\b/g, 'A Weh Ess'],
  [/\bBIZ\b/g, 'Bitz'],
  [/\bKM\b/g, 'Ka Emm'],
  [/\bNK\b/g, 'Enn Ka'],
  [/\bMM\b/g, 'Emm Emm'],
  [/\bEG\b/g, 'E Geh'],
  [/\bOG\b/g, 'O Geh'],
  [/\bTrinkgeld/g, 'Trink-Geld'],
  [/\/-in(nen)?\b/g, ''],
];

function numbers(text: string): string {
  return text
    .replace(/\b(\d{1,2})[:.](\d{2}) Uhr/g, (_, h, m) => `${beforeNoun(+h)} Uhr${+m ? ` ${cardinal(+m)}` : ''}`)
    .replace(/\b(\d+),(\d{2}) ?(?:€|Euro)/g, (_, e, c) => `${beforeNoun(+e)} Euro${+c ? ` ${cardinal(+c)}` : ''}`)
    .replace(/(\d) ?€/g, '$1 Euro')
    .replace(/(\d) ?%/g, '$1 Prozent')
    // "am 1. Juli" → ersten, "31. Dezember" → einunddreißigster
    .replace(new RegExp(`(\\b(?:am|vom|zum|ab|dem|den|bis|seit) )?(?:(der|Der|Das|das) )?\\b(\\d{1,2})\\. (?=${MONTHS}|Tag|Stock|OG|O Geh)`, 'g'), (_, prep = '', art = '', n) =>
      `${prep}${art ? `${art} ` : ''}${ordinal(+n, prep ? 'en' : art ? 'e' : 'er')} `)
    .replace(/\b(\d{1,2})\.(\d{1,2})\.(?!\d)/g, (_, d, m) => `${ordinal(+d, 'en')} ${ordinal(+m, 'en')}`)
    // 112, 110, 116 117: digit by digit, like phone numbers
    .replace(/\b(?:11[02]|116 11[67]|0\d[\d /]{3,}\d)\b/g, (m) => digits(m))
    .replace(/\b([A-C])([12])\b/g, (_, l, n) => `${l === 'B' ? 'Beh' : l === 'C' ? 'Zeh' : 'Ah'}-${ONES[+n]}`)
    .replace(/\bA(\d{1,3})\b/g, (_, n) => `Ah ${cardinal(+n)}`)
    .replace(/\b(\d+),(\d+)\b/g, (_, a, b) => `${cardinal(+a)} Komma ${digits(b)}`)
    .replace(/(\d{4}) ?[–-] ?(\d{4})/g, (_, a, b) => `${year(+a)} bis ${year(+b)}`)
    .replace(/\b(\d{1,3})\.(\d{3})\b/g, '$1$2')
    .replace(/\b(1[1-9]\d\d)\b/g, (_, n) => year(+n))
    .replace(/\b1 (?=[A-ZÄÖÜ])/g, 'ein ')
    .replace(/\d+/g, (n) => cardinal(+n));
}

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const LIST = 0.55;
const SENTENCE = 0.4;
const LAST = -1;

export function speakable(input: string): Piece[] {
  let text = input.normalize('NFC').replace(/[„“”"»«]|\p{Extended_Pictographic}/gu, '').replace(/\s+/g, ' ');
  // "Stühle (Plural)", "einundzwanzig (21)": the note is only for reading.
  text = text.replace(/ ?\((?:Plural|Singular|\d+)\)/g, '').replace(/ ?\(([^)]*)\)/g, ', $1,');
  for (const [from, to] of SPOKEN) text = text.replace(from, to);
  text = numbers(text).replace(/ \+ /g, ' plus ').replace(/ = /g, ' | ').replace(/ ?(?:→|\/) ?/g, ' | ').replace(/ [–-] /g, ' – ');

  const pieces: Piece[] = [];
  const push = (raw: string, pause: number, item: boolean) => {
    // "Moment … dieses Kabel": the voice stays up because the sentence goes on.
    const open = /…\s*$/.test(raw) && pause !== LAST;
    const t = raw.replace(/…/g, '').replace(/^[\s,;:.–-]+|[\s,;:–-]+$/g, '').replace(/\s+([,.!?])/g, '$1').trim();
    if (!/[\p{L}]/u.test(t)) return;
    pieces.push({ text: /[.!?]$/.test(t) ? t : `${t}${open ? ',' : '.'}`, pause: pause === LAST ? SENTENCE : pause, item });
  };
  for (const part of text.split('|')) {
    const sentences = part.split(/(?<=[.!?…])\s+(?=[\p{Lu}–]|\p{Ll}+ )/u);
    for (const [n, sentence] of sentences.entries()) {
      const end = n === sentences.length - 1;
      const items = sentence.split(/,\s+| – /);
      // Words to learn ("du sprichst, der Herbst, die Pflanze"), not a real sentence.
      const isList = (end || !/…/.test(sentence)) && !/[.!?]\s*$/.test(sentence) && items.length > 1 && items.every((x) => words(x) <= 4);
      if (isList) for (const item of items) push(item, LIST, true);
      else push(sentence, end ? LAST : SENTENCE, words(sentence) <= 3 && !/[.!?]\s*$/.test(sentence));
    }
  }
  if (pieces.length) pieces[pieces.length - 1].pause = 0;
  return pieces;
}
