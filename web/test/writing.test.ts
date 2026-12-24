import { describe, expect, it } from 'vitest';
import { courseFor, wordById, words } from '../src/content';
import { EXTRA, wordsOf } from '../src/content/b2/extra';
import { basicIssues, readMatches } from '../src/lib/sentence';
import { learnerFindings } from '../src/lib/learner-rules';
import { gapOf, usesWord } from '../src/lib/word-forms';
import { gradeWord, hintOf, fullForm, sentencesOf } from '../src/lib/vocab-answer';
import { isOpen, nextUp, questionsFor, stateOf, testsOf } from '../src/lib/vocab-test';

const original = courseFor(null);
const b2Words = [...new Set(original.episodes.flatMap(wordsOf))].map((id) => wordById.get(id)!);

describe('finding a word in a sentence', () => {
  it.each(words.map((w) => [w.id, w] as const))('%s is found in its example', (_, w) => {
    if (b2Words.includes(w)) expect(usesWord(w, w.example), w.example).toBe(true);
  });

  it.each([
    ['einreichen', 'Ich habe meine Unterlagen gestern eingereicht.', true],
    ['einreichen', 'Er reichte alles pünktlich ein.', true],
    ['einreichen', 'Ich hoffe, dass er es bald einreicht.', true],
    ['einreichen', 'Es ist wichtig, alles einzureichen.', true],
    ['einreichen', 'Das reicht mir nicht.', false],
    ['abschliessen', 'Sie schloss ihr Studium im Mai ab.', true],
    ['anfangen', 'Der Kurs fing um acht Uhr an.', true],
    ['anrufen', 'Gestern rief mich mein Bruder an.', true],
    ['sich-bewerben', 'Ich habe mich bei drei Firmen beworben.', true],
    ['sich-bewerben', 'Er bewirbt sich um die Stelle.', true],
    ['besitzen', 'Mein Vater besaß ein kleines Geschäft.', true],
    ['zeugnis', 'Meine Zeugnisse sind im Ordner.', true],
    ['auftrag', 'Wir haben viele Aufträge.', true],
    ['anspruch', 'Welche Ansprüche habe ich?', true],
    ['fachkraft', 'Es fehlen viele Fachkräfte.', true],
    ['praktikum', 'Ich habe zwei Praktika gemacht.', true],
    ['duale-ausbildung', 'Mein Sohn macht eine duale Ausbildung.', true],
    ['duale-ausbildung', 'Mein Sohn macht eine Ausbildung.', false],
    ['beruf-ausueben', 'Diesen Beruf habe ich lange ausgeübt.', true],
    ['anerkennen-lassen', 'Ich ließ mein Zeugnis anerkennen.', true],
    ['gut-anlaufen', 'Der Laden lief gut an.', true],
    ['eine-stelle-antreten', 'Im Mai trete ich meine neue Stelle an.', true],
    ['selbststaendig', 'Meine Freundin hat sich selbstständig gemacht.', true],
    ['zuverlaessig', 'Wir brauchen zuverlässige Mitarbeiter.', true],
    ['kreativ', 'Sie ist kreativer als ich.', true],
    ['mitarbeiter', 'Unsere Mitarbeiterinnen sind nett.', true],
    ['mitarbeiter', 'Wir arbeiten zusammen.', false],
    ['automechaniker', 'Meine Tante ist Automechanikerin.', true],
    ['jeder-zehnte', 'Jede Zehnte arbeitet nachts.', true],
    ['sich-einarbeiten', 'Ich muss mich erst einarbeiten.', true],
    ['verbringen', 'Wir verbrachten den Sommer am Meer.', true],
    ['steuern', 'Ich zahle zu viele Steuern.', true],
    ['klappen', 'Es hat leider nicht geklappt.', true],
  ])('%s in "%s": %s', (id, sentence, found) => {
    expect(usesWord(wordById.get(id)!, sentence)).toBe(found);
  });

  it('cuts the word out of the example', () => {
    expect(gapOf(wordById.get('beraterin')!)).toEqual({ before: 'Die ', answer: 'Beraterin', after: ' nimmt sich viel Zeit für meine Fragen.' });
    expect(gapOf(wordById.get('einreichen')!)).toBeNull();
  });
});

