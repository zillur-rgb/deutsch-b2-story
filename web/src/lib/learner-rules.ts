import type { Text3 } from '@/content/types';
import { words } from '@/content/words';

/** Typical mistakes of learners that a general grammar checker often misses. Only clear cases: a right sentence must never fail. */

export interface Finding {
  wrong: string;
  better?: string[];
  message: Text3;
}
const t = (en: string, bn: string, de: string): Text3 => ({ en, bn, de });
const B = '(?<![\\p{L}])';
const E = '(?![\\p{L}])';
const SUBJECT = '(?:ich|du|er|sie|es|wir|ihr|man)';
const FILL = '(?:(?:sehr|auch|schon|noch|immer|oft|gern|gerne|heute|jetzt|nicht|besonders|lange|seit \\p{L}+) )?';

/** Verb or adjective with the wrong preposition: [start, wrong prepositions, right one, label]. */
const PREPOSITIONS: [string, string, string, string][] = [
  ['interessier(?:e|st|t|en) (?:mich|dich|sich|uns|euch)', 'an|in|von|über|auf|mit', 'für', 'sich interessieren für'],
  ['wart(?:e|est|et|en|ete|eten)', 'für', 'auf', 'warten auf'],
  ['gewartet', 'für', 'auf', 'warten auf'],
  ['kümmer(?:e|st|t|n) (?:mich|dich|sich|uns|euch)', 'für|über|auf|an', 'um', 'sich kümmern um'],
  ['träum(?:e|st|t|en)', 'über|auf|für', 'von', 'träumen von'],
  ['Anspruch', 'für|an|zu', 'auf', 'Anspruch auf'],
  ['abhängig', 'auf|für|an|zu', 'von', 'abhängig von'],
  ['zuständig', 'über|von|an|auf', 'für', 'zuständig für'],
  ['bewerb(?:e|en|t) (?:mich|dich|sich|uns|euch)', 'für|an|auf', 'um', 'sich bewerben um (+ Stelle)'],
  ['nehm(?:e|en) ', 'in dem|in einem|in einer|in der', 'an', 'teilnehmen an'],
];

const MASCULINE = new Set([
  ...words.filter((w) => w.article === 'der' && !/ /.test(w.de)).map((w) => w.de),
  ...'Job Vertrag Brief Führerschein Kaffee Tee Hund Freund Bruder Sohn Chef Computer Laptop Tisch Stuhl Schlüssel Ausweis Pass Platz Tag Monat Urlaub Kuchen Apfel Fehler Film Kurs Plan Test Text Satz Weg Zug Bus Rat Tipp Koffer Garten Arzt Lehrer Kollege Nachbar Mann'.split(' '),
]);
const ACCUSATIVE = 'brauche|brauchst|braucht|brauchen|suche|suchst|sucht|suchen|habe|hast|hat|haben|möchte|möchtest|möchten|bekomme|bekommst|bekommt|bekommen|mache|machst|macht|machen|kaufe|kauft|kaufen|schreibe|schreibt|schreiben|stelle|stellt|stellen|finde|findet|finden|vereinbare|vereinbart|vereinbaren|besuche|besucht|besuchen|unterschreibe|unterschreibt';
const DATIVE = 'helfe|hilfst|hilft|helfen|half|halfen|danke|dankst|dankt|danken|gratuliere|gratuliert|gratulieren|vertraue|vertraut|vertrauen|antworte|antwortet|antworten';
const MODAL = 'möchte|möchtest|möchten|will|willst|wollen|kann|kannst|können|muss|musst|müssen|soll|sollst|sollen|darf|darfst|dürfen|werde|wirst|wird|werden|würde|würden';
const PERSONAL = 'arbeite|lerne|gehe|mache|habe|bin|wohne|suche|komme|finde|schreibe|spreche|kaufe|bekomme|nehme|helfe|bleibe|fahre|lese|frage|bewerbe|beginne|besuche|verdiene|brauche|übe|esse|trinke|koche|spiele|warte|bezahle|gebe|sage|sehe';

