import type { Sentence, Text3 } from '../types';
import { CAST } from '@/lib/hero';
import { PACKS, type Pack } from './packs';

export type Level = 'A1' | 'A2' | 'B1' | 'B2';

/** What the learner told us about themselves (see the API's profile schema). */
export interface Profile {
  track: 'own' | 'zillur';
  level?: Level;
  first: string;
  last: string;
  form: 'm' | 'f' | 'd';
  job: string;
  city?: string;
  years?: number;
  employer?: string;
  education?: 'ausbildung' | 'studium' | 'schule' | 'none';
  subject?: string;
  country?: string;
}

/** Everything a story template needs, already in the right word forms. */
export interface Persona {
  /** The name the character goes by in the story. */
  name: string;
  first: string;
  last: string;
  form: 'm' | 'f' | 'd';
  /** "Herr Rahman", "Frau Rahman" or "Alex Rahman". */
  formal: string;
  /** er / sie, or the name when no form of address is wanted. */
  er: string;
  /** Possessive determiner before a masculine noun: sein / ihr / "Alex'". */
  sein: string;
  /** English pronoun he / she / they-name. */
  he: string;
  his: string;
  city: string;
  /** Home country for "Ich komme aus …"; made up when skipped. */
  home: string;
  pack: Pack;
  /** The job without article: "Pflegefachfrau". */
  job: string;
  /** With article, nominative: "eine Pflegefachfrau". */
  ein: string;
  /** Accusative: "einen Koch" / "eine Köchin". */
  einen: string;
  /** Definite article: "Der Koch" / "Die Köchin" (capitalised). */
  derJob: string;
  /** English job with a/an: "a nurse". */
  jobEn: string;
  jobBn: string;
  /** "Ich bin … mit drei Jahren Berufserfahrung." */
  experience: Sentence;
  /** "Ich habe Informatik studiert." or null. */
  education: Sentence | null;
  /** Grammatical gender of the job noun. */
  art: 'm' | 'f' | 'n';
  /** Ending of an adjective without article before the job: Zuverlässig-er / -e / -es. */
  adj: string;
  /** Years of experience, filled in when skipped. */
  years: number;
  /** "drei Jahre" (how long), "drei Jahren" (after mit/seit), English and Bangla. */
  yearsAcc: string;
  yearsDat: string;
  yearsEn: string;
  yearsBn: string;
  employer?: string;
  /** Perfekt, for talking: "Ich habe eine Ausbildung als Köchin gemacht." */
  eduPerfekt: Sentence;
  /** Präteritum, for the written CV. */
  eduPast: Sentence;
  workPast: Sentence;
  /** "Ich habe drei Jahre als Köchin gearbeitet, zuletzt bei …" */
  workPerfekt: Sentence;
  /** Short answer to "Wie viel Berufserfahrung haben Sie?" */
  workShort: Sentence;
}

