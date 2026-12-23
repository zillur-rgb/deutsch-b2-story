import { episode4, episode5, episode6 } from '../lesson1b';
import type { Episode, Lesson, Line, Step } from '../types';
import { fillDeep, ME, type Persona } from './persona';
import { TRIALS } from './trials';

const book = (topic: string, topicBn: string, topicDe: string) => ({
  en: `In your book (Lektion 1: Kursbuch p. 11–20, Arbeitsbuch p. 215–222), now do the exercises on ${topic}.`,
  bn: `এবার বইয়ে (Lektion 1: Kursbuch পৃ. ১১–২০, Arbeitsbuch পৃ. ২১৫–২২২) ${topicBn} অনুশীলনগুলো করুন।`,
  de: `Machen Sie jetzt im Buch (Lektion 1: Kursbuch S. 11–20, Arbeitsbuch S. 215–222) die Übungen zu ${topicDe}.`,
});

/** Episode 1: the job fair. */
function hello(p: Persona): Episode {
  const k = p.pack;
  const years = p.experience;
  return {
    id: 'l1-e1',
    title: 'Hallo, ich bin {name}',
    art: 'fair',
    summary: {
      en: '{name} meets Lena at a job fair and says who {er} is.',
      bn: 'চাকরি মেলায় {name}-এর সাথে Lena-র দেখা হয় এবং সে নিজের পরিচয় দেয়।',
      de: '{name} trifft Lena auf einer Jobmesse und stellt sich vor.',
    },
    book: book('jobs and introducing yourself', 'পেশা ও নিজের পরিচয় বিষয়ক', 'Berufen und Vorstellung'),
    steps: [
      {
        kind: 'scene',
        art: 'fair',
        text: {
          en: 'May in {city}. {name} has passed the B2 exam and is ready for a new job {field}. Today {er} walks into a big job fair, a little nervous, with a CV in the bag.',
          bn: 'মে মাস, {city}। {name} B2 পরীক্ষায় পাস করেছে, এখন {field} নতুন চাকরির জন্য তৈরি। আজ সে ব্যাগে CV নিয়ে একটু নার্ভাস হয়ে এক বড় চাকরি মেলায় ঢুকছে।',
          de: 'Mai in {city}. {name} hat die B2-Prüfung bestanden und ist bereit für eine neue Stelle {field}. Heute geht {er} etwas nervös mit dem Lebenslauf auf eine große Jobmesse.',
        },
      },
      {
        kind: 'story',
        lines: [
          { who: 'Erzähler', de: 'Es ist Mai. {name} hat die B2-Prüfung bestanden. Heute ist {er} auf einer Jobmesse in {city}.', en: 'It is May. {name} has passed the B2 exam. Today {er} is at a job fair in {city}.', bn: 'মে মাস। {name} B2 পরীক্ষায় পাস করেছে। আজ সে {city}-এর একটি চাকরি মেলায়।' },
          { who: 'Lena', de: 'Hallo! Ich bin Lena. Was sind Sie von Beruf?', en: 'Hello! I am Lena. What is your profession?', bn: 'হ্যালো! আমি Lena। আপনার পেশা কী?' },
          { who: ME, de: 'Ich bin {job}. Jetzt suche ich eine neue Stelle {field}.', en: 'I am {ein}. Now I am looking for a new job {field}.', bn: 'আমি {job}। এখন আমি {field} নতুন চাকরি খুঁজছি।' },
          { who: 'Lena', de: 'Interessant! Haben Sie Berufserfahrung?', en: 'Interesting! Do you have work experience?', bn: 'দারুণ! আপনার কি কাজের অভিজ্ঞতা আছে?' },
          { who: ME, de: `Ja. ${k.expLine.de}`, en: `Yes. ${k.expLine.en}`, bn: `হ্যাঁ। ${k.expLine.bn}` },
          { who: 'Lena', ...k.hook },
        ],
      },
      {
        kind: 'listen',
        line: { who: 'Lena', de: 'Haben Sie Berufserfahrung?', en: 'Do you have work experience?', bn: 'আপনার কি কাজের অভিজ্ঞতা আছে?' },
        options: ['Haben Sie Berufserfahrung?', 'Haben Sie einen Beruf?', 'Sind Sie Erzieherin?'],
        answer: 0,
      },
      { kind: 'words', ids: ['beruf', 'stelle', 'berufserfahrung', ...k.words] },
      {
        kind: 'tip',
        title: { en: 'Four blocks for introducing yourself', bn: 'নিজের পরিচয়ের চারটি অংশ', de: 'Vier Bausteine für die Vorstellung' },
        text: {
          en: 'Name → where you live → your job → your goal. Learn one sentence for each block by heart. Then you can introduce yourself anywhere: at a fair, in an interview, in a course.',
          bn: 'নাম → কোথায় থাকেন → পেশা → লক্ষ্য। প্রতিটি অংশের জন্য একটি বাক্য মুখস্থ করুন। তাহলে মেলায়, ইন্টারভিউতে বা কোর্সে যেকোনো জায়গায় পরিচয় দিতে পারবেন।',
          de: 'Name → Wohnort → Beruf → Ziel. Lernen Sie für jeden Baustein einen Satz auswendig. Dann können Sie sich überall vorstellen: auf der Messe, im Gespräch, im Kurs.',
        },
        memorize: [
          {
            label: { en: 'Name', bn: 'নাম', de: 'Name' },
            who: ME,
            de: 'Ich heiße {first} {last}.',
            en: 'My name is {first} {last}.',
            bn: 'আমার নাম {first} {last}।',
          },
          {
            label: { en: 'Where you live', bn: 'কোথায় থাকেন', de: 'Wohnort' },
            who: ME,
            de: 'Ich wohne in {city}.',
            en: 'I live in {city}.',
            bn: 'আমি {city}-এ থাকি।',
          },
          { label: { en: 'Job', bn: 'পেশা', de: 'Beruf' }, who: ME, ...years },
          { label: { en: 'Goal', bn: 'লক্ষ্য', de: 'Ziel' }, who: ME, ...k.goal },
        ],
      },
      { kind: 'speak', line: { who: ME, de: 'Ich heiße {first} {last}.', en: 'My name is {first} {last}.', bn: 'আমার নাম {first} {last}।' } },
      {
        kind: 'build',
        prompt: { en: 'Your goal sentence: put it in order.', bn: 'আপনার লক্ষ্যের বাক্যটি সাজান।', de: 'Ihr Ziel-Satz: Bringen Sie ihn in die richtige Reihenfolge.' },
        answer: ['Jetzt', 'möchte', 'ich', 'als', '{job}', 'arbeiten.'],
        extra: ['ein'],
      },
      {
        kind: 'rule',
        title: { en: 'Jobs without an article', bn: 'পেশার আগে article বসে না', de: 'Berufe ohne Artikel' },
        text: {
          en: 'After "sein", "werden" and "als", you name a job without ein or eine.',
          bn: '"sein", "werden" আর "als"-এর পরে পেশার নামের আগে ein বা eine বসে না।',
          de: 'Nach „sein", „werden" und „als" steht der Beruf ohne Artikel.',
        },
        examples: [
          { de: 'Ich bin {job}.', en: 'I am {ein}.', bn: 'আমি {job}।' },
          { de: 'Lena arbeitet als Erzieherin.', en: 'Lena works as a childcare worker.', bn: 'Lena শিশু-শিক্ষিকা হিসেবে কাজ করে।' },
        ],
      },
      {
        kind: 'rule',
        title: { en: 'Present tense', bn: 'Präsens (বর্তমান কাল)', de: 'Präsens' },
        text: {
          en: 'Endings of regular verbs: ich -e, du -st, er/sie -t, wir -en, ihr -t, sie/Sie -en. "sein" and "haben" are special.',
          bn: 'নিয়মিত verb-এর শেষে: ich -e, du -st, er/sie -t, wir -en, ihr -t, sie/Sie -en। "sein" আর "haben" আলাদা নিয়মে চলে।',
          de: 'Endungen: ich -e, du -st, er/sie -t, wir -en, ihr -t, sie/Sie -en. „sein" und „haben" sind unregelmäßig.',
        },
        examples: [
          { de: 'ich bin, du bist, er ist, wir sind, ihr seid, sie sind', en: 'to be', bn: 'হওয়া' },
          { de: 'ich habe, du hast, er hat, wir haben, ihr habt, sie haben', en: 'to have', bn: 'থাকা (আছে)' },
        ],
      },
      { kind: 'choice', question: 'Lena ___ in einer Kita.', options: ['arbeite', 'arbeitet', 'arbeitest'], answer: 1, why: { en: 'Lena = sie (she), so the ending is -et.', bn: 'Lena = sie (সে), তাই শেষে -et।', de: 'Lena = sie, deshalb die Endung -et.' } },
      { kind: 'choice', question: 'Was ___ du von Beruf?', options: ['bist', 'ist', 'hast'], answer: 0, why: { en: 'du + sein = bist.', bn: 'du + sein = bist।', de: 'du + sein = bist.' } },
      {
        kind: 'choice',
        question: 'Welcher Satz ist richtig?',
        options: ['Ich bin {ein} von Beruf.', 'Ich bin {job}.', `Ich bin ${p.derJob.charAt(0).toLowerCase()}${p.derJob.slice(1)} von Beruf.`],
        answer: 1,
        why: { en: 'A job after "sein" has no article.', bn: '"sein"-এর পরে পেশার আগে article বসে না।', de: 'Der Beruf nach „sein" hat keinen Artikel.' },
      },
      { kind: 'build', prompt: { en: 'Build the sentence: "Now I am looking for a job."', bn: 'বাক্যটি সাজান: "এখন আমি একটি চাকরি খুঁজছি।"', de: 'Bauen Sie den Satz.' }, answer: ['Jetzt', 'suche', 'ich', 'eine', 'Stelle.'], extra: ['einen'] },
      {
        kind: 'roleplay',
        title: k.stand,
        turns: [
          { who: 'Herr Brandt', de: 'Guten Tag! Kann ich Ihnen helfen?', en: 'Hello! Can I help you?', bn: 'শুভ দিন! আমি কি আপনাকে সাহায্য করতে পারি?' },
          { who: ME, you: true, de: 'Guten Tag, ich heiße {first} {last}.', en: 'Hello, my name is {first} {last}.', bn: 'শুভ দিন, আমার নাম {first} {last}।', extra: ['bin'] },
          { who: 'Herr Brandt', de: 'Freut mich. Was machen Sie beruflich?', en: 'Nice to meet you. What do you do for a living?', bn: 'পরিচিত হয়ে ভালো লাগলো। আপনি কী কাজ করেন?' },
          { who: ME, you: true, de: 'Ich bin {job} von Beruf.', en: 'I am {ein} by profession.', bn: 'পেশায় আমি একজন {job}।', extra: ['ein', 'als'] },
          { who: 'Herr Brandt', de: 'Und was suchen Sie?', en: 'And what are you looking for?', bn: 'আর আপনি কী খুঁজছেন?' },
          { who: ME, you: true, de: 'Ich suche eine Stelle {field}.', en: 'I am looking for a job {field}.', bn: 'আমি {field} চাকরি খুঁজছি।', extra: ['einen', 'von'] },
          { who: 'Herr Brandt', de: 'Sehr gut. Hier ist meine Karte. Schicken Sie uns Ihren Lebenslauf!', en: 'Very good. Here is my card. Send us your CV!', bn: 'খুব ভালো। এই নিন আমার কার্ড। আমাদের আপনার CV পাঠান!' },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Ich wohne in {city}.', en: 'I live in {city}.', bn: 'আমি {city}-এ থাকি।' } },
      { kind: 'speak', line: { who: ME, de: 'Ich bin {job} von Beruf.', en: 'I am {ein} by profession.', bn: 'পেশায় আমি একজন {job}।' } },
      {
        kind: 'rule',
        title: { en: 'Pronunciation: z = [ts]', bn: 'উচ্চারণ: z = [ts]', de: 'Aussprache: z = [ts]' },
        text: {
          en: 'German "z" and "tion" sound like "ts". Listen and repeat.',
          bn: 'জার্মান "z" আর "tion"-এর উচ্চারণ "ৎস" (ts)। শুনে বলুন।',
          de: '„z" und „tion" klingen wie [ts]. Hören Sie und sprechen Sie nach.',
        },
        examples: [
          { de: 'Der Zug ist zu spät.', en: 'The train is too late.', bn: 'ট্রেন দেরি করছে।' },
          { de: 'zehn Stationen', en: 'ten stations', bn: 'দশটি স্টেশন' },
        ],
      },
      {
        kind: 'write',
        task: { en: 'Introduce yourself in four sentences: name, city, profession, goal.', bn: 'চার বাক্যে নিজের পরিচয় দিন: নাম, শহর, পেশা, লক্ষ্য।', de: 'Stellen Sie sich in vier Sätzen vor: Name, Stadt, Beruf, Ziel.' },
        model: `Ich heiße {first}. Ich wohne in {city}. Ich bin {job} von Beruf. ${k.goal.de}`,
        checklist: [
          { en: 'The verb is in position 2.', bn: 'verb দ্বিতীয় স্থানে আছে।', de: 'Das Verb steht auf Position 2.' },
          { en: 'No article before the job.', bn: 'পেশার আগে article নেই।', de: 'Kein Artikel vor dem Beruf.' },
        ],
      },
    ],
  };
}

/** Episode 2: employers and sectors at the fair. */
function employers(p: Persona): Episode {
  const k = p.pack;
  const others: [string, string][] = [
    ['Der Maler', 'streicht Wände.'],
    ['Die Friseurin', 'schneidet Haare.'],
    ['Der Zahnarzt', 'behandelt Zähne.'],
    ['Die Busfahrerin', 'fährt den Bus.'],
  ];
  return {
    id: 'l1-e2',
    title: 'Wer macht was?',
    art: 'office',
    summary: {
      en: 'At the fair, {name} finds out which employers need people {field}.',
      bn: 'মেলায় {name} জানতে পারে কোন নিয়োগকর্তাদের {field} লোক দরকার।',
      de: 'Auf der Messe lernt {name} Branchen und Arbeitgeber kennen.',
    },
    book: book('activities, employers and sectors', 'কাজ, নিয়োগকর্তা ও খাত বিষয়ক', 'Tätigkeiten, Arbeitgebern und Branchen'),
    steps: [
      {
        kind: 'scene',
        art: 'office',
        text: {
          en: 'At the information stand, Frau Weber from the employment agency knows every employer at the fair. {name} wants to know: who is looking for people {field}?',
          bn: 'তথ্য কেন্দ্রে আছেন কর্মসংস্থান অফিসের Frau Weber, মেলার সব নিয়োগকর্তাকে তিনি চেনেন। {name} জানতে চায়: {field} কারা লোক খুঁজছে?',
          de: 'Am Infostand kennt Frau Weber von der Arbeitsagentur alle Arbeitgeber der Messe. {name} möchte wissen: Wer sucht Leute {field}?',
        },
        line: { who: 'Frau Weber', de: 'Guten Tag! Was kann ich für Sie tun?', en: 'Hello! What can I do for you?', bn: 'শুভ দিন! আপনার জন্য কী করতে পারি?' },
      },
      {
        kind: 'story',
        lines: [
          { who: ME, de: 'Guten Tag. Welche Firmen sind heute hier?', en: 'Good day. Which companies are here today?', bn: 'শুভ দিন। আজ কোন কোন কোম্পানি এখানে এসেছে?' },
          { who: 'Frau Weber', de: 'Viele! Eine Klinik, ein Handwerksbetrieb, zwei Arztpraxen und die Stadtverwaltung.', en: 'Many! A clinic, a trade business, two medical practices and the city administration.', bn: 'অনেক! একটি ক্লিনিক, একটি কারিগরি প্রতিষ্ঠান, দুটি ডাক্তারের চেম্বার আর সিটি প্রশাসন।' },
          { who: ME, de: 'Suchen alle {einen}?', en: 'Are they all looking for {einen}?', bn: 'সবাই কি {einen} খুঁজছে?' },
          { who: 'Frau Weber', ...k.need },
          { who: 'Frau Weber', de: 'Fragen Sie immer: Wo ist der Arbeitsplatz? Wie groß ist das Team?', en: 'Always ask: Where is the workplace? How big is the team?', bn: 'সবসময় জিজ্ঞেস করবেন: কর্মস্থল কোথায়? টিম কত বড়?' },
        ],
      },
      {
        kind: 'listen',
        line: { who: 'Frau Weber', de: 'Wie groß ist das Team?', en: 'How big is the team?', bn: 'টিম কত বড়?' },
        options: ['Wo ist der Arbeitsplatz?', 'Wie groß ist das Team?', 'Wie heißt die Firma?'],
        answer: 1,
      },
      { kind: 'words', ids: ['arbeitgeber', 'firma', 'betrieb', 'branche', 'klinik', 'praxis', 'handwerk', 'handel', 'verwaltung', 'pflege'] },
      {
        kind: 'rule',
        title: { en: 'Asking about an employer', bn: 'নিয়োগকর্তা সম্পর্কে প্রশ্ন', de: 'Fragen zum Arbeitgeber' },
        text: {
          en: 'W-question: question word first, then the verb. Yes/no question: verb first. Use "bei" + company and "in" + sector.',
          bn: 'W-প্রশ্নে আগে প্রশ্নবোধক শব্দ, তারপর verb। হ্যাঁ/না প্রশ্নে verb আগে। কোম্পানির আগে "bei", খাতের আগে "in"।',
          de: 'W-Frage: Fragewort, dann Verb. Ja/Nein-Frage: Verb zuerst. „bei" + Firma, „in" + Branche.',
        },
        examples: [
          { de: 'Wie viele Mitarbeiter hat die Firma?', en: 'How many employees does the company have?', bn: 'কোম্পানিতে কতজন কর্মী?' },
          { de: 'Suchen Sie {einen}?', en: 'Are you looking for {einen}?', bn: 'আপনারা কি {einen} খুঁজছেন?' },
          { de: 'Ich arbeite bei Siemens in der IT-Branche.', en: 'I work at Siemens in the IT sector.', bn: 'আমি Siemens-এ IT খাতে কাজ করি।' },
        ],
      },
      {
        kind: 'match',
        prompt: { en: 'Match the job with the activity.', bn: 'পেশার সাথে কাজ মেলান।', de: 'Ordnen Sie Beruf und Tätigkeit zu.' },
        pairs: [...others, ['{derJob}', k.activity]],
      },
      { kind: 'choice', question: 'Ein Pfleger arbeitet ___.', options: ['im Handwerk', 'in der Pflege', 'im Handel'], answer: 1, why: { en: 'A "Pfleger" works in nursing care.', bn: '"Pfleger" নার্সিং সেবায় কাজ করেন।', de: 'Ein Pfleger arbeitet in der Pflege.' } },
      { kind: 'choice', question: '___ Branche arbeiten Sie?', options: ['In welcher', 'Bei welche', 'Wo'], answer: 0, why: { en: '"die Branche" → in welcher (Dativ).', bn: '"die Branche" → in welcher (Dativ)।', de: '„die Branche" → in welcher (Dativ).' } },
      { kind: 'build', prompt: { en: 'Build the question: "How big is your team?"', bn: 'প্রশ্নটি সাজান: "আপনার টিম কত বড়?"', de: 'Bauen Sie die Frage.' }, answer: ['Wie', 'groß', 'ist', 'Ihr', 'Team?'], extra: ['viel'] },
      {
        kind: 'roleplay',
        title: k.standTitle,
        turns: [
          { who: 'Frau Weber', ...k.standIntro },
          { who: ME, you: true, de: 'Suchen Sie {einen}?', en: 'Are you looking for {einen}?', bn: 'আপনারা কি {einen} খুঁজছেন?', extra: ['Sie'] },
          { who: 'Herr Brandt', ...k.size },
          { who: ME, you: true, ...k.teamQ, extra: ['viel'] },
          { who: 'Herr Brandt', de: 'Zwölf Kolleginnen und Kollegen. Mit Ihnen wären es dreizehn.', en: 'Twelve colleagues. With you there would be thirteen.', bn: 'বারোজন সহকর্মী। আপনাকে নিয়ে হবে তেরোজন।' },
          { who: ME, you: true, de: 'Wo ist der Arbeitsplatz?', en: 'Where is the workplace?', bn: 'কর্মস্থল কোথায়?', extra: ['Wer'] },
          { who: 'Herr Brandt', de: 'Hier in {city}, nur zehn Minuten vom Hauptbahnhof.', en: 'Here in {city}, only ten minutes from the main station.', bn: 'এখানেই {city}-এ, প্রধান স্টেশন থেকে মাত্র দশ মিনিট।' },
        ],
      },
      {
        kind: 'dictate',
        line: {
          who: 'Frau Weber',
          de: `${k.employer.de} sucht {einen}.`,
          en: `${k.employer.en} is looking for {einen}.`,
          bn: `${k.employer.bn} {einen} খুঁজছে।`,
        },
      },
      { kind: 'speak', line: { who: ME, de: 'In welcher Branche arbeiten Sie?', en: 'Which sector do you work in?', bn: 'আপনি কোন খাতে কাজ করেন?' } },
      {
        kind: 'rule',
        title: { en: 'Stress in long words', bn: 'লম্বা শব্দে কোথায় জোর দিবেন', de: 'Wortakzent bei Komposita' },
        text: {
          en: 'In a compound noun, stress the first part. The last part decides the article.',
          bn: 'যৌগিক শব্দে প্রথম অংশে জোর দিন। শেষের অংশ article ঠিক করে।',
          de: 'Der Akzent liegt auf dem ersten Teil. Der letzte Teil bestimmt den Artikel.',
        },
        examples: [
          { de: 'die Stadtverwaltung', en: 'city administration', bn: 'সিটি প্রশাসন' },
          { de: 'der Arbeitsplatz', en: 'workplace', bn: 'কর্মস্থল' },
        ],
      },
    ],
  };
}

/** Episode 3: a first day at work, with separable and modal verbs. */
function trialDay(p: Persona): Episode {
  const t = TRIALS[p.pack.trial];
  const line = t.story[t.listen.index];
  return {
    id: 'l1-e3',
    title: t.title,
    art: t.art,
    summary: t.summary,
    book: book('separable verbs, modal verbs and word order', 'trennbare Verben, Modalverben ও বাক্যে শব্দক্রম বিষয়ক', 'trennbaren Verben, Modalverben und Satzstellung'),
    steps: [
      { kind: 'scene', art: t.art, text: t.scene },
      { kind: 'story', lines: t.story },
      { kind: 'listen', line, options: [line.de, ...t.listen.wrong], answer: 0 },
      { kind: 'words', ids: ['anrufen', 'anfangen', 'aufraeumen', 'einrichten', 'abholen'] },
      {
        kind: 'tip',
        title: { en: 'The verb bracket', bn: 'verb-এর বন্ধনী (Satzklammer)', de: 'Die Satzklammer' },
        text: {
          en: 'Think of German sentences as a sandwich: the conjugated verb is the top slice (position 2), the prefix or infinitive is the bottom slice (the end). Everything else goes in between.',
          bn: 'জার্মান বাক্যকে স্যান্ডউইচের মতো ভাবুন: রূপান্তরিত verb ওপরের রুটি (দ্বিতীয় স্থান), prefix বা infinitive নিচের রুটি (শেষে)। বাকি সব মাঝখানে।',
          de: 'Ein deutscher Satz ist wie ein Sandwich: Das konjugierte Verb ist oben (Position 2), Präfix oder Infinitiv unten (am Ende). Alles andere steht dazwischen.',
        },
      },
      {
        kind: 'rule',
        title: { en: 'Separable verbs', bn: 'Trennbare Verben (আলাদা হওয়া verb)', de: 'Trennbare Verben' },
        text: {
          en: 'ab-, an-, auf-, aus-, ein-, mit-, vor-, hin- split off and go to the end. be-, er-, ver-, ent-, ge-, zer- never split.',
          bn: 'ab-, an-, auf-, aus-, ein-, mit-, vor-, hin- আলাদা হয়ে বাক্যের শেষে যায়। be-, er-, ver-, ent-, ge-, zer- কখনও আলাদা হয় না।',
          de: 'ab-, an-, auf-, aus-, ein-, mit-, vor-, hin- stehen am Ende. be-, er-, ver-, ent-, ge-, zer- sind nicht trennbar.',
        },
        examples: [
          { de: 'Ich stehe um 7 Uhr auf.', en: 'I get up at 7.', bn: 'আমি ৭টায় উঠি।' },
          { de: 'Er richtet den Drucker ein.', en: 'He sets up the printer.', bn: 'সে প্রিন্টার সেট আপ করে।' },
          { de: 'Sie erklärt das Problem.', en: 'She explains the problem.', bn: 'সে সমস্যাটি বুঝিয়ে বলে।' },
        ],
      },
      {
        kind: 'rule',
        title: { en: 'Modal verbs', bn: 'Modalverben', de: 'Modalverben' },
        text: {
          en: 'The modal verb is in position 2 and the main verb (infinitive) goes to the end. ich and er/sie have no ending: ich kann, er muss.',
          bn: 'Modalverb দ্বিতীয় স্থানে, আর মূল verb (infinitive) বাক্যের শেষে। ich ও er/sie-তে কোনো ending নেই: ich kann, er muss।',
          de: 'Das Modalverb steht auf Position 2, der Infinitiv am Ende. ich und er/sie ohne Endung: ich kann, er muss.',
        },
        examples: [
          { de: 'Ich muss zuerst die Hände waschen.', en: 'First I must wash my hands.', bn: 'আগে আমাকে হাত ধুতে হবে।' },
          { de: 'Darf ich hier anfangen?', en: 'May I start here?', bn: 'আমি কি এখানে শুরু করতে পারি?' },
          { de: 'Wir wollen, können, sollen, möchten …', en: 'want, can, should, would like', bn: 'চাই, পারি, উচিত, চাই (ভদ্রভাবে)' },
        ],
      },
      { kind: 'build', prompt: { en: 'Build: "I get up at 7."', bn: 'সাজান: "আমি ৭টায় উঠি।"', de: 'Bauen Sie den Satz.' }, answer: ['Ich', 'stehe', 'um', '7', 'Uhr', 'auf.'] },
      { kind: 'build', ...t.build },
      { kind: 'build', answer: t.hear, listen: { who: ME } },
      { kind: 'roleplay', title: t.call.title, turns: t.call.turns },
      { kind: 'dictate', line: { who: ME, de: 'Ich rufe Sie morgen an.', en: 'I will call you tomorrow.', bn: 'আমি আপনাকে কাল ফোন করব।' } },
      { kind: 'speak', line: t.speak },
      { kind: 'choice', question: 'Die Eltern ___ die Kinder um 16 Uhr ___.', options: ['abholen … –', 'holen … ab', 'holen ab … –'], answer: 1, why: { en: '"abholen" splits: holen … ab.', bn: '"abholen" আলাদা হয়: holen … ab।', de: '„abholen" ist trennbar: holen … ab.' } },
      { kind: 'choice', question: '{name} ___ heute lange arbeiten.', options: ['musst', 'muss', 'müssen'], answer: 1, why: { en: 'er/sie muss: no ending.', bn: 'er/sie muss: কোনো ending নেই।', de: 'er/sie muss: ohne Endung.' } },
      {
        kind: 'rule',
        title: { en: 'Polite requests sound soft', bn: 'ভদ্র অনুরোধের সুর নরম', de: 'Höfliche Intonation' },
        text: {
          en: 'Use "Könnten Sie …" or "bitte" and let your voice rise gently at the end.',
          bn: '"Könnten Sie …" বা "bitte" ব্যবহার করুন, আর শেষে কণ্ঠ হালকা উপরে তুলুন।',
          de: 'Mit „Könnten Sie …" und „bitte"; die Stimme geht am Ende leicht nach oben.',
        },
        examples: [{ de: 'Könnten Sie mir bitte helfen?', en: 'Could you please help me?', bn: 'আপনি কি আমাকে একটু সাহায্য করতে পারবেন?' }],
      },
      {
        kind: 'write',
        task: { en: 'Write three sentences about your morning with at least one separable and one modal verb.', bn: 'আপনার সকাল নিয়ে তিনটি বাক্য লিখুন, অন্তত একটি trennbares Verb ও একটি Modalverb সহ।', de: 'Schreiben Sie drei Sätze über Ihren Morgen mit einem trennbaren Verb und einem Modalverb.' },
        model: 'Ich stehe um 6 Uhr auf. Dann räume ich die Küche auf. Um 8 Uhr muss ich bei der Arbeit sein.',
        checklist: [
          { en: 'The prefix is at the end.', bn: 'prefix বাক্যের শেষে আছে।', de: 'Das Präfix steht am Ende.' },
          { en: 'The infinitive is at the end after the modal verb.', bn: 'Modalverb থাকলে infinitive শেষে আছে।', de: 'Der Infinitiv steht am Ende.' },
        ],
      },
    ],
  };
}

/** Episodes 4–6 hardly depend on the profession: Zillur's lines become the learner's. */
function retell(e: Episode): Episode {
  const swap = (s: string) =>
    s
      .replace('einen IT-Begriff laut', 'einen Fachbegriff aus meinem Beruf laut')
      .replace('an IT term aloud', 'a term from my job aloud')
      .replace('একটি IT বিষয়', 'আমার পেশার একটি বিষয়')
      .replace('Wie hat er so gut', 'Wie hat {er} so gut')
      .replace('how did he learn', 'how did {er} learn')
      .replaceAll('Zillurs', '{name}s')
      .replaceAll("Zillur's", "{name}'s")
      .replaceAll('Zillur', '{name}');
  const walk = (v: unknown, key = ''): unknown => {
    if (typeof v === 'string') return key === 'who' && v === 'Zillur' ? ME : swap(v);
    if (Array.isArray(v)) return v.map((x) => walk(x));
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, k)]));
    return v;
  };
  return walk(e) as Episode;
}

