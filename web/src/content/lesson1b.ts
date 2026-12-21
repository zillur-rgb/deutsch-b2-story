import type { Episode } from './types';

const book = (topic: string, topicBn: string, topicDe: string) => ({
  en: `In your book (Lektion 1: Kursbuch p. 11–20, Arbeitsbuch p. 215–223), now do the exercises on ${topic}.`,
  bn: `এবার বইয়ে (Lektion 1: Kursbuch পৃ. ১১–২০, Arbeitsbuch পৃ. ২১৫–২২৩) ${topicBn} অনুশীলনগুলো করুন।`,
  de: `Machen Sie jetzt im Buch (Lektion 1: Kursbuch S. 11–20, Arbeitsbuch S. 215–223) die Übungen zu ${topicDe}.`,
});

export const episode4: Episode = {
  id: 'l1-e4',
  title: 'Schule und Ausbildung',
  summary: {
    en: 'Karim from the B2 course asks Zillur about school and training in Germany.',
    bn: 'B2 কোর্সের বন্ধু Karim জার্মানির স্কুল ও প্রশিক্ষণ নিয়ে জানতে চায়।',
    de: 'Karim aus dem B2-Kurs fragt nach Schule und Ausbildung in Deutschland.',
  },
  book: book('the school system, kein/nicht and statistics', 'স্কুল ব্যবস্থা, kein/nicht ও পরিসংখ্যান বিষয়ক', 'Schulsystem, kein/nicht und Statistik'),
  steps: [
    {
      kind: 'story',
      lines: [
        { who: 'Karim', de: 'Zillur, ich verstehe das Schulsystem hier nicht.', en: 'Zillur, I do not understand the school system here.', bn: 'Zillur, আমি এখানকার স্কুল ব্যবস্থাটা বুঝি না।' },
        { who: 'Zillur', de: 'Zuerst besuchen alle Kinder die Grundschule, meistens vier Jahre lang.', en: 'First all children attend primary school, usually for four years.', bn: 'প্রথমে সব শিশু প্রাইমারি স্কুলে যায়, সাধারণত চার বছর।' },
        { who: 'Zillur', de: 'Danach gibt es zum Beispiel die Hauptschule, die Realschule, die Gesamtschule und das Gymnasium.', en: 'After that there are, for example, Hauptschule, Realschule, comprehensive school and Gymnasium.', bn: 'এরপর আছে যেমন Hauptschule, Realschule, Gesamtschule আর Gymnasium।' },
        { who: 'Karim', de: 'Und muss jeder studieren?', en: 'And does everyone have to study at university?', bn: 'সবাইকে কি বিশ্ববিদ্যালয়ে পড়তে হয়?' },
        { who: 'Zillur', de: 'Nein, nicht jeder. Viele machen eine Ausbildung. Man braucht dafür kein Abitur.', en: 'No, not everyone. Many do vocational training. You do not need the Abitur for it.', bn: 'না, সবাইকে না। অনেকে Ausbildung করে। এর জন্য Abitur লাগে না।' },
      ],
    },
    { kind: 'words', ids: ['schule', 'abitur', 'ausbildung', 'studium', 'haelfte', 'drittel'] },
    {
      kind: 'rule',
      title: { en: 'kein or nicht?', bn: 'kein নাকি nicht?', de: 'kein oder nicht?' },
      text: {
        en: '"kein" negates a noun with "ein" or with no article. "nicht" negates verbs, adjectives, names and nouns with der/die/das or mein.',
        bn: '"ein" যুক্ত বা article ছাড়া noun-এর আগে "kein"। verb, adjective, নাম, আর der/die/das বা mein যুক্ত noun-এর জন্য "nicht"।',
        de: '„kein": Nomen mit „ein" oder ohne Artikel. „nicht": Verben, Adjektive, Namen und Nomen mit der/die/das oder mein.',
      },
      examples: [
        { de: 'Ich habe kein Abitur.', en: 'I have no Abitur.', bn: 'আমার Abitur নেই।' },
        { de: 'Das verstehe ich nicht.', en: 'I do not understand that.', bn: 'আমি এটা বুঝি না।' },
        { de: 'Das ist nicht mein Computer.', en: 'That is not my computer.', bn: 'এটা আমার কম্পিউটার না।' },
      ],
    },
    {
      kind: 'rule',
      title: { en: 'Talking about numbers', bn: 'সংখ্যা ও অনুপাত বলা', de: 'Mengenangaben' },
      text: {
        en: 'die Hälfte = 50 %, ein Drittel ≈ 33 %, ein Viertel = 25 %, jeder Zehnte = 10 %. Equal: so … wie. Different: -er als.',
        bn: 'die Hälfte = ৫০%, ein Drittel ≈ ৩৩%, ein Viertel = ২৫%, jeder Zehnte = ১০%। সমান হলে so … wie, কমবেশি হলে -er als।',
        de: 'die Hälfte = 50 %, ein Drittel ≈ 33 %, ein Viertel = 25 %, jeder Zehnte = 10 %. Gleich: so … wie. Ungleich: -er als.',
      },
      examples: [
        { de: 'Ein Viertel des Kurses sucht eine Ausbildung.', en: 'A quarter of the course is looking for training.', bn: 'কোর্সের এক-চতুর্থাংশ Ausbildung খুঁজছে।' },
        { de: 'Die Ausbildung ist kürzer als das Studium.', en: 'Training is shorter than university.', bn: 'Ausbildung বিশ্ববিদ্যালয়ের পড়ার চেয়ে ছোট।' },
      ],
    },
    { kind: 'choice', question: 'Karim hat ___ Auto.', options: ['nicht', 'kein', 'keine'], answer: 1, why: { en: 'das Auto, ein Auto → kein Auto.', bn: 'das Auto, ein Auto → kein Auto।', de: 'das Auto, ein Auto → kein Auto.' } },
    { kind: 'choice', question: 'Ich studiere ___.', options: ['kein', 'nicht', 'keine'], answer: 1, why: { en: 'Negating a verb: nicht.', bn: 'verb-কে না করতে nicht।', de: 'Verben verneint man mit „nicht".' } },
    { kind: 'choice', question: '5 von 20 Personen sind …', options: ['die Hälfte', 'ein Drittel', 'ein Viertel'], answer: 2, why: { en: '5 of 20 = 25 %.', bn: '২০ জনে ৫ জন = ২৫%।', de: '5 von 20 = 25 %.' } },
    { kind: 'build', prompt: { en: 'Build: "You do not need the Abitur."', bn: 'সাজান: "Abitur লাগে না।"', de: 'Bauen Sie den Satz.' }, answer: ['Man', 'braucht', 'kein', 'Abitur.'] },
    { kind: 'match', prompt: { en: 'Match.', bn: 'মেলান।', de: 'Ordnen Sie zu.' }, pairs: [['die Grundschule', 'die erste Schule'], ['das Gymnasium', 'führt zum Abitur'], ['die Ausbildung', 'Lernen im Betrieb und in der Berufsschule'], ['das Studium', 'an einer Universität oder Hochschule']] },
    {
      kind: 'rule',
      title: { en: 'Pronunciation: s and z', bn: 'উচ্চারণ: s ও z', de: 'Aussprache: s und z' },
      text: {
        en: '"s" before a vowel is voiced (like English z). "ss" and "ß" are sharp. "z" is [ts].',
        bn: 'vowel-এর আগে "s" ইংরেজি z-এর মতো। "ss" ও "ß" স্পষ্ট "স"। "z" হলো "ৎস"।',
        de: '„s" vor Vokal ist stimmhaft, „ss/ß" stimmlos, „z" ist [ts].',
      },
      examples: [{ de: 'sieben, die Klasse, der Fuß, zehn', en: 'seven, class, foot, ten', bn: 'সাত, ক্লাস, পা, দশ' }],
    },
  ],
};

