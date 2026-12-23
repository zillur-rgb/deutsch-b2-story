import type { Word } from '@/content/types';

/** Finds a word of the course in a German sentence, in any of its forms. */

export const fold = (s: string) =>
  s.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss');

interface Token {
  text: string;
  at: number;
}
export const tokens = (s: string): Token[] => [...s.matchAll(/[\p{L}\d]+(?:-[\p{L}\d]+)*/gu)].map((m) => ({ text: m[0], at: m.index }));

const FINITE = '(e|st|est|t|et|en|n|te|test|ten|tet|ete|etest|eten|etet)?';
const ADJ = '(e|en|er|es|em|ere|eren|erer|eres|erem|ste|sten|ster|stes|este|esten|ester)?';

/** Past forms that the word list does not name. */
const STRONG: Record<string, string[]> = {
  fangen: ['fing'], rufen: ['rief'], schneiden: ['schnitt'], kommen: ['kam'], beziehen: ['bezog', 'bezogen'],
  bewerben: ['bewirb', 'bewarb', 'beworben'], wenden: ['wandt', 'gewandt'], treten: ['tritt', 'trat', 'getreten'],
};

/** Phrases: every pattern must be found. */
const PHRASES: Record<string, RegExp[]> = {
  'mehr-als': [/\b(mehr|weniger) als\b/],
  'fast-alle': [/\bfast all(e|en|es)\b/],
  'jeder-zehnte': [/\bjede[rnsm]? (zehnt|zweit|dritt|viert|funft|achtzehnt)/],
  'beruf-ausueben': [/\bberuf/, /ausub|ausgeubt|auszuub|\bub(e|st|t|en|te|ten)\b.*\baus\b/],
  'verwaltung-arbeiten': [/verwaltung/, /arbeite/],
  'anerkennen-lassen': [/(ab)?schlu(ss|sse)|zeugnis|studium|diplom|ausbildung|beruf/, /anerkennen|anzuerkennen/, /\b(lass|liess|gelassen)/],
  'unternehmen-gruenden': [/unternehmen|firma/, /grund/],
  'gut-anlaufen': [/\b(gut|schlecht|besser|super)/, /anlauf|anlief|angelaufen|\b(lauft|lief|laufen|liefen)\b.*\ban\b/],
  'nach-stand-fragen': [/stand/, /frag/],
  'bewerbungsschreiben-verfassen': [/bewerbung|anschreiben/, /verfass/],
  'zur-verfuegung-stehen': [/zur verfugung/, /\b(steh|stand|gestanden)/],
  'eindruck-machen': [/eindruck/, /\b(mach|gemacht|hinterlass|hinterliess)/],
  'situation-meistern': [/situation/, /meister/],
  'stand-der-dinge': [/stand der dinge/],
  'sich-entscheiden': [/entscheid|entschied/, /\bfur\b/],
  'daumen-druecken': [/daumen/, /druck/],
  'eine-stelle-antreten': [/stelle|job|arbeit|dienst/, /antret|antritt|antrat|angetreten|anzutreten|\b(tret|tritt|trat)\w*\b.*\ban\b/],
  'haare-schneiden': [/haar/, /schneid|schnitt/],
  umgang: [/umgang/],
  vorbeikommen: [/vorbei(ge|zu)?k|\b(komm|kam)\w*\b.*\bvorbei\b/],
  selbststaendig: [/selb(st)?standig/, /\b(mach|gemacht)/],
};

const bare = (w: Word) => w.de.replace(/\([^)]*\)/g, '').trim();
/** Third person, past and participle, as the word list names them. */
const formsOf = (w: Word) =>
  (w.plural ?? '')
    .replace(/\([^)]*\)/g, '')
    .split(',')
    .map((f) => f.trim())
    .filter(Boolean);
/** The word that carries the meaning: "sich bewerben um" → "bewerben". */
const headOf = (w: Word) => bare(w).split(' ').filter((x) => !/^(sich|sein|an|auf|um|für|von|über|mit)$/.test(x)).at(-1)!;
const isVerb = (w: Word) => !w.article && /(en|ern|eln)$/.test(headOf(w)) && (formsOf(w).length > 0 || w.de.startsWith('sich '));

interface Pattern {
  /** One word of the sentence. */
  one: RegExp;
  /** A second word later in the sentence: the prefix of a separable verb. */
  then?: string;
}

