import { l2e1, l2e2, l2e3, l2e4 } from '../lesson2a';
import { l2e5, l2e6, l2test } from '../lesson2b';
import { l3e1, l3e2, l3e3, l3e4 } from '../lesson3a';
import { l3e5, l3e6, l3test } from '../lesson3b';
import type { Episode, Lesson, Sentence } from '../types';
import { MORE } from './more';
import { fillDeep, ME, type Persona } from './persona';

type Patch = Record<string, unknown>;

/** Reads a value at a path like "steps[1].lines[0]". */
function at(obj: unknown, path: string): unknown {
  return path
    .replace(/\[(\d+)\]/g, '.$1')
    .split('.')
    .reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], obj);
}

function put(obj: unknown, path: string, value: unknown) {
  const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.');
  const last = keys.pop()!;
  const parent = keys.reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], obj) as Record<string, unknown>;
  if (!(last in parent)) throw new Error(`no ${path}`);
  parent[last] = value;
}

/**
 * Copies one of Zillur's episodes and rewrites the parts about him.
 * A patch on a sentence (an object with de/en/bn) changes that sentence
 * everywhere it occurs in the episode; any other patch replaces the value.
 */
function personalize(source: Episode, patch: Patch): Episode {
  const e = structuredClone(source);
  const byDe = new Map<string, Partial<Sentence>>();
  for (const [path, value] of Object.entries(patch)) {
    const old = at(e, path);
    if (old === undefined) throw new Error(`${source.id}: no ${path}`);
    const isSentence = (v: unknown) => !!v && typeof v === 'object' && !Array.isArray(v) && 'de' in (v as object);
    if (isSentence(old) && isSentence(value) && 'en' in (old as object)) byDe.set((old as Sentence).de, value as Partial<Sentence>);
    else put(e, path, value);
  }
  const walk = (v: unknown, key = ''): unknown => {
    if (typeof v === 'string') return key === 'who' && v === 'Zillur' ? ME : swap(v);
    if (Array.isArray(v)) return v.map((x) => walk(x));
    if (v && typeof v === 'object') {
      const o = v as Record<string, unknown>;
      const change = typeof o.de === 'string' ? byDe.get(o.de) : undefined;
      const merged = change ? { ...o, ...change } : o;
      return Object.fromEntries(Object.entries(merged).map(([k, x]) => [k, walk(x, k)]));
    }
    return v;
  };
  return walk(e) as Episode;
}

/** Names and places from Zillur's story that every learner's story shares. */
function swap(s: string) {
  return s
    .replaceAll('Md Zillur Rahman', '{first} {last}')
    .replaceAll('Zillur Rahman', '{first} {last}')
    .replaceAll('Herr Rahman', '{formal}')
    .replaceAll('Mr Rahman', '{formal}')
    .replaceAll('Rahman', '{last}')
    .replaceAll("Zillur's", "{name}'s")
    .replaceAll('Zillur’s', '{name}’s')
    .replaceAll('Zillurs', '{name}s')
    .replaceAll('Zillur', '{name}')
    .replaceAll('IT-Akademie Ruhr', 'Akademie Ruhr')
    .replaceAll('IT Academy Ruhr', 'Academy Ruhr')
    .replaceAll('IT-Akademie', 'Akademie')
    .replaceAll('an IT academy', 'an academy')
    .replaceAll('the IT academy', 'the academy')
    .replaceAll('IT একাডেমি', 'একাডেমি')
    .replaceAll('im Ruhrgebiet', 'im Raum {city}')
    .replaceAll('in the Ruhr area', 'in the {city} area')
    .replaceAll('রুর অঞ্চলে', '{city} এলাকায়');
}

const s = (de: string, en: string, bn: string): Sentence => ({ de, en, bn });
const words = (t: string) => t.split(' ');

