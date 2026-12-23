import type { Episode, Lesson, Sentence, Text3 } from '../types';
import { MORE } from './more';
import { fillDeep, ME, type Persona } from './persona';

/** Book pages of Lektion 4 (Kursbuch p. 43–52, Arbeitsbuch p. 245–253). */
const book = (topic: string, topicBn: string, topicDe: string): Text3 => ({
  en: `In your book (Lektion 4: Kursbuch p. 43–52, Arbeitsbuch p. 245–253), now do the exercises on ${topic}.`,
  bn: `এবার বইয়ে (Lektion 4: Kursbuch পৃ. ৪৩–৫২, Arbeitsbuch পৃ. ২৪৫–২৫৩) ${topicBn} অনুশীলনগুলো করুন।`,
  de: `Machen Sie jetzt im Buch (Lektion 4: Kursbuch S. 43–52, Arbeitsbuch S. 245–253) die Übungen zu ${topicDe}.`,
});

const s = (de: string, en: string, bn: string): Sentence => ({ de, en, bn });
const BRANDT = 'Herr Brandt';
const JONAS = 'Jonas';

export function ownLesson4(p: Persona): Lesson {
  const k = p.pack;
  const m = MORE[k.id];
  const emp = k.employer;

  const e1: Episode = {
    id: 'l4-e1',
    title: 'Die Stellenanzeige',
    art: 'home',
    summary: s('{name} findet eine passende Anzeige und ruft an.', '{name} finds a matching job ad and calls the employer.', '{name} একটি মানানসই চাকরির বিজ্ঞাপন পায় আর ফোন করে।'),
    book: book('enquiring about a job ad and verbs with prepositions', 'চাকরির বিজ্ঞাপন নিয়ে খোঁজ নেওয়া ও Präposition-সহ verb', 'Nachfragen zum Stellenangebot und Verben mit Präpositionen'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: {
          de: `Samstag, Zeitung und Kaffee. Plötzlich ruft {name}: „Das ist meine Stelle!" ${emp.de} sucht ab sofort {einen} (m/w/d) in Vollzeit. Ansprechpartner: Herr Brandt – den kennt {name} von der Jobmesse!`,
          en: `Saturday, newspaper and coffee. Suddenly {name} calls out: "That is my job!" ${emp.en} is looking for {einen} (m/f/d), full-time, from now. Contact: Herr Brandt – {name} knows him from the job fair!`,
          bn: `শনিবার, পত্রিকা আর কফি। হঠাৎ {name} বলে ওঠে: "এটাই আমার চাকরি!" ${emp.bn} এখন থেকেই পূর্ণকালীন {einen} খুঁজছে। যোগাযোগ: Herr Brandt – চাকরি মেলা থেকে {name} তাঁকে চেনে!`,
        },
      },
      {
        kind: 'story',
        lines: [
          {
            who: 'Erzähler',
            de: `Wir bieten: eine unbefristete Stelle, Bezahlung nach Tarif und 30 Urlaubstage. Sie bringen mit: eine abgeschlossene Ausbildung, Berufserfahrung, gute Deutschkenntnisse, Zuverlässigkeit und Teamfähigkeit.`,
            en: 'We offer: a permanent job, pay according to the collective agreement and 30 days of holiday. You bring: completed training, work experience, good German, reliability and team spirit.',
            bn: 'আমরা দিই: একটি স্থায়ী চাকরি, ট্যারিফ অনুযায়ী বেতন আর ৩০ দিনের ছুটি। আপনার থাকতে হবে: সম্পূর্ণ প্রশিক্ষণ, কাজের অভিজ্ঞতা, ভালো জার্মান, নির্ভরযোগ্যতা আর টিমে কাজের দক্ষতা।',
          },
          { who: BRANDT, de: 'Brandt, guten Tag!', en: 'Brandt speaking, hello!', bn: 'Brandt বলছি, শুভ দিন!' },
          {
            who: ME,
            de: 'Guten Tag, Herr Brandt. Hier ist {first} {last}. Ich interessiere mich für die Stelle als {job}. Kann ich Ihnen dazu ein paar Fragen stellen?',
            en: 'Hello, Herr Brandt. This is {first} {last}. I am interested in the job as {job}. Can I ask you a few questions about it?',
            bn: 'শুভ দিন, Herr Brandt। আমি {first} {last}। {job} পদটিতে আমি আগ্রহী। এ নিয়ে কি কয়েকটি প্রশ্ন করতে পারি?',
          },
          { who: BRANDT, de: 'Ach, wir kennen uns doch von der Messe! Natürlich, fragen Sie.', en: 'Oh, we know each other from the fair! Of course, go ahead.', bn: 'আরে, মেলায় তো আমাদের পরিচয় হয়েছিল! অবশ্যই, জিজ্ঞেস করুন।' },
          { who: ME, de: 'Ich beziehe mich auf Ihre Anzeige vom Samstag. Ist die Stelle noch frei?', en: 'I am referring to your ad from Saturday. Is the job still available?', bn: 'আমি শনিবারের আপনার বিজ্ঞাপনের কথা বলছি। পদটি কি এখনও খালি আছে?' },
          { who: BRANDT, de: 'Ja, die ist noch frei. Wir sind ein mittelständisches Unternehmen mit zwanzig festen Mitarbeitern.', en: 'Yes, it is still free. We are a medium-sized company with twenty permanent employees.', bn: 'হ্যাঁ, এখনও খালি। আমরা বিশজন স্থায়ী কর্মীর একটি মাঝারি প্রতিষ্ঠান।' },
          { who: ME, de: 'Erwarten Sie eine offizielle berufliche Anerkennung?', en: 'Do you expect official professional recognition?', bn: 'আপনারা কি আনুষ্ঠানিক পেশাগত স্বীকৃতি চান?' },
          {
            who: BRANDT,
            de: 'Nicht unbedingt. Schicken Sie Ihre Bewerbung bitte an unsere Personalabteilung. Wir freuen uns auf Ihre Unterlagen!',
            en: 'Not necessarily. Please send your application to our HR department. We look forward to your documents!',
            bn: 'অবশ্যই নয়। আপনার আবেদন আমাদের মানবসম্পদ বিভাগে পাঠান। আপনার কাগজপত্রের অপেক্ষায় রইলাম!',
          },
          { who: ME, de: 'Vielen Dank für die Informationen. Ich bewerbe mich gern um die Stelle.', en: 'Thank you very much for the information. I will gladly apply for the job.', bn: 'তথ্যের জন্য অনেক ধন্যবাদ। আমি সানন্দে পদটির জন্য আবেদন করব।' },
        ],
      },
      {
        kind: 'listen',
        line: { who: ME, de: 'Ich beziehe mich auf Ihre Anzeige vom Samstag.', en: 'I am referring to your ad from Saturday.', bn: 'আমি শনিবারের আপনার বিজ্ঞাপনের কথা বলছি।' },
        options: ['Ich beziehe mich auf Ihre Anzeige vom Samstag.', 'Ich bewerbe mich auf Ihre Anzeige vom Sonntag.', 'Ich beziehe mich auf Ihre Anzeige von gestern.'],
        answer: 0,
      },
      { kind: 'words', ids: ['stellenanzeige', 'anforderung', 'sich-bewerben', 'sich-wenden', 'sich-beziehen'] },
      {
        kind: 'rule',
        title: { en: 'Verbs with prepositions', bn: 'Präposition-সহ verb', de: 'Verben mit Präpositionen' },
        text: {
          en: 'Many verbs always come with the same preposition, and the preposition decides the case. Learn them as a pair with an example. Accusative: sich interessieren für, sich bewerben um, sich beziehen auf, sich kümmern um, sich freuen auf, danken für, sich wenden an. Dative: sich erkundigen nach, sich beschäftigen mit, erzählen von, teilnehmen an.',
          bn: 'অনেক verb সবসময় একই Präposition-এর সাথে আসে, আর Präposition-ই কারক (Kasus) ঠিক করে। উদাহরণসহ জোড়া হিসেবে শিখুন। Akkusativ: sich interessieren für, sich bewerben um, sich beziehen auf, sich kümmern um, sich freuen auf, danken für, sich wenden an। Dativ: sich erkundigen nach, sich beschäftigen mit, erzählen von, teilnehmen an।',
          de: 'Viele Verben haben eine feste Präposition mit festem Kasus. Lernen Sie sie mit einem Beispielsatz.',
        },
        examples: [
          s('Ich interessiere mich für die Stelle.', 'I am interested in the job.', 'আমি পদটিতে আগ্রহী।'),
          s('Ich erkundige mich nach dem Gehalt.', 'I ask about the salary.', 'আমি বেতন সম্পর্কে জানতে চাই।'),
          s('Wir freuen uns auf Ihre Bewerbung.', 'We look forward to your application.', 'আপনার আবেদনের অপেক্ষায় রইলাম।'),
        ],
      },
      {
        kind: 'match',
        prompt: { en: 'Which preposition goes with the verb?', bn: 'কোন verb-এর সাথে কোন Präposition?', de: 'Welche Präposition passt?' },
        pairs: [
          ['sich interessieren', 'für'],
          ['sich erkundigen', 'nach'],
          ['sich beziehen', 'auf'],
          ['sich wenden', 'an'],
          ['sich bewerben', 'um'],
        ],
      },
      { kind: 'choice', question: 'Wenden Sie sich bitte ___ Herrn Brandt.', options: ['an', 'auf', 'für'], answer: 0, why: { en: 'sich wenden an + accusative.', bn: 'sich wenden an + Akkusativ।', de: 'sich wenden an + Akkusativ.' } },
      { kind: 'choice', question: 'Ich danke Ihnen ___ die Informationen.', options: ['für', 'um', 'mit'], answer: 0, why: { en: 'danken für + accusative.', bn: 'danken für + Akkusativ।', de: 'danken für + Akkusativ.' } },
      { kind: 'choice', question: 'Ich habe mich ___ der freien Stelle erkundigt.', options: ['nach', 'für', 'auf'], answer: 0, why: { en: 'sich erkundigen nach + dative.', bn: 'sich erkundigen nach + Dativ।', de: 'sich erkundigen nach + Dativ.' } },
      { kind: 'choice', question: 'Wir freuen uns ___ Ihre Bewerbung.', options: ['auf', 'über', 'an'], answer: 0, why: { en: 'Something still to come: sich freuen auf.', bn: 'যা এখনও আসেনি: sich freuen auf।', de: 'Etwas Zukünftiges: sich freuen auf.' } },
      {
        kind: 'build',
        prompt: { en: 'Build: "I am applying for the job as {job}."', bn: 'সাজান: "আমি {job} পদের জন্য আবেদন করছি।"', de: 'Bauen Sie den Satz.' },
        answer: ['Ich', 'bewerbe', 'mich', 'um', 'die', 'Stelle', 'als', '{job}.'],
        extra: ['für'],
      },
      {
        kind: 'tip',
        title: { en: 'Phrases for the phone call', bn: 'ফোনে কথা বলার বাক্য', de: 'Sprachbausteine fürs Telefon' },
        text: {
          en: 'Before you call: read the ad and write down your questions. Learn these four sentences – they work for every job.',
          bn: 'ফোন করার আগে: বিজ্ঞাপনটি পড়ে প্রশ্নগুলো লিখে রাখুন। এই চারটি বাক্য শিখুন – যেকোনো চাকরিতে কাজে লাগে।',
          de: 'Vor dem Anruf: Anzeige lesen und Fragen notieren. Diese vier Sätze passen immer.',
        },
        memorize: [
          { label: { en: 'Start', bn: 'শুরু', de: 'Anfang' }, who: ME, ...s('Ich interessiere mich für die Stelle als {job}.', 'I am interested in the job as {job}.', '{job} পদটিতে আমি আগ্রহী।') },
          { label: { en: 'Ask', bn: 'প্রশ্ন', de: 'Frage' }, who: ME, ...s('Kann ich Ihnen dazu ein paar Fragen stellen?', 'Can I ask you a few questions about it?', 'এ নিয়ে কি কয়েকটি প্রশ্ন করতে পারি?') },
          { label: { en: 'Free?', bn: 'খালি?', de: 'Noch frei?' }, who: ME, ...s('Ist die Stelle noch frei?', 'Is the job still available?', 'পদটি কি এখনও খালি আছে?') },
          { label: { en: 'Thanks', bn: 'ধন্যবাদ', de: 'Dank' }, who: ME, ...s('Vielen Dank für die Informationen.', 'Thank you very much for the information.', 'তথ্যের জন্য অনেক ধন্যবাদ।') },
        ],
      },
      {
        kind: 'roleplay',
        title: { en: 'Your questions on the phone', bn: 'ফোনে আপনার প্রশ্ন', de: 'Ihre Fragen am Telefon' },
        turns: [
          { who: BRANDT, de: 'Haben Sie noch eine Frage?', en: 'Do you have another question?', bn: 'আপনার কি আর কোনো প্রশ্ন আছে?' },
          { who: ME, you: true, de: 'Könnten Sie mir sagen, wie groß das Team ist?', en: 'Could you tell me how big the team is?', bn: 'আপনি কি বলতে পারবেন টিমটি কত বড়?', extra: ['ist'] },
          { who: BRANDT, de: 'Sie wären mit fünf Kolleginnen und Kollegen zusammen.', en: 'You would be with five colleagues.', bn: 'আপনি পাঁচজন সহকর্মীর সাথে কাজ করবেন।' },
          { who: ME, you: true, de: 'An wen soll ich meine Bewerbung schicken?', en: 'Who should I send my application to?', bn: 'আমার আবেদন কাকে পাঠাব?', extra: ['wem'] },
          { who: BRANDT, de: 'An die Personalabteilung, per E-Mail. Wir freuen uns auf Ihre Bewerbung!', en: 'To the HR department, by email. We look forward to your application!', bn: 'মানবসম্পদ বিভাগে, ইমেইলে। আপনার আবেদনের অপেক্ষায় রইলাম!' },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Ich interessiere mich für die Stelle.', en: 'I am interested in the job.', bn: 'আমি পদটিতে আগ্রহী।' } },
      { kind: 'speak', line: { who: ME, de: 'Kann ich Ihnen dazu ein paar Fragen stellen?', en: 'Can I ask you a few questions about it?', bn: 'এ নিয়ে কি কয়েকটি প্রশ্ন করতে পারি?' } },
    ],
  };

  const cover: { label: Text3; line: Sentence }[] = [
    {
      label: { en: 'Introduction', bn: 'ভূমিকা', de: 'Einleitung' },
      line: s(
        'Ihre Stellenanzeige hat mich sofort angesprochen. Hiermit möchte ich mich um die Stelle als {job} bewerben.',
        'Your job ad appealed to me at once. I would hereby like to apply for the job as {job}.',
        'আপনার চাকরির বিজ্ঞাপনটি সাথে সাথেই আমার ভালো লেগেছে। এর মাধ্যমে আমি {job} পদের জন্য আবেদন করতে চাই।',
      ),
    },
    { label: { en: 'Experience', bn: 'অভিজ্ঞতা', de: 'Berufserfahrung' }, line: p.workPerfekt },
    {
      label: { en: 'Strengths', bn: 'শক্তি', de: 'Stärken' },
      line: s(
        'Meine Kollegen schätzen mich für meine zuverlässige Arbeitsweise und meine Freundlichkeit.',
        'My colleagues value me for my reliable way of working and my friendliness.',
        'আমার সহকর্মীরা আমার নির্ভরযোগ্য কাজের ধরন আর বন্ধুসুলভ আচরণের জন্য আমাকে পছন্দ করেন।',
      ),
    },
    {
      label: { en: 'Why you', bn: 'কেন এই প্রতিষ্ঠান', de: 'Warum Sie' },
      line: s(
        'Besonders attraktiv an Ihrem Stellenangebot ist für mich die Arbeit in einem festen Team.',
        'What I find especially attractive about your job offer is working in a steady team.',
        'আপনার চাকরির প্রস্তাবে আমার কাছে সবচেয়ে আকর্ষণীয় হলো একটি স্থায়ী টিমে কাজ করা।',
      ),
    },
    {
      label: { en: 'Closing', bn: 'সমাপ্তি', de: 'Schluss' },
      line: s(
        'Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr.',
        'I would be very pleased to be invited to a personal interview.',
        'একটি ব্যক্তিগত সাক্ষাৎকারের আমন্ত্রণ পেলে আমি খুব খুশি হব।',
      ),
    },
  ];

  const e2: Episode = {
    id: 'l4-e2',
    title: 'Lebenslauf und Anschreiben',
    art: 'cafe',
    summary: s('Mit Lenas Hilfe schreibt {name} Lebenslauf und Anschreiben.', 'With Lena’s help, {name} writes a CV and a cover letter.', 'Lena-র সাহায্যে {name} CV আর আবেদনপত্র লেখে।'),
    book: book('the CV and the cover letter', 'CV ও আবেদনপত্র বিষয়ক', 'Lebenslauf und Bewerbungsschreiben'),
    steps: [
      {
        kind: 'scene',
        art: 'cafe',
        text: {
          en: 'Sunday in the café. Lena has applied for jobs many times and brings her laptop. "A German CV has fixed parts," she says. "And the cover letter too."',
          bn: 'রবিবার, ক্যাফেতে। Lena অনেকবার চাকরির আবেদন করেছে, ল্যাপটপ নিয়ে এসেছে। "জার্মান CV-র নির্দিষ্ট কিছু অংশ থাকে," সে বলে। "আবেদনপত্রেরও।"',
          de: 'Sonntag im Café. Lena hat sich schon oft beworben und bringt ihren Laptop mit. „Ein deutscher Lebenslauf hat feste Teile", sagt sie. „Und das Anschreiben auch."',
        },
      },
      {
        kind: 'story',
        lines: [
          { who: 'Lena', de: 'Oben stehen deine persönlichen Daten: Name, Adresse, Telefon, E-Mail.', en: 'At the top are your personal details: name, address, phone, email.', bn: 'ওপরে থাকে তোমার ব্যক্তিগত তথ্য: নাম, ঠিকানা, ফোন, ইমেইল।' },
          { who: ME, de: 'Und danach die beruflichen Stationen?', en: 'And after that the career stages?', bn: 'আর তারপর কাজের ধাপগুলো?' },
          { who: 'Lena', de: 'Genau. Die aktuellste Stelle kommt zuerst. Dann Weiterbildung, Schulbildung und besondere Kenntnisse.', en: 'Exactly. The latest job comes first. Then further training, school and special skills.', bn: 'ঠিক তাই। সবচেয়ে সাম্প্রতিক চাকরি আগে। তারপর উচ্চতর প্রশিক্ষণ, স্কুল আর বিশেষ দক্ষতা।' },
          { who: ME, de: 'Muss ich die Namen meiner früheren Chefs angeben?', en: 'Do I have to give the names of my former bosses?', bn: 'আমার আগের বসদের নাম কি দিতে হবে?' },
          { who: 'Lena', de: 'Nein! Und der Lebenslauf sollte nicht länger als zwei Seiten sein.', en: 'No! And the CV should not be longer than two pages.', bn: 'না! আর CV দুই পৃষ্ঠার বেশি হওয়া উচিত নয়।' },
        ],
      },
      {
        kind: 'listen',
        line: { who: 'Lena', de: 'Die aktuellste Stelle kommt zuerst.', en: 'The latest job comes first.', bn: 'সবচেয়ে সাম্প্রতিক চাকরি আগে।' },
        options: ['Die aktuellste Stelle kommt zuerst.', 'Die erste Stelle kommt zuerst.', 'Die aktuelle Adresse kommt zuerst.'],
        answer: 0,
      },
      { kind: 'words', ids: ['lebenslauf', 'anschreiben', 'ehrenamt'] },
      {
        kind: 'match',
        prompt: { en: 'Which CV part is it?', bn: 'CV-র কোন অংশ?', de: 'Welcher Teil des Lebenslaufs?' },
        pairs: [
          ['Persönliche Daten', 'Name, Geburtsort, Adresse'],
          ['Berufliche Stationen', 'Wo ich gearbeitet habe'],
          ['Weiterbildung', 'Kurse nach der Ausbildung'],
          ['Besondere Kenntnisse', 'Sprachen, Führerschein'],
          ['Ehrenamt', 'Freiwillige Arbeit im Verein'],
        ],
      },
      { kind: 'choice', question: 'Im Lebenslauf nennt man die Namen der früheren Chefs.', options: ['richtig', 'falsch'], answer: 1, why: { en: 'Former bosses’ names do not belong in a CV.', bn: 'আগের বসদের নাম CV-তে থাকে না।', de: 'Die Namen früherer Chefs gehören nicht hinein.' } },
      { kind: 'choice', question: 'Sprachkenntnisse und den Führerschein schreibt man unter …', options: ['Besondere Kenntnisse', 'Schulbildung', 'Persönliche Daten'], answer: 0, why: { en: 'Skills for the job go under special skills.', bn: 'কাজের দক্ষতা বিশেষ দক্ষতায় যায়।', de: 'Unter „Besondere Kenntnisse".' } },
      {
        kind: 'rule',
        title: { en: 'The parts of a cover letter', bn: 'আবেদনপত্রের অংশগুলো', de: 'Aufbau des Anschreibens' },
        text: {
          en: 'Date → subject line (which job, where you saw the ad) → greeting (Sehr geehrte Frau …, / Sehr geehrter Herr …,) → introduction → experience → strengths and why this company → closing sentence → Mit freundlichen Grüßen and your name.',
          bn: 'তারিখ → বিষয় (কোন পদ, কোথায় বিজ্ঞাপন দেখেছেন) → সম্বোধন (Sehr geehrte Frau …, / Sehr geehrter Herr …,) → ভূমিকা → অভিজ্ঞতা → শক্তি আর কেন এই প্রতিষ্ঠান → সমাপ্তি বাক্য → Mit freundlichen Grüßen আর আপনার নাম।',
          de: 'Datum → Betreff → Anrede → Einleitung → Berufserfahrung → Stärken und Motivation → Schlusssatz → Gruß und Unterschrift.',
        },
        examples: [
          s('Sehr geehrter Herr Brandt,', 'Dear Herr Brandt,', 'শ্রদ্ধেয় Herr Brandt,'),
          s('Für Fragen stehe ich gerne zur Verfügung.', 'I am happy to answer any questions.', 'যেকোনো প্রশ্নের জন্য আমি প্রস্তুত।'),
          s('Mit freundlichen Grüßen', 'Kind regards', 'শুভেচ্ছান্তে'),
        ],
      },
      {
        kind: 'match',
        prompt: { en: 'Which part of the letter is it?', bn: 'চিঠির কোন অংশ?', de: 'Welcher Teil ist das?' },
        pairs: [
          ['Sehr geehrter Herr Brandt,', 'Anrede'],
          ['Ihre Anzeige hat mich sofort angesprochen.', 'Einleitung'],
          ['Ich freue mich auf ein Gespräch.', 'Schlusssatz'],
          ['Mit freundlichen Grüßen', 'Gruß'],
        ],
      },
      {
        kind: 'tip',
        title: { en: 'Your own cover letter', bn: 'আপনার নিজের আবেদনপত্র', de: 'Ihr eigenes Anschreiben' },
        text: {
          en: 'Five sentences, one for each part. Learn them – you can use them in every application.',
          bn: 'পাঁচটি বাক্য, প্রতিটি অংশের জন্য একটি। শিখে নিন – প্রতিটি আবেদনে ব্যবহার করতে পারবেন।',
          de: 'Fünf Sätze, einer pro Teil. Sie passen in jede Bewerbung.',
        },
        memorize: cover.map((c) => ({ label: c.label, who: ME, ...c.line })),
      },
      {
        kind: 'build',
        prompt: { en: 'Build: "I am happy to answer any questions."', bn: 'সাজান: "যেকোনো প্রশ্নের জন্য আমি প্রস্তুত।"', de: 'Bauen Sie den Schlusssatz.' },
        answer: ['Für', 'Fragen', 'stehe', 'ich', 'gerne', 'zur', 'Verfügung.'],
        extra: ['zu'],
      },
      { kind: 'dictate', line: { who: ME, de: 'Hiermit bewerbe ich mich um die Stelle.', en: 'I hereby apply for the job.', bn: 'এর মাধ্যমে আমি পদটির জন্য আবেদন করছি।' } },
      {
        kind: 'write',
        task: {
          en: 'Write your cover letter to Herr Brandt: greeting, introduction, experience, strengths, closing, regards.',
          bn: 'Herr Brandt-কে আপনার আবেদনপত্র লিখুন: সম্বোধন, ভূমিকা, অভিজ্ঞতা, শক্তি, সমাপ্তি, শুভেচ্ছা।',
          de: 'Schreiben Sie Ihr Anschreiben an Herrn Brandt.',
        },
        model: ['Sehr geehrter Herr Brandt,', ...cover.map((c) => c.line.de), 'Mit freundlichen Grüßen {first} {last}'].join(' '),
        checklist: [
          { en: 'Greeting with comma, then a small letter.', bn: 'সম্বোধনের পর কমা, তারপর ছোট হাতের অক্ষর।', de: 'Anrede mit Komma, danach klein weiter.' },
          { en: 'All five parts are there.', bn: 'পাঁচটি অংশই আছে।', de: 'Alle fünf Teile sind da.' },
        ],
      },
    ],
  };

  const e3: Episode = {
    id: 'l4-e3',
    title: 'Das Vorstellungsgespräch',
    art: 'office',
    summary: s('{name} hat ein Vorstellungsgespräch bei Herrn Brandt.', '{name} has a job interview with Herr Brandt.', 'Herr Brandt-এর সাথে {name}-এর চাকরির ইন্টারভিউ।'),
    book: book('the job interview and wenn/als', 'চাকরির ইন্টারভিউ ও wenn/als', 'Vorstellungsgespräch und wenn/als'),
    steps: [
      {
        kind: 'scene',
        art: 'office',
        text: {
          en: 'A week later: the invitation! {name} arrives ten minutes early. Herr Brandt shakes hands. First comes small talk – the employer always starts.',
          bn: 'এক সপ্তাহ পরে: আমন্ত্রণ! {name} দশ মিনিট আগে পৌঁছায়। Herr Brandt হাত মেলান। প্রথমে হালকা কথাবার্তা – সবসময় নিয়োগকর্তাই শুরু করেন।',
          de: 'Eine Woche später: die Einladung! {name} ist zehn Minuten zu früh da. Herr Brandt gibt die Hand. Zuerst kommt Smalltalk – den beginnt immer der Arbeitgeber.',
        },
        line: { who: BRANDT, de: 'Schön, dass Sie da sind! Haben Sie uns ohne Probleme gefunden?', en: 'Nice that you are here! Did you find us without problems?', bn: 'আপনি এসেছেন, ভালো লাগল! আমাদের খুঁজে পেতে কোনো অসুবিধা হয়নি তো?' },
      },
      {
        kind: 'story',
        lines: [
          { who: ME, de: 'Ja, das war kein Problem. Die Anfahrt ist ja sehr gut.', en: 'Yes, that was no problem. It is very easy to get here.', bn: 'হ্যাঁ, কোনো অসুবিধা হয়নি। আসা-যাওয়া তো খুব সহজ।' },
          { who: BRANDT, de: 'Möchten Sie etwas trinken, ein Wasser oder einen Kaffee?', en: 'Would you like something to drink, water or a coffee?', bn: 'কিছু খাবেন, পানি নাকি কফি?' },
          { who: ME, de: 'Ein Wasser, bitte. Danke schön.', en: 'Water, please. Thank you.', bn: 'পানি, প্লিজ। ধন্যবাদ।' },
          { who: BRANDT, de: 'Dann erzählen Sie doch ein bisschen über sich.', en: 'Then tell me a little about yourself.', bn: 'তাহলে নিজের সম্পর্কে একটু বলুন।' },
          { who: ME, ...p.workPerfekt },
          { who: BRANDT, de: 'Was war für Sie eine schwierige Situation, und wie haben Sie sie gemeistert?', en: 'What was a difficult situation for you, and how did you master it?', bn: 'আপনার জন্য কঠিন পরিস্থিতি কী ছিল, আর কীভাবে তা সামলেছেন?' },
          {
            who: ME,
            de: 'Als ich nach Deutschland gekommen bin, war vieles schwierig. Aber immer wenn ich ein Wort nicht kannte, habe ich Kollegen gefragt.',
            en: 'When I came to Germany, a lot was difficult. But whenever I did not know a word, I asked colleagues.',
            bn: 'যখন আমি জার্মানিতে এসেছিলাম, অনেক কিছুই কঠিন ছিল। কিন্তু যখনই কোনো শব্দ জানতাম না, সহকর্মীদের জিজ্ঞেস করতাম।',
          },
          { who: BRANDT, de: 'Wie sind Ihre Gehaltsvorstellungen?', en: 'What are your salary expectations?', bn: 'আপনার প্রত্যাশিত বেতন কত?' },
          { who: ME, de: 'Ich orientiere mich am Tarifvertrag.', en: 'I am guided by the collective agreement.', bn: 'আমি ট্যারিফ চুক্তি অনুযায়ী চাই।' },
          { who: BRANDT, de: 'Und wann könnten Sie bei uns anfangen?', en: 'And when could you start with us?', bn: 'আর আমাদের এখানে কবে শুরু করতে পারবেন?' },
          { who: ME, de: 'Ab dem ersten Juli. Darf ich auch eine Frage stellen: Wie sieht die Einarbeitung aus?', en: 'From the first of July. May I also ask a question: what does the induction look like?', bn: 'পয়লা জুলাই থেকে। আমিও কি একটি প্রশ্ন করতে পারি: কাজ শেখানোর পর্বটা কেমন হবে?' },
        ],
      },
      {
        kind: 'listen',
        line: { who: BRANDT, de: 'Wie sind Ihre Gehaltsvorstellungen?', en: 'What are your salary expectations?', bn: 'আপনার প্রত্যাশিত বেতন কত?' },
        options: ['Wie sind Ihre Gehaltsvorstellungen?', 'Wie sind Ihre Arbeitszeiten?', 'Was sind Ihre Stärken?'],
        answer: 0,
      },
      { kind: 'words', ids: ['vorstellungsgespraech', 'gehaltsvorstellung', 'herausforderung', 'eine-stelle-antreten'] },
      {
        kind: 'rule',
        title: { en: 'wenn or als in the past?', bn: 'অতীতে wenn নাকি als?', de: 'wenn oder als in der Vergangenheit?' },
        text: {
          en: '"als" = it happened once: Als ich nach Deutschland gekommen bin, war alles fremd. "wenn" = it happened again and again, often with "immer": Immer wenn ich eine E-Mail schreiben musste, haben mir Kollegen geholfen. The verb goes to the end of both.',
          bn: '"als" = একবার ঘটেছে: Als ich nach Deutschland gekommen bin, war alles fremd। "wenn" = বারবার ঘটেছে, প্রায়ই "immer"-এর সাথে: Immer wenn ich eine E-Mail schreiben musste, haben mir Kollegen geholfen। দুই ক্ষেত্রেই verb শেষে যায়।',
          de: 'als: einmalig. (immer) wenn: wiederholt. Verb am Ende.',
        },
        examples: [
          s('Als ich die Zusage bekommen habe, war ich so froh!', 'When I got the job offer, I was so happy!', 'যখন চাকরির সম্মতি পেলাম, আমি খুব খুশি হয়েছিলাম!'),
          s('Immer wenn ich nervös war, habe ich tief geatmet.', 'Whenever I was nervous, I took a deep breath.', 'যখনই নার্ভাস হতাম, গভীর শ্বাস নিতাম।'),
        ],
      },
      { kind: 'choice', question: '___ ich nach Deutschland gekommen bin, war alles neu.', options: ['Als', 'Wenn', 'Wann'], answer: 0, why: { en: 'It happened once: als.', bn: 'একবার ঘটেছে: als।', de: 'Einmalig: als.' } },
      { kind: 'choice', question: 'Immer ___ ich ein Vorstellungsgespräch hatte, war ich nervös.', options: ['wenn', 'als', 'wann'], answer: 0, why: { en: 'Again and again: (immer) wenn.', bn: 'বারবার: (immer) wenn।', de: 'Wiederholt: (immer) wenn.' } },
      { kind: 'choice', question: 'Ich war so froh, ___ ich die Zusage erhalten habe!', options: ['als', 'wenn', 'ob'], answer: 0, why: { en: 'One moment in the past: als.', bn: 'অতীতের একটি মুহূর্ত: als।', de: 'Einmalig: als.' } },
      {
        kind: 'build',
        prompt: { en: 'Build: "When I came to Germany, everything was new."', bn: 'সাজান: "যখন জার্মানিতে এলাম, সবকিছু নতুন ছিল।"', de: 'Bauen Sie den Satz.' },
        answer: ['Als', 'ich', 'nach', 'Deutschland', 'gekommen', 'bin,', 'war', 'alles', 'neu.'],
        extra: ['Wenn'],
      },
      {
        kind: 'tip',
        title: { en: 'Your answers for the interview', bn: 'ইন্টারভিউয়ের জন্য আপনার উত্তর', de: 'Ihre Antworten fürs Gespräch' },
        text: {
          en: 'These questions come in almost every interview. Practise your answers aloud with friends or family – then you will be less nervous.',
          bn: 'প্রায় প্রতিটি ইন্টারভিউতে এই প্রশ্নগুলো আসে। বন্ধু বা পরিবারের সাথে জোরে উত্তর অনুশীলন করুন – তাহলে কম নার্ভাস লাগবে।',
          de: 'Diese Fragen kommen fast immer. Üben Sie laut mit Familie und Freunden.',
        },
        memorize: [
          { label: { en: 'Strength', bn: 'শক্তি', de: 'Stärke' }, who: ME, ...m.strength[0] },
          { label: { en: 'Success', bn: 'সাফল্য', de: 'Erfolg' }, who: ME, ...m.strength[1] },
          {
            label: { en: 'Weakness', bn: 'দুর্বলতা', de: 'Schwäche' },
            who: ME,
            ...s('Mein Deutsch ist noch nicht perfekt, aber ich lerne jeden Tag.', 'My German is not perfect yet, but I learn every day.', 'আমার জার্মান এখনও নিখুঁত নয়, তবে আমি প্রতিদিন শিখছি।'),
          },
          {
            label: { en: 'Your question', bn: 'আপনার প্রশ্ন', de: 'Ihre Frage' },
            who: ME,
            ...s('Wie sieht die Einarbeitung in den ersten Wochen aus?', 'What does the induction look like in the first weeks?', 'প্রথম কয়েক সপ্তাহে কাজ শেখানো কীভাবে হবে?'),
          },
        ],
      },
      {
        kind: 'roleplay',
        title: { en: 'Your interview', bn: 'আপনার ইন্টারভিউ', de: 'Ihr Vorstellungsgespräch' },
        turns: [
          { who: BRANDT, de: 'Warum möchten Sie bei uns arbeiten?', en: 'Why would you like to work for us?', bn: 'কেন আমাদের এখানে কাজ করতে চান?' },
          { who: ME, you: true, de: 'Die Stelle entspricht genau meinen Interessen.', en: 'The job exactly matches my interests.', bn: 'পদটি ঠিক আমার আগ্রহের সাথে মেলে।', extra: ['entsprechen'] },
          { who: BRANDT, de: 'Und was ist Ihre größte Schwäche?', en: 'And what is your biggest weakness?', bn: 'আর আপনার সবচেয়ে বড় দুর্বলতা কী?' },
          { who: ME, you: true, de: 'Manchmal bin ich zu ungeduldig mit mir selbst.', en: 'Sometimes I am too impatient with myself.', bn: 'মাঝে মাঝে নিজের প্রতি বেশি অধৈর্য হয়ে যাই।', extra: ['mich'] },
          { who: BRANDT, de: 'Hätten Sie nächste Woche Zeit für einen Probetag?', en: 'Would you have time for a trial day next week?', bn: 'আগামী সপ্তাহে কি একটি পরীক্ষামূলক দিনের জন্য সময় হবে?' },
          { who: ME, you: true, de: 'Ja, sehr gern. Am Dienstag hätte ich Zeit.', en: 'Yes, gladly. I would have time on Tuesday.', bn: 'হ্যাঁ, অবশ্যই। মঙ্গলবার আমার সময় আছে।', extra: ['habe'] },
          { who: BRANDT, de: 'Wunderbar. Wir melden uns nach dem Probetag bei Ihnen.', en: 'Wonderful. We will get back to you after the trial day.', bn: 'চমৎকার। পরীক্ষামূলক দিনের পর আমরা আপনার সাথে যোগাযোগ করব।' },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Als ich nach Deutschland gekommen bin, war alles neu.', en: 'When I came to Germany, everything was new.', bn: 'যখন জার্মানিতে এলাম, সবকিছু নতুন ছিল।' } },
      { kind: 'speak', line: { who: ME, de: 'Die Stelle entspricht genau meinen Interessen.', en: 'The job exactly matches my interests.', bn: 'পদটি ঠিক আমার আগ্রহের সাথে মেলে।' } },
      {
        kind: 'write',
        task: {
          en: 'What was difficult for you, and how did you master it? Write three sentences with als and wenn.',
          bn: 'আপনার জন্য কী কঠিন ছিল, আর কীভাবে সামলেছেন? als আর wenn দিয়ে তিনটি বাক্য লিখুন।',
          de: 'Was war für Sie schwierig, und wie haben Sie es gemeistert? Drei Sätze mit als und wenn.',
        },
        model: 'Als ich nach Deutschland gekommen bin, war die Sprache eine große Herausforderung für mich. Immer wenn ich etwas nicht verstanden habe, habe ich nachgefragt. Heute ist es viel leichter.',
        checklist: [
          { en: 'als for once, wenn for again and again.', bn: 'একবারের জন্য als, বারবারের জন্য wenn।', de: 'als einmalig, wenn wiederholt.' },
          { en: 'Verb at the end of the als/wenn part.', bn: 'als/wenn অংশে verb শেষে।', de: 'Verb am Ende des Nebensatzes.' },
        ],
      },
    ],
  };

  const e4: Episode = {
    id: 'l4-e4',
    title: 'Es hat geklappt!',
    art: 'home',
    summary: s('{name} fragt nach dem Stand der Dinge – und bekommt die Zusage!', '{name} asks how things stand – and gets the job!', '{name} অবস্থা জানতে চায় – আর চাকরিটা পেয়ে যায়!'),
    book: book('asking about the status, tekamolo and good wishes', 'অবস্থা জানতে চাওয়া, tekamolo ও শুভকামনা', 'Nachfragen, tekamolo und Glückwünschen'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: {
          en: 'The trial day went well – but now it is quiet. Ten days without news. {name} is nervous. Karim says: "Just call and ask politely!"',
          bn: 'পরীক্ষামূলক দিনটি ভালো গেছে – কিন্তু এখন সব চুপচাপ। দশ দিন কোনো খবর নেই। {name} নার্ভাস। Karim বলে: "ভদ্রভাবে ফোন করে জিজ্ঞেস করো!"',
          de: 'Der Probetag lief gut – aber jetzt ist es still. Zehn Tage keine Nachricht. {name} ist nervös. Karim sagt: „Ruf doch einfach höflich an!"',
        },
      },
      {
        kind: 'story',
        lines: [
          { who: ME, de: 'Guten Tag, Herr Brandt. Ich rufe heute wegen des Stellenangebots noch einmal an.', en: 'Hello, Herr Brandt. I am calling again today about the job offer.', bn: 'শুভ দিন, Herr Brandt। চাকরির প্রস্তাবের ব্যাপারে আজ আবার ফোন করছি।' },
          { who: ME, de: 'Ich wollte mich nach dem Stand der Dinge erkundigen.', en: 'I wanted to ask how things stand.', bn: 'বিষয়টি কোন অবস্থায় আছে, জানতে চাইছিলাম।' },
          { who: BRANDT, de: 'Gut, dass Sie anrufen! Das letzte Gespräch hat wegen der Feiertage leider erst gestern stattgefunden.', en: 'Good that you are calling! Because of the holidays, the last interview only took place yesterday, unfortunately.', bn: 'ভালো হলো আপনি ফোন করলেন! ছুটির কারণে শেষ ইন্টারভিউটা দুর্ভাগ্যবশত মাত্র গতকাল হয়েছে।' },
          { who: BRANDT, de: 'Aber wir haben uns entschieden: Wir möchten Sie gern einstellen. Herzlichen Glückwunsch!', en: 'But we have decided: we would like to hire you. Congratulations!', bn: 'তবে আমরা সিদ্ধান্ত নিয়েছি: আমরা আপনাকে নিতে চাই। অভিনন্দন!' },
          { who: ME, de: 'Wirklich? Das ist wunderbar! Vielen, vielen Dank!', en: 'Really? That is wonderful! Thank you so much!', bn: 'সত্যি? দারুণ! অনেক অনেক ধন্যবাদ!' },
          { who: 'Lena', de: 'Ich habe es gehört! Ich freue mich so für dich!', en: 'I heard it! I am so happy for you!', bn: 'আমি শুনেছি! তোমার জন্য খুব খুশি লাগছে!' },
          { who: 'Karim', de: 'Herzlichen Glückwunsch! Das feiern wir heute Abend.', en: 'Congratulations! We will celebrate tonight.', bn: 'অভিনন্দন! আজ সন্ধ্যায় এটা উদযাপন করব।' },
        ],
      },
      {
        kind: 'listen',
        line: { who: ME, de: 'Ich wollte mich nach dem Stand der Dinge erkundigen.', en: 'I wanted to ask how things stand.', bn: 'বিষয়টি কোন অবস্থায় আছে, জানতে চাইছিলাম।' },
        options: ['Ich wollte mich nach dem Stand der Dinge erkundigen.', 'Ich wollte mich nach dem Termin erkundigen.', 'Ich wollte mich für die Stelle bedanken.'],
        answer: 0,
      },
      { kind: 'words', ids: ['zusage', 'absage'] },
      {
        kind: 'rule',
        title: { en: 'tekamolo: the order of extra information', bn: 'tekamolo: অতিরিক্ত তথ্যের ক্রম', de: 'tekamolo: Reihenfolge der Angaben' },
        text: {
          en: 'If a sentence has several extra pieces of information, they usually go in this order: temporal (when?), kausal (why?), modal (how?), lokal (where?). Often only two or three are there.',
          bn: 'একটি বাক্যে কয়েকটি অতিরিক্ত তথ্য থাকলে সাধারণত এই ক্রমে বসে: temporal (কখন?), kausal (কেন?), modal (কীভাবে?), lokal (কোথায়?)। প্রায়ই মাত্র দুই-তিনটি থাকে।',
          de: 'temporal (wann?) – kausal (warum?) – modal (wie?) – lokal (wo?).',
        },
        examples: [
          s('Ich habe mich heute wegen der Stelle telefonisch bei der Firma gemeldet.', 'Today I contacted the company by phone about the job.', 'আজ আমি পদের ব্যাপারে ফোনে প্রতিষ্ঠানে যোগাযোগ করেছি।'),
          s('Er arbeitet seit dem Gespräch aus Nervosität etwas unkonzentriert.', 'Since the interview he has been working a bit unfocused out of nervousness.', 'ইন্টারভিউয়ের পর থেকে নার্ভাসনেসের কারণে সে একটু অমনোযোগী হয়ে কাজ করছে।'),
        ],
      },
      {
        kind: 'match',
        prompt: { en: 'When, why, how or where?', bn: 'কখন, কেন, কীভাবে নাকি কোথায়?', de: 'Wann, warum, wie oder wo?' },
        pairs: [
          ['gestern', 'temporal'],
          ['aus Nervosität', 'kausal'],
          ['telefonisch', 'modal'],
          ['auf der Baustelle', 'lokal'],
        ],
      },
      {
        kind: 'build',
        prompt: { en: 'Build: "I am calling again today about the job offer."', bn: 'সাজান: "চাকরির প্রস্তাবের ব্যাপারে আজ আবার ফোন করছি।"', de: 'Bauen Sie den Satz (tekamolo).' },
        answer: ['Ich', 'rufe', 'heute', 'wegen', 'des', 'Stellenangebots', 'nochmal', 'an.'],
        extra: ['der'],
      },
      {
        kind: 'match',
        prompt: { en: 'What do you say?', bn: 'কী বলবেন?', de: 'Was wünscht man?' },
        pairs: [
          ['Die Freundin hat die Stelle bekommen.', 'Herzlichen Glückwunsch!'],
          ['Der Kollege ist krank.', 'Gute Besserung!'],
          ['Morgen ist ein wichtiges Gespräch.', 'Viel Erfolg!'],
          ['Jemand muss niesen.', 'Gesundheit!'],
          ['Die Kollegin geht nach Hause.', 'Schönen Feierabend!'],
        ],
      },
      { kind: 'choice', question: 'Der Vater einer Kollegin ist gestorben. Was sagen Sie?', options: ['Herzliches Beileid.', 'Herzlichen Glückwunsch!', 'Gute Besserung!'], answer: 0, why: { en: 'After a death: Herzliches Beileid.', bn: 'কারও মৃত্যুতে: Herzliches Beileid।', de: 'Bei einem Todesfall: Herzliches Beileid.' } },
      {
        kind: 'roleplay',
        title: { en: 'You call to ask', bn: 'আপনি ফোন করে জানতে চান', de: 'Sie fragen telefonisch nach' },
        turns: [
          { who: BRANDT, de: 'Brandt, guten Tag!', en: 'Brandt speaking, hello!', bn: 'Brandt বলছি, শুভ দিন!' },
          { who: ME, you: true, de: 'Ich rufe nochmal wegen der freien Stelle an.', en: 'I am calling again about the vacancy.', bn: 'খালি পদের ব্যাপারে আবার ফোন করছি।', extra: ['auf'] },
          { who: BRANDT, de: 'Ah, schön. Was kann ich für Sie tun?', en: 'Ah, nice. What can I do for you?', bn: 'আহ, ভালো। আপনার জন্য কী করতে পারি?' },
          { who: ME, you: true, de: 'Haben Sie sich schon für einen Bewerber entschieden?', en: 'Have you already decided on a candidate?', bn: 'আপনারা কি কোনো প্রার্থী ঠিক করে ফেলেছেন?', extra: ['entscheiden'] },
          { who: BRANDT, de: 'Ja – für Sie! Herzlichen Glückwunsch!', en: 'Yes – for you! Congratulations!', bn: 'হ্যাঁ – আপনাকেই! অভিনন্দন!' },
        ],
      },
      { kind: 'dictate', line: { who: 'Lena', de: 'Ich freue mich so für dich!', en: 'I am so happy for you!', bn: 'তোমার জন্য খুব খুশি লাগছে!' } },
      { kind: 'speak', line: { who: ME, de: 'Ich wollte mich nach dem Stand der Dinge erkundigen.', en: 'I wanted to ask how things stand.', bn: 'বিষয়টি কোন অবস্থায় আছে, জানতে চাইছিলাম।' } },
    ],
  };

  const e5: Episode = {
    id: 'l4-e5',
    title: 'Der Arbeitsvertrag',
    art: 'office',
    summary: s('{name} liest den Arbeitsvertrag – Wort für Wort.', '{name} reads the employment contract, word by word.', '{name} চাকরির চুক্তি পড়ে – শব্দে শব্দে।'),
    book: book('the employment contract', 'চাকরির চুক্তি বিষয়ক', 'dem Arbeitsvertrag'),
    steps: [
      {
        kind: 'scene',
        art: 'office',
        text: {
          en: 'The contract arrives by post. Contract language is hard, even for Germans. Karim comes over: "Read it slowly. And never sign anything you do not understand."',
          bn: 'চুক্তিপত্র ডাকে আসে। চুক্তির ভাষা কঠিন, জার্মানদের জন্যও। Karim আসে: "ধীরে পড়ো। আর যা বোঝো না, তা কখনও সই কোরো না।"',
          de: 'Der Vertrag kommt mit der Post. Vertragssprache ist schwer – auch für Deutsche. Karim kommt vorbei: „Lies langsam. Und unterschreib nichts, was du nicht verstehst."',
        },
      },
      {
        kind: 'story',
        lines: [
          { who: 'Erzähler', de: 'Beginn: Das Arbeitsverhältnis beginnt am 1. Juli und wird auf unbestimmte Zeit geschlossen.', en: 'Start: the employment begins on 1 July and is concluded for an indefinite period.', bn: 'শুরু: চাকরি ১ জুলাই শুরু হবে আর এটি অনির্দিষ্টকালের জন্য।' },
          { who: 'Erzähler', de: 'Probezeit: Die ersten sechs Monate gelten als Probezeit. In dieser Zeit beträgt die Kündigungsfrist zwei Wochen.', en: 'Probation: the first six months count as probation. During this time the notice period is two weeks.', bn: 'পরীক্ষামূলক সময়: প্রথম ছয় মাস পরীক্ষামূলক। এই সময়ে নোটিশের সময় দুই সপ্তাহ।' },
          { who: 'Erzähler', de: 'Arbeitszeit: Die Wochenarbeitszeit beträgt 40 Stunden. Überstunden bis zu zehn Prozent sind mit dem Gehalt abgegolten.', en: 'Working time: the weekly working time is 40 hours. Overtime of up to ten percent is covered by the salary.', bn: 'কাজের সময়: সাপ্তাহিক ৪০ ঘণ্টা। দশ শতাংশ পর্যন্ত অতিরিক্ত কাজ বেতনের মধ্যেই ধরা আছে।' },
          { who: 'Erzähler', de: 'Urlaub: Der Mitarbeiter hat Anspruch auf 30 Urlaubstage im Jahr.', en: 'Holiday: the employee is entitled to 30 days of holiday a year.', bn: 'ছুটি: কর্মী বছরে ৩০ দিন ছুটির অধিকারী।' },
          { who: 'Erzähler', de: 'Krankheit: Wer krank ist, informiert den Arbeitgeber am ersten Tag. Ab dem vierten Tag braucht man eine Krankschreibung vom Arzt.', en: 'Illness: anyone who is ill informs the employer on the first day. From the fourth day you need a sick note from a doctor.', bn: 'অসুস্থতা: অসুস্থ হলে প্রথম দিনেই নিয়োগকর্তাকে জানাতে হবে। চতুর্থ দিন থেকে ডাক্তারের সনদ লাগবে।' },
          { who: 'Karim', de: 'Und nach der Probezeit beträgt die Kündigungsfrist vier Wochen. Klingt fair!', en: 'And after probation the notice period is four weeks. Sounds fair!', bn: 'আর পরীক্ষামূলক সময়ের পর নোটিশের সময় চার সপ্তাহ। ন্যায্যই মনে হচ্ছে!' },
        ],
      },
      { kind: 'words', ids: ['arbeitsvertrag', 'probezeit', 'kuendigungsfrist', 'ueberstunde', 'krankschreibung', 'gehalt', 'verschwiegenheitspflicht'] },
      { kind: 'choice', question: 'Wie lange dauert die Probezeit?', options: ['sechs Monate', 'zwei Wochen', 'vier Wochen'], answer: 0, why: { en: 'The first six months are probation.', bn: 'প্রথম ছয় মাস পরীক্ষামূলক।', de: 'Die ersten sechs Monate.' } },
      { kind: 'choice', question: 'Ab wie vielen Stunden pro Woche werden Überstunden extra bezahlt?', options: ['ab 44 Stunden', 'ab 40 Stunden', 'ab 50 Stunden'], answer: 0, why: { en: '40 hours + 10% = 44 hours are covered.', bn: '৪০ ঘণ্টা + ১০% = ৪৪ ঘণ্টা ধরা আছে।', de: '40 Stunden + 10 % = 44 Stunden sind abgegolten.' } },
      { kind: 'choice', question: 'Ab dem wievielten Krankheitstag braucht man eine Krankschreibung?', options: ['ab dem vierten Tag', 'ab dem ersten Tag', 'ab dem zehnten Tag'], answer: 0, why: { en: 'After more than three days.', bn: 'তিন দিনের বেশি হলে।', de: 'Nach mehr als drei Tagen.' } },
      {
        kind: 'match',
        prompt: { en: 'Contract language: what does it mean?', bn: 'চুক্তির ভাষা: এর মানে কী?', de: 'Vertragssprache: Was bedeutet das?' },
        pairs: [
          ['vergüten', 'bezahlen'],
          ['Stillschweigen bewahren', 'nichts erzählen'],
          ['der Anspruch auf', 'das Recht auf'],
          ['abgegolten sein', 'schon bezahlt sein'],
          ['auf unbestimmte Zeit', 'unbefristet'],
        ],
      },
      {
        kind: 'match',
        prompt: { en: 'Build words from the contract.', bn: 'চুক্তির শব্দ তৈরি করুন।', de: 'Bilden Sie Wörter aus dem Vertrag.' },
        pairs: [
          ['Probe-', 'zeit'],
          ['Kündigungs-', 'frist'],
          ['Urlaubs-', 'tage'],
          ['Über-', 'stunden'],
          ['Verschwiegenheits-', 'pflicht'],
        ],
      },
      {
        kind: 'tip',
        title: { en: 'Many words for money', bn: 'টাকার জন্য অনেক শব্দ', de: 'Viele Wörter für Geld' },
        text: {
          en: 'Gehalt, Lohn, Verdienst, Vergütung and Entgelt all mean the money you earn. "Brutto" is before tax and insurance, "netto" is what reaches your account.',
          bn: 'Gehalt, Lohn, Verdienst, Vergütung আর Entgelt – সবগুলোর মানে আপনার উপার্জিত টাকা। "Brutto" হলো কর ও বিমার আগের অঙ্ক, "netto" হলো যা আপনার অ্যাকাউন্টে আসে।',
          de: 'Gehalt, Lohn, Verdienst, Vergütung, Entgelt. Brutto = vor Steuern, netto = auf dem Konto.',
        },
      },
      {
        kind: 'roleplay',
        title: { en: 'Karim asks about your contract', bn: 'Karim তোমার চুক্তি নিয়ে জিজ্ঞেস করে', de: 'Karim fragt nach deinem Vertrag' },
        turns: [
          { who: 'Karim', de: 'Und, wie viele Urlaubstage hast du?', en: 'So, how many days of holiday do you have?', bn: 'তো, তোমার কত দিন ছুটি?' },
          { who: ME, you: true, de: 'Ich habe Anspruch auf dreißig Urlaubstage.', en: 'I am entitled to thirty days of holiday.', bn: 'আমি ত্রিশ দিন ছুটির অধিকারী।', extra: ['für'] },
          { who: 'Karim', de: 'Super! Und ist der Vertrag befristet?', en: 'Great! And is the contract fixed-term?', bn: 'দারুণ! আর চুক্তিটা কি মেয়াদি?' },
          { who: ME, you: true, de: 'Nein, er ist auf unbestimmte Zeit.', en: 'No, it is for an indefinite period.', bn: 'না, এটি অনির্দিষ্টকালের।', extra: ['bestimmte'] },
          { who: 'Karim', de: 'Perfekt. Dann kannst du ruhig unterschreiben!', en: 'Perfect. Then you can sign without worry!', bn: 'চমৎকার। তাহলে নিশ্চিন্তে সই করতে পারো!' },
        ],
      },
      { kind: 'dictate', line: { who: 'Erzähler', de: 'Die Probezeit dauert sechs Monate.', en: 'The probation period lasts six months.', bn: 'পরীক্ষামূলক সময় ছয় মাস।' } },
      { kind: 'speak', line: { who: ME, de: 'Ich habe Anspruch auf dreißig Urlaubstage.', en: 'I am entitled to thirty days of holiday.', bn: 'আমি ত্রিশ দিন ছুটির অধিকারী।' } },
    ],
  };

  const e6: Episode = {
    id: 'l4-e6',
    title: 'Der erste Arbeitstag',
    art: 'office',
    summary: s('Erster Tag: Du oder Sie? Arbeitskleidung? {name} fragt Kollege Jonas.', 'First day: du or Sie? Work clothes? {name} asks colleague Jonas.', 'প্রথম দিন: du নাকি Sie? কাজের পোশাক? {name} সহকর্মী Jonas-কে জিজ্ঞেস করে।'),
    book: book('the first working day and relative clauses with was', 'প্রথম কাজের দিন ও was-সহ Relativsatz', 'dem ersten Arbeitstag und Relativsätzen mit was'),
    steps: [
      {
        kind: 'scene',
        art: 'office',
        text: {
          en: '1 July, 7:45. {name} is there early, with a new bag and a big smile. Colleague Jonas shows the way. But how do you talk to colleagues here: du or Sie?',
          bn: '১ জুলাই, সকাল ৭:৪৫। {name} আগেভাগেই হাজির, নতুন ব্যাগ আর চওড়া হাসি নিয়ে। সহকর্মী Jonas পথ দেখায়। কিন্তু এখানে সহকর্মীদের সাথে কীভাবে কথা বলবে: du নাকি Sie?',
          de: '1. Juli, 7:45 Uhr. {name} ist früh da, mit neuer Tasche und großem Lächeln. Kollege Jonas zeigt alles. Aber wie spricht man hier mit Kollegen: du oder Sie?',
        },
      },
      {
        kind: 'story',
        lines: [
          { who: ME, de: 'Entschuldigung, darf ich etwas fragen? Wie ist das hier: Duzen oder siezen wir uns?', en: 'Excuse me, may I ask something? How is it here: do we say du or Sie?', bn: 'মাফ করবেন, কিছু জিজ্ঞেস করতে পারি? এখানে কেমন: আমরা কি একে অপরকে du বলি নাকি Sie?' },
          { who: JONAS, de: 'Bei uns duzen sich alle Kollegen. Ich bin Jonas. Wenn du eine Frage hast, frag mich gern!', en: 'Here all colleagues say du. I am Jonas. If you have a question, just ask me!', bn: 'এখানে সব সহকর্মী du বলে। আমি Jonas। কোনো প্রশ্ন থাকলে আমাকে জিজ্ঞেস কোরো!' },
          { who: ME, de: 'Danke, Jonas! Und wie ist das mit der Arbeitskleidung?', en: 'Thanks, Jonas! And what about work clothes?', bn: 'ধন্যবাদ, Jonas! আর কাজের পোশাকের ব্যাপারটা কেমন?' },
          { who: JONAS, de: 'Wir tragen alle Kleidung mit dem Logo der Firma. Das ist etwas, was dem Chef sehr wichtig ist.', en: 'We all wear clothes with the company logo. That is something that is very important to the boss.', bn: 'আমরা সবাই প্রতিষ্ঠানের লোগোসহ পোশাক পরি। এটা এমন কিছু, যা বসের কাছে খুব জরুরি।' },
          { who: ME, de: 'Gibt es sonst noch wichtige Regeln?', en: 'Are there any other important rules?', bn: 'আর কোনো জরুরি নিয়ম আছে?' },
          { who: JONAS, de: 'Rauchen ist im ganzen Gebäude verboten. Das ist alles, was mir im Moment einfällt.', en: 'Smoking is forbidden in the whole building. That is all I can think of right now.', bn: 'পুরো ভবনে ধূমপান নিষেধ। এই মুহূর্তে আমার মাথায় এটুকুই আসছে।' },
        ],
      },
      {
        kind: 'listen',
        line: { who: JONAS, de: 'Das ist alles, was mir im Moment einfällt.', en: 'That is all I can think of right now.', bn: 'এই মুহূর্তে আমার মাথায় এটুকুই আসছে।' },
        options: ['Das ist alles, was mir im Moment einfällt.', 'Das ist alles, was ich im Moment weiß.', 'Das ist nichts, was mir im Moment einfällt.'],
        answer: 0,
      },
      {
        kind: 'rule',
        title: { en: 'Relative clauses with "was"', bn: '"was"-সহ Relativsatz', de: 'Relativsätze mit was' },
        text: {
          en: 'After alles, etwas and nichts the relative pronoun is "was" (not das). The verb goes to the end: Ich interessiere mich für alles, was mit meinem Beruf zu tun hat.',
          bn: 'alles, etwas আর nichts-এর পরে Relativpronomen হয় "was" (das নয়)। verb শেষে যায়: Ich interessiere mich für alles, was mit meinem Beruf zu tun hat।',
          de: 'Nach alles, etwas und nichts steht was. Das Verb steht am Ende.',
        },
        examples: [
          s('Das ist alles, was ich weiß.', 'That is all I know.', 'আমি এটুকুই জানি।'),
          s('Gibt es etwas, was ich noch wissen muss?', 'Is there anything else I need to know?', 'আর কি কিছু আছে, যা আমার জানা দরকার?'),
          s('Es gibt nichts, was mich stört.', 'There is nothing that bothers me.', 'এমন কিছু নেই, যা আমাকে বিরক্ত করে।'),
        ],
      },
      { kind: 'choice', question: 'Ich interessiere mich für alles, ___ mit meinem Beruf zu tun hat.', options: ['was', 'das', 'der'], answer: 0, why: { en: 'After alles: was.', bn: 'alles-এর পরে: was।', de: 'Nach alles: was.' } },
      { kind: 'choice', question: 'Wie heißt nochmal der Kollege, ___ du am liebsten magst?', options: ['den', 'was', 'der'], answer: 0, why: { en: 'After a person (der Kollege): den – "was" only after alles, etwas, nichts.', bn: 'মানুষের পরে (der Kollege): den – "was" শুধু alles, etwas, nichts-এর পরে।', de: 'Nach einem Nomen: den. was nur nach alles, etwas, nichts.' } },
      { kind: 'choice', question: 'Im Moment gibt es nichts, ___ ich nicht verstehe.', options: ['was', 'das', 'wo'], answer: 0, why: { en: 'After nichts: was.', bn: 'nichts-এর পরে: was।', de: 'Nach nichts: was.' } },
      {
        kind: 'build',
        prompt: { en: 'Build: "Is there anything else I should know?"', bn: 'সাজান: "আর কি কিছু আছে, যা আমার জানা উচিত?"', de: 'Bauen Sie die Frage.' },
        answer: ['Gibt', 'es', 'noch', 'etwas,', 'was', 'ich', 'wissen', 'sollte?'],
        extra: ['das'],
      },
      {
        kind: 'match',
        prompt: { en: '"Application the other way round": companies apply to you! What do they offer?', bn: '"উল্টো আবেদন": প্রতিষ্ঠান আপনার কাছে আবেদন করে! তারা কী দেয়?', de: 'Bewerbung andersherum: Was bietet die Firma?' },
        pairs: [
          ['Homeoffice', 'zwei Tage pro Woche zu Hause arbeiten'],
          ['flexible Arbeitszeiten', 'selbst entscheiden, wann man anfängt'],
          ['Kinderbetreuung', 'eine Kita in der Firma'],
          ['bezahlte Fortbildungen', 'Kurse, die die Firma bezahlt'],
        ],
      },
      {
        kind: 'roleplay',
        title: { en: 'Your questions to Jonas', bn: 'Jonas-কে আপনার প্রশ্ন', de: 'Ihre Fragen an Jonas' },
        turns: [
          { who: JONAS, de: 'Hast du noch eine Frage?', en: 'Do you have another question?', bn: 'আর কোনো প্রশ্ন আছে?' },
          { who: ME, you: true, de: 'Wann machen wir Mittagspause?', en: 'When do we have our lunch break?', bn: 'আমরা কখন দুপুরের বিরতি নিই?', extra: ['Wo'] },
          { who: JONAS, de: 'Meistens um zwölf. Wir essen oft zusammen in der Kantine.', en: 'Usually at twelve. We often eat together in the canteen.', bn: 'সাধারণত বারোটায়। আমরা প্রায়ই একসাথে ক্যান্টিনে খাই।' },
          { who: ME, you: true, de: 'Gibt es noch etwas, was ich wissen sollte?', en: 'Is there anything else I should know?', bn: 'আর কি কিছু আছে, যা আমার জানা উচিত?', extra: ['das'] },
          { who: JONAS, de: 'Nur eins: Freitags bringt der Neue Kuchen mit!', en: 'Just one thing: on Fridays the new person brings cake!', bn: 'শুধু একটা: শুক্রবার নতুন জন কেক নিয়ে আসে!' },
        ],
      },
      { kind: 'dictate', line: { who: JONAS, de: 'Bei uns duzen sich alle Kollegen.', en: 'Here all colleagues say du to each other.', bn: 'এখানে সব সহকর্মী একে অপরকে du বলে।' } },
      { kind: 'speak', line: { who: ME, de: 'Gibt es noch etwas, was ich wissen sollte?', en: 'Is there anything else I should know?', bn: 'আর কি কিছু আছে, যা আমার জানা উচিত?' } },
    ],
  };

  const test: Episode = {
    id: 'l4-test',
    title: 'Test: Lektion 4',
    art: 'office',
    summary: s('Lernzielkontrolle: ein Text über kranke Kinder und eine E-Mail an eine Kollegin.', "Check what you remember: a text about sick children and an email to a colleague.", 'যা শিখলেন তা যাচাই করুন: অসুস্থ শিশু নিয়ে একটি লেখা আর এক সহকর্মীকে ইমেইল।'),
    book: {
      en: 'Now do the Lernzielkontrolle 4 in your Arbeitsbuch (after page 253).',
      bn: 'এবার Arbeitsbuch-এ Lernzielkontrolle 4 করুন (২৫৩ পৃষ্ঠার পরে)।',
      de: 'Machen Sie jetzt die Lernzielkontrolle 4 im Arbeitsbuch (nach Seite 253).',
    },
    steps: [
      {
        kind: 'story',
        lines: [
          {
            who: 'Erzähler',
            de: 'Krankes Kind – was tun? Wenn ein Kind krank ist und beide Eltern arbeiten, darf jeder Elternteil pro Kind und Jahr zehn Arbeitstage zu Hause bleiben. Alleinerziehende haben doppelt so viele Tage. Ein gesetzlicher Anspruch auf Lohnfortzahlung besteht nicht, aber manche Arbeitsverträge zahlen einige Tage weiter. Sonst zahlt die Krankenkasse Kinderkrankengeld, etwa siebzig Prozent des Bruttogehalts – bis das Kind zwölf Jahre alt ist.',
            en: 'Sick child – what to do? If a child is ill and both parents work, each parent may stay at home ten working days per child per year. Single parents get twice as many days. There is no legal right to continued pay, but some contracts keep paying for a few days. Otherwise the health insurance pays child sickness benefit, about seventy percent of the gross salary – until the child is twelve.',
            bn: 'শিশু অসুস্থ – কী করবেন? শিশু অসুস্থ হলে আর বাবা-মা দুজনেই কাজ করলে, প্রত্যেক অভিভাবক প্রতি শিশুর জন্য বছরে দশ কর্মদিবস বাসায় থাকতে পারেন। একক অভিভাবক এর দ্বিগুণ দিন পান। বেতন চালু থাকার আইনগত অধিকার নেই, তবে কিছু চুক্তিতে কয়েক দিনের বেতন দেওয়া হয়। নইলে স্বাস্থ্যবীমা শিশু-অসুস্থতা ভাতা দেয়, মোট বেতনের প্রায় সত্তর শতাংশ – শিশুর বয়স বারো হওয়া পর্যন্ত।',
          },
        ],
      },
      { kind: 'choice', question: 'Für ein krankes Kind können sich beide Eltern frei nehmen.', options: ['richtig', 'falsch'], answer: 0, why: { en: 'Each parent has ten days per child.', bn: 'প্রত্যেক অভিভাবক প্রতি শিশুর জন্য দশ দিন পান।', de: 'Jeder Elternteil hat zehn Tage pro Kind.' } },
      { kind: 'choice', question: 'Alleinerziehende bekommen halb so viele Tage.', options: ['richtig', 'falsch'], answer: 1, why: { en: 'They get twice as many.', bn: 'তারা দ্বিগুণ পান।', de: 'Sie bekommen doppelt so viele.' } },
      { kind: 'choice', question: 'Man hat einen gesetzlichen Anspruch auf Lohnfortzahlung.', options: ['richtig', 'falsch'], answer: 1, why: { en: 'There is no legal right – only some contracts pay.', bn: 'আইনগত অধিকার নেই – শুধু কিছু চুক্তিতে দেয়।', de: 'Kein gesetzlicher Anspruch.' } },
      {
        kind: 'listen',
        line: { who: BRANDT, de: 'Was würden Sie sagen, sind Ihre größten Stärken?', en: 'What would you say are your greatest strengths?', bn: 'আপনার মতে আপনার সবচেয়ে বড় শক্তি কী?' },
        question: { en: 'Listen. What does Herr Brandt want to know?', bn: 'শুনুন। Herr Brandt কী জানতে চান?', de: 'Hören Sie. Was möchte Herr Brandt wissen?' },
        options: ['die Stärken', 'das Gehalt', 'den Arbeitsbeginn'],
        answer: 0,
      },
      { kind: 'choice', question: 'Ich interessiere mich ___ die ausgeschriebene Stelle.', options: ['für', 'auf', 'an'], answer: 0, why: { en: 'sich interessieren für.', bn: 'sich interessieren für।', de: 'sich interessieren für.' } },
      { kind: 'choice', question: '___ ich die Zusage bekommen habe, habe ich sofort Lena angerufen.', options: ['Als', 'Wenn', 'Ob'], answer: 0, why: { en: 'Once: als.', bn: 'একবার: als।', de: 'Einmalig: als.' } },
      { kind: 'dictate', line: { who: BRANDT, de: 'Wir freuen uns auf Ihre Bewerbung.', en: 'We look forward to your application.', bn: 'আপনার আবেদনের অপেক্ষায় রইলাম।' } },
      {
        kind: 'write',
        task: {
          en: 'You have the job. Write an email to your new colleague: what are the rules when your child is ill? Ask about a doctor’s note, paid days and who covers for you.',
          bn: 'আপনি চাকরিটা পেয়েছেন। নতুন সহকর্মীকে ইমেইল লিখুন: সন্তান অসুস্থ হলে নিয়ম কী? ডাক্তারের সনদ, বেতনসহ দিন আর কে আপনার কাজ সামলাবে – জিজ্ঞেস করুন।',
          de: 'Schreiben Sie Ihrer neuen Kollegin: Welche Regeln gelten, wenn das Kind krank ist? Fragen Sie nach Attest, bezahlten Tagen und Vertretung.',
        },
        model:
          'Liebe Carla, ich freue mich sehr auf die Arbeit mit dir! Ich habe eine Frage zu einem Thema, was für mich wichtig ist: Was muss ich machen, wenn mein Kind krank ist? Brauche ich sofort ein Attest vom Arzt? Wie viele Tage werden bei uns bezahlt? Und wer übernimmt dann meine Aufgaben? Vielen Dank für deine Hilfe! Liebe Grüße, {first}',
        checklist: [
          { en: 'Greeting and closing for a colleague (du).', bn: 'সহকর্মীর জন্য সম্বোধন ও সমাপ্তি (du)।', de: 'Anrede und Gruß mit du.' },
          { en: 'Three questions: note, paid days, cover.', bn: 'তিনটি প্রশ্ন: সনদ, বেতনসহ দিন, বদলি।', de: 'Drei Fragen: Attest, bezahlte Tage, Vertretung.' },
        ],
      },
    ],
  };

  return fillDeep(
    {
      number: 4,
      title: 'Stellenangebote und Bewerbungen',
      summary: s(
        '{name} ruft wegen einer Anzeige an, bewirbt sich, besteht das Vorstellungsgespräch und fängt die neue Stelle an.',
        '{name} calls about a job ad, applies, passes the interview and starts the new job.',
        '{name} একটি বিজ্ঞাপন দেখে ফোন করে, আবেদন করে, ইন্টারভিউতে সফল হয় আর নতুন চাকরি শুরু করে।',
      ),
      episodes: [e1, e2, e3, e4, e5, e6, test],
    },
    p,
  );
}