function patterns(w: Word): Pattern[] {
  const p = (body: string, then?: string): Pattern => ({ one: new RegExp(`^${body}$`), then });
  const base = bare(w);
  if (w.article) {
    // The noun itself, its other cases and its plural; an adjective in front may change its ending.
    const forms = [base, ...formsOf(w).map((f) => f.replace(/^(die|der|das|den) /, ''))];
    const inside = [...(w.plural ?? '').matchAll(/\((?:die|der|auch:|kurz:)? ?([\p{Lu}][\p{L}-]+)\)/gu)].map((m) => m[1]);
    return [...forms, ...inside].map((f) => p(`([a-z]+-?)?${fold(f.split(' ').at(-1)!).replace(/e$/, '')}(e|n|en|s|es|ns|r${w.article === 'der' ? '|in|innen' : ''})?`));
  }
  const last = headOf(w);
  if (!isVerb(w)) return [p(`${fold(last).replace(/e$/, '')}${ADJ}`)];
  const inf = fold(last);
  const out: Pattern[] = [];
  const clean = formsOf(w).map((f) => fold(f).replace(/\b(sich|hat|ist|muss)\b/g, '').replace(/\s+/g, ' ').trim());
  const split = clean.map((f) => f.split(' ')).find((f) => f.length === 2 && inf.startsWith(f[1]));
  const prefix = split?.[1] ?? '';
  const root = inf.slice(prefix.length);
  const stem = root.replace(/e?n$/, '');
  const stems = new Set([stem, ...(STRONG[root] ?? [])]);
  for (const f of clean) {
    const [a, b] = f.split(' ');
    if (b === prefix || (!prefix && !b)) stems.add(a.replace(/(te|t)$/, ''));
    else out.push(p(`${a}(e|en|er|es|em)?`)); // participle, also as an adjective
  }
  for (const s of stems) {
    if (s.length < 2) continue;
    if (prefix) {
      out.push(p(`${s}${FINITE}`, prefix), p(`${prefix}${s}${FINITE}`), p(`${prefix}zu${s}(en|n)`), p(`${prefix}ge${s}(t|et|en)`));
    } else out.push(p(`(ge)?${s}${FINITE}`));
  }
  for (const f of clean) if (!f.includes(' ')) out.push(p(`${f}(e|en|er|es|em)?`));
  return out;
}

const cache = new Map<string, Pattern[]>();
const patternsOf = (w: Word) => {
  let p = cache.get(w.id);
  if (!p) cache.set(w.id, (p = patterns(w)));
  return p;
};

/** Position of the word in the sentence, or null. */
export function findWord(w: Word, sentence: string): Token | null {
  const all = tokens(sentence);
  for (const { one, then } of patternsOf(w))
    for (const [i, t] of all.entries())
      if (one.test(fold(t.text)) && (!then || all.slice(i + 1).some((x) => fold(x.text) === then))) return t;
  return null;
}

/** Whether the sentence uses the word (nouns must have a capital letter). */
export function usesWord(w: Word, sentence: string): boolean {
  const phrase = PHRASES[w.id];
  if (phrase) {
    const text = fold(sentence).replace(/\s+/g, ' ');
    return phrase.every((r) => r.test(text));
  }
  const base = bare(w).split(' ');
  if (w.article && base.length > 1 && /^\p{Ll}/u.test(base[0])) {
    // "die duale Ausbildung": the adjective belongs to it.
    const adj = new RegExp(`^${fold(base[0]).replace(/(e|en|er)$/, '')}(e|en|er|es|em)$`);
    if (!tokens(sentence).some((t) => adj.test(fold(t.text)))) return false;
  }
  return findWord(w, sentence) !== null;
}

/** The example sentence with the word cut out; null for phrases and split verbs. */
export function gapOf(w: Word): { before: string; answer: string; after: string } | null {
  if (PHRASES[w.id] || bare(w).replace(/^sich /, '').includes(' ')) return null;
  const all = tokens(w.example);
  for (const { one, then } of patternsOf(w)) {
    if (then) continue;
    const t = all.find((x) => one.test(fold(x.text)));
    if (t) return { before: w.example.slice(0, t.at), answer: t.text, after: w.example.slice(t.at + t.text.length) };
  }
  return null;
}
export const isRecallable = (w: Word) => gapOf(w) !== null;