const INFINITIVE = 'arbeiten|lernen|wohnen|suchen|machen|studieren|kochen|sprechen|schreiben|lesen|helfen|haben|kommen|bleiben|fahren|verdienen|brauchen';
const PLURAL = 'Kinder|Leute|Eltern|Freunde|Freundinnen|Kollegen|Kolleginnen|Kunden|Nachbarn|Mitarbeiter|Geschwister|Brüder|Schwestern|Menschen|Schüler|Lehrer|Bewerber|Männer|Frauen|Patienten|Gäste';
const SINGULAR_VERB = 'ist|hat|war|hatte|wird|kann|muss|will|darf|soll|möchte|geht|kommt|macht|spielt|arbeitet|lernt|wohnt|braucht|sucht|spricht|hilft|findet|bekommt|verdient|sagt|kostet|liegt|steht|gefällt|beginnt|dauert|fehlt|fährt|isst|trinkt|schläft|bleibt|kauft|schreibt|liest';
/** Adjectives that really end in -e, and other words that may stand there. */
const REAL_E = 'hause|müde|leise|böse|weise|träge|lange|gerne|heute|zuhause|gute|ohne|beide|alle|viele|wenige|feige|öde|rosa|orange|prima|gerade|nahe|sache|ende|lila|solide|vage|irre|spitze|klasse|pleite|online|offline|live';

/** Fixed patterns: [pattern, explanation]. */
const FIXED: [string, Text3][] = [
  [`(?:weiß|weißt|wissen|wisst|sagen|sag|sagt|fragen|frage|fragt|fragte|erklären|zeigen|verstehe|vergessen|gefragt)[^,.;]*, (?:wo|wann|wie|warum|was|wer|woher|wohin|wie viel|wie lange|wie teuer) (?:ist|sind|war|hat|habe|haben|kann|können|muss|soll|kommt|beginnt|geht|gibt|kostet|dauert|heißt|wohnt|arbeitet|findet|fängt) \\p{L}+`,
    t('In an indirect question the verb goes to the end: “…, wo der Bahnhof ist”.', 'পরোক্ষ প্রশ্নে verb শেষে যায়: "…, wo der Bahnhof ist"।', 'In der indirekten Frage steht das Verb am Ende: „…, wo der Bahnhof ist“.')],
  [`(?:habe|hast|hat|haben|habt|hatte|hatten) (?:auch |schon |gestern |heute )?(?:\\p{Ll}*ge\\p{Ll}{2,}(?:t|en)|studiert|besucht|bekommen|verloren|verkauft|beantragt|bestanden) (?:ein|eine|einen|einem|einer|den|dem|das|die|mein\\p{Ll}*|sein\\p{Ll}*|viel|viele) \\p{L}+`,
    t('The participle goes to the end: “Ich habe ein Auto gekauft”.', 'Partizip বাক্যের শেষে যায়: "Ich habe ein Auto gekauft"।', 'Das Partizip steht am Ende: „Ich habe ein Auto gekauft“.')],
  [`(?:ich bin|du bist|er ist|sie ist|wir sind) (?:${INFINITIVE})`, t('No “sein” here: “ich arbeite”, “ich lerne” …', 'এখানে "sein" লাগে না: "ich arbeite", "ich lerne" …', 'Hier braucht man kein „sein“: „ich arbeite“, „ich lerne“ …')],
  [`(?:die|meine|deine|seine|ihre|unsere|viele|alle) (?:${PLURAL}) (?:${SINGULAR_VERB})(?! (?:ich|du|er|sie|es|wir|man|der|die|das|den|ein|eine|\\p{L}*mein|meine|unser|unsere|mir|ihm|ihr|ihnen|uns|Herr|Frau|\\p{Lu})(?![\\p{L}]))`, t('Plural subject → plural verb: “Die Kinder spielen”.', 'বহুবচন কর্তা → বহুবচন verb: "Die Kinder spielen"।', 'Subjekt im Plural → Verb im Plural: „Die Kinder spielen“.')],
  [`(?:frage|fragst|fragt|fragen|fragte|fragten|besuche|besucht|besuchen|kenne|kennt|kennen) (?:mir|dir|ihm|ihnen)`, t('This verb needs the accusative: mich, dich, ihn, sie …', 'এই verb-এর সাথে Akkusativ: mich, dich, ihn, sie …', 'Dieses Verb braucht den Akkusativ: mich, dich, ihn, sie …')],
  [`(?:mich|dich|ihn) (?:eine?|einen|alles|viel) [^,.;]*(?:geschickt|gegeben|gezeigt|erklärt|gesagt|erzählt|geschrieben|gekauft|gebracht|geschenkt)`, t('To whom? Dative: mir, dir, ihm, ihr …', 'কাকে? Dativ: mir, dir, ihm, ihr …', 'Wem? Dativ: mir, dir, ihm, ihr …')],
  [`(?:mich|dich|ihn) [^,.;]*(?:geholfen|gedankt|gratuliert)`, t('This verb needs the dative: mir, dir, ihm …', 'এই verb-এর সাথে Dativ: mir, dir, ihm …', 'Dieses Verb braucht den Dativ: mir, dir, ihm …')],
  [`(?:ist|sind|war|waren|bin) (?:sehr|zu|so|ganz|wirklich) (?!(?:${REAL_E})(?![\\p{L}]))\\p{Ll}{3,}e(?=\\s*(?:[.!?,]|$|und |aber ))`, t('After “sein” the adjective has no ending: “Sie ist sehr nett”.', '"sein"-এর পরে বিশেষণে কোনো শেষাংশ বসে না: "Sie ist sehr nett"।', 'Nach „sein“ hat das Adjektiv keine Endung: „Sie ist sehr nett“.')],
];