export function ownLesson2(p: Persona): Lesson {
  const m = MORE[p.pack.id];
  const cv: Sentence[] = [
    p.eduPast,
    p.workPast,
    m.dutyThere,
    s('Danach lernte ich intensiv Deutsch und bestand die B2-Prüfung.', 'After that I studied German intensively and passed the B2 exam.', 'তারপর আমি মন দিয়ে জার্মান শিখলাম আর B2 পরীক্ষায় পাস করলাম।'),
    s('Im Frühling besuchte ich eine Jobmesse und lernte viele Arbeitgeber kennen.', 'In spring I went to a job fair and met many employers.', 'বসন্তে আমি একটি চাকরি মেলায় গেলাম আর অনেক নিয়োগকর্তার সাথে পরিচিত হলাম।'),
  ];
  const cvLabels = [
    { en: 'Education', bn: 'পড়াশোনা', de: 'Ausbildung' },
    { en: 'Work', bn: 'কাজ', de: 'Beruf' },
    { en: 'Tasks', bn: 'দায়িত্ব', de: 'Aufgaben' },
    { en: 'German', bn: 'জার্মান', de: 'Deutsch' },
    { en: 'Today', bn: 'এখন', de: 'Heute' },
  ];

  const e1 = personalize(l2e1, {
    summary: s('Vor dem Beratungstermin geht {name} zu Nora, einer Friseurin mit einem großen Traum.', 'Before the career advice appointment, {name} goes to Nora, a hairdresser with a big dream.', 'ক্যারিয়ার পরামর্শের আগে {name} নাপিত Nora-র কাছে যায়, যার একটি বড় স্বপ্ন আছে।'),
    'steps[0].text': s(
      'Morgen hat {name} einen Termin bei der Berufsberatung. {Er} möchte gut aussehen, deshalb geht {er} heute zu Nora, Lenas Freundin, in den Friseursalon.',
      "Tomorrow {name} has an appointment with a career adviser. To look good, {name} visits Nora, Lena's friend, in her hair salon today.",
      'কাল {name}-এর একজন ক্যারিয়ার পরামর্শদাতার সাথে অ্যাপয়েন্টমেন্ট। সুন্দর দেখাতে আজ সে Lena-র বান্ধবী Nora-র সেলুনে যায়।',
    ),
    'steps[1].lines[0]': s('Was machen wir heute? Kurz schneiden und die Haare färben?', 'What are we doing today? Cut it short and dye your hair?', 'আজ কী করব? ছোট করে কাটব আর রং করব?'),
    'steps[1].lines[1]': s(
      'Nur kurz schneiden, bitte. Die Farbe möchte ich behalten, damit ich wie ich selbst aussehe.',
      'Just a short cut, please. I want to keep my colour so that I look like myself.',
      'শুধু ছোট করে কাটো, প্লিজ। রংটা রাখতে চাই, যাতে আমাকে নিজের মতোই দেখায়।',
    ),
    'steps[1].lines[5]': s(
      'Toll! Und ich gehe morgen zur Beratung, damit ich mehr über Weiterbildungen {field} erfahre.',
      'Great! And tomorrow I am going for advice so that I learn more about further training {field}.',
      'দারুণ! আর আমি কাল পরামর্শ নিতে যাচ্ছি, যাতে {field} উচ্চতর প্রশিক্ষণ সম্পর্কে আরও জানতে পারি।',
    ),
    'steps[2].line': s('Kurz schneiden und die Haare färben?', 'Cut it short and dye your hair?', 'ছোট করে কাটব আর রং করব?'),
    'steps[2].options': ['Kurz schneiden und die Haare färben?', 'Kurz schneiden und die Haare waschen?', 'Die Haare waschen und den Bart schneiden?'],
    'steps[2].answer': 0,
    'steps[6].memorize[1]': m.damit[0],
    'steps[6].memorize[2]': m.damit[1],
    'steps[9].question': '{name} geht zum Friseur, ___ {er} morgen einen Termin hat.',
    'steps[10].prompt': { en: 'Build: "{name} practises at home so that {er} gets more confident."', bn: 'সাজান: "{name} বাসায় অনুশীলন করে, যাতে সে আরও আত্মবিশ্বাসী হয়।"', de: 'Bauen Sie den Satz.' },
    'steps[10].answer': ['{name}', 'übt', 'zu', 'Hause,', 'damit', '{er}', 'sicherer', 'wird.'],
  });

  const e2 = personalize(l2e2, {
    'steps[1].lines[0]': s('Guten Tag. Ich möchte wissen, welche Weiterbildungen es {field} gibt.', 'Hello. I would like to know what further training there is {field}.', 'শুভ দিন। আমি জানতে চাই, {field} কী কী উচ্চতর প্রশিক্ষণ আছে।'),
    'steps[1].lines[3]': s(
      'Natürlich. Frau Weber ist für Berufe {field} zuständig. Sie hat am Donnerstag um zehn Uhr noch Zeit.',
      'Of course. Frau Weber is responsible for jobs {field}. She still has time on Thursday at ten.',
      'অবশ্যই। Frau Weber {field} পেশাগুলোর দায়িত্বে আছেন। বৃহস্পতিবার দশটায় তাঁর সময় আছে।',
    ),
    'steps[11].memorize[0]': s(
      `Ich möchte wissen, welche Weiterbildungen es für ${m.plural.de} gibt.`,
      `I would like to know what further training there is for ${m.plural.en}.`,
      `আমি জানতে চাই, ${m.plural.bn}দের জন্য কী কী উচ্চতর প্রশিক্ষণ আছে।`,
    ),
  });

  const e3 = personalize(l2e3, {
    summary: s('Frau Weber fragt nach {name}s Stärken und Schwächen. Dann geht es um Vergleiche.', "Frau Weber asks about {name}'s strengths and weaknesses, and then about comparisons.", 'Frau Weber {name}-এর শক্তি ও দুর্বলতা জানতে চান, তারপর তুলনা নিয়ে কথা হয়।'),
    'steps[1].lines[1]': s('Ich bin lernbereit und zuverlässig. Neue Aufgaben lerne ich schnell.', 'I am willing to learn and reliable. I learn new tasks quickly.', 'আমি শিখতে আগ্রহী আর নির্ভরযোগ্য। নতুন কাজ দ্রুত শিখে ফেলি।'),
    'steps[11].memorize[0]': m.strength[0],
    'steps[11].memorize[1]': m.strength[1],
    'steps[12].turns[4]': s('Das ist für {einen} sehr wichtig!', 'That is very important for {einen}!', '{einen}-এর জন্য এটা খুব জরুরি!'),
  });

  const e4 = personalize(l2e4, {
    'steps[1].lines[1]': p.years === 0 ? p.workShort : s(`${p.workShort.de} ${m.dutyLast.de}`, `${p.workShort.en} ${m.dutyLast.en}`, `${p.workShort.bn} ${m.dutyLast.bn}`),
    'steps[1].lines[5]': s(`Ein Praktikum ${m.real.dat.de} – das klingt perfekt!`, `An internship ${m.real.dat.en} – that sounds perfect!`, `${m.real.dat.bn} ইন্টার্নশিপ – দারুণ শোনাচ্ছে!`),
    'steps[6].question': 'Ich arbeite ___ vier Jahren {field}.',
    'steps[9].prompt': { en: `Build: "Through the internship I get to know ${m.real.acc.en}."`, bn: `সাজান: "ইন্টার্নশিপের মাধ্যমে আমি ${m.real.acc.bn} চিনব।"`, de: 'Bauen Sie den Satz.' },
    'steps[9].answer': ['Durch', 'das', 'Praktikum', 'lerne', 'ich', ...words(m.real.acc.de), 'kennen.'],
    'steps[10].turns[3]': m.internAt,
    'steps[10].turns[5]': s(`Danach mache ich einen Kurs für ${m.courseFor.de}.`, `After that I will do a course in ${m.courseFor.en}.`, `তারপর আমি ${m.courseFor.bn}-এর একটি কোর্স করব।`),
  });

  const e5 = personalize(l2e5, {});

  const e6 = personalize(l2e6, {
    summary: s('{name} schreibt über die Beratung und {seinen} beruflichen Weg – in der Vergangenheit.', '{name} writes about the advice meeting and {sein} career path, in the past tense.', '{name} পরামর্শ আর নিজের পেশাগত পথ নিয়ে লেখে – অতীত কালে।'),
    'steps[0].text': s(
      'Am Abend sitzt {name} am Laptop. {Er} schreibt Lena eine E-Mail über die Beratung. Außerdem möchte Frau Weber einen ausführlichen Lebenslauf: einen kurzen Text über den beruflichen Weg, nicht nur eine Tabelle.',
      'In the evening {name} sits at the laptop and writes an email to Lena about the meeting. Frau Weber also asked for a detailed CV: a short text about the career path, not just a table.',
      'সন্ধ্যায় {name} ল্যাপটপে বসে Lena-কে পরামর্শ নিয়ে একটি ইমেইল লেখে। Frau Weber একটি বিস্তারিত CV-ও চেয়েছেন: পেশাগত পথ নিয়ে ছোট একটি লেখা, শুধু একটি তালিকা নয়।',
    ),
    'steps[9].memorize': cv.map((c, i) => ({ ...c, who: ME, label: cvLabels[i] })),
    'steps[10].turns[0]': s('Was hast du eigentlich gelernt? Studium oder Ausbildung?', 'What did you actually train in? University or vocational training?', 'তুমি আসলে কী শিখেছ? বিশ্ববিদ্যালয় নাকি প্রশিক্ষণ?'),
    'steps[10].turns[1]': p.eduPerfekt,
    'steps[10].turns[2]': s('Und danach? Hast du gleich gearbeitet?', 'And after that? Did you start working straight away?', 'আর তারপর? সাথে সাথেই কাজ শুরু করেছিলে?'),
    'steps[10].turns[3]':
      p.years === 0
        ? s('Nein, ich habe zuerst Praktika gemacht.', 'No, I did internships first.', 'না, আমি আগে ইন্টার্নশিপ করেছিলাম।')
        : s('Ja, ich habe eine Stelle als {job} bekommen.', 'Yes, I got a job as {job}.', 'হ্যাঁ, আমি {job} হিসেবে একটি চাকরি পেয়েছিলাম।'),
    'steps[12].line': m.dutyThere,
    'steps[13].model': cv.map((c) => c.de).join(' '),
  });

  const test = personalize(l2test, {
    'steps[0].lines[0]': s(
      `Akademie Ruhr – Weiterbildung „${m.ad.name}". Sie möchten sich beruflich weiterentwickeln? In sechs Monaten lernen Sie ${m.ad.learn.de}. Der Kurs findet von Montag bis Freitag von 8:30 bis 15:30 Uhr statt, auch online. Sie brauchen ${m.ad.need.de} und Deutsch auf B2-Niveau. Am Ende machen Sie eine Prüfung und bekommen ein Zertifikat. Die Weiterbildung kann von der Agentur für Arbeit gefördert werden.`,
      `Academy Ruhr – further training "${m.ad.name}". Want to develop your career? In six months you learn ${m.ad.learn.en}. The course runs Monday to Friday, 8:30 to 15:30, also online. You need ${m.ad.need.en} and German at B2 level. At the end you take an exam and get a certificate. The training can be funded by the employment agency.`,
      `Akademie Ruhr – উচ্চতর প্রশিক্ষণ „${m.ad.name}"। ক্যারিয়ারে এগোতে চান? ছয় মাসে আপনি শিখবেন ${m.ad.learn.bn}। কোর্সটি সোমবার থেকে শুক্রবার ৮:৩০ থেকে ১৫:৩০ পর্যন্ত, অনলাইনেও। আপনার লাগবে ${m.ad.need.bn} আর B2 মানের জার্মান। শেষে পরীক্ষা দিয়ে একটি সার্টিফিকেট পাবেন। কর্মসংস্থান অফিস এই প্রশিক্ষণের খরচ দিতে পারে।`,
    ),
    'steps[3].why': { de: `Man braucht ${m.ad.need.de} und B2.`, en: `You need ${m.ad.need.en} and B2 German.`, bn: `${m.ad.need.bn} আর B2 জার্মান লাগবে।` },
    'steps[5].options': [
      'Der Kurs beginnt im März. {name} soll bis Freitag den Lebenslauf schicken.',
      'Der Kurs beginnt im Mai. {name} soll am Freitag anrufen.',
      'Der Kurs ist voll. {name} soll einen neuen Termin vereinbaren.',
    ],
    'steps[8].model': [
      `Sehr geehrte Damen und Herren, mein Name ist {first} {last} und ich interessiere mich für Ihre Weiterbildung „${m.ad.name}".`,
      p.workPerfekt.de,
      p.years === 0 ? '' : m.dutyLast.de,
      'Ich möchte gern wissen, ob im Kurs ab März noch ein Platz frei ist. Könnten Sie mir bitte einen Beratungstermin anbieten?',
      'Mit freundlichen Grüßen {first} {last}',
    ]
      .filter(Boolean)
      .join(' '),
  });

  return fillDeep(
    {
      number: 2,
      title: 'Berufliche Ziele',
      summary: {
        en: '{name} gets career advice, names {sein} strengths and plans the next steps; Karim starts the recognition of his degree.',
        bn: '{name} ক্যারিয়ার পরামর্শ নেয়, নিজের শক্তির কথা বলে আর পরবর্তী পদক্ষেপ ঠিক করে; Karim তার ডিগ্রির স্বীকৃতির কাজ শুরু করে।',
        de: '{name} lässt sich beraten, nennt Stärken und plant die nächsten Schritte. Karim lässt seinen Abschluss anerkennen.',
      },
      episodes: [e1, e2, e3, e4, e5, e6, test],
    },
    p,
  );
}

