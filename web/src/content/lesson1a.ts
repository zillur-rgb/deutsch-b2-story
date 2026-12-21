import type { Episode } from './types';

const book = (topic: string, topicBn: string, topicDe: string) => ({
  en: `In your book (Lektion 1: Kursbuch p. 11–20, Arbeitsbuch p. 215–222), now do the exercises on ${topic}.`,
  bn: `এবার বইয়ে (Lektion 1: Kursbuch পৃ. ১১–২০, Arbeitsbuch পৃ. ২১৫–২২২) ${topicBn} অনুশীলনগুলো করুন।`,
  de: `Machen Sie jetzt im Buch (Lektion 1: Kursbuch S. 11–20, Arbeitsbuch S. 215–222) die Übungen zu ${topicDe}.`,
});

export const episode1: Episode = {
  id: 'l1-e1',
  title: 'Hallo, ich bin Zillur',
  summary: {
    en: 'Zillur meets Lena at a job fair and introduces himself.',
    bn: 'চাকরি মেলায় Zillur-এর সাথে Lena-র দেখা হয় এবং সে নিজের পরিচয় দেয়।',
    de: 'Zillur trifft Lena auf einer Jobmesse und stellt sich vor.',
  },
  book: book('jobs and introducing yourself', 'পেশা ও নিজের পরিচয় বিষয়ক', 'Berufen und Vorstellung'),
  steps: [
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
    { kind: 'words', ids: ['beruf', 'stelle', 'systemadministrator', 'erzieherin', 'berufserfahrung'] },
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
    { kind: 'build', prompt: { en: 'Build the sentence: "Now I am looking for a job."', bn: 'বাক্যটি সাজান: "এখন আমি একটি চাকরি খুঁজছি।"', de: 'Bauen Sie den Satz.' }, answer: ['Jetzt', 'suche', 'ich', 'eine', 'Stelle.'] },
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
  summary: {
    en: 'At the fair, Zillur looks at sectors and employers who need IT help.',
    bn: 'মেলায় Zillur দেখে কোন কোন খাত ও নিয়োগকর্তার IT সাহায্য দরকার।',
    de: 'Auf der Messe lernt Zillur Branchen und Arbeitgeber kennen.',
  },
  book: book('activities, employers and sectors', 'কাজ, নিয়োগকর্তা ও খাত বিষয়ক', 'Tätigkeiten, Arbeitgebern und Branchen'),
  steps: [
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
    { kind: 'build', prompt: { en: 'Build the question: "How big is your team?"', bn: 'প্রশ্নটি সাজান: "আপনার টিম কত বড়?"', de: 'Bauen Sie die Frage.' }, answer: ['Wie', 'groß', 'ist', 'Ihr', 'Team?'] },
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
  summary: {
    en: 'Zillur helps Lena\'s daycare with its computers for one day.',
    bn: 'Zillur একদিনের জন্য Lena-র ডে-কেয়ারের কম্পিউটার ঠিক করতে যায়।',
    de: 'Zillur hilft einen Tag lang in Lenas Kita.',
  },
  book: book('separable verbs, modal verbs and word order', 'trennbare Verben, Modalverben ও বাক্যে শব্দক্রম বিষয়ক', 'trennbaren Verben, Modalverben und Satzstellung'),
  steps: [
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
    { kind: 'words', ids: ['anrufen', 'anfangen', 'aufraeumen', 'einrichten', 'abholen'] },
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
    { kind: 'build', prompt: { en: 'Build: "Can you set up the printer?"', bn: 'সাজান: "তুমি কি প্রিন্টার সেট আপ করতে পারবে?"', de: 'Bauen Sie die Frage.' }, answer: ['Kannst', 'du', 'den', 'Drucker', 'einrichten?'] },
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
