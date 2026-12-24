import type { Word } from '@/content/types';
import { b2Sentences } from '@/content/b2/sentences';

/** Checks a German word that was typed from memory. */

export const fullForm = (w: Word) => (w.article ? `${w.article} ${w.de}` : w.de);

/** The example of the lesson and more sentences with the word. */
export const sentencesOf = (w: Word) => [w.example, ...(b2Sentences.get(w.id) ?? [])];

/** Words that mean nearly the same: the other one is not a mistake, but another word is wanted. */
const SIMILAR = [
  ['firma', 'betrieb', 'unternehmen'],
  ['weiterbildung', 'fortbildung', 'lehrgang'],
  ['gehalt', 'verdienst', 'verguetung', 'honorar'],
  ['attest', 'krankschreibung'],
  ['ausbildung', 'berufsausbildung'],
  ['taetigkeit', 'beruf', 'stelle', 'arbeit', 'job'],
  ['zeugnis', 'zertifikat'],
  ['klinik', 'krankenhaus'],
  ['fachkraft', 'fachleute'],
  ['verwaltung', 'behoerde'],
  ['praktikum', 'berufspraktikum'],
  ['vermittler', 'berater'],
  ['beratung', 'beratungsstelle'],
  ['anerkennung', 'berufliche anerkennung'],
  ['bewerbungsschreiben', 'anschreiben'],
  ['freiberuflich', 'selbststaendig'],
  ['spezialisierung', 'qualifikation'],
  ['mitarbeiter', 'angestellter'],
];

/** ä = ae, ß = ss, no case and punctuation. */
const plain = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^\p{L}\d]+/gu, ' ')
    .trim();
/** Without the small words around it: "sich bewerben um" → "bewerben". */
const core = (s: string) =>
  plain(s)
    .replace(/^(?:der|die|das|den|ein|eine|einen|sich) /, '')
    .replace(/^sich /, '')
    .replace(/ (?:an|auf|um|sein)$/, '');

function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

/** right · almost: counts, but look at the article or spelling · similar: another word with this meaning · wrong */
export type Grade = 'right' | 'almost' | 'similar' | 'wrong';

export function gradeWord(typed: string, w: Word, others: Word[] = []): Grade {
  const target = fullForm(w).replace(/\([^)]*\)/g, '').trim();
  const clean = typed.trim().replace(/\s+/g, ' ').replace(/[.!?]$/, '');
  if (!clean) return 'wrong';
  if (clean === target) return 'right';
  const a = core(clean);
  const b = core(target);
  if (a === b) return 'almost';
  // Female and short forms from the word list: "die Architektin", "Azubi".
  const forms = [...(w.plural ?? '').matchAll(/\(([^)]*)\)/g)].flatMap((m) => (/Gegenteil|\+|auf|von|auch/.test(m[1]) ? [] : m[1].split(',').map((x) => core(x.replace(/^kurz:/, '')))));
  if (w.article && [...forms, `${b}in`].includes(a)) return 'almost';
  if (SIMILAR.some((group) => group.includes(a) && group.includes(b))) return 'similar';
  // One wrong letter is fine, but never when it makes another word of the course.
  if (others.some((o) => o.id !== w.id && core(fullForm(o)) === a)) return 'wrong';
  // Without the dots on ä, ö, ü.
  const flat = (s: string) => core(s.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u'));
  const x = flat(clean);
  const y = flat(target);
  const allowed = y.length >= 5 ? Math.max(1, Math.floor(y.length / 9)) : 0;
  return distance(x, y) <= allowed ? 'almost' : 'wrong';
}

/** "der B____": first letter and length. */
export const hintOf = (w: Word) =>
  fullForm(w)
    .replace(/\([^)]*\)/g, '')
    .trim()
    .split(' ')
    .map((x, i) => (w.article && i === 0 ? x : x[0] + ' _'.repeat(x.length - 1)))
    .join('   ');