export function ownLesson3(p: Persona): Lesson {
  const m = MORE[p.pack.id];
  const k = p.pack;
  const adj = (stem: string) => `${stem}${p.adj}`;
  const wrongAdj = (stem: string) => `${stem}${p.adj === 'er' ? 'e' : 'er'}`;
  const ad =
    p.years === 0
      ? s(
          `${adj('Motiviert')} {job} sucht die erste feste Stelle in Vollzeit im Raum {city}.`,
          'Motivated {jobN} seeks a first permanent full-time job in the {city} area.',
          'উদ্যমী {job} {city} এলাকায় প্রথম স্থায়ী পূর্ণকালীন চাকরি খুঁজছেন।',
        )
      : s(
          `${adj('Zuverlässig')} {job} mit ${p.yearsDat} Berufserfahrung sucht eine feste Stelle in Vollzeit im Raum {city}.`,
          `Reliable {jobN} with ${p.yearsEn} of work experience seeks a permanent full-time job in the {city} area.`,
          `${p.yearsBn}ের অভিজ্ঞতাসম্পন্ন নির্ভরযোগ্য {job} {city} এলাকায় স্থায়ী পূর্ণকালীন চাকরি খুঁজছেন।`,
        );
  const neuJob = s(`{derNeue} ${m.does.long.de}.`, `{derNeue} ${m.does.long.en}.`, `{derNeue} ${m.does.long.bn}।`);
  const neuShort = s(`{derNeue} ${m.does.short.de}.`, `{derNeue} ${m.does.short.en}.`, `{derNeue} ${m.does.short.bn}।`);
  const profile = 'Heute ist ein gutes Profil im Internet sehr wichtig.';

  const e1 = personalize(l3e1, {
    'steps[0].text': s(
      'Samstagmorgen. Karim kommt mit zwei Kaffee vorbei. „Wo findet man hier eigentlich Arbeit?", fragt er. {name} öffnet den Laptop: Es gibt viele Wege.',
      'Saturday morning. Karim comes over with two coffees. "Where do you actually find jobs here?" he asks. {name} opens the laptop: there are many ways.',
      'শনিবার সকাল। Karim দুই কাপ কফি নিয়ে আসে। "এখানে আসলে চাকরি কোথায় পাওয়া যায়?" সে জিজ্ঞেস করে। {name} ল্যাপটপ খোলে: অনেক উপায় আছে।',
    ),
    'steps[1].lines[2]': s(`Genau. ${profile}`, 'Exactly. Today a good online profile is very important.', 'ঠিক তাই। আজকাল ইন্টারনেটে একটি ভালো প্রোফাইল খুব জরুরি।'),
    'steps[1].lines[4]': neuJob,
    'steps[2].line': s(profile, 'Today a good online profile is very important.', 'আজকাল ইন্টারনেটে একটি ভালো প্রোফাইল খুব জরুরি।'),
    'steps[2].options': [profile, 'Heute ist ein guter Lebenslauf sehr wichtig.', 'Heute ist das Profil nicht so wichtig.'],
    'steps[2].answer': 0,
    'steps[5].examples[0]': neuShort,
    'steps[6].question': `{Der} ___ {job} ${m.does.short.de}.`,
    'steps[10].turns[1]': m.where,
    'steps[10].turns[2]': s(`Sind ${m.plural.de} gefragt?`, `Are ${m.plural.en} in demand?`, `${m.plural.bn}দের কি চাহিদা আছে?`),
    'steps[10].turns[3]': s('Ja, in diesem Beruf fehlen viele Fachkräfte.', 'Yes, this job is short of many skilled workers.', 'হ্যাঁ, এই পেশায় অনেক দক্ষ কর্মীর অভাব।'),
    'steps[12].line': neuShort,
  });

  const e2 = personalize(l3e2, {
    title: `${adj('Zuverlässig')} {job} sucht …`,
    summary: s('{name} schreibt ein eigenes Stellengesuch und ein kurzes Profil für ein Jobportal.', '{name} writes a job-wanted ad and a short profile for a job portal.', '{name} নিজের চাকরির বিজ্ঞাপন আর একটি জব পোর্টালের জন্য ছোট প্রোফাইল লেখে।'),
    'steps[0].text': s(
      'Ein Stellengesuch ist kurz: Wer bin ich, was kann ich, was suche ich? Karim liest ein Beispiel vor, dann schreibt {name} ein eigenes.',
      'A job-wanted ad is short: who you are, what you can do, what you are looking for. Karim reads an example aloud, then {name} writes one too.',
      'চাকরি চেয়ে বিজ্ঞাপন ছোট হয়: আপনি কে, কী পারেন, কী খুঁজছেন। Karim একটি উদাহরণ জোরে পড়ে, তারপর {name} নিজেরটা লেখে।',
    ),
    'steps[1].lines[1]': s(`Dann schreibe ich: ${adj('Zuverlässig')} {job} mit langer Berufserfahrung …`, 'Then I will write: Reliable {jobN} with long work experience …', 'তাহলে আমি লিখব: দীর্ঘ অভিজ্ঞতাসম্পন্ন নির্ভরযোগ্য {job} …'),
    'steps[8].prompt': { en: 'Build the ad: "Friendly {jobN} seeks a new job."', bn: 'বিজ্ঞাপনটি সাজান: "বন্ধুত্বপূর্ণ {job} একটি নতুন চাকরি খুঁজছেন।"', de: 'Bauen Sie das Stellengesuch.' },
    'steps[8].answer': [adj('Freundlich'), ...words(p.job), 'sucht', 'eine', 'neue', 'Stelle.'],
    'steps[8].extra': [wrongAdj('Freundlich')],
    'steps[9].memorize[0]': ad,
    'steps[9].memorize[1]': s('Ich möchte mich beruflich weiterentwickeln und {field} arbeiten.', 'I want to develop my career and work {field}.', 'আমি পেশায় এগিয়ে যেতে চাই আর {field} কাজ করতে চাই।'),
    'steps[9].memorize[2]': p.eduPerfekt,
    'steps[9].memorize[3]': p.workPerfekt,
    'steps[9].memorize[4]': m.skills,
    'steps[10].turns[1]': s('Ich arbeite schnell und zuverlässig.', 'I work quickly and reliably.', 'আমি দ্রুত আর নির্ভরযোগ্যভাবে কাজ করি।'),
    'steps[13].model': `${ad.de} ${m.skills.de}`,
  });

  const e3 = personalize(l3e3, {
    'steps[0].text': s(
      'Frau Weber hat {name} drei Kursangebote geschickt. {Er} liest sie genau: Titel, Dauer, Anbieter, Vorkenntnisse, Kosten.',
      'Frau Weber has sent {name} three course offers. {Er} reads them carefully: title, duration, provider, previous knowledge, costs.',
      'Frau Weber {name}-কে তিনটি কোর্সের অফার পাঠিয়েছেন। সে মন দিয়ে পড়ে: নাম, সময়কাল, আয়োজক, পূর্ব জ্ঞান, খরচ।',
    ),
    'steps[1].lines[0]': s(
      `Angebot 1: „${m.offer.name}", Akademie Ruhr, 12 Wochen, Vollzeit. Vorkenntnisse: ${m.offer.need.de}. Förderung möglich.`,
      `Offer 1: "${m.offer.name}", Academy Ruhr, 12 weeks, full-time. Prerequisite: ${m.offer.need.en}. Funding possible.`,
      `অফার ১: „${m.offer.name}", Akademie Ruhr, ১২ সপ্তাহ, পূর্ণকালীন। পূর্বশর্ত: ${m.offer.need.bn}। আর্থিক সহায়তা সম্ভব।`,
    ),
    'steps[10].turns[1]': s(`Ich interessiere mich für den Kurs „${m.offer.name}".`, `I am interested in the course "${m.offer.name}".`, `আমি „${m.offer.name}" কোর্সে আগ্রহী।`),
  });

  const e4 = personalize(l3e4, {
    'steps[1].lines[0]': s(
      `Guten Tag, mein Name ist {last}. Ich würde mich gern für den Kurs „${m.offer.name}" anmelden.`,
      `Hello, my name is {last}. I would like to register for the course "${m.offer.name}".`,
      `শুভ দিন, আমার নাম {last}। আমি „${m.offer.name}" কোর্সে নিবন্ধন করতে চাই।`,
    ),
  });

  const e5 = personalize(l3e5, {
    'steps[1].lines[1]': s(
      'Und wenn ich schon Erfahrung in Deutschland hätte, würde ich mich bei großen Firmen bewerben.',
      'And if I already had experience in Germany, I would apply to big companies.',
      'আর যদি আমার আগেই জার্মানিতে অভিজ্ঞতা থাকত, আমি বড় প্রতিষ্ঠানে আবেদন করতাম।',
    ),
    'steps[10].memorize[0]': s(`Wenn ich ${m.cert.de} hätte, hätte ich noch bessere Chancen.`, `If I had ${m.cert.en}, I would have even better chances.`, `যদি আমার ${m.cert.bn} থাকত, আমার আরও ভালো সুযোগ থাকত।`),
    'steps[10].memorize[1]': s('Wenn ich in Ihrem Team arbeiten würde, könnte ich meine Erfahrung direkt einbringen.', 'If I worked in your team, I could bring in my experience directly.', 'যদি আমি আপনার টিমে কাজ করতাম, আমার অভিজ্ঞতা সরাসরি কাজে লাগাতে পারতাম।'),
    'steps[10].memorize[2]': { ...m.would, label: { en: 'Your idea', bn: 'আপনার ভাবনা', de: 'Ihre Idee' } },
    'steps[11].turns[1]': s('Ich würde zuerst die Kollegen kennenlernen.', 'First I would get to know my colleagues.', 'আমি আগে সহকর্মীদের সাথে পরিচিত হতাম।'),
    'steps[11].turns[3]': { ...m.rich, extra: ['werde'] },
    'steps[11].turns[4]': s('Typisch {jobN}!', 'Typical {jobN}!', 'একেবারে {job}-এর মতো কথা!'),
  });

  const e6 = personalize(l3e6, {
    summary: s('Nora plant ihren eigenen Salon, {name} spricht über die Zukunft, und alle spielen „Berufe raten".', 'Nora plans her own salon, {name} talks about the future, and the friends play a job-guessing game.', 'Nora নিজের সেলুনের পরিকল্পনা করে, {name} ভবিষ্যৎ নিয়ে বলে, আর বন্ধুরা পেশা অনুমানের খেলা খেলে।'),
    'steps[1].lines[2]': m.forNora,
    'steps[1].lines[4]': s('Ich werde als {job} in einem guten Team arbeiten. Ganz sicher!', 'I will be working as {job} in a good team. For sure!', 'আমি একটি ভালো টিমে {job} হিসেবে কাজ করব। নিশ্চিতভাবেই!'),
    'steps[9].line': { ...m.riddle, who: ME },
    'steps[9].options': ['{ein}', 'ein Busfahrer', 'ein Verkäufer'],
    'steps[9].answer': 0,
    'steps[10].prompt': { en: 'Build: "In a year I will work as {job}."', bn: 'সাজান: "এক বছর পরে আমি {job} হিসেবে কাজ করব।"', de: 'Bauen Sie den Satz.' },
    'steps[10].answer': ['In', 'einem', 'Jahr', 'werde', 'ich', 'als', ...words(p.job), 'arbeiten.'],
    'steps[11].turns[1]': { ...m.learnNext, extra: ['wurde'] },
    'steps[13].line': s('In einem Jahr werde ich als {job} arbeiten.', 'In a year I will work as {job}.', 'এক বছর পরে আমি {job} হিসেবে কাজ করব।'),
  });

  const test = personalize(l3test, {
    'steps[4].options': ['die Arbeitszeugnisse', 'ein Abiturzeugnis', 'eine beglaubigte Übersetzung'],
    'steps[6].question': `${adj('Erfahren')} {job} sucht eine ___ Stelle.`,
    'steps[8].task': {
      de: 'Onlinebewerbung: Schreiben Sie einen kurzen Text über sich und Ihre Motivation für eine Stelle {field}.',
      en: 'Online application: write a short text about yourself and your motivation for a job {field}.',
      bn: 'অনলাইন আবেদন: {field} একটি চাকরির জন্য নিজের সম্পর্কে আর আপনার আগ্রহ নিয়ে একটি ছোট লেখা লিখুন।',
    },
    'steps[8].model': [
      'Mein Name ist {first} {last}.',
      p.eduPerfekt.de,
      p.workPerfekt.de,
      p.years === 0 ? '' : m.dutyLast.de,
      `Ich arbeite gern {field}, ${k.likes.de}.`,
      m.skills.de,
      'Ich würde mich sehr freuen, wenn ich mein Wissen in Ihrem Team einbringen könnte.',
    ]
      .filter(Boolean)
      .join(' '),
  });

  return fillDeep(
    {
      number: 3,
      title: 'Auf Jobsuche',
      summary: {
        en: '{name} writes a job-wanted ad, registers for a course on the phone, and dreams and plans with friends.',
        bn: '{name} নিজের চাকরির বিজ্ঞাপন লেখে, ফোনে কোর্সে নিবন্ধন করে, আর বন্ধুদের সাথে স্বপ্ন দেখে ও পরিকল্পনা করে।',
        de: '{name} schreibt ein Stellengesuch, meldet sich telefonisch für einen Kurs an und schmiedet mit Freunden Pläne.',
      },
      episodes: [e1, e2, e3, e4, e5, e6, test],
    },
    p,
  );
}