export const episode5: Episode = {
  id: 'l1-e5',
  title: 'Lernen mit Freunden',
  summary: {
    en: 'Zillur and Karim share how they learn and practise word order.',
    bn: 'Zillur ও Karim পড়ার কৌশল শেয়ার করে আর শব্দক্রম অনুশীলন করে।',
    de: 'Zillur und Karim tauschen Lernstrategien aus.',
  },
  book: book('learning strategies, word order and the dialogue game', 'পড়ার কৌশল, শব্দক্রম ও সংলাপ-খেলা বিষয়ক', 'Lernstrategien, Satzstellung und dem Dialogspiel'),
  steps: [
    {
      kind: 'story',
      lines: [
        { who: 'Karim', de: 'Wie hast du für B2 gelernt?', en: 'How did you study for B2?', bn: 'তুমি B2-এর জন্য কীভাবে পড়েছিলে?' },
        { who: 'Zillur', de: 'Freitags habe ich einen IT-Begriff laut auf Deutsch erklärt.', en: 'On Fridays I explained an IT term aloud in German.', bn: 'প্রতি শুক্রবার আমি একটি IT বিষয় জার্মানে জোরে বুঝিয়ে বলতাম।' },
        { who: 'Karim', de: 'Gute Idee. Ich mache Lernplakate und hänge sie in die Küche.', en: 'Good idea. I make study posters and hang them in the kitchen.', bn: 'ভালো বুদ্ধি। আমি পোস্টার বানিয়ে রান্নাঘরে টাঙাই।' },
        { who: 'Zillur', de: 'Am wichtigsten ist: viel üben und einen Lernpartner haben.', en: 'Most important: practise a lot and have a study partner.', bn: 'সবচেয়ে জরুরি: বেশি অনুশীলন আর একজন পড়ার সঙ্গী।' },
      ],
    },
    { kind: 'words', ids: ['lernpartner', 'ueben', 'wiederholen'] },
    {
      kind: 'rule',
      title: { en: 'The verb stays second', bn: 'verb সবসময় দ্বিতীয় স্থানে', de: 'Verb auf Position 2' },
      text: {
        en: 'In a statement the verb is in position 2. If something else starts the sentence, the subject moves behind the verb.',
        bn: 'সাধারণ বাক্যে verb দ্বিতীয় স্থানে থাকে। অন্য কিছু দিয়ে বাক্য শুরু হলে subject verb-এর পরে যায়।',
        de: 'Im Aussagesatz steht das Verb auf Position 2. Steht vorne etwas anderes, kommt das Subjekt nach dem Verb.',
      },
      examples: [
        { de: 'Ich lerne freitags.', en: 'I study on Fridays.', bn: 'আমি শুক্রবারে পড়ি।' },
        { de: 'Freitags lerne ich.', en: 'On Fridays I study.', bn: 'শুক্রবারে আমি পড়ি।' },
      ],
    },
    { kind: 'build', prompt: { en: 'Start with "Heute": "Today I am revising the words."', bn: '"Heute" দিয়ে শুরু করুন: "আজ আমি শব্দগুলো পুনরাবৃত্তি করছি।"', de: 'Beginnen Sie mit „Heute".' }, answer: ['Heute', 'wiederhole', 'ich', 'die', 'Wörter.'] },
    { kind: 'build', prompt: { en: 'Start with "In der Küche".', bn: '"In der Küche" দিয়ে শুরু করুন।', de: 'Beginnen Sie mit „In der Küche".' }, answer: ['In der Küche', 'hängen', 'meine', 'Lernplakate.'] },
    { kind: 'choice', question: 'Welcher Satz ist richtig?', options: ['Am Abend ich lerne.', 'Am Abend lerne ich.', 'Am Abend lernen ich.'], answer: 1, why: { en: 'Verb in position 2, then the subject.', bn: 'verb দ্বিতীয় স্থানে, তারপর subject।', de: 'Verb auf Position 2, dann das Subjekt.' } },
    {
      kind: 'rule',
      title: { en: 'Many consonants together', bn: 'পাশাপাশি অনেক ব্যঞ্জনবর্ণ', de: 'Konsonantenhäufungen' },
      text: {
        en: 'Do not add a vowel between consonants. Practise slowly, then faster.',
        bn: 'ব্যঞ্জনবর্ণের মাঝে কোনো স্বর যোগ করবেন না। আগে ধীরে, পরে দ্রুত বলুন।',
        de: 'Keinen Vokal dazwischen sprechen. Erst langsam, dann schneller.',
      },
      examples: [{ de: 'du sprichst, der Herbst, die Pflanze', en: 'you speak, autumn, plant', bn: 'তুমি বলো, শরৎকাল, গাছ' }],
    },
    {
      kind: 'write',
      task: { en: 'Answer Karim: how do you learn German? Give two strategies.', bn: 'Karim-কে উত্তর দিন: আপনি কীভাবে জার্মান শেখেন? দুটি কৌশল লিখুন।', de: 'Antworten Sie Karim: Wie lernen Sie Deutsch? Nennen Sie zwei Strategien.' },
      model: 'Hallo Karim, ich lerne jeden Tag 20 Minuten neue Wörter. Am Wochenende spreche ich mit meinem Lernpartner. Das hilft mir sehr. Viele Grüße',
      checklist: [
        { en: 'Greeting and closing.', bn: 'শুরুতে সম্ভাষণ ও শেষে বিদায়।', de: 'Anrede und Gruß.' },
        { en: 'Two strategies.', bn: 'দুটি কৌশল আছে।', de: 'Zwei Strategien.' },
      ],
    },
  ],
};