export function learnerFindings(sentence: string): Finding[] {
  const out: Finding[] = [];
  const find = (body: string) => new RegExp(B + body + E, 'iu').exec(sentence);

  for (const [start, wrong, right, label] of PREPOSITIONS) {
    const m = find(`${start.trim()} ${FILL}(${wrong})`);
    if (m) out.push({ wrong: m[0], better: [label], message: t(`Learn them together: “${label}”.`, `একসাথে শিখুন: "${label}"।`, `Zusammen lernen: „${label}“.`) });
  }

  const acc = new RegExp(`${B}${SUBJECT} (?:${ACCUSATIVE}) ${FILL}((?:k|m|d|s)?ein|unser|der) (?:(\\p{Ll}+er) )?(\\p{Lu}\\p{L}+)${E}`, 'u').exec(sentence.replace(/^\p{Lu}/u, (c) => c.toLowerCase()));
  if (acc && MASCULINE.has(acc[3])) {
    const article = acc[1] === 'der' ? 'den' : `${acc[1]}en`;
    out.push({
      wrong: [acc[1], acc[2], acc[3]].filter(Boolean).join(' '),
      better: [[article, acc[2]?.replace(/r$/, 'n'), acc[3]].filter(Boolean).join(' ')],
      message: t(`“der ${acc[3]}” is the object here: accusative → “${article}”.`, `"der ${acc[3]}" এখানে কর্ম: Akkusativ → "${article}"।`, `„der ${acc[3]}“ ist hier das Objekt: Akkusativ → „${article}“.`),
    });
  }

  const dat = find(`${SUBJECT} (${DATIVE}) ${FILL}((?:m|d|s)?einen?|(?:m|d|s)?eine|ihre|ihren|unsere|unseren|die|das|den|mich|dich|ihn)(?: \\p{L}+)`);
  // "ich helfe den Kindern" is a right dative plural.
  if (dat && !(/^(den|\p{L}*en)$/iu.test(dat[2]) && /n$/.test(dat[0]) && !MASCULINE.has(dat[0].split(' ').at(-1)!)) && !/^(ich|du|er|sie|es|wir|ihr|man) antwort\p{L}* (das)/iu.test(dat[0]))
    out.push({
      wrong: dat[0].split(' ').slice(1).join(' '),
      message: t(`“${dat[1]}” needs the dative: mir, dir, ihm, meiner Mutter, dem Kollegen …`, `"${dat[1]}"-এর পরে Dativ: mir, dir, ihm, meiner Mutter, dem Kollegen …`, `Nach „${dat[1]}“ steht der Dativ: mir, dir, ihm, meiner Mutter, dem Kollegen …`),
    });

  const modal = find(`(${MODAL}) (?:${SUBJECT} )?${FILL}(${PERSONAL})`);
  if (modal)
    out.push({
      wrong: modal[0],
      message: t(`After “${modal[1]}” the second verb is in the infinitive, at the end of the sentence.`, `"${modal[1]}"-এর সাথে দ্বিতীয় verb মূল রূপে, বাক্যের শেষে।`, `Nach „${modal[1]}“ steht das zweite Verb im Infinitiv am Satzende.`),
    });
  for (const [pattern, message] of FIXED) {
    const m = find(pattern);
    if (m) out.push({ wrong: m[0], message });
  }
  return out;
}
