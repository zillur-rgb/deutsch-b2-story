import type { Text3, Word } from '@/content/types';
import { learnerFindings } from './learner-rules';
import { fold, tokens, usesWord } from './word-forms';

/**
 * Checks sentences that a learner wrote. First with rules of our own (is the word used, is it a whole sentence,
 * is the verb in the right place), then with LanguageTool, a free grammar service, straight from the browser.
 */

export interface Issue {
  /** The wrong part of the text. */
  wrong?: string;
  better?: string[];
  message: Text3;
  /** Only advice: the sentence still counts. */
  hint?: boolean;
  /** Could be a name that the spell checker does not know. */
  maybeName?: boolean;
}

const t = (en: string, bn: string, de: string): Text3 => ({ en, bn, de });
export const splitSentences = (text: string) => text.match(/[^.!?]+[.!?]*/g)?.map((s) => s.trim()).filter((s) => /\p{L}/u.test(s)) ?? [];
const same = (a: string) => tokens(fold(a)).map((x) => x.text).join(' ');

const FINITE = 'bin|bist|ist|sind|seid|war|waren|habe|hast|hat|haben|habt|hatte|hatten|kann|kannst|können|könnte|muss|musst|müssen|will|willst|wollen|soll|sollen|darf|dürfen|möchte|möchten|werde|wird|werden|wurde|gehe|geht|arbeite|arbeitet|lerne|lernt|brauche|braucht|mache|macht|suche|sucht|komme|kommt|wohne|wohnt';
const PRONOUN = 'ich|du|er|sie|es|wir|ihr|man';
const LATE = new RegExp(`(?:^|[\\s,])(weil|dass|damit|ob|obwohl)\\s+(${PRONOUN})\\s+(${FINITE})\\s+(\\p{L}+)`, 'iu');
const SECOND = new RegExp(`^(Heute|Morgen|Gestern|Jetzt|Dann|Danach|Später|Früher|Damals|Zuerst|Manchmal|Deshalb|Trotzdem|Leider|Vielleicht|Zunächst|Außerdem|Am \\p{Lu}\\p{L}+|Im \\p{Lu}\\p{L}+|Jeden Tag)\\s+(${PRONOUN})\\s+\\p{Ll}+`, 'u');