describe('checking a sentence', () => {
  const word = wordById.get('antrag')!;
  const messages = (text: string, o = {}) => basicIssues(text, { word, ...o }).filter((i) => !i.hint).map((i) => i.message.en);
  it('accepts a good sentence', () => {
    expect(messages('Ich habe den Antrag gestern abgegeben.')).toEqual([]);
    expect(messages('Ich brauche Hilfe, weil der Antrag sehr lang ist.')).toEqual([]);
  });
  it('finds the usual mistakes', () => {
    expect(messages('Ich habe es gestern abgegeben.')).toHaveLength(1);
    expect(messages('der Antrag ist hier fertig.')).toHaveLength(1);
    expect(messages('Der Antrag.')).toHaveLength(1);
    expect(messages(word.example)).toHaveLength(1);
    expect(messages(`Man sagt: ${word.example}`)).toHaveLength(1);
    expect(messages('Heute ich schreibe den Antrag.')[0]).toMatch(/second/);
    expect(messages('Der Antrag fehlt, weil ich habe keine Zeit.')[0]).toMatch(/end/);
    expect(messages('Ich mag den Antrag nicht.', { seen: ['ich mag den Antrag nicht'] })).toHaveLength(1);
  });
  it.each([
    'Ich helfe meine Mutter.', 'Ich interessiere mich an Computer.', 'Ich brauche ein Termin.', 'Ich möchte arbeite in Berlin.', 'Ich warte für den Bus.',
    'Wir suchen ein neuer Mitarbeiter.', 'Ich habe Anspruch für Urlaub.', 'Er dankt den Mann.', 'Meine Kollegin ist sehr nette.', 'Ich habe gekauft ein Auto.', 'Die Kinder spielt im Garten.', 'Ich bin arbeiten in Dortmund.',
    'Er fragt mir nach der Adresse.', 'Ich weiß nicht, wo ist der Bahnhof.', 'Mein Chef hat mich eine E-Mail geschickt.', 'Sie hat mich gestern geholfen.', 'Ich bewerbe mich für die Stelle.',
  ])('finds the mistake in "%s"', (s) => expect(learnerFindings(s)).toHaveLength(1));
  it.each([
    'Ich bin sehr müde.', 'Er hat mich zum Arzt geschickt.', 'Das ist eine sehr nette Kollegin.', 'Sie ist sehr nett und hilft mir.', 'Ich weiß nicht, wo der Bahnhof ist.', 'Er hat gesagt, dass die Kinder spielen.',
    'Die Mitarbeiter sind nett.', 'Wer ist das? Ich frage dich.', 'Ich habe das Auto gekauft und bin gefahren.', 'Er ruft mir ein Taxi.', 'Ich helfe meiner Mutter.', 'Ich helfe den Kindern.', 'Ich helfe meinen Eltern gern.', 'Heute hilft die Mutter.', 'Ich interessiere mich für Computer.', 'Ich brauche einen Termin.',
    'Ein Termin ist frei.', 'Das ist ein Termin.', 'Ich möchte in Berlin arbeiten.', 'Ich warte auf den Bus.', 'Ich habe ein Problem.', 'Wir suchen eine neue Mitarbeiterin.',
    'Ich kann heute nicht kommen, weil ich krank bin.', 'Ich danke Ihnen für die Hilfe.', 'Wir haben unser Ziel erreicht.', 'Ich will, dass du kommst.', 'Der Preis ist abhängig von der Größe.',
  ])('leaves "%s" alone', (s) => expect(learnerFindings(s)).toEqual([]));
  it('finds nothing wrong in any German sentence of the course', () => {
    const courses = [original, ...(['A1', 'A2'] as const).map((level) => courseFor({ track: 'own', level, first: 'Mitu', last: 'Akter', form: 'f', job: 'it-admin' }))];
    const all = new Set(words.map((w) => w.example));
    for (const e of courses.flatMap((c) => c.episodes))
      for (const s of e.steps) {
        if (s.kind === 'story') s.lines.forEach((l) => all.add(l.de));
        if (s.kind === 'roleplay') s.turns.forEach((l) => all.add(l.de));
        if (s.kind === 'write') (s.examples ?? [s.model]).forEach((x) => all.add(x));
      }
    const wrong = [...all].flatMap((text) => basicIssues(text, { minWords: 1 }).filter((i) => !i.hint && i.wrong).map((i) => `${i.wrong} | ${text}`));
    expect(wrong).toEqual([]);
  });
  it('reads LanguageTool answers and accepts names', () => {
    const text = 'Zillur hat ein Antrag geschriben.';
    const m = (offset: number, length: number, category: string, issueType: string, value: string) => ({
      message: 'Fehler', offset, length, replacements: [{ value }], rule: { id: 'X', issueType, category: { id: category } },
    });
    const list = readMatches(text, [m(0, 6, 'TYPOS', 'misspelling', 'Zill'), m(11, 3, 'GRAMMAR', 'grammar', 'einen'), m(22, 10, 'TYPOS', 'misspelling', 'geschrieben'), m(0, 6, 'STYLE', 'style', 'x')], ['Zillur']);
    expect(list.map((i) => [i.wrong, i.better?.[0]])).toEqual([['ein', 'einen'], ['geschriben', 'geschrieben']]);
  });
  it('accepts every example sentence of the writing tasks', () => {
    for (const e of original.episodes)
      for (const s of e.steps)
        if (s.kind === 'write' && s.examples) {
          expect(s.examples).toHaveLength(3);
          for (const x of s.examples) expect(basicIssues(x), x).toEqual([]);
        }
  });
});