const NUM_DE = ['null', 'einem', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
const NUM_EN = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
export const bnNumber = (n: number) => String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

const yearsDe = (n: number) => (n === 1 ? 'einem Jahr' : `${NUM_DE[n] ?? n} Jahren`);
const yearsEn = (n: number) => `${NUM_EN[n] ?? n} year${n === 1 ? '' : 's'}`;

function experience(p: Profile, pack: Pack, job: string): Sentence {
  const years = p.years ?? pack.defaultYears;
  const at = p.employer;
  if (years === 0)
    return {
      de: `Ich bin ${job} und suche meine erste Stelle in Deutschland.`,
      en: `I am ${pack.enA} and I am looking for my first job in Germany.`,
      bn: `আমি একজন ${pack.bn}, জার্মানিতে আমার প্রথম চাকরি খুঁজছি।`,
    };
  return {
    de: `Ich bin ${job} mit ${yearsDe(years)} Berufserfahrung${at ? `, zuletzt bei ${at}` : ''}.`,
    en: `I am ${pack.enA} with ${yearsEn(years)} of work experience${at ? `, most recently at ${at}` : ''}.`,
    bn: `আমি একজন ${pack.bn}, ${bnNumber(years)} বছরের কাজের অভিজ্ঞতা আছে${at ? `, সর্বশেষ ${at}-এ` : ''}।`,
  };
}

function education(p: Profile, pack: Pack, job: string): Sentence | null {
  const subject = p.subject;
  switch (p.education) {
    case 'studium':
      return subject
        ? { de: `Ich habe ${subject} studiert.`, en: `I studied ${subject}.`, bn: `আমি ${subject} নিয়ে পড়াশোনা করেছি।` }
        : { de: 'Ich habe studiert.', en: 'I went to university.', bn: 'আমি বিশ্ববিদ্যালয়ে পড়াশোনা করেছি।' };
    case 'ausbildung':
      return {
        de: `Ich habe eine Ausbildung als ${subject ?? job} gemacht.`,
        en: `I did vocational training ${subject ? `as ${subject}` : `as ${pack.enA}`}.`,
        bn: `আমি ${subject ?? pack.bn} হিসেবে প্রশিক্ষণ (Ausbildung) নিয়েছি।`,
      };
    case 'schule':
      return { de: 'Ich habe die Schule abgeschlossen.', en: 'I finished school.', bn: 'আমি স্কুল শেষ করেছি।' };
    default:
      return null;
  }
}

const IT_JOBS = ['it-admin', 'software', 'network'];

function educationTalk(p: Profile, pack: Pack, job: string): Sentence {
  const own = education(p, pack, job);
  if (own) return own;
  return IT_JOBS.includes(pack.id)
    ? { de: 'Ich habe Informatik studiert.', en: 'I studied computer science.', bn: 'আমি কম্পিউটার বিজ্ঞান নিয়ে পড়াশোনা করেছি।' }
    : { de: `Ich habe eine Ausbildung als ${job} gemacht.`, en: `I trained as ${pack.enA}.`, bn: `আমি ${pack.bn} হিসেবে প্রশিক্ষণ নিয়েছি।` };
}

function educationPast(p: Profile, pack: Pack, job: string): Sentence {
  const where = p.country ? ` in ${p.country}` : '';
  const whereEn = p.country ? ` in ${p.country}` : '';
  const whereBn = p.country ? `${p.country}-এ ` : '';
  const kind = p.education ?? (IT_JOBS.includes(pack.id) ? 'studium' : 'ausbildung');
  const subject = p.subject ?? (p.education ? undefined : IT_JOBS.includes(pack.id) ? 'Informatik' : undefined);
  if (kind === 'studium')
    return {
      de: `Zuerst studierte ich ${subject ?? 'an einer Hochschule'}${where} und machte meinen Abschluss.`,
      en: `First I studied ${subject ?? 'at university'}${whereEn} and graduated.`,
      bn: `প্রথমে আমি ${whereBn}${subject ? `${subject} নিয়ে` : 'বিশ্ববিদ্যালয়ে'} পড়াশোনা করে ডিগ্রি নিলাম।`,
    };
  if (kind === 'schule')
    return {
      de: `Zuerst besuchte ich die Schule${where} und machte meinen Abschluss.`,
      en: `First I went to school${whereEn} and graduated.`,
      bn: `প্রথমে আমি ${whereBn}স্কুলে পড়াশোনা শেষ করলাম।`,
    };
  return {
    de: `Zuerst machte ich eine Ausbildung als ${subject ?? job}${where}.`,
    en: `First I trained as ${subject ?? pack.enA}${whereEn}.`,
    bn: `প্রথমে আমি ${whereBn}${subject ?? pack.bn} হিসেবে প্রশিক্ষণ নিলাম।`,
  };
}

export function makePersona(p: Profile): Persona {
  const pack = PACKS.find((x) => x.id === p.job) ?? PACKS[0];
  const name = p.track !== 'zillur' && CAST.includes(p.first) ? `${p.first} ${p.last.charAt(0)}.` : p.first;
  const g = p.form;
  const job = g === 'm' ? pack.noun.m : g === 'f' ? pack.noun.f : pack.noun.d;
  // Grammatical gender of the job noun: the d form has its own.
  const art = g === 'm' ? 'm' : g === 'f' ? 'f' : pack.noun.dArt;
  const ein = { m: 'ein', f: 'eine', n: 'ein' }[art];
  const einen = { m: 'einen', f: 'eine', n: 'ein' }[art];
  const der = { m: 'Der', f: 'Die', n: 'Das' }[art];
  const years = p.years ?? pack.defaultYears;
  const yearsAcc = years === 1 ? 'ein Jahr' : `${NUM_DE[years] === 'einem' ? 'ein' : (NUM_DE[years] ?? years)} Jahre`;
  const at = p.employer;
  const lastDe = at ? `, zuletzt bei ${at}` : '';
  const lastEn = at ? `, most recently at ${at}` : '';
  const lastBn = at ? `, সর্বশেষ ${at}-এ` : '';
  return {
    art,
    adj: { m: 'er', f: 'e', n: 'es' }[art],
    years,
    yearsAcc,
    yearsDat: yearsDe(years),
    yearsEn: yearsEn(years),
    yearsBn: `${bnNumber(years)} বছর`,
    employer: at,
    eduPerfekt: educationTalk(p, pack, job),
    eduPast: educationPast(p, pack, job),
    workPast:
      years === 0
        ? { de: 'Danach machte ich mehrere Praktika.', en: 'After that I did several internships.', bn: 'তারপর আমি কয়েকটি ইন্টার্নশিপ করলাম।' }
        : {
            de: `Danach arbeitete ich ${yearsAcc} als ${job}${lastDe}.`,
            en: `After that I worked as ${pack.enA} for ${yearsEn(years)}${lastEn}.`,
            bn: `তারপর আমি ${bnNumber(years)} বছর ${pack.bn} হিসেবে কাজ করলাম${lastBn}।`,
          },
    workPerfekt:
      years === 0
        ? { de: 'Ich habe schon mehrere Praktika gemacht.', en: 'I have already done several internships.', bn: 'আমি এর মধ্যে কয়েকটি ইন্টার্নশিপ করেছি।' }
        : {
            de: `Ich habe ${yearsAcc} als ${job} gearbeitet${lastDe}.`,
            en: `I worked as ${pack.enA} for ${yearsEn(years)}${lastEn}.`,
            bn: `আমি ${bnNumber(years)} বছর ${pack.bn} হিসেবে কাজ করেছি${lastBn}।`,
          },
    workShort:
      years === 0
        ? { de: 'Noch keine in Deutschland, aber ich habe viele Praktika gemacht.', en: 'None in Germany yet, but I have done many internships.', bn: 'জার্মানিতে এখনও নেই, তবে অনেক ইন্টার্নশিপ করেছি।' }
        : {
            de: `${capital(yearsAcc)} als ${job}.`,
            en: `${capital(yearsEn(years))} as ${pack.enA}.`,
            bn: `${bnNumber(years)} বছর, ${pack.bn} হিসেবে।`,
          },
    name,
    first: p.first,
    last: p.last,
    home: p.country || 'Indien',
    form: g,
    formal: g === 'm' ? `Herr ${p.last}` : g === 'f' ? `Frau ${p.last}` : `${p.first} ${p.last}`,
    er: g === 'm' ? 'er' : g === 'f' ? 'sie' : name,
    sein: g === 'm' ? 'sein' : g === 'f' ? 'ihr' : `${name}s`,
    he: g === 'm' ? 'he' : g === 'f' ? 'she' : name,
    his: g === 'm' ? 'his' : g === 'f' ? 'her' : `${name}'s`,
    city: p.city || 'Dortmund',
    pack,
    job,
    ein: `${ein} ${job}`,
    einen: `${einen} ${job}`,
    derJob: `${der} ${job}`,
    jobEn: pack.enA,
    jobBn: pack.bn,
    experience: experience(p, pack, job),
    education: education(p, pack, job),
  };
}

/** Puts the persona's name into a line written with ME as the speaker. */
export const ME = 'ME';

type L = 'de' | 'en' | 'bn';

function tokens(p: Persona, lang: L): Record<string, string> {
  const de = lang === 'de';
  const en = lang === 'en';
  const pick = (d: string, e: string, b: string) => (de ? d : en ? e : b);
  const he = pick(p.er, p.he, 'সে');
  const his = pick(p.sein, p.his, 'তার');
  return {
    name: p.name,
    first: p.first,
    last: p.last,
    formal: p.formal,
    city: p.city,
    country: p.home,
    job: pick(p.job, p.jobEn, p.jobBn),
    ein: pick(p.ein, p.jobEn, `একজন ${p.jobBn}`),
    einen: pick(p.einen, p.jobEn, `একজন ${p.jobBn}`),
    derJob: pick(p.derJob, `The ${p.jobEn.replace(/^an? /, '')}`, p.jobBn),
    Der: pick(p.derJob.split(' ')[0], 'The', ''),
    derNeue: pick(`${p.derJob.split(' ')[0]} neue ${p.job}`, `The new ${p.jobEn.replace(/^an? /, '')}`, `নতুন ${p.jobBn}`),
    jobN: pick(p.job, p.jobEn.replace(/^an? /, ''), p.jobBn),
    er: he,
    Er: capital(he),
    sein: his,
    Sein: capital(his),
    seinen: pick(p.form === 'm' ? 'seinen' : p.form === 'f' ? 'ihren' : 'den', p.his, 'তার'),
    field: p.pack.field[lang],
  };
}

/**
 * Fills {name}, {job}, {er} … in every string of a story object. The language
 * of a string comes from its key: en and bn are translations, everything else
 * is German. A speaker "ME" becomes the learner's character.
 */
export function fillDeep<T>(value: T, p: Persona, lang: L = 'de'): T {
  if (typeof value === 'string') {
    const map = tokens(p, lang);
    return value.replace(/\{(\w+)\}/g, (all, key: string) => map[key] ?? all) as T;
  }
  if (Array.isArray(value)) return value.map((v) => fillDeep(v, p, lang)) as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === 'who' && v === ME) out[k] = p.name;
      else out[k] = fillDeep(v, p, k === 'en' ? 'en' : k === 'bn' ? 'bn' : lang);
    }
    return out as T;
  }
  return value;
}

/** Fills a Text3 or Sentence. */
export const fill = <T extends Text3 | Sentence>(text: T, p: Persona): T => fillDeep(text, p);

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
