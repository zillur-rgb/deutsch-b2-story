import type { Episode } from './types';

const book = (topic: string, topicBn: string, topicDe: string) => ({
  en: `In your book (Lektion 1: Kursbuch p. 11–20, Arbeitsbuch p. 215–222), now do the exercises on ${topic}.`,
  bn: `এবার বইয়ে (Lektion 1: Kursbuch পৃ. ১১–২০, Arbeitsbuch পৃ. ২১৫–২২২) ${topicBn} অনুশীলনগুলো করুন।`,
  de: `Machen Sie jetzt im Buch (Lektion 1: Kursbuch S. 11–20, Arbeitsbuch S. 215–222) die Übungen zu ${topicDe}.`,
});

export const episode1: Episode = {
  id: 'l1-e1',
  title: 'Hallo, ich bin Zillur',
  art: 'fair',
  summary: {
    en: 'Zillur meets Lena at a job fair and introduces himself.',
    bn: 'চাকরি মেলায় Zillur-এর সাথে Lena-র দেখা হয় এবং সে নিজের পরিচয় দেয়।',
    de: 'Zillur trifft Lena auf einer Jobmesse und stellt sich vor.',
  },
  book: book('jobs and introducing yourself', 'পেশা ও নিজের পরিচয় বিষয়ক', 'Berufen und Vorstellung'),
  steps: [
    {
      kind: 'scene',
      art: 'fair',
      text: {
        en: 'May in Dortmund. Zillur has finished his learning plan: B2 passed, his own test lab running. Today he walks into a big job fair, a little nervous, with his CV in his bag.',
        bn: 'মে মাস, Dortmund। Zillur তার শেখার পরিকল্পনা শেষ করেছে: B2 পাস, নিজের টেস্ট ল্যাব চালু। আজ সে ব্যাগে CV নিয়ে একটু নার্ভাস হয়ে এক বড় চাকরি মেলায় ঢুকছে।',
        de: 'Mai in Dortmund. Zillur hat seinen Lernplan geschafft: B2 bestanden, sein Testlabor läuft. Heute geht er etwas nervös mit seinem Lebenslauf auf eine große Jobmesse.',
      },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Erzähler', de: 'Es ist Mai. Zillur hat die B2-Prüfung bestanden. Heute ist er auf einer Jobmesse in Dortmund.', en: 'It is May. Zillur has passed the B2 exam. Today he is at a job fair in Dortmund.', bn: 'মে মাস। Zillur B2 পরীক্ষায় পাস করেছে। আজ সে Dortmund-এর একটি চাকরি মেলায়।' },
        { who: 'Lena', de: 'Hallo! Ich bin Lena. Was sind Sie von Beruf?', en: 'Hello! I am Lena. What is your profession?', bn: 'হ্যালো! আমি Lena। আপনার পেশা কী?' },
        { who: 'Zillur', de: 'Ich bin Entwickler. Jetzt suche ich eine Stelle als Systemadministrator.', en: 'I am a developer. Now I am looking for a job as a system administrator.', bn: 'আমি ডেভেলপার। এখন আমি সিস্টেম অ্যাডমিনিস্ট্রেটর হিসেবে চাকরি খুঁজছি।' },
        { who: 'Lena', de: 'Interessant! Haben Sie Berufserfahrung?', en: 'Interesting! Do you have work experience?', bn: 'দারুণ! আপনার কি কাজের অভিজ্ঞতা আছে?' },
        { who: 'Zillur', de: 'Ja. Und zu Hause habe ich ein eigenes Testlabor mit Windows Server.', en: 'Yes. And at home I have my own test lab with Windows Server.', bn: 'হ্যাঁ। আর বাসায় Windows Server দিয়ে আমার নিজের একটি টেস্ট ল্যাব আছে।' },
        { who: 'Lena', de: 'Ich bin Erzieherin in einer Kita. Unsere Computer machen oft Probleme!', en: 'I am a childcare worker at a daycare. Our computers often cause problems!', bn: 'আমি একটি ডে-কেয়ারে শিশু-শিক্ষিকা। আমাদের কম্পিউটারগুলো প্রায়ই ঝামেলা করে!' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Lena', de: 'Haben Sie Berufserfahrung?', en: 'Do you have work experience?', bn: 'আপনার কি কাজের অভিজ্ঞতা আছে?' },
      options: ['Haben Sie Berufserfahrung?', 'Haben Sie einen Beruf?', 'Sind Sie Erzieherin?'],
      answer: 0,
    },
    { kind: 'words', ids: ['beruf', 'stelle', 'systemadministrator', 'erzieherin', 'berufserfahrung'] },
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
          who: 'Zillur',
          de: 'Ich heiße Md Zillur Rahman, aber alle nennen mich Zillur.',
          en: 'My name is Md Zillur Rahman, but everyone calls me Zillur.',
          bn: 'আমার নাম Md Zillur Rahman, তবে সবাই আমাকে Zillur ডাকে।',
        },
        {
          label: { en: 'Where you live', bn: 'কোথায় থাকেন', de: 'Wohnort' },
          who: 'Zillur',
          de: 'Ich wohne in Dortmund, mitten im Ruhrgebiet.',
          en: 'I live in Dortmund, in the middle of the Ruhr area.',
          bn: 'আমি Dortmund-এ থাকি, রুর অঞ্চলের ঠিক মাঝখানে।',
        },
        {
          label: { en: 'Job', bn: 'পেশা', de: 'Beruf' },
          who: 'Zillur',
          de: 'Ich bin Software Engineer mit über drei Jahren Berufserfahrung, zuletzt bei der lingoking GmbH.',
          en: 'I am a software engineer with more than three years of work experience, most recently at lingoking GmbH.',
          bn: 'আমি একজন সফটওয়্যার ইঞ্জিনিয়ার, তিন বছরের বেশি কাজের অভিজ্ঞতা আছে, সর্বশেষ lingoking GmbH-এ।',
        },
        {
          label: { en: 'Goal', bn: 'লক্ষ্য', de: 'Ziel' },
          who: 'Zillur',
          de: 'Jetzt möchte ich in der Systemadministration oder im IT-Support arbeiten, am liebsten mit Windows Server und Netzwerken.',
          en: 'Now I would like to work in system administration or IT support, ideally with Windows Server and networks.',
          bn: 'এখন আমি সিস্টেম অ্যাডমিনিস্ট্রেশন বা IT সাপোর্টে কাজ করতে চাই, সবচেয়ে ভালো হয় Windows Server আর নেটওয়ার্ক নিয়ে।',
        },
      ],
    },
    { kind: 'speak', line: { who: 'Zillur', de: 'Ich heiße Md Zillur Rahman, aber alle nennen mich Zillur.', en: 'My name is Md Zillur Rahman, but everyone calls me Zillur.', bn: 'আমার নাম Md Zillur Rahman, তবে সবাই আমাকে Zillur ডাকে।' } },
    { kind: 'build', prompt: { en: 'Your goal sentence: put it in order.', bn: 'আপনার লক্ষ্যের বাক্যটি সাজান।', de: 'Ihr Ziel-Satz: Bringen Sie ihn in die richtige Reihenfolge.' }, answer: ['Jetzt', 'möchte', 'ich', 'als', 'Systemadministrator', 'arbeiten.'], extra: ['ein'] },
    {
      kind: 'rule',
      title: { en: 'Jobs without an article', bn: 'পেশার আগে article বসে না', de: 'Berufe ohne Artikel' },
      text: {
        en: 'After "sein", "werden" and "als", you name a job without ein or eine.',
        bn: '"sein", "werden" আর "als"-এর পরে পেশার নামের আগে ein বা eine বসে না।',
        de: 'Nach „sein", „werden" und „als" steht der Beruf ohne Artikel.',
      },
      examples: [
        { de: 'Ich bin Entwickler.', en: 'I am a developer.', bn: 'আমি ডেভেলপার।' },
        { de: 'Er arbeitet als Systemadministrator.', en: 'He works as a system administrator.', bn: 'সে সিস্টেম অ্যাডমিনিস্ট্রেটর হিসেবে কাজ করে।' },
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
    { kind: 'choice', question: 'Welcher Satz ist richtig?', options: ['Ich bin ein Entwickler von Beruf.', 'Ich bin Entwickler.', 'Ich bin der Entwickler von Beruf.'], answer: 1, why: { en: 'A job after "sein" has no article.', bn: '"sein"-এর পরে পেশার আগে article বসে না।', de: 'Der Beruf nach „sein" hat keinen Artikel.' } },
    { kind: 'build', prompt: { en: 'Build the sentence: "Now I am looking for a job."', bn: 'বাক্যটি সাজান: "এখন আমি একটি চাকরি খুঁজছি।"', de: 'Bauen Sie den Satz.' }, answer: ['Jetzt', 'suche', 'ich', 'eine', 'Stelle.'], extra: ['einen'] },
    {
      kind: 'roleplay',
      title: { en: 'At the stand of an IT company', bn: 'একটি IT কোম্পানির স্টলে', de: 'Am Stand einer IT-Firma' },
      turns: [
        { who: 'Herr Brandt', de: 'Guten Tag! Kann ich Ihnen helfen?', en: 'Hello! Can I help you?', bn: 'শুভ দিন! আমি কি আপনাকে সাহায্য করতে পারি?' },
        { who: 'Zillur', you: true, de: 'Guten Tag, ich heiße Zillur Rahman.', en: 'Hello, my name is Zillur Rahman.', bn: 'শুভ দিন, আমার নাম Zillur Rahman।', extra: ['bin'] },
        { who: 'Herr Brandt', de: 'Freut mich. Was machen Sie beruflich?', en: 'Nice to meet you. What do you do for a living?', bn: 'পরিচিত হয়ে ভালো লাগলো। আপনি কী কাজ করেন?' },
        { who: 'Zillur', you: true, de: 'Ich bin Entwickler von Beruf.', en: 'I am a developer by profession.', bn: 'পেশায় আমি একজন ডেভেলপার।', extra: ['ein', 'als'] },
        { who: 'Herr Brandt', de: 'Und was suchen Sie?', en: 'And what are you looking for?', bn: 'আর আপনি কী খুঁজছেন?' },
        { who: 'Zillur', you: true, de: 'Ich suche eine Stelle als Systemadministrator.', en: 'I am looking for a job as a system administrator.', bn: 'আমি সিস্টেম অ্যাডমিনিস্ট্রেটর হিসেবে চাকরি খুঁজছি।', extra: ['einen', 'von'] },
        { who: 'Herr Brandt', de: 'Sehr gut. Hier ist meine Karte. Schicken Sie uns Ihren Lebenslauf!', en: 'Very good. Here is my card. Send us your CV!', bn: 'খুব ভালো। এই নিন আমার কার্ড। আমাদের আপনার CV পাঠান!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Zillur', de: 'Ich wohne in Dortmund.', en: 'I live in Dortmund.', bn: 'আমি Dortmund-এ থাকি।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Ich bin Entwickler von Beruf.', en: 'I am a developer by profession.', bn: 'পেশায় আমি একজন ডেভেলপার।' } },
    {
      kind: 'rule',
      title: { en: 'Pronunciation: z = [ts]', bn: 'উচ্চারণ: z = [ts]', de: 'Aussprache: z = [ts]' },
      text: {
        en: 'German "z" and "tion" sound like "ts". Listen and repeat.',
        bn: 'জার্মান "z" আর "tion"-এর উচ্চারণ "ৎস" (ts)। শুনে বলুন।',
        de: '„z" und „tion" klingen wie [ts]. Hören Sie und sprechen Sie nach.',
      },
      examples: [
        { de: 'Zillur ist zu Hause.', en: 'Zillur is at home.', bn: 'Zillur বাসায়।' },
        { de: 'zehn Stationen', en: 'ten stations', bn: 'দশটি স্টেশন' },
      ],
    },
    {
      kind: 'write',
      task: { en: 'Introduce yourself in four sentences: name, city, profession, goal.', bn: 'চার বাক্যে নিজের পরিচয় দিন: নাম, শহর, পেশা, লক্ষ্য।', de: 'Stellen Sie sich in vier Sätzen vor: Name, Stadt, Beruf, Ziel.' },
      model: 'Ich heiße Zillur. Ich wohne in Dortmund. Ich bin Entwickler von Beruf. Ich möchte als Systemadministrator arbeiten.',
      checklist: [
        { en: 'The verb is in position 2.', bn: 'verb দ্বিতীয় স্থানে আছে।', de: 'Das Verb steht auf Position 2.' },
        { en: 'No article before the job.', bn: 'পেশার আগে article নেই।', de: 'Kein Artikel vor dem Beruf.' },
      ],
    },
  ],
};

export const episode2: Episode = {
  id: 'l1-e2',
  title: 'Wer macht was?',
  art: 'office',
  summary: {
    en: 'At the fair, Zillur looks at sectors and employers who need IT help.',
    bn: 'মেলায় Zillur দেখে কোন কোন খাত ও নিয়োগকর্তার IT সাহায্য দরকার।',
    de: 'Auf der Messe lernt Zillur Branchen und Arbeitgeber kennen.',
  },
  book: book('activities, employers and sectors', 'কাজ, নিয়োগকর্তা ও খাত বিষয়ক', 'Tätigkeiten, Arbeitgebern und Branchen'),
  steps: [
    {
      kind: 'scene',
      art: 'office',
      text: {
        en: 'At the information stand, Frau Weber from the employment agency knows every employer at the fair. Zillur wants to know: who needs IT help?',
        bn: 'তথ্য কেন্দ্রে আছেন কর্মসংস্থান অফিসের Frau Weber, মেলার সব নিয়োগকর্তাকে তিনি চেনেন। Zillur জানতে চায়: কার IT সাহায্য দরকার?',
        de: 'Am Infostand kennt Frau Weber von der Arbeitsagentur alle Arbeitgeber der Messe. Zillur möchte wissen: Wer braucht IT-Hilfe?',
      },
      line: { who: 'Frau Weber', de: 'Guten Tag! Was kann ich für Sie tun?', en: 'Hello! What can I do for you?', bn: 'শুভ দিন! আপনার জন্য কী করতে পারি?' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Zillur', de: 'Guten Tag. Welche Firmen sind heute hier?', en: 'Good day. Which companies are here today?', bn: 'শুভ দিন। আজ কোন কোন কোম্পানি এখানে এসেছে?' },
        { who: 'Frau Weber', de: 'Viele! Eine Klinik, ein Handwerksbetrieb, zwei Arztpraxen und die Stadtverwaltung.', en: 'Many! A clinic, a trade business, two medical practices and the city administration.', bn: 'অনেক! একটি ক্লিনিক, একটি কারিগরি প্রতিষ্ঠান, দুটি ডাক্তারের চেম্বার আর সিটি প্রশাসন।' },
        { who: 'Zillur', de: 'Brauchen alle einen Administrator?', en: 'Do they all need an administrator?', bn: 'সবারই কি অ্যাডমিনিস্ট্রেটর দরকার?' },
        { who: 'Frau Weber', de: 'Nicht alle. Aber alle brauchen Hilfe: Computer einrichten, Passwörter ändern, Daten sichern.', en: 'Not all. But all of them need help: setting up computers, changing passwords, backing up data.', bn: 'সবার না। তবে সবারই সাহায্য লাগে: কম্পিউটার সেট আপ, পাসওয়ার্ড বদলানো, ডেটা ব্যাকআপ।' },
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
        { de: 'Suchen Sie einen Administrator?', en: 'Are you looking for an administrator?', bn: 'আপনারা কি অ্যাডমিনিস্ট্রেটর খুঁজছেন?' },
        { de: 'Ich arbeite bei Siemens in der IT-Branche.', en: 'I work at Siemens in the IT sector.', bn: 'আমি Siemens-এ IT খাতে কাজ করি।' },
      ],
    },
    { kind: 'match', prompt: { en: 'Match the job with the activity.', bn: 'পেশার সাথে কাজ মেলান।', de: 'Ordnen Sie Beruf und Tätigkeit zu.' }, pairs: [['Die Erzieherin', 'betreut Kinder.'], ['Der Maler', 'streicht Wände.'], ['Die Friseurin', 'schneidet Haare.'], ['Der Zahnarzt', 'behandelt Zähne.'], ['Der Administrator', 'verwaltet Server.']] },
    { kind: 'choice', question: 'Ein Pfleger arbeitet ___.', options: ['im Handwerk', 'in der Pflege', 'im Handel'], answer: 1, why: { en: 'A "Pfleger" works in nursing care.', bn: '"Pfleger" নার্সিং সেবায় কাজ করেন।', de: 'Ein Pfleger arbeitet in der Pflege.' } },
    { kind: 'choice', question: '___ Branche arbeiten Sie?', options: ['In welcher', 'Bei welche', 'Wo'], answer: 0, why: { en: '"die Branche" → in welcher (Dativ).', bn: '"die Branche" → in welcher (Dativ)।', de: '„die Branche" → in welcher (Dativ).' } },
    { kind: 'build', prompt: { en: 'Build the question: "How big is your team?"', bn: 'প্রশ্নটি সাজান: "আপনার টিম কত বড়?"', de: 'Bauen Sie die Frage.' }, answer: ['Wie', 'groß', 'ist', 'Ihr', 'Team?'], extra: ['viel'] },
    {
      kind: 'roleplay',
      title: { en: 'Questions at the clinic stand', bn: 'ক্লিনিকের স্টলে প্রশ্ন', de: 'Fragen am Stand der Klinik' },
      turns: [
        { who: 'Frau Weber', de: 'Das ist der Stand der Klinik. Fragen Sie ruhig!', en: 'This is the clinic\'s stand. Go ahead and ask!', bn: 'এটা ক্লিনিকের স্টল। নিঃসংকোচে প্রশ্ন করুন!' },
        { who: 'Zillur', you: true, de: 'Suchen Sie einen Administrator?', en: 'Are you looking for an administrator?', bn: 'আপনারা কি একজন অ্যাডমিনিস্ট্রেটর খুঁজছেন?', extra: ['Sie'] },
        { who: 'Herr Brandt', de: 'Ja, ab September. Wir haben zweihundert Computer.', en: 'Yes, from September. We have two hundred computers.', bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। আমাদের দুইশ কম্পিউটার আছে।' },
        { who: 'Zillur', you: true, de: 'Wie viele Mitarbeiter hat die IT?', en: 'How many employees does IT have?', bn: 'IT বিভাগে কতজন কর্মী আছে?', extra: ['viel'] },
        { who: 'Herr Brandt', de: 'Drei Kollegen. Sie wären der vierte.', en: 'Three colleagues. You would be the fourth.', bn: 'তিনজন সহকর্মী। আপনি হবেন চতুর্থ জন।' },
        { who: 'Zillur', you: true, de: 'Wo ist der Arbeitsplatz?', en: 'Where is the workplace?', bn: 'কর্মস্থল কোথায়?', extra: ['Wer'] },
        { who: 'Herr Brandt', de: 'Hier in Dortmund, nur zehn Minuten vom Hauptbahnhof.', en: 'Here in Dortmund, only ten minutes from the main station.', bn: 'এখানেই Dortmund-এ, প্রধান স্টেশন থেকে মাত্র দশ মিনিট।' },
      ],
    },
    { kind: 'dictate', line: { who: 'Frau Weber', de: 'Die Firma sucht einen Administrator.', en: 'The company is looking for an administrator.', bn: 'কোম্পানিটি একজন অ্যাডমিনিস্ট্রেটর খুঁজছে।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'In welcher Branche arbeiten Sie?', en: 'Which sector do you work in?', bn: 'আপনি কোন খাতে কাজ করেন?' } },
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

export const episode3: Episode = {
  id: 'l1-e3',
  title: 'Ein Tag in der Kita',
  art: 'kita',
  summary: {
    en: 'Zillur helps Lena\'s daycare with its computers for one day.',
    bn: 'Zillur একদিনের জন্য Lena-র ডে-কেয়ারের কম্পিউটার ঠিক করতে যায়।',
    de: 'Zillur hilft einen Tag lang in Lenas Kita.',
  },
  book: book('separable verbs, modal verbs and word order', 'trennbare Verben, Modalverben ও বাক্যে শব্দক্রম বিষয়ক', 'trennbaren Verben, Modalverben und Satzstellung'),
  steps: [
    {
      kind: 'scene',
      art: 'kita',
      text: {
        en: 'A week later Lena calls: the daycare printer is broken, and nobody knows what to do. Zillur offers to help for one day. His first real IT job in Germany!',
        bn: 'এক সপ্তাহ পরে Lena ফোন করে: ডে-কেয়ারের প্রিন্টার নষ্ট, কেউ বুঝতে পারছে না কী করবে। Zillur একদিন সাহায্য করতে রাজি হয়। জার্মানিতে তার প্রথম আসল IT কাজ!',
        de: 'Eine Woche später ruft Lena an: Der Drucker in der Kita ist kaputt, und niemand weiß weiter. Zillur hilft einen Tag lang. Sein erster echter IT-Einsatz in Deutschland!',
      },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Erzähler', de: 'Zillur steht um 7 Uhr auf. Um 8 Uhr kommt er in der Kita an.', en: 'Zillur gets up at 7. At 8 he arrives at the daycare.', bn: 'Zillur ৭টায় ঘুম থেকে ওঠে। ৮টায় সে ডে-কেয়ারে পৌঁছায়।' },
        { who: 'Lena', de: 'Gut, dass du da bist! Der Drucker druckt nicht. Kannst du ihn neu einrichten?', en: 'Good that you are here! The printer does not print. Can you set it up again?', bn: 'তুমি এসেছ, ভালো হলো! প্রিন্টার প্রিন্ট করছে না। তুমি কি এটা আবার সেট আপ করতে পারবে?' },
        { who: 'Zillur', de: 'Klar. Ich muss zuerst das Netzwerk prüfen.', en: 'Sure. First I have to check the network.', bn: 'অবশ্যই। আগে আমাকে নেটওয়ার্ক পরীক্ষা করতে হবে।' },
        { who: 'Lena', de: 'Um 10 Uhr räumen die Kinder auf. Dann darfst du in den Gruppenraum.', en: 'At 10 the children tidy up. Then you may go into the group room.', bn: '১০টায় বাচ্চারা গোছায়। তারপর তুমি গ্রুপ রুমে যেতে পারবে।' },
        { who: 'Zillur', de: 'Fertig! Der Drucker läuft. Ich rufe dich an, wenn es noch Probleme gibt.', en: 'Done! The printer works. I will call you if there are still problems.', bn: 'হয়ে গেছে! প্রিন্টার চলছে। আর সমস্যা হলে আমি তোমাকে ফোন করব।' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Lena', de: 'Der Drucker druckt nicht.', en: 'The printer does not print.', bn: 'প্রিন্টার প্রিন্ট করছে না।' },
      options: ['Der Drucker druckt nicht.', 'Der Drucker ist nicht da.', 'Der Computer startet nicht.'],
      answer: 0,
    },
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
        { de: 'Ich muss das Netzwerk prüfen.', en: 'I must check the network.', bn: 'আমাকে নেটওয়ার্ক পরীক্ষা করতে হবে।' },
        { de: 'Darf ich hier anfangen?', en: 'May I start here?', bn: 'আমি কি এখানে শুরু করতে পারি?' },
        { de: 'Wir wollen, können, sollen, möchten …', en: 'want, can, should, would like', bn: 'চাই, পারি, উচিত, চাই (ভদ্রভাবে)' },
      ],
    },
    { kind: 'build', prompt: { en: 'Build: "The children tidy up at 10."', bn: 'সাজান: "বাচ্চারা ১০টায় গোছায়।"', de: 'Bauen Sie den Satz.' }, answer: ['Die', 'Kinder', 'räumen', 'um', '10', 'Uhr', 'auf.'] },
    { kind: 'build', prompt: { en: 'Build: "Can you set up the printer?"', bn: 'সাজান: "তুমি কি প্রিন্টার সেট আপ করতে পারবে?"', de: 'Bauen Sie die Frage.' }, answer: ['Kannst', 'du', 'den', 'Drucker', 'einrichten?'], extra: ['ein'] },
    { kind: 'build', answer: ['Ich', 'muss', 'zuerst', 'das', 'Netzwerk', 'prüfen.'], listen: { who: 'Zillur' } },
    {
      kind: 'roleplay',
      title: { en: 'Lena calls again', bn: 'Lena আবার ফোন করে', de: 'Lena ruft wieder an' },
      turns: [
        { who: 'Lena', de: 'Hallo Zillur! Jetzt funktioniert das WLAN nicht.', en: 'Hi Zillur! Now the Wi-Fi does not work.', bn: 'হ্যালো Zillur! এবার WLAN কাজ করছে না।' },
        { who: 'Zillur', you: true, de: 'Ich komme morgen um acht Uhr vorbei.', en: 'I will come by tomorrow at eight.', bn: 'আমি কাল আটটায় চলে আসব।', extra: ['an'] },
        { who: 'Lena', de: 'Super! Kannst du auch den Laptop von Frau Kaya ansehen?', en: 'Great! Can you also look at Frau Kaya\'s laptop?', bn: 'দারুণ! তুমি কি Frau Kaya-র ল্যাপটপটাও দেখতে পারবে?' },
        { who: 'Zillur', you: true, de: 'Klar, das kann ich machen.', en: 'Sure, I can do that.', bn: 'অবশ্যই, আমি সেটা করতে পারব।', extra: ['muss'] },
        { who: 'Lena', de: 'Danke! Bis morgen!', en: 'Thanks! See you tomorrow!', bn: 'ধন্যবাদ! কাল দেখা হবে!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Zillur', de: 'Ich rufe dich morgen an.', en: 'I will call you tomorrow.', bn: 'আমি কাল তোমাকে ফোন করব।' } },
    { kind: 'speak', line: { who: 'Lena', de: 'Kannst du den Drucker einrichten?', en: 'Can you set up the printer?', bn: 'তুমি কি প্রিন্টারটা সেট আপ করতে পারবে?' } },
    { kind: 'choice', question: 'Die Eltern ___ die Kinder um 16 Uhr ___.', options: ['abholen … –', 'holen … ab', 'holen ab … –'], answer: 1, why: { en: '"abholen" splits: holen … ab.', bn: '"abholen" আলাদা হয়: holen … ab।', de: '„abholen" ist trennbar: holen … ab.' } },
    { kind: 'choice', question: 'Zillur ___ heute lange arbeiten.', options: ['musst', 'muss', 'müssen'], answer: 1, why: { en: 'er muss: no ending.', bn: 'er muss: কোনো ending নেই।', de: 'er muss: ohne Endung.' } },
    {
      kind: 'rule',
      title: { en: 'Polite requests sound soft', bn: 'ভদ্র অনুরোধের সুর নরম', de: 'Höfliche Intonation' },
      text: {
        en: 'Use "Könntest du …" or "bitte" and let your voice rise gently at the end.',
        bn: '"Könntest du …" বা "bitte" ব্যবহার করুন, আর শেষে কণ্ঠ হালকা উপরে তুলুন।',
        de: 'Mit „Könntest du …" und „bitte"; die Stimme geht am Ende leicht nach oben.',
      },
      examples: [{ de: 'Könntest du mir bitte helfen?', en: 'Could you please help me?', bn: 'তুমি কি আমাকে একটু সাহায্য করতে পারবে?' }],
    },
    {
      kind: 'write',
      task: { en: 'Write three sentences about your morning with at least one separable and one modal verb.', bn: 'আপনার সকাল নিয়ে তিনটি বাক্য লিখুন, অন্তত একটি trennbares Verb ও একটি Modalverb সহ।', de: 'Schreiben Sie drei Sätze über Ihren Morgen mit einem trennbaren Verb und einem Modalverb.' },
      model: 'Ich stehe um 7 Uhr auf. Dann räume ich die Küche auf. Um 9 Uhr muss ich im Kurs sein.',
      checklist: [
        { en: 'The prefix is at the end.', bn: 'prefix বাক্যের শেষে আছে।', de: 'Das Präfix steht am Ende.' },
        { en: 'The infinitive is at the end after the modal verb.', bn: 'Modalverb থাকলে infinitive শেষে আছে।', de: 'Der Infinitiv steht am Ende.' },
      ],
    },
  ],
};