export const episode6: Episode = {
  id: 'l1-test',
  title: 'Test: Lektion 1',
  summary: {
    en: 'Check what you remember: reading, a phone note and a short email.',
    bn: 'যা শিখলেন তা যাচাই করুন: পড়া, ফোন-নোট ও ছোট ইমেইল।',
    de: 'Lernzielkontrolle: Lesen, Telefonnotiz und eine kurze E-Mail.',
  },
  book: {
    en: 'Now do the Lernzielkontrolle in your Arbeitsbuch after page 223.',
    bn: 'এবার Arbeitsbuch-এ ২২৩ পৃষ্ঠার পরের Lernzielkontrolle করুন।',
    de: 'Machen Sie jetzt die Lernzielkontrolle im Arbeitsbuch nach Seite 223.',
  },
  steps: [
    {
      kind: 'story',
      lines: [
        { who: 'Text', de: 'Nach der Schule wollte Mira sofort Geld verdienen. Sie hat deshalb nicht studiert, sondern eine Ausbildung zur Fachinformatikerin gemacht. Die Ausbildung hat drei Jahre gedauert. Heute arbeitet sie in einer Klinik. Später möchte sie vielleicht noch studieren.', en: 'After school Mira wanted to earn money at once. So she did not go to university but trained as an IT specialist. The training took three years. Today she works at a clinic. Later she might study.', bn: 'স্কুল শেষে Mira সাথে সাথে আয় করতে চেয়েছিল। তাই সে বিশ্ববিদ্যালয়ে না গিয়ে IT বিশেষজ্ঞ হিসেবে Ausbildung করেছে। প্রশিক্ষণ তিন বছরের ছিল। এখন সে একটি ক্লিনিকে কাজ করে। পরে হয়তো পড়বে।' },
      ],
    },
    { kind: 'choice', question: 'Mira hat an einer Universität studiert.', options: ['richtig', 'falsch'], answer: 1, why: { en: 'She did vocational training.', bn: 'সে Ausbildung করেছে।', de: 'Sie hat eine Ausbildung gemacht.' } },
    { kind: 'choice', question: 'Die Ausbildung hat drei Jahre gedauert.', options: ['richtig', 'falsch'], answer: 0, why: { en: 'The text says three years.', bn: 'লেখায় তিন বছর বলা আছে।', de: 'Im Text steht: drei Jahre.' } },
    { kind: 'choice', question: 'Mira will auf keinen Fall studieren.', options: ['richtig', 'falsch'], answer: 1, why: { en: 'She might study later.', bn: 'পরে হয়তো পড়বে।', de: 'Vielleicht studiert sie später.' } },
    {
      kind: 'story',
      lines: [
        { who: 'Telefon', de: 'Guten Tag, hier ist Weber von der Berufsberatung. Ihr Termin am Dienstag fällt leider aus. Können Sie am Donnerstag um halb elf kommen? Bringen Sie bitte Ihren Lebenslauf mit.', en: 'Hello, Weber from career advice. Your Tuesday appointment is cancelled. Can you come on Thursday at half past ten? Please bring your CV.', bn: 'হ্যালো, ক্যারিয়ার পরামর্শ কেন্দ্র থেকে Weber। আপনার মঙ্গলবারের অ্যাপয়েন্টমেন্ট বাতিল। বৃহস্পতিবার সাড়ে দশটায় আসতে পারবেন? CV সাথে আনবেন।' },
      ],
    },
    { kind: 'choice', question: 'Wann ist der neue Termin?', options: ['Dienstag, 10:30 Uhr', 'Donnerstag, 10:30 Uhr', 'Donnerstag, 11:30 Uhr'], answer: 1, why: { en: '"halb elf" is 10:30.', bn: '"halb elf" মানে ১০:৩০।', de: '„halb elf" ist 10:30 Uhr.' } },
    { kind: 'choice', question: 'Was soll Zillur mitbringen?', options: ['seinen Lebenslauf', 'sein Zeugnis', 'seinen Laptop'], answer: 0, why: { en: 'Please bring your CV.', bn: 'CV আনতে বলেছে।', de: 'Er soll den Lebenslauf mitbringen.' } },
    {
      kind: 'write',
      task: { en: 'Write to a friend about your work experience (about 50 words).', bn: 'আপনার কাজের অভিজ্ঞতা নিয়ে এক বন্ধুকে লিখুন (প্রায় ৫০ শব্দ)।', de: 'Schreiben Sie einem Freund über Ihre Berufserfahrung (ca. 50 Wörter).' },
      model: 'Hallo Karim, du hast nach meiner Berufserfahrung gefragt. Ich habe als Entwickler gearbeitet. Ich habe Webseiten programmiert und im Team gearbeitet. Jetzt möchte ich als Systemadministrator anfangen, weil mir Server und Netzwerke Spaß machen. Was machst du gerade? Viele Grüße, Zillur',
      checklist: [
        { en: 'What did you do before?', bn: 'আগে কী করতেন?', de: 'Was haben Sie früher gemacht?' },
        { en: 'What do you want to do now, and why?', bn: 'এখন কী করতে চান, কেন?', de: 'Was möchten Sie jetzt machen und warum?' },
        { en: 'Ask your friend a question.', bn: 'বন্ধুকে একটি প্রশ্ন করুন।', de: 'Stellen Sie eine Frage.' },
      ],
    },
  ],
};
