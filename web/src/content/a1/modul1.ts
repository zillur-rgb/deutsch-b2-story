import type { Episode, Lesson, Sentence, Text3 } from '../types';
import { fillDeep, ME, type Persona } from '../own/persona';

const s = (de: string, en: string, bn: string): Sentence => ({ de, en, bn });
const t = (en: string, bn: string, de: string): Text3 => ({ en, bn, de });
const book = (lektion: number, pages: string, topicEn: string, topicBn: string, topicDe: string): Text3 =>
  t(
    `In your book (Menschen A1.1, Lektion ${lektion}, Kursbuch p. ${pages}) and in the Arbeitsbuch for Lektion ${lektion}, now do the exercises on ${topicEn}.`,
    `এবার বইয়ে (Menschen A1.1, Lektion ${lektion}, Kursbuch পৃ. ${pages}) আর Arbeitsbuch-এর Lektion ${lektion}-এ ${topicBn} অনুশীলনগুলো করুন।`,
    `Machen Sie jetzt im Buch (Menschen A1.1, Lektion ${lektion}, Kursbuch S. ${pages}) und im Arbeitsbuch die Übungen zu ${topicDe}.`,
  );

const WAGNER = 'Frau Wagner';
const ANA = 'Ana';
const KLEIN = 'Frau Klein';