describe('typing the German word', () => {
  const grade = (id: string, typed: string) => gradeWord(typed, wordById.get(id)!, words);
  it.each([
    ['beruf', 'der Beruf', 'right'], ['beruf', 'Beruf', 'almost'], ['beruf', 'die Beruf', 'almost'], ['beruf', 'der beruf', 'almost'], ['beruf', 'die Stelle', 'similar'],
    ['ueben', 'üben', 'right'], ['ueben', 'ueben', 'almost'], ['ueben', 'leben', 'wrong'], ['sich-bewerben', 'bewerben', 'almost'], ['sich-bewerben', 'sich bewerben', 'almost'],
    ['architekt', 'die Architektin', 'almost'], ['zuverlaessig', 'zuverlässig', 'right'], ['zuverlaessig', 'zuverlasig', 'almost'], ['ein-viertel', 'das Viertel', 'right'],
    ['weiterbildung', 'die Fortbildung', 'similar'], ['zusage', 'die Absage', 'wrong'], ['vollzeit', 'die Teilzeit', 'wrong'], ['firma', 'Haus', 'wrong'], ['firma', '', 'wrong'],
    ['eindruck-machen', 'einen guten Eindruck machen', 'right'], ['beruf-ausueben', 'Beruf ausüben', 'almost'], ['auszubildende', 'Azubi', 'almost'],
  ])('%s: "%s" is %s', (id, typed, result) => expect(grade(id, typed)).toBe(result));
  it('accepts every word itself, and shows three sentences that use it', () => {
    for (const w of b2Words) {
      expect(gradeWord(fullForm(w).replace(/\([^)]*\)/g, '').trim(), w, words), w.id).toBe('right');
      expect(new Set(sentencesOf(w)).size, w.id).toBe(3);
      for (const s of sentencesOf(w)) expect(usesWord(w, s), `${w.id}: ${s}`).toBe(true);
      for (const s of sentencesOf(w)) expect(basicIssues(s, { minWords: 3 }).filter((i) => !i.hint), s).toEqual([]);
    }
  });
  it('gives the first letter as a hint', () => expect(hintOf(wordById.get('beruf')!)).toBe('der   B _ _ _ _'));
  it('asks at least ten words, filled up with earlier ones', () => {
    const tests = original.lessons.flatMap(testsOf);
    tests.forEach((x, i) => {
      const asked = questionsFor(tests, i);
      expect(new Set(asked).size).toBe(asked.length);
      expect(asked).toEqual(expect.arrayContaining(x.words));
      expect(asked.length).toBeGreaterThanOrEqual(10);
      expect(asked.length).toBeLessThanOrEqual(12);
    });
  });
});

describe('B2 vocabulary', () => {
  it('teaches at least 60 words in each lesson and tests each of them once', () => {
    for (const lesson of original.lessons) {
      const taught = new Set(lesson.episodes.flatMap(wordsOf));
      expect(taught.size, `Lektion ${lesson.number}`).toBeGreaterThanOrEqual(60);
      const tested = testsOf(lesson).flatMap((x) => x.words);
      expect(tested.length).toBe(taught.size);
      expect(new Set(tested)).toEqual(taught);
      for (const x of testsOf(lesson)) {
        expect(x.id).toMatch(/^[a-z0-9-]{1,60}$/);
        expect(x.words.length).toBeGreaterThanOrEqual(4);
        expect(x.words.length).toBeLessThanOrEqual(12);
      }
    }
    for (const id of Object.values(EXTRA).flatMap((x) => x.words)) expect(wordById.has(id), id).toBe(true);
  });

  it('opens the next lesson only after all vocabulary tests', () => {
    const [one, two] = original.lessons;
    const at = (n: number) => new Date(2027, 0, n).toISOString();
    const done: Record<string, { score: number; total: number; at: string }> = {};
    expect(nextUp(original.lessons, done).episode?.id).toBe('l1-e1');
    for (const e of one.episodes) done[e.id] = { score: 1, total: 1, at: at(1) };
    expect(isOpen(original.lessons, 1, done)).toBe(false);
    const [first, ...rest] = testsOf(one);
    expect(nextUp(original.lessons, done).test?.id).toBe(first.id);
    done[first.id] = { score: 1, total: first.words.length, at: at(2) };
    expect(stateOf(first, done)).toBe('repeat');
    expect(nextUp(original.lessons, done).episode?.id).toBe(first.episode.id);
    done[first.episode.id].at = at(3);
    expect(stateOf(first, done)).toBe('open');
    for (const x of [first, ...rest]) done[x.id] = { score: x.words.length, total: x.words.length, at: at(4) };
    expect(isOpen(original.lessons, 1, done)).toBe(true);
    expect(nextUp(original.lessons, done).episode?.id).toBe(two.episodes[0].id);
  });
});