/** Rules that need no internet. */
export function basicIssues(text: string, options: { word?: Word; minWords?: number; seen?: string[] } = {}): Issue[] {
  const { word, minWords = 4, seen = [] } = options;
  const issues: Issue[] = [];
  const clean = text.trim();
  if (word && !usesWord(word, clean))
    issues.push({
      message: t(
        `I can’t find “${word.de}” in your sentence. Check the spelling${word.article ? ' and the capital letter' : ''}.`,
        `আপনার বাক্যে "${word.de}" পাওয়া যায়নি। বানান দেখুন।`,
        `Ich finde „${word.de}“ nicht in Ihrem Satz. Prüfen Sie die Schreibung.`,
      ),
    });
  if (tokens(clean).length < minWords)
    issues.push({ message: t(`Please write a whole sentence with at least ${minWords} words.`, `কমপক্ষে ${minWords}টি শব্দের পূর্ণ বাক্য লিখুন।`, `Schreiben Sie bitte einen ganzen Satz mit mindestens ${minWords} Wörtern.`) });
  if (word && same(clean).includes(same(word.example)))
    issues.push({ message: t('This is the example from the lesson. Write your own sentence.', 'এটা পাঠের উদাহরণ। নিজের বাক্য লিখুন।', 'Das ist der Beispielsatz aus der Lektion. Schreiben Sie einen eigenen.') });
  if (seen.some((s) => same(s) === same(clean)))
    issues.push({ message: t('You have already used this sentence.', 'এই বাক্যটি আগেই লিখেছেন।', 'Diesen Satz haben Sie schon benutzt.') });
  if (/^\p{Ll}/u.test(clean))
    issues.push({ message: t('A sentence starts with a capital letter.', 'বাক্য বড় হাতের অক্ষর দিয়ে শুরু হয়।', 'Ein Satz beginnt mit einem Großbuchstaben.') });
  if (clean && !/[.!?…]["“”»)]*$/.test(clean))
    issues.push({ hint: true, message: t('Put a full stop, ! or ? at the end.', 'শেষে দাঁড়ি (.), ! বা ? দিন।', 'Am Ende fehlt ein Satzzeichen (. ! ?).') });
  for (const s of splitSentences(clean)) {
    const late = LATE.exec(s);
    // "weil ich arbeiten muss" is fine; "weil ich muss arbeiten" is not.
    if (late)
      issues.push({
        wrong: `${late[1]} ${late[2]} ${late[3]} ${late[4]}`,
        message: t(`After “${late[1]}” the verb (“${late[3]}”) goes to the end.`, `"${late[1]}"-এর পরে verb ("${late[3]}") বাক্যের শেষে যায়।`, `Nach „${late[1]}“ steht das Verb („${late[3]}“) am Ende.`),
      });
    issues.push(...learnerFindings(s));
    const second = SECOND.exec(s);
    if (second)
      issues.push({
        wrong: second[0],
        message: t(`The verb comes second: “${second[1]}” + verb + “${second[2]}”.`, `verb দ্বিতীয় স্থানে: "${second[1]}" + verb + "${second[2]}"।`, `Das Verb steht auf Position 2: „${second[1]}“ + Verb + „${second[2]}“.`),
      });
  }
  return issues;
}

interface Match {
  message: string;
  shortMessage?: string;
  offset: number;
  length: number;
  replacements: { value: string }[];
  rule: { id: string; issueType?: string; category: { id: string } };
}
const IGNORE = new Set(['STYLE', 'TYPOGRAPHY', 'REDUNDANCY', 'COLLOQUIALISMS', 'CREATIVE_WRITING', 'GENDER_NEUTRALITY', 'REPETITIONS_STYLE', 'MISC']);
const HINT = new Set(['PUNCTUATION']);

/** Turns the answer of LanguageTool into our own list. Names the learner uses are never spelling mistakes. */
export function readMatches(text: string, matches: Match[], names: string[] = []): Issue[] {
  const known = new Set(names.flatMap((n) => tokens(n).map((x) => fold(x.text))));
  return matches.flatMap((m): Issue[] => {
    if (IGNORE.has(m.rule.category.id) || m.rule.issueType === 'style') return [];
    const wrong = text.slice(m.offset, m.offset + m.length);
    const spelling = m.rule.issueType === 'misspelling' || m.rule.category.id === 'TYPOS';
    if (spelling && known.has(fold(wrong).replace(/s$/, '')) ) return [];
    if (spelling && known.has(fold(wrong))) return [];
    const better = m.replacements.slice(0, 3).map((r) => r.value);
    return [
      {
        wrong,
        better,
        hint: HINT.has(m.rule.category.id) || m.rule.issueType === 'typographical' || m.rule.issueType === 'whitespace',
        maybeName: spelling && /^\p{Lu}/u.test(wrong),
        message: spelling
          ? t('Check the spelling.', 'বানান দেখুন।', 'Prüfen Sie die Schreibung.')
          : { en: m.message, bn: m.message, de: m.message },
      },
    ];
  });
}

const ENDPOINT = 'https://api.languagetool.org/v2/check';

/** Asks LanguageTool. Throws when the service cannot be reached. */
export async function grammarIssues(text: string, names: string[] = []): Promise<Issue[]> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    body: new URLSearchParams({ text, language: 'de-DE' }),
    signal: AbortSignal.timeout(12_000),
  });
  if (!res.ok) throw new Error(`grammar service ${res.status}`);
  const data = (await res.json()) as { matches: Match[] };
  return readMatches(text, data.matches, names);
}