/** Modul 1 (Menschen A1.1, Lektion 1–3): hello, personal details, family. */
export function a1Modul1(p: Persona): Lesson {
  const e1: Episode = {
    id: 'a1-e1',
    title: 'Hallo! Ich bin {first}.',
    art: 'home',
    summary: s('{name} ist neu in {city} und lernt die Nachbarin kennen.', '{name} is new in {city} and meets the neighbour.', '{name} {city}-তে নতুন, প্রতিবেশীর সাথে পরিচয় হয়।'),
    book: book(1, '9–12', 'greetings and introducing yourself', 'শুভেচ্ছা ও নিজের পরিচয় দেওয়া', 'Begrüßung und Vorstellen'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: t(
          'Your first morning in your new flat in {city}. On the stairs you meet an older woman with a cat. She smiles at you. In Germany you greet neighbours – even if you do not know them yet.',
          '{city}-তে নতুন ফ্ল্যাটে আপনার প্রথম সকাল। সিঁড়িতে বিড়াল কোলে এক বয়স্ক নারীর সাথে দেখা। তিনি হাসেন। জার্মানিতে প্রতিবেশীদের শুভেচ্ছা জানানো হয় – চেনা না থাকলেও।',
          'Ihr erster Morgen in der neuen Wohnung in {city}. Im Treppenhaus treffen Sie eine ältere Frau mit Katze. Sie lächelt.',
        ),
        line: { who: WAGNER, de: 'Guten Morgen!', en: 'Good morning!', bn: 'সুপ্রভাত!' },
      },
      {
        kind: 'story',
        lines: [
          { who: ME, de: 'Guten Morgen!', en: 'Good morning!', bn: 'সুপ্রভাত!' },
          { who: WAGNER, de: 'Ich heiße Wagner. Ich wohne hier oben.', en: 'My name is Wagner. I live up here.', bn: 'আমার নাম Wagner। আমি এখানে ওপরে থাকি।' },
          { who: ME, de: 'Ich bin {first} {last}. Ich bin neu hier.', en: 'I am {first} {last}. I am new here.', bn: 'আমি {first} {last}। আমি এখানে নতুন।' },
          { who: WAGNER, de: 'Herzlich willkommen! Woher kommen Sie?', en: 'Welcome! Where are you from?', bn: 'স্বাগতম! আপনি কোথা থেকে এসেছেন?' },
          { who: ME, de: 'Ich komme aus {country}.', en: 'I come from {country}.', bn: 'আমি {country} থেকে এসেছি।' },
          { who: WAGNER, de: 'Oh, schön! Und wie geht es Ihnen in {city}?', en: 'Oh, nice! And how are you doing in {city}?', bn: 'বাহ, সুন্দর! আর {city}-তে আপনি কেমন আছেন?' },
          { who: ME, de: 'Danke, gut! Und Ihnen?', en: 'Thanks, good! And you?', bn: 'ধন্যবাদ, ভালো! আর আপনি?' },
          { who: WAGNER, de: 'Auch gut, danke. Auf Wiedersehen!', en: 'Good too, thanks. Goodbye!', bn: 'আমিও ভালো, ধন্যবাদ। আবার দেখা হবে!' },
        ],
      },
      {
        kind: 'listen',
        line: { who: WAGNER, de: 'Woher kommen Sie?', en: 'Where are you from?', bn: 'আপনি কোথা থেকে এসেছেন?' },
        options: ['Woher kommen Sie?', 'Wo wohnen Sie?', 'Wie heißen Sie?'],
        answer: 0,
      },
      { kind: 'words', ids: ['guten-morgen', 'guten-tag', 'guten-abend', 'gute-nacht', 'hallo', 'tschuess', 'auf-wiedersehen'] },
      {
        kind: 'tip',
        title: t('Hello at the right time', 'সঠিক সময়ে শুভেচ্ছা', 'Die richtige Begrüßung'),
        text: t(
          'Guten Morgen until about 11 a.m., Guten Tag during the day, Guten Abend from about 6 p.m. Gute Nacht only when you go to bed. Hallo and Tschüss are for friends and young people. With older people and in offices, say Guten Tag and Auf Wiedersehen.',
          'সকাল ১১টা পর্যন্ত Guten Morgen, দিনের বেলা Guten Tag, সন্ধ্যা ৬টা থেকে Guten Abend। Gute Nacht শুধু ঘুমাতে যাওয়ার সময়। Hallo আর Tschüss বন্ধু ও তরুণদের জন্য। বয়স্ক মানুষ আর অফিসে Guten Tag আর Auf Wiedersehen বলুন।',
          'Guten Morgen bis etwa 11 Uhr, dann Guten Tag, ab etwa 18 Uhr Guten Abend.',
        ),
      },
      {
        kind: 'match',
        prompt: t('What do you say?', 'কী বলবেন?', 'Was sagen Sie?'),
        pairs: [
          ['8 Uhr morgens', 'Guten Morgen!'],
          ['14 Uhr', 'Guten Tag!'],
          ['19 Uhr', 'Guten Abend!'],
          ['23 Uhr, ins Bett', 'Gute Nacht!'],
        ],
      },
      { kind: 'words', ids: ['heissen', 'kommen', 'wohnen', 'land', 'wie-geht-es', 'gut', 'danke', 'nachbarin'] },
      {
        kind: 'rule',
        title: t('Verbs: ich, du, Sie', 'Verb: ich, du, Sie', 'Verben: ich, du, Sie'),
        text: t(
          'A German verb changes its ending with the person. ich → -e, du → -st, Sie (polite, for one or more people) → -en. Use du with friends, children and family, Sie with adults you do not know.',
          'জার্মান verb ব্যক্তি অনুযায়ী শেষাংশ বদলায়। ich → -e, du → -st, Sie (ভদ্র রূপ) → -en। বন্ধু, শিশু আর পরিবারের সাথে du, অচেনা প্রাপ্তবয়স্কদের সাথে Sie।',
          'ich komme – du kommst – Sie kommen. du für Freunde, Sie für Erwachsene, die man nicht kennt.',
        ),
        examples: [
          s('Ich heiße Ana. Wie heißt du?', 'My name is Ana. What is your name?', 'আমার নাম Ana। তোমার নাম কী?'),
          s('Woher kommen Sie?', 'Where are you from? (polite)', 'আপনি কোথা থেকে এসেছেন?'),
          s('Ich wohne in {city}. Wo wohnst du?', 'I live in {city}. Where do you live?', 'আমি {city}-তে থাকি। তুমি কোথায় থাকো?'),
        ],
      },
      { kind: 'choice', question: 'Wie ___ du?', options: ['heißt', 'heiße', 'heißen'], answer: 0, why: t('du → -st (heiß + t, because of ß).', 'du → -st (ß থাকায় heiß + t)।', 'du heißt.') },
      { kind: 'choice', question: 'Ich ___ aus {country}.', options: ['komme', 'kommst', 'kommen'], answer: 0, why: t('ich → -e.', 'ich → -e।', 'ich komme.') },
      { kind: 'choice', question: 'Wo ___ Sie?', options: ['wohnen', 'wohnst', 'wohne'], answer: 0, why: t('Sie → -en.', 'Sie → -en।', 'Sie wohnen.') },
      {
        kind: 'rule',
        title: t('W-questions: the verb comes second', 'W-প্রশ্ন: verb দ্বিতীয় স্থানে', 'W-Fragen: das Verb auf Position 2'),
        text: t('Questions with wie (how), wo (where), woher (where from) and wer (who) start with the W-word. The verb follows right after it.', 'wie (কীভাবে), wo (কোথায়), woher (কোথা থেকে), wer (কে) দিয়ে প্রশ্ন শুরু হয়। তার ঠিক পরেই verb।', 'W-Wort – Verb – Subjekt.'),
        examples: [s('Wie heißen Sie?', 'What is your name?', 'আপনার নাম কী?'), s('Woher kommst du?', 'Where are you from?', 'তুমি কোথা থেকে এসেছ?')],
      },
      { kind: 'build', prompt: t('Build: "Where do you live?" (du)', 'সাজান: "তুমি কোথায় থাকো?"', 'Bauen Sie die Frage.'), answer: ['Wo', 'wohnst', 'du?'], extra: ['wohnen'] },
      { kind: 'build', prompt: t('Build: "I come from {country}."', 'সাজান: "আমি {country} থেকে এসেছি।"', 'Bauen Sie den Satz.'), answer: ['Ich', 'komme', 'aus', '{country}.'], extra: ['in'] },
      {
        kind: 'roleplay',
        title: t('You meet Herr Yilmaz from the shop', 'দোকানের Herr Yilmaz-এর সাথে দেখা', 'Sie treffen Herrn Yilmaz'),
        turns: [
          { who: 'Herr Yilmaz', de: 'Guten Tag! Sie sind neu hier, oder?', en: 'Hello! You are new here, aren’t you?', bn: 'শুভ দিন! আপনি এখানে নতুন, তাই না?' },
          { who: ME, you: true, de: 'Ja, ich wohne in der Nummer zwölf.', en: 'Yes, I live at number twelve.', bn: 'হ্যাঁ, আমি বারো নম্বরে থাকি।', extra: ['wohnst'] },
          { who: 'Herr Yilmaz', de: 'Ich heiße Yilmaz. Und wie heißen Sie?', en: 'My name is Yilmaz. And what is your name?', bn: 'আমার নাম Yilmaz। আর আপনার নাম কী?' },
          { who: ME, you: true, de: 'Ich heiße {first} {last}.', en: 'My name is {first} {last}.', bn: 'আমার নাম {first} {last}।', extra: ['bin'] },
          { who: 'Herr Yilmaz', de: 'Freut mich! Auf Wiedersehen!', en: 'Nice to meet you! Goodbye!', bn: 'পরিচিত হয়ে খুশি হলাম! আবার দেখা হবে!' },
          { who: ME, you: true, de: 'Auf Wiedersehen, Herr Yilmaz!', en: 'Goodbye, Herr Yilmaz!', bn: 'আবার দেখা হবে, Herr Yilmaz!', extra: ['Tschüss'] },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Ich wohne in {city}.', en: 'I live in {city}.', bn: 'আমি {city}-তে থাকি।' } },
      { kind: 'speak', line: { who: ME, de: 'Guten Morgen! Ich bin neu hier.', en: 'Good morning! I am new here.', bn: 'সুপ্রভাত! আমি এখানে নতুন।' } },
    ],
  };

  const e2: Episode = {
    id: 'a1-e2',
    title: 'Im Deutschkurs',
    art: 'classroom',
    summary: s('Erster Tag im Kurs: {name} lernt Ana kennen und füllt ein Formular aus.', 'First day of the course: {name} meets Ana and fills in a form.', 'কোর্সের প্রথম দিন: {name}-এর Ana-র সাথে পরিচয় হয় আর একটি ফর্ম পূরণ করে।'),
    book: book(2, '13–16', 'personal details, numbers and jobs', 'ব্যক্তিগত তথ্য, সংখ্যা ও পেশা', 'Angaben zur Person, Zahlen und Berufen'),
    steps: [
      {
        kind: 'scene',
        art: 'classroom',
        text: t(
          'Monday, 9 o’clock: your German course starts. Twelve people from ten countries. The teacher, Frau Klein, gives everybody a form. Next to you sits a woman with a big smile.',
          'সোমবার, সকাল ৯টা: আপনার জার্মান কোর্স শুরু। দশটি দেশের বারোজন মানুষ। শিক্ষিকা Frau Klein সবাইকে একটি ফর্ম দেন। আপনার পাশে বসেছেন হাসিখুশি এক নারী।',
          'Montag, 9 Uhr: Der Deutschkurs beginnt. Zwölf Leute aus zehn Ländern. Die Lehrerin, Frau Klein, verteilt ein Formular.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: ANA, de: 'Hallo! Ich bin Ana. Und du?', en: 'Hi! I am Ana. And you?', bn: 'হ্যালো! আমি Ana। আর তুমি?' },
          { who: ME, de: 'Ich bin {first}. Woher kommst du, Ana?', en: 'I am {first}. Where are you from, Ana?', bn: 'আমি {first}। তুমি কোথা থেকে এসেছ, Ana?' },
          { who: ANA, de: 'Aus Brasilien. Ich bin Ärztin, aber hier arbeite ich noch nicht.', en: 'From Brazil. I am a doctor, but I am not working here yet.', bn: 'ব্রাজিল থেকে। আমি ডাক্তার, তবে এখানে এখনও কাজ করি না।' },
          { who: ME, de: 'Ich lerne Deutsch und suche Arbeit.', en: 'I am learning German and looking for work.', bn: 'আমি জার্মান শিখছি আর কাজ খুঁজছি।' },
          { who: KLEIN, de: 'So, bitte füllen Sie das Formular aus. Name, Adresse, Telefonnummer.', en: 'So, please fill in the form. Name, address, phone number.', bn: 'আচ্ছা, অনুগ্রহ করে ফর্মটি পূরণ করুন। নাম, ঠিকানা, ফোন নম্বর।' },
          { who: ANA, de: 'Wie alt bist du?', en: 'How old are you?', bn: 'তোমার বয়স কত?' },
          { who: ME, de: 'Das sage ich nicht! Und du?', en: 'I won’t tell! And you?', bn: 'সেটা বলব না! আর তোমার?' },
          { who: ANA, de: 'Ich bin vierunddreißig. Ich bin verheiratet und habe eine Tochter.', en: 'I am thirty-four. I am married and have a daughter.', bn: 'আমার চৌত্রিশ। আমি বিবাহিত আর আমার একটি মেয়ে আছে।' },
        ],
      },
      { kind: 'listen', line: { who: ANA, de: 'Ich bin vierunddreißig.', en: 'I am thirty-four.', bn: 'আমার চৌত্রিশ।' }, options: ['Ich bin vierunddreißig.', 'Ich bin dreiundvierzig.', 'Ich bin vierundzwanzig.'], answer: 0 },
      { kind: 'words', ids: ['vorname', 'familienname', 'adresse', 'telefonnummer', 'alter', 'jahr', 'verheiratet', 'ledig'] },
      {
        kind: 'rule',
        title: t('Numbers 21–99: backwards!', '২১–৯৯ সংখ্যা: উল্টো করে!', 'Zahlen 21–99'),
        text: t(
          'German says the ones first, then the tens: 34 = vier-und-dreißig ("four-and-thirty"). Write it as one word. Tens: zwanzig, dreißig (with ß!), vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig.',
          'জার্মানে আগে একক, পরে দশক বলা হয়: ৩৪ = vier-und-dreißig ("চার-আর-ত্রিশ")। এক শব্দে লিখুন। দশক: zwanzig, dreißig (ß সহ!), vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig।',
          '34 = vierunddreißig: zuerst die Einer, dann die Zehner.',
        ),
        examples: [s('einundzwanzig (21)', 'twenty-one', 'একুশ'), s('siebenundfünfzig (57)', 'fifty-seven', 'সাতান্ন'), s('neunundneunzig (99)', 'ninety-nine', 'নিরানব্বই')],
      },
      {
        kind: 'match',
        prompt: t('Which number is it?', 'কোন সংখ্যা?', 'Welche Zahl?'),
        pairs: [
          ['dreiundvierzig', '43'],
          ['vierunddreißig', '34'],
          ['zweiundsechzig', '62'],
          ['sechsundzwanzig', '26'],
          ['achtzehn', '18'],
        ],
      },
      { kind: 'listen', line: { who: KLEIN, de: 'Meine Telefonnummer ist null eins sieben drei, fünf vier acht.', en: 'My phone number is 0173 548.', bn: 'আমার ফোন নম্বর ০১৭৩ ৫৪৮।' }, question: t('Which number do you hear?', 'কোন নম্বর শুনলেন?', 'Welche Nummer hören Sie?'), options: ['0173 548', '0137 458', '0173 584'], answer: 0 },
      {
        kind: 'rule',
        title: t('wir, ihr, sie: the plural', 'wir, ihr, sie: বহুবচন', 'Verben im Plural'),
        text: t('wir (we) and sie (they) → -en, like Sie. ihr (you, plural, friends) → -t. sein (to be) is irregular: ich bin, du bist, er/sie ist, wir sind, ihr seid, sie/Sie sind.', 'wir (আমরা) আর sie (তারা) → -en, Sie-এর মতো। ihr (তোমরা) → -t। sein (হওয়া) অনিয়মিত: ich bin, du bist, er/sie ist, wir sind, ihr seid, sie/Sie sind।', 'wir lernen, ihr lernt, sie lernen. sein: ich bin … sie sind.'),
        examples: [s('Wir lernen Deutsch.', 'We are learning German.', 'আমরা জার্মান শিখছি।'), s('Woher kommt ihr?', 'Where are you (all) from?', 'তোমরা কোথা থেকে এসেছ?'), s('Ana ist Ärztin.', 'Ana is a doctor.', 'Ana ডাক্তার।')],
      },
      { kind: 'choice', question: 'Wir ___ Deutsch.', options: ['lernen', 'lernt', 'lernst'], answer: 0, why: t('wir → -en.', 'wir → -en।', 'wir lernen.') },
      { kind: 'choice', question: 'Ana ___ Ärztin.', options: ['ist', 'bist', 'sind'], answer: 0, why: t('er/sie → ist.', 'er/sie → ist।', 'sie ist.') },
      { kind: 'choice', question: 'Ana arbeitet hier ___.', options: ['noch nicht', 'nicht noch', 'kein'], answer: 0, why: t('"noch nicht" = not yet. nicht comes after the verb and the object.', '"noch nicht" = এখনও না। nicht verb-এর পরে বসে।', 'noch nicht = not yet.') },
      {
        kind: 'tip',
        title: t('Jobs for men and women', 'পুরুষ ও নারীর পেশা', 'Berufe: männlich und weiblich'),
        text: t('Most German jobs have a female form with -in: Lehrer → Lehrerin, Arzt → Ärztin, Verkäufer → Verkäuferin. Use the form that fits the person.', 'বেশিরভাগ জার্মান পেশার -in দিয়ে নারী রূপ আছে: Lehrer → Lehrerin, Arzt → Ärztin, Verkäufer → Verkäuferin। ব্যক্তি অনুযায়ী রূপ ব্যবহার করুন।', 'Lehrer – Lehrerin, Arzt – Ärztin.'),
      },
      { kind: 'words', ids: ['arbeiten', 'lernen', 'aerztin', 'kurs', 'formular'] },
      {
        kind: 'roleplay',
        title: t('Frau Klein asks for your details', 'Frau Klein আপনার তথ্য জানতে চান', 'Frau Klein fragt nach Ihren Daten'),
        turns: [
          { who: KLEIN, de: 'Wie ist Ihr Familienname?', en: 'What is your surname?', bn: 'আপনার পারিবারিক নাম কী?' },
          { who: ME, you: true, de: 'Mein Familienname ist {last}.', en: 'My surname is {last}.', bn: 'আমার পারিবারিক নাম {last}।', extra: ['heißt'] },
          { who: KLEIN, de: 'Und wo wohnen Sie?', en: 'And where do you live?', bn: 'আর আপনি কোথায় থাকেন?' },
          { who: ME, you: true, de: 'Ich wohne in {city}, Rosenstraße zwölf.', en: 'I live in {city}, Rosenstraße 12.', bn: 'আমি {city}-তে থাকি, Rosenstraße ১২।', extra: ['aus'] },
          { who: KLEIN, de: 'Danke. Und was machen Sie hier in Deutschland?', en: 'Thanks. And what do you do here in Germany?', bn: 'ধন্যবাদ। আর আপনি এখানে জার্মানিতে কী করেন?' },
          { who: ME, you: true, de: 'Ich lerne Deutsch und suche Arbeit.', en: 'I am learning German and looking for work.', bn: 'আমি জার্মান শিখছি আর কাজ খুঁজছি।', extra: ['lernst'] },
        ],
      },
      { kind: 'dictate', line: { who: ANA, de: 'Ich bin verheiratet.', en: 'I am married.', bn: 'আমি বিবাহিত।' } },
      { kind: 'speak', line: { who: ME, de: 'Ich lerne Deutsch und suche Arbeit.', en: 'I am learning German and looking for work.', bn: 'আমি জার্মান শিখছি আর কাজ খুঁজছি।' } },
      {
        kind: 'write',
        task: t('Write 4 sentences about yourself: name, country, city, what you do.', 'নিজের সম্পর্কে ৪টি বাক্য লিখুন: নাম, দেশ, শহর, কী করেন।', 'Schreiben Sie 4 Sätze über sich.'),
        model: 'Ich heiße {first} {last}. Ich komme aus {country}. Ich wohne in {city}. Ich lerne Deutsch.',
        checklist: [t('Verb in position 2.', 'verb দ্বিতীয় স্থানে।', 'Verb auf Position 2.'), t('ich → verb ends in -e.', 'ich → verb-এর শেষে -e।', 'ich → -e.')],
      },
    ],
  };

  const e3: Episode = {
    id: 'a1-e3',
    title: 'Das ist meine Familie.',
    art: 'cafe',
    summary: s('In der Pause zeigt Ana Fotos von ihrer Familie.', 'In the break, Ana shows photos of her family.', 'বিরতিতে Ana তার পরিবারের ছবি দেখায়।'),
    book: book(3, '17–20', 'family and languages', 'পরিবার ও ভাষা', 'Familie und Sprachen'),
    steps: [
      {
        kind: 'scene',
        art: 'cafe',
        text: t('Coffee break in the course café. Ana takes out her phone: "Look, my family!"', 'কোর্সের ক্যাফেতে কফি বিরতি। Ana ফোন বের করে: "দেখো, আমার পরিবার!"', 'Kaffeepause. Ana zeigt Fotos auf dem Handy: „Schau mal, meine Familie!"'),
      },
      {
        kind: 'story',
        lines: [
          { who: ANA, de: 'Schau mal! Das ist mein Mann Paulo. Und das ist meine Tochter Lia.', en: 'Look! This is my husband Paulo. And this is my daughter Lia.', bn: 'দেখো! এ আমার স্বামী Paulo। আর এ আমার মেয়ে Lia।' },
          { who: ME, de: 'Sie ist süß! Wie alt ist sie?', en: 'She is sweet! How old is she?', bn: 'ও খুব মিষ্টি! ওর বয়স কত?' },
          { who: ANA, de: 'Drei. Und das hier sind meine Eltern in Brasilien.', en: 'Three. And these are my parents in Brazil.', bn: 'তিন। আর এরা ব্রাজিলে থাকা আমার বাবা-মা।' },
          { who: ANA, de: 'Hast du Geschwister?', en: 'Do you have brothers or sisters?', bn: 'তোমার কি ভাইবোন আছে?' },
          { who: ME, de: 'Ja, einen Bruder und eine Schwester. Sie wohnen in {country}.', en: 'Yes, a brother and a sister. They live in {country}.', bn: 'হ্যাঁ, এক ভাই আর এক বোন। ওরা {country}-তে থাকে।' },
          { who: ANA, de: 'Sprichst du Englisch?', en: 'Do you speak English?', bn: 'তুমি কি ইংরেজি বলো?' },
          { who: ME, de: 'Ja, gut. Und Deutsch spreche ich ein bisschen.', en: 'Yes, well. And I speak a little German.', bn: 'হ্যাঁ, ভালো। আর জার্মান একটু বলি।' },
          { who: ANA, de: 'Ich auch! Aber nicht mehr lange – bald sprechen wir super Deutsch!', en: 'Me too! But not for long – soon we will speak great German!', bn: 'আমিও! তবে বেশিদিন না – শিগগির আমরা দারুণ জার্মান বলব!' },
        ],
      },
      { kind: 'listen', line: { who: ANA, de: 'Hast du Geschwister?', en: 'Do you have brothers or sisters?', bn: 'তোমার কি ভাইবোন আছে?' }, options: ['Hast du Geschwister?', 'Hast du Kinder?', 'Hast du Eltern?'], answer: 0 },
      { kind: 'words', ids: ['familie', 'mutter', 'vater', 'eltern', 'bruder', 'schwester', 'geschwister', 'sohn', 'tochter'] },
      {
        kind: 'match',
        prompt: t('Who is who?', 'কে কে?', 'Wer ist wer?'),
        pairs: [
          ['Mutter und Vater', 'die Eltern'],
          ['Bruder und Schwester', 'die Geschwister'],
          ['Sohn und Tochter', 'die Kinder'],
          ['Paulo für Ana', 'der Mann'],
        ],
      },
      {
        kind: 'rule',
        title: t('mein / meine – dein / deine', 'mein / meine – dein / deine', 'mein / meine – dein / deine'),
        text: t('Before der- and das-words: mein, dein (my, your). Before die-words and plurals: meine, deine.', 'der- আর das-শব্দের আগে: mein, dein (আমার, তোমার)। die-শব্দ আর বহুবচনের আগে: meine, deine।', 'der/das → mein, die/Plural → meine.'),
        examples: [s('Das ist mein Bruder.', 'This is my brother.', 'এ আমার ভাই।'), s('Das ist meine Schwester.', 'This is my sister.', 'এ আমার বোন।'), s('Wo wohnen deine Eltern?', 'Where do your parents live?', 'তোমার বাবা-মা কোথায় থাকেন?')],
      },
      { kind: 'choice', question: 'Das ist ___ Tochter.', options: ['meine', 'mein', 'meinen'], answer: 0, why: t('die Tochter → meine.', 'die Tochter → meine।', 'die Tochter → meine.') },
      { kind: 'choice', question: 'Wie heißt ___ Vater?', options: ['dein', 'deine', 'du'], answer: 0, why: t('der Vater → dein.', 'der Vater → dein।', 'der Vater → dein.') },
      {
        kind: 'rule',
        title: t('Yes/no questions and "doch"', 'হ্যাঁ/না প্রশ্ন আর "doch"', 'Ja/Nein-Fragen und doch'),
        text: t('In a yes/no question the verb comes first: Sprichst du Englisch? Answer ja or nein. If the question has "nicht" and you mean yes, say doch!', 'হ্যাঁ/না প্রশ্নে verb প্রথমে বসে: Sprichst du Englisch? উত্তর ja বা nein। প্রশ্নে "nicht" থাকলে আর আপনি হ্যাঁ বলতে চাইলে বলুন doch!', 'Verb auf Position 1. Negative Frage + positive Antwort: doch.'),
        examples: [s('Sprichst du Englisch? – Ja.', 'Do you speak English? – Yes.', 'তুমি কি ইংরেজি বলো? – হ্যাঁ।'), s('Sprichst du nicht Deutsch? – Doch, ein bisschen!', 'Don’t you speak German? – Yes I do, a little!', 'তুমি কি জার্মান বলো না? – বলি তো, একটু!')],
      },
      { kind: 'choice', question: 'Hast du keine Geschwister? – ___, einen Bruder!', options: ['Doch', 'Ja', 'Nein'], answer: 0, why: t('A negative question answered with yes → doch.', 'না-বাচক প্রশ্নের হ্যাঁ উত্তর → doch।', 'Negative Frage, positive Antwort → doch.') },
      {
        kind: 'rule',
        title: t('sprechen: e becomes i', 'sprechen: e হয়ে যায় i', 'sprechen: e → i'),
        text: t('Some verbs change their vowel with du and er/sie: ich spreche, du sprichst, er/sie spricht. The plural is normal again: wir sprechen.', 'কিছু verb du আর er/sie-এর সাথে স্বরধ্বনি বদলায়: ich spreche, du sprichst, er/sie spricht। বহুবচন আবার স্বাভাবিক: wir sprechen।', 'ich spreche, du sprichst, er spricht.'),
        examples: [s('Ana spricht Portugiesisch.', 'Ana speaks Portuguese.', 'Ana পর্তুগিজ বলে।'), s('Sprichst du Englisch?', 'Do you speak English?', 'তুমি কি ইংরেজি বলো?')],
      },
      { kind: 'words', ids: ['sprechen', 'sprache', 'ein-bisschen'] },
      { kind: 'build', prompt: t('Build: "Do you speak English?"', 'সাজান: "তুমি কি ইংরেজি বলো?"', 'Bauen Sie die Frage.'), answer: ['Sprichst', 'du', 'Englisch?'], extra: ['Sprechst'] },
      {
        kind: 'roleplay',
        title: t('Ana asks about your family', 'Ana আপনার পরিবার নিয়ে জানতে চায়', 'Ana fragt nach Ihrer Familie'),
        turns: [
          { who: ANA, de: 'Wo wohnt deine Familie?', en: 'Where does your family live?', bn: 'তোমার পরিবার কোথায় থাকে?' },
          { who: ME, you: true, de: 'Meine Familie wohnt in {country}.', en: 'My family lives in {country}.', bn: 'আমার পরিবার {country}-তে থাকে।', extra: ['Mein'] },
          { who: ANA, de: 'Welche Sprachen sprichst du?', en: 'Which languages do you speak?', bn: 'তুমি কোন কোন ভাষা বলো?' },
          { who: ME, you: true, de: 'Ich spreche Englisch und ein bisschen Deutsch.', en: 'I speak English and a little German.', bn: 'আমি ইংরেজি আর একটু জার্মান বলি।', extra: ['spricht'] },
        ],
      },
      { kind: 'dictate', line: { who: ANA, de: 'Das ist meine Tochter.', en: 'This is my daughter.', bn: 'এ আমার মেয়ে।' } },
      { kind: 'speak', line: { who: ME, de: 'Ich spreche ein bisschen Deutsch.', en: 'I speak a little German.', bn: 'আমি একটু জার্মান বলি।' } },
    ],
  };

  const test: Episode = {
    id: 'a1-m1-test',
    title: 'Test: Modul 1',
    art: 'classroom',
    summary: s('Was können Sie schon? Begrüßen, sich vorstellen, Familie.', 'What can you do already? Greetings, introducing yourself, family.', 'আপনি এখন কী পারেন? শুভেচ্ছা, পরিচয় দেওয়া, পরিবার।'),
    book: t('Now do the Modul-Plus pages 21–24 in your Kursbuch (Menschen A1.1).', 'এবার Kursbuch-এর (Menschen A1.1) Modul-Plus পৃষ্ঠা ২১–২৪ করুন।', 'Machen Sie jetzt die Modul-Plus-Seiten 21–24 im Kursbuch.'),
    steps: [
      { kind: 'listen', line: { who: WAGNER, de: 'Guten Abend! Wie geht es Ihnen?', en: 'Good evening! How are you?', bn: 'শুভ সন্ধ্যা! আপনি কেমন আছেন?' }, question: t('What time of day is it?', 'দিনের কোন সময়?', 'Welche Tageszeit ist es?'), options: ['Abend', 'Morgen', 'Mittag'], answer: 0 },
      { kind: 'choice', question: 'Ihr ___ aus Brasilien?', options: ['kommt', 'kommen', 'kommst'], answer: 0, why: t('ihr → -t.', 'ihr → -t।', 'ihr kommt.') },
      { kind: 'choice', question: 'Wo ___ du?', options: ['wohnst', 'wohnt', 'wohne'], answer: 0, why: t('du → -st.', 'du → -st।', 'du wohnst.') },
      { kind: 'choice', question: 'Ana ___ Portugiesisch.', options: ['spricht', 'sprecht', 'sprichst'], answer: 0, why: t('er/sie spricht (e → i).', 'er/sie spricht (e → i)।', 'sie spricht.') },
      { kind: 'choice', question: 'Das sind ___ Eltern.', options: ['meine', 'mein', 'meiner'], answer: 0, why: t('Plural → meine.', 'বহুবচন → meine।', 'Plural → meine.') },
      { kind: 'match', prompt: t('Numbers', 'সংখ্যা', 'Zahlen'), pairs: [['siebzehn', '17'], ['siebzig', '70'], ['fünfundachtzig', '85'], ['dreizehn', '13']] },
      { kind: 'build', listen: { who: ANA }, answer: ['Ich', 'habe', 'eine', 'Tochter.'], extra: ['einen'] },
      { kind: 'dictate', line: { who: KLEIN, de: 'Wie ist Ihre Adresse?', en: 'What is your address?', bn: 'আপনার ঠিকানা কী?' } },
      {
        kind: 'write',
        task: t('Write a short message to Ana about your family (3–4 sentences).', 'Ana-কে আপনার পরিবার নিয়ে ছোট বার্তা লিখুন (৩–৪ বাক্য)।', 'Schreiben Sie Ana über Ihre Familie.'),
        model: 'Hallo Ana, meine Familie wohnt in {country}. Ich habe einen Bruder und eine Schwester. Meine Mutter spricht ein bisschen Englisch. Bis morgen! {first}',
        checklist: [t('mein / meine correct.', 'mein / meine ঠিক আছে।', 'mein / meine richtig.'), t('Greeting and your name at the end.', 'শুরুতে সম্বোধন আর শেষে নাম।', 'Gruß und Name.')],
      },
    ],
  };

  return fillDeep(
    {
      number: 1,
      title: 'Hallo! Neu in {city}',
      summary: s(
        '{name} ist neu in {city}, lernt die Nachbarin, den Kurs und Ana kennen.',
        '{name} is new in {city} and meets the neighbour, the course and Ana.',
        '{name} {city}-তে নতুন, প্রতিবেশী, কোর্স আর Ana-র সাথে পরিচয় হয়।',
      ),
      episodes: [e1, e2, e3, test],
    },
    p,
  );
}