function test(p: Persona): Episode {
  const e = retell(episode6);
  const k = p.pack;
  const steps: Step[] = e.steps.map((s) => {
    if (s.kind === 'choice' && s.question.startsWith('Was soll'))
      return { ...s, options: ['den Lebenslauf', 'das Zeugnis', 'den Laptop'], why: { en: 'Please bring your CV.', bn: 'CV আনতে বলেছে।', de: 'Den Lebenslauf soll {name} mitbringen.' } };
    if (s.kind === 'write')
      return {
        ...s,
        model: `Hallo Karim, du hast nach meiner Berufserfahrung gefragt. Ich habe als {job} gearbeitet. ${k.expLine.de} Jetzt suche ich eine neue Stelle {field}, ${k.likes.de}. Was machst du gerade? Viele Grüße, {first}`,
      };
    return s;
  });
  return { ...e, steps };
}

export function ownLesson1(p: Persona): Lesson {
  const episodes = [hello(p), employers(p), trialDay(p), retell(episode4), retell(episode5), test(p)];
  return fillDeep(
    {
      number: 1,
      title: 'Ein neuer Beruf',
      summary: {
        en: '{name} has passed B2 and starts looking for a job {field}.',
        bn: '{name} B2 পাস করে {field} চাকরি খোঁজা শুরু করেছে।',
        de: '{name} hat B2 bestanden und sucht eine Stelle {field}.',
      },
      episodes,
    },
    p,
  );
}

export type { Line };
