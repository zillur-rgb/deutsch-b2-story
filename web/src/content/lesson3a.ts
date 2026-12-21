import type { Episode } from './types';

export const book3 = (topic: string, topicBn: string, topicDe: string) => ({
  en: `In your book (Lektion 3: Kursbuch p. 31–40, Arbeitsbuch p. 235–244), now do the exercises on ${topic}.`,
  bn: `এবার বইয়ে (Lektion 3: Kursbuch পৃ. ৩১–৪০, Arbeitsbuch পৃ. ২৩৫–২৪৪) ${topicBn} অনুশীলনগুলো করুন।`,
  de: `Machen Sie jetzt im Buch (Lektion 3: Kursbuch S. 31–40, Arbeitsbuch S. 235–244) die Übungen zu ${topicDe}.`,
});

export const l3e1: Episode = {
  id: 'l3-e1',
  title: 'Wo finde ich Arbeit?',
  art: 'home',
  summary: {
    en: 'Zillur and Karim look for jobs together and read a job profile on the internet.',
    bn: 'Zillur আর Karim একসাথে চাকরি খোঁজে আর ইন্টারনেটে একটি পেশার বিবরণ পড়ে।',
    de: 'Zillur und Karim suchen gemeinsam Stellen und lesen ein Berufsprofil im Internet.',
  },
  book: book3('information sources and adjective endings', 'তথ্যের উৎস ও adjective-এর শেষাংশ', 'Informationsquellen und Adjektivendungen'),
  steps: [
    {
      kind: 'scene',
      art: 'home',
      text: {
        en: 'Saturday morning. Karim comes over with two coffees. "Where do you actually find jobs here?" he asks. Zillur opens his laptop: there are many ways.',
        bn: 'শনিবার সকাল। Karim দুই কাপ কফি নিয়ে আসে। "এখানে আসলে চাকরি কোথায় পাওয়া যায়?" সে জিজ্ঞেস করে। Zillur ল্যাপটপ খোলে: অনেক উপায় আছে।',
        de: 'Samstagmorgen. Karim kommt mit zwei Kaffee vorbei. „Wo findet man hier eigentlich Arbeit?", fragt er. Zillur öffnet seinen Laptop: Es gibt viele Wege.',
      },
      line: { who: 'Karim', de: 'Wo findet man hier eigentlich eine gute Stelle?', en: 'Where do you actually find a good job here?', bn: 'এখানে আসলে ভালো চাকরি কোথায় পাওয়া যায়?' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Zillur', de: 'Durch die Agentur für Arbeit, durch Jobbörsen im Internet und durch Freunde und Bekannte.', en: 'Through the employment agency, through online job boards and through friends and acquaintances.', bn: 'কর্মসংস্থান অফিসের মাধ্যমে, ইন্টারনেটের জব পোর্টালের মাধ্যমে আর বন্ধু ও পরিচিতদের মাধ্যমে।' },
        { who: 'Karim', de: 'Und durch soziale Netzwerke?', en: 'And through social networks?', bn: 'আর সোশ্যাল নেটওয়ার্কের মাধ্যমে?' },
        { who: 'Zillur', de: 'Genau. In der IT ist ein gutes Profil auf LinkedIn sehr wichtig.', en: 'Exactly. In IT a good LinkedIn profile is very important.', bn: 'ঠিক তাই। IT-তে LinkedIn-এ একটি ভালো প্রোফাইল খুব জরুরি।' },
        { who: 'Karim', de: 'Was steht denn in diesem Berufsprofil hier?', en: 'So what does this job profile here say?', bn: 'এই পেশার বিবরণে কী লেখা আছে?' },
        { who: 'Zillur', de: 'Der neue Administrator betreut das ganze Netzwerk und hilft den Kollegen bei technischen Problemen.', en: 'The new administrator looks after the whole network and helps colleagues with technical problems.', bn: 'নতুন অ্যাডমিনিস্ট্রেটর পুরো নেটওয়ার্ক দেখাশোনা করেন আর সহকর্মীদের প্রযুক্তিগত সমস্যায় সাহায্য করেন।' },
        { who: 'Karim', de: 'Das passt doch genau zu dir!', en: 'That fits you exactly!', bn: 'এটা তো একদম তোমার সাথে মিলে যায়!' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Zillur', de: 'In der IT ist ein gutes Profil auf LinkedIn sehr wichtig.', en: 'In IT a good LinkedIn profile is very important.', bn: 'IT-তে LinkedIn-এ একটি ভালো প্রোফাইল খুব জরুরি।' },
      options: ['In der IT ist ein gutes Profil auf LinkedIn sehr wichtig.', 'In der IT ist ein guter Lebenslauf sehr wichtig.', 'In der IT ist das Profil nicht so wichtig.'],
      answer: 0,
    },
    { kind: 'words', ids: ['fachkraft', 'berufsfeld', 'gefragt', 'vollzeit', 'teilzeit', 'verantwortung', 'umgang'] },
    {
      kind: 'match',
      prompt: { en: 'Which information source is it?', bn: 'কোন তথ্যের উৎস?', de: 'Welche Informationsquelle ist das?' },
      pairs: [
        ['die Agentur für Arbeit', 'Beratung und Stellen vom Staat'],
        ['die Jobbörse', 'Stellenanzeigen im Internet'],
        ['das soziale Netzwerk', 'ein Profil und Kontakte online'],
        ['die Jobmesse', 'Firmen persönlich kennenlernen'],
        ['Freunde und Bekannte', 'Tipps aus dem eigenen Umfeld'],
      ],
    },
    {
      kind: 'rule',
      title: { en: 'Adjective endings after der, die, das', bn: 'der, die, das-এর পরে adjective-এর শেষাংশ', de: 'Adjektivendungen nach dem bestimmten Artikel' },
      text: {
        en: 'Before a noun, an adjective needs an ending. After der/die/das it is simple: -e in the five "easy" places (nominative singular all genders, accusative feminine and neuter), everywhere else -en.',
        bn: 'নামের আগে adjective-এর একটি শেষাংশ লাগে। der/die/das-এর পরে নিয়মটি সহজ: পাঁচটি "সহজ" জায়গায় -e (তিন লিঙ্গের Nominativ একবচন, স্ত্রীলিঙ্গ ও ক্লীবলিঙ্গের Akkusativ), বাকি সব জায়গায় -en।',
        de: 'Nach der/die/das: -e im Nominativ Singular und im Akkusativ feminin/neutral, sonst überall -en.',
      },
      examples: [
        { de: 'Der neue Administrator betreut das Netzwerk.', en: 'The new administrator looks after the network.', bn: 'নতুন অ্যাডমিনিস্ট্রেটর নেটওয়ার্ক দেখাশোনা করেন।' },
        { de: 'Ich lese die interessante Anzeige.', en: 'I read the interesting ad.', bn: 'আমি আকর্ষণীয় বিজ্ঞাপনটি পড়ি।' },
        { de: 'Er hilft den neuen Kollegen.', en: 'He helps the new colleagues.', bn: 'সে নতুন সহকর্মীদের সাহায্য করে।' },
      ],
    },
    { kind: 'choice', question: 'Der ___ Administrator betreut das Netzwerk.', options: ['neue', 'neuen', 'neuer'], answer: 0, why: { en: 'Nominative masculine after der: -e.', bn: 'der-এর পরে পুংলিঙ্গ Nominativ: -e।', de: 'Nominativ maskulin nach der: -e.' } },
    { kind: 'choice', question: 'Ich spreche mit dem ___ Chef.', options: ['neuen', 'neue', 'neuem'], answer: 0, why: { en: 'Dative after dem: -en.', bn: 'dem-এর পরে Dativ: -en।', de: 'Dativ nach dem: -en.' } },
    { kind: 'choice', question: 'Wir suchen die ___ Stellen im Internet.', options: ['freien', 'freie', 'freier'], answer: 0, why: { en: 'Plural after die: always -en.', bn: 'die-এর পরে বহুবচনে সবসময় -en।', de: 'Plural nach die: -en.' } },
    { kind: 'build', prompt: { en: 'Build: "The new job fits you exactly."', bn: 'সাজান: "নতুন চাকরিটা ঠিক তোমার জন্য।"', de: 'Bauen Sie den Satz.' }, answer: ['Die', 'neue', 'Stelle', 'passt', 'genau', 'zu', 'dir.'], extra: ['neuen'] },
    {
      kind: 'roleplay',
      title: { en: 'Karim asks about the job', bn: 'Karim চাকরি নিয়ে জানতে চায়', de: 'Karim fragt nach der Stelle' },
      turns: [
        { who: 'Karim', de: 'Und wo arbeitet man in diesem Beruf?', en: 'And where do people work in this job?', bn: 'আর এই পেশায় মানুষ কোথায় কাজ করে?' },
        { who: 'Zillur', you: true, de: 'In Firmen, Schulen, Kliniken und in der Verwaltung.', en: 'In companies, schools, clinics and in public administration.', bn: 'কোম্পানি, স্কুল, ক্লিনিক আর প্রশাসনে।', extra: ['im'] },
        { who: 'Karim', de: 'Sind Administratoren gefragt?', en: 'Are administrators in demand?', bn: 'অ্যাডমিনিস্ট্রেটরদের কি চাহিদা আছে?' },
        { who: 'Zillur', you: true, de: 'Ja, in der IT fehlen viele Fachkräfte.', en: 'Yes, IT is short of many skilled workers.', bn: 'হ্যাঁ, IT-তে অনেক দক্ষ কর্মীর অভাব।', extra: ['Fachkraft'] },
        { who: 'Karim', de: 'Dann hast du gute Chancen!', en: 'Then you have good chances!', bn: 'তাহলে তোমার ভালো সুযোগ আছে!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Zillur', de: 'Ich suche eine Stelle in Vollzeit.', en: 'I am looking for a full-time job.', bn: 'আমি একটি পূর্ণকালীন চাকরি খুঁজছি।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Der neue Administrator betreut das ganze Netzwerk.', en: 'The new administrator looks after the whole network.', bn: 'নতুন অ্যাডমিনিস্ট্রেটর পুরো নেটওয়ার্ক দেখাশোনা করেন।' } },
  ],
};

export const l3e2: Episode = {
  id: 'l3-e2',
  title: 'Zuverlässiger Admin sucht …',
  art: 'home',
  summary: {
    en: 'Zillur writes his own job-wanted ad and a short profile for a job portal.',
    bn: 'Zillur নিজের চাকরির বিজ্ঞাপন আর একটি জব পোর্টালের জন্য ছোট প্রোফাইল লেখে।',
    de: 'Zillur schreibt sein eigenes Stellengesuch und ein kurzes Profil für ein Jobportal.',
  },
  book: book3('job-wanted ads and adjectives with ein or without article', 'চাকরির বিজ্ঞাপন ও ein বা আর্টিকেল ছাড়া adjective', 'Stellengesuchen und Adjektiven mit ein oder ohne Artikel'),
  steps: [
    {
      kind: 'scene',
      art: 'home',
      text: {
        en: 'A job-wanted ad is short: who you are, what you can do, what you are looking for. Karim reads an example aloud, then Zillur writes his own.',
        bn: 'চাকরি চেয়ে বিজ্ঞাপন ছোট হয়: আপনি কে, কী পারেন, কী খুঁজছেন। Karim একটি উদাহরণ জোরে পড়ে, তারপর Zillur নিজেরটা লেখে।',
        de: 'Ein Stellengesuch ist kurz: Wer bin ich, was kann ich, was suche ich? Karim liest ein Beispiel vor, dann schreibt Zillur sein eigenes.',
      },
      line: { who: 'Karim', de: 'Freundliche Verkäuferin mit langer Erfahrung sucht eine neue Stelle in Teilzeit.', en: 'Friendly saleswoman with long experience seeks a new part-time job.', bn: 'দীর্ঘ অভিজ্ঞতাসম্পন্ন বন্ধুত্বপূর্ণ বিক্রয়কর্মী একটি নতুন খণ্ডকালীন চাকরি খুঁজছেন।' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Karim', de: 'Siehst du? Ohne Artikel, nur mit Adjektiven. Kurz und klar.', en: 'You see? Without articles, just with adjectives. Short and clear.', bn: 'দেখলে? আর্টিকেল ছাড়া, শুধু adjective দিয়ে। ছোট আর স্পষ্ট।' },
        { who: 'Zillur', de: 'Dann schreibe ich: Zuverlässiger IT-Administrator mit langer Support-Erfahrung …', en: 'Then I will write: Reliable IT administrator with long support experience …', bn: 'তাহলে আমি লিখব: দীর্ঘ সাপোর্ট অভিজ্ঞতাসম্পন্ন নির্ভরযোগ্য IT অ্যাডমিনিস্ট্রেটর …' },
        { who: 'Karim', de: 'Gut! Und was suchst du?', en: 'Good! And what are you looking for?', bn: 'ভালো! আর তুমি কী খুঁজছ?' },
        { who: 'Zillur', de: '… sucht eine feste Stelle in Vollzeit im Ruhrgebiet.', en: '… seeks a permanent full-time job in the Ruhr area.', bn: '… রুর অঞ্চলে একটি স্থায়ী পূর্ণকালীন চাকরি খুঁজছেন।' },
        { who: 'Karim', de: 'Und auf dem Jobportal schreibst du einen längeren Text über dich.', en: 'And on the job portal you write a longer text about yourself.', bn: 'আর জব পোর্টালে তুমি নিজের সম্পর্কে একটু বড় লেখা লিখবে।' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Zillur', de: 'Ich suche eine feste Stelle in Vollzeit im Ruhrgebiet.', en: 'I am looking for a permanent full-time job in the Ruhr area.', bn: 'আমি রুর অঞ্চলে একটি স্থায়ী পূর্ণকালীন চাকরি খুঁজছি।' },
      options: ['Ich suche eine feste Stelle in Vollzeit im Ruhrgebiet.', 'Ich suche eine feste Stelle in Teilzeit im Ruhrgebiet.', 'Ich suche eine neue Stelle in Vollzeit in Köln.'],
      answer: 0,
    },
    { kind: 'words', ids: ['stellengesuch', 'spezialisierung', 'arbeitsablauf', 'fachwortschatz', 'qualifikation'] },
    {
      kind: 'rule',
      title: { en: 'Adjectives after ein and without an article', bn: 'ein-এর পরে ও আর্টিকেল ছাড়া adjective', de: 'Adjektive nach ein und ohne Artikel' },
      text: {
        en: 'After ein/eine/kein the adjective shows the gender where the article does not: ein neuer Chef (der), ein neues Haus (das). Without any article, the adjective takes the ending of der/die/das itself: zuverlässiger Mitarbeiter (der), freundliche Verkäuferin (die), mit langer Erfahrung (der → dative feminine).',
        bn: 'ein/eine/kein-এর পরে আর্টিকেল যেখানে লিঙ্গ দেখায় না, সেখানে adjective দেখায়: ein neuer Chef (der), ein neues Haus (das)। কোনো আর্টিকেল না থাকলে adjective নিজেই der/die/das-এর শেষাংশ নেয়: zuverlässiger Mitarbeiter (der), freundliche Verkäuferin (die), mit langer Erfahrung।',
        de: 'Nach ein zeigt das Adjektiv das Genus: ein neuer Chef, ein neues Haus. Ohne Artikel übernimmt das Adjektiv die Endung des bestimmten Artikels: zuverlässiger Mitarbeiter, mit langer Erfahrung.',
      },
      examples: [
        { de: 'Ein neuer Kollege fängt morgen an.', en: 'A new colleague starts tomorrow.', bn: 'একজন নতুন সহকর্মী কাল শুরু করবেন।' },
        { de: 'Zuverlässiger Mitarbeiter gesucht!', en: 'Reliable employee wanted!', bn: 'নির্ভরযোগ্য কর্মী চাই!' },
        { de: 'Ich habe ein gutes Angebot bekommen.', en: 'I got a good offer.', bn: 'আমি একটি ভালো অফার পেয়েছি।' },
      ],
    },
    { kind: 'choice', question: 'Ein ___ Kollege fängt morgen an.', options: ['neuer', 'neue', 'neuen'], answer: 0, why: { en: 'ein does not show masculine, so the adjective does: -er.', bn: 'ein পুংলিঙ্গ দেখায় না, তাই adjective দেখায়: -er।', de: 'ein zeigt maskulin nicht, das Adjektiv schon: -er.' } },
    { kind: 'choice', question: '___ Mitarbeiter gesucht!', options: ['Zuverlässiger', 'Zuverlässige', 'Zuverlässigen'], answer: 0, why: { en: 'No article: the adjective takes the ending of der → -er.', bn: 'আর্টিকেল নেই: adjective der-এর শেষাংশ নেয় → -er।', de: 'Ohne Artikel: Endung von der → -er.' } },
    { kind: 'choice', question: 'Sie sucht einen Job mit ___ Arbeitszeiten.', options: ['flexiblen', 'flexible', 'flexibler'], answer: 0, why: { en: 'Dative plural without article: -en.', bn: 'আর্টিকেল ছাড়া Dativ বহুবচন: -en।', de: 'Dativ Plural ohne Artikel: -en.' } },
    { kind: 'build', prompt: { en: 'Build the ad: "Friendly IT administrator seeks a new job."', bn: 'বিজ্ঞাপনটি সাজান: "বন্ধুত্বপূর্ণ IT অ্যাডমিনিস্ট্রেটর একটি নতুন চাকরি খুঁজছেন।"', de: 'Bauen Sie das Stellengesuch.' }, answer: ['Freundlicher', 'IT-Administrator', 'sucht', 'eine', 'neue', 'Stelle.'], extra: ['Freundliche'] },
    {
      kind: 'tip',
      title: { en: 'Your job-wanted ad and portal profile', bn: 'আপনার চাকরির বিজ্ঞাপন ও পোর্টাল প্রোফাইল', de: 'Ihr Stellengesuch und Ihr Portalprofil' },
      text: {
        en: 'Short ad first, then four sentences for an online profile: reason, education, experience, skills. Learn them, and change the details if your plan changes.',
        bn: 'আগে ছোট বিজ্ঞাপন, তারপর অনলাইন প্রোফাইলের জন্য চারটি বাক্য: কারণ, পড়াশোনা, অভিজ্ঞতা, দক্ষতা। এগুলো শিখুন, আর পরিকল্পনা বদলালে খুঁটিনাটি বদলে নিন।',
        de: 'Zuerst das kurze Gesuch, dann vier Sätze für ein Onlineprofil: Grund, Ausbildung, Erfahrung, Kenntnisse.',
      },
      memorize: [
        {
          label: { en: 'Ad', bn: 'বিজ্ঞাপন', de: 'Gesuch' },
          who: 'Zillur',
          de: 'Zuverlässiger IT-Administrator mit Erfahrung im 2nd-Level-Support sucht eine feste Stelle in Vollzeit im Ruhrgebiet, gern mit Homeoffice-Anteil.',
          en: 'Reliable IT administrator with 2nd-level support experience seeks a permanent full-time job in the Ruhr area, ideally partly remote.',
          bn: '2nd-level সাপোর্টে অভিজ্ঞ নির্ভরযোগ্য IT অ্যাডমিনিস্ট্রেটর রুর অঞ্চলে স্থায়ী পূর্ণকালীন চাকরি খুঁজছেন, কিছুটা হোম অফিস থাকলে ভালো।',
        },
        {
          label: { en: 'Reason', bn: 'কারণ', de: 'Grund' },
          who: 'Zillur',
          de: 'Ich orientiere mich beruflich neu und möchte in der Systemadministration arbeiten.',
          en: 'I am reorienting my career and would like to work in system administration.',
          bn: 'আমি পেশায় নতুন দিকে যাচ্ছি আর সিস্টেম অ্যাডমিনিস্ট্রেশনে কাজ করতে চাই।',
        },
        {
          label: { en: 'Education', bn: 'পড়াশোনা', de: 'Ausbildung' },
          who: 'Zillur',
          de: 'Ich habe einen Bachelor in Computer Science and Engineering.',
          en: 'I have a bachelor\u2019s degree in Computer Science and Engineering.',
          bn: 'আমার কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিংয়ে ব্যাচেলর ডিগ্রি আছে।',
        },
        {
          label: { en: 'Experience', bn: 'অভিজ্ঞতা', de: 'Erfahrung' },
          who: 'Zillur',
          de: 'Ich habe über drei Jahre als Software Engineer gearbeitet, zuletzt auch im 2nd-Level-Support.',
          en: 'I worked for more than three years as a software engineer, most recently also in 2nd-level support.',
          bn: 'আমি তিন বছরের বেশি সফটওয়্যার ইঞ্জিনিয়ার হিসেবে কাজ করেছি, সর্বশেষ 2nd-level সাপোর্টেও।',
        },
        {
          label: { en: 'Skills', bn: 'দক্ষতা', de: 'Kenntnisse' },
          who: 'Zillur',
          de: 'Ich kenne Linux, Docker und Datenbanken und übe Windows Server, DHCP und Active Directory in meinem Homelab.',
          en: 'I know Linux, Docker and databases, and I practise Windows Server, DHCP and Active Directory in my home lab.',
          bn: 'আমি Linux, Docker আর ডেটাবেস জানি, আর আমার হোমল্যাবে Windows Server, DHCP ও Active Directory অনুশীলন করি।',
        },
      ],
    },
    {
      kind: 'roleplay',
      title: { en: 'Karim checks your ad', bn: 'Karim তোমার বিজ্ঞাপন দেখে', de: 'Karim prüft dein Gesuch' },
      turns: [
        { who: 'Karim', de: 'Was ist deine größte Stärke?', en: 'What is your biggest strength?', bn: 'তোমার সবচেয়ে বড় শক্তি কী?' },
        { who: 'Zillur', you: true, de: 'Ich löse technische Probleme schnell und zuverlässig.', en: 'I solve technical problems quickly and reliably.', bn: 'আমি দ্রুত ও নির্ভরযোগ্যভাবে প্রযুক্তিগত সমস্যা সমাধান করি।', extra: ['schneller'] },
        { who: 'Karim', de: 'Und welche Arbeitszeit suchst du?', en: 'And what working hours are you looking for?', bn: 'আর তুমি কেমন কাজের সময় খুঁজছ?' },
        { who: 'Zillur', you: true, de: 'Eine feste Stelle in Vollzeit.', en: 'A permanent full-time job.', bn: 'একটি স্থায়ী পূর্ণকালীন চাকরি।', extra: ['festen'] },
        { who: 'Karim', de: 'Perfekt. So würde ich dich sofort einstellen!', en: 'Perfect. I would hire you straight away like this!', bn: 'দারুণ। এভাবে হলে আমি তোমাকে এখনই নিয়োগ দিতাম!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Karim', de: 'Zuverlässiger Mitarbeiter gesucht.', en: 'Reliable employee wanted.', bn: 'নির্ভরযোগ্য কর্মী চাই।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Ich orientiere mich beruflich neu und möchte in der Systemadministration arbeiten.', en: 'I am reorienting my career and would like to work in system administration.', bn: 'আমি পেশায় নতুন দিকে যাচ্ছি আর সিস্টেম অ্যাডমিনিস্ট্রেশনে কাজ করতে চাই।' } },
    {
      kind: 'write',
      task: { en: 'Write your own job-wanted ad (experience, one or two strengths, where, what kind of work).', bn: 'নিজের চাকরির বিজ্ঞাপন লিখুন (অভিজ্ঞতা, এক-দুটি শক্তি, কোথায়, কী ধরনের কাজ)।', de: 'Schreiben Sie Ihr eigenes Stellengesuch (Erfahrung, ein bis zwei Stärken, wo, welche Art von Arbeit).' },
      model: 'Lernbereiter IT-Administrator, Bachelor in Informatik, über drei Jahre Erfahrung in Softwareentwicklung und 2nd-Level-Support, sucht eine feste Stelle in Vollzeit im Raum Dortmund. Gute Kenntnisse in Linux, Docker und Windows Server.',
      checklist: [
        { en: 'Adjective endings without an article (-er, -e, -es).', bn: 'আর্টিকেল ছাড়া adjective-এর শেষাংশ (-er, -e, -es)।', de: 'Adjektivendungen ohne Artikel.' },
        { en: 'Where and full-time or part-time.', bn: 'কোথায় আর পূর্ণকালীন নাকি খণ্ডকালীন।', de: 'Wo und Vollzeit oder Teilzeit.' },
      ],
    },
  ],
};

export const l3e3: Episode = {
  id: 'l3-e3',
  title: 'Ich informiere mich',
  art: 'home',
  summary: {
    en: 'Zillur compares course offers and learns reflexive verbs like sich erkundigen and sich anmelden.',
    bn: 'Zillur কোর্সের অফারগুলো তুলনা করে আর sich erkundigen, sich anmelden-এর মতো reflexive verb শেখে।',
    de: 'Zillur vergleicht Kursangebote und lernt reflexive Verben wie sich erkundigen und sich anmelden.',
  },
  book: book3('course offers and reflexive pronouns', 'কোর্সের অফার ও reflexive pronoun', 'Weiterbildungsangeboten und Reflexivpronomen'),
  steps: [
    {
      kind: 'scene',
      art: 'home',
      text: {
        en: 'Frau Weber has sent Zillur three course offers. He reads them carefully: title, duration, provider, previous knowledge, costs.',
        bn: 'Frau Weber Zillur-কে তিনটি কোর্সের অফার পাঠিয়েছেন। সে মন দিয়ে পড়ে: নাম, সময়কাল, আয়োজক, পূর্ব জ্ঞান, খরচ।',
        de: 'Frau Weber hat Zillur drei Kursangebote geschickt. Er liest sie genau: Titel, Dauer, Anbieter, Vorkenntnisse, Kosten.',
      },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Erzähler', de: 'Angebot 1: „Microsoft-365-Administration", IT-Akademie Ruhr, 12 Wochen, Vollzeit. Vorkenntnisse: Grundlagen Netzwerke. Förderung möglich.', en: 'Offer 1: "Microsoft 365 administration", IT Academy Ruhr, 12 weeks, full-time. Prerequisite: networking basics. Funding possible.', bn: 'অফার ১: "Microsoft 365 অ্যাডমিনিস্ট্রেশন", IT-Akademie Ruhr, ১২ সপ্তাহ, পূর্ণকালীন। পূর্বশর্ত: নেটওয়ার্কের মৌলিক জ্ঞান। আর্থিক সহায়তা সম্ভব।' },
        { who: 'Erzähler', de: 'Angebot 2: „Bewerbungstraining", Volkshochschule, zwei Tage am Wochenende, 120 Euro.', en: 'Offer 2: "Application training", adult education centre, two days at the weekend, 120 euros.', bn: 'অফার ২: "আবেদন প্রশিক্ষণ", Volkshochschule, সপ্তাহান্তে দুই দিন, ১২০ ইউরো।' },
        { who: 'Zillur', de: 'Für das erste Angebot muss ich mich schnell anmelden. Die Plätze sind begrenzt.', en: 'For the first offer I have to register quickly. The places are limited.', bn: 'প্রথম অফারের জন্য আমাকে দ্রুত নিবন্ধন করতে হবে। জায়গা সীমিত।' },
        { who: 'Zillur', de: 'Ich erkundige mich am besten heute noch nach der Förderung.', en: 'I had better enquire about the funding today.', bn: 'আজই আর্থিক সহায়তা সম্পর্কে খোঁজ নেওয়া ভালো।' },
        { who: 'Zillur', de: 'Und das Bewerbungstraining? Das überlege ich mir noch.', en: 'And the application training? I will think about that.', bn: 'আর আবেদন প্রশিক্ষণ? সেটা আমি আরও ভেবে দেখব।' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Zillur', de: 'Ich erkundige mich heute nach der Förderung.', en: 'I am enquiring about the funding today.', bn: 'আমি আজ আর্থিক সহায়তা সম্পর্কে খোঁজ নিচ্ছি।' },
      options: ['Ich erkundige mich heute nach der Förderung.', 'Ich melde mich heute für die Förderung an.', 'Ich informiere mich morgen über den Kurs.'],
      answer: 0,
    },
    { kind: 'words', ids: ['lehrgang', 'vorkenntnisse', 'foerderung', 'bewerbungstraining', 'neu-orientieren', 'sich-erkundigen', 'sich-anmelden'] },
    {
      kind: 'rule',
      title: { en: 'Reflexive pronouns', bn: 'Reflexive pronoun', de: 'Reflexivpronomen' },
      text: {
        en: 'Some verbs point back to the subject: ich melde mich an, du informierst dich, er erkundigt sich. Accusative: mich, dich, sich, uns, euch, sich. If the sentence already has another accusative object, use the dative: ich überlege mir das, ich ziehe mir die Jacke an (mir, dir, sich, uns, euch, sich).',
        bn: 'কিছু verb subject-এর দিকেই ফিরে আসে: ich melde mich an, du informierst dich, er erkundigt sich। Akkusativ: mich, dich, sich, uns, euch, sich। বাক্যে আগে থেকেই অন্য Akkusativ object থাকলে Dativ: ich überlege mir das (mir, dir, sich, uns, euch, sich)।',
        de: 'Akkusativ: mich, dich, sich, uns, euch, sich. Gibt es schon ein Akkusativobjekt, steht das Reflexivpronomen im Dativ: Ich überlege mir das.',
      },
      examples: [
        { de: 'Ich melde mich für den Kurs an.', en: 'I register for the course.', bn: 'আমি কোর্সের জন্য নিবন্ধন করি।' },
        { de: 'Hast du dich schon nach neuen Stellen erkundigt?', en: 'Have you already enquired about new jobs?', bn: 'তুমি কি নতুন চাকরির খোঁজ নিয়েছ?' },
        { de: 'Ich mache mir Notizen.', en: 'I take notes (for myself).', bn: 'আমি নিজের জন্য নোট নিই।' },
      ],
    },
    {
      kind: 'match',
      prompt: { en: 'Which reflexive pronoun?', bn: 'কোন reflexive pronoun?', de: 'Welches Reflexivpronomen?' },
      pairs: [
        ['ich melde …', 'mich an'],
        ['du informierst …', 'dich'],
        ['wir bewerben …', 'uns'],
        ['ihr beeilt …', 'euch'],
        ['ich überlege … das', 'mir'],
      ],
    },
    { kind: 'choice', question: 'Kofi muss ___ eine neue Arbeit suchen.', options: ['sich', 'ihn', 'ihm'], answer: 0, why: { en: 'It points back to Kofi himself: sich.', bn: 'এটা Kofi-র দিকেই ফিরে আসে: sich।', de: 'Bezug auf das Subjekt: sich.' } },
    { kind: 'choice', question: 'Hast du ___ schon für den Kurs angemeldet?', options: ['dich', 'dir', 'sich'], answer: 0, why: { en: 'sich anmelden with du: accusative dich.', bn: 'du-এর সাথে sich anmelden: Akkusativ dich।', de: 'du + sich anmelden: dich.' } },
    { kind: 'choice', question: 'Ich überlege ___ das Angebot noch.', options: ['mir', 'mich', 'sich'], answer: 0, why: { en: '"das Angebot" is already the accusative object, so the reflexive is dative: mir.', bn: '"das Angebot" আগে থেকেই Akkusativ object, তাই reflexive Dativ: mir।', de: 'Schon ein Akkusativobjekt da: Dativ mir.' } },
    { kind: 'build', prompt: { en: 'Build: "I enquire about the course at the academy."', bn: 'সাজান: "আমি একাডেমিতে কোর্স সম্পর্কে খোঁজ নিই।"', de: 'Bauen Sie den Satz.' }, answer: ['Ich', 'erkundige', 'mich', 'bei', 'der', 'Akademie', 'nach', 'dem', 'Kurs.'], extra: ['mir'] },
    {
      kind: 'roleplay',
      title: { en: 'Karim wants to know', bn: 'Karim জানতে চায়', de: 'Karim will es wissen' },
      turns: [
        { who: 'Karim', de: 'Für welchen Kurs interessierst du dich?', en: 'Which course are you interested in?', bn: 'তুমি কোন কোর্সে আগ্রহী?' },
        { who: 'Zillur', you: true, de: 'Ich interessiere mich für Microsoft-365-Administration.', en: 'I am interested in Microsoft 365 administration.', bn: 'আমি Microsoft 365 অ্যাডমিনিস্ট্রেশনে আগ্রহী।', extra: ['mir'] },
        { who: 'Karim', de: 'Hast du dich schon angemeldet?', en: 'Have you registered yet?', bn: 'নিবন্ধন করেছ?' },
        { who: 'Zillur', you: true, de: 'Noch nicht, ich erkundige mich zuerst nach der Förderung.', en: 'Not yet, first I will enquire about the funding.', bn: 'এখনও না, আগে আর্থিক সহায়তা সম্পর্কে খোঁজ নিচ্ছি।', extra: ['dich'] },
        { who: 'Karim', de: 'Gute Idee. Beeil dich, die Plätze sind begrenzt!', en: 'Good idea. Hurry up, places are limited!', bn: 'ভালো বুদ্ধি। তাড়াতাড়ি করো, জায়গা সীমিত!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Zillur', de: 'Ich melde mich für den Kurs an.', en: 'I am registering for the course.', bn: 'আমি কোর্সের জন্য নিবন্ধন করছি।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Ich interessiere mich für Microsoft-365-Administration.', en: 'I am interested in Microsoft 365 administration.', bn: 'আমি Microsoft 365 অ্যাডমিনিস্ট্রেশনে আগ্রহী।' } },
  ],
};

export const l3e4: Episode = {
  id: 'l3-e4',
  title: 'Könnten Sie mir helfen?',
  art: 'office',
  summary: {
    en: 'On the phone, Zillur registers for the course and uses polite Konjunktiv II.',
    bn: 'ফোনে Zillur কোর্সে নিবন্ধন করে আর ভদ্র Konjunktiv II ব্যবহার করে।',
    de: 'Am Telefon meldet sich Zillur für den Kurs an – höflich mit Konjunktiv II.',
  },
  book: book3('registering for a course and Konjunktiv II', 'কোর্সে নিবন্ধন ও Konjunktiv II', 'der Anmeldung zur Fortbildung und Konjunktiv II'),
  steps: [
    {
      kind: 'scene',
      art: 'office',
      text: {
        en: 'Zillur calls the IT academy. Frau Sommer answers. On the phone, polite forms matter even more: würde, könnte, hätte, wäre.',
        bn: 'Zillur IT একাডেমিতে ফোন করে। Frau Sommer ফোন ধরেন। ফোনে ভদ্র রূপগুলো আরও জরুরি: würde, könnte, hätte, wäre।',
        de: 'Zillur ruft bei der IT-Akademie an. Frau Sommer meldet sich. Am Telefon sind höfliche Formen besonders wichtig: würde, könnte, hätte, wäre.',
      },
      line: { who: 'Frau Sommer', de: 'IT-Akademie Ruhr, Sommer am Apparat. Was kann ich für Sie tun?', en: 'IT Academy Ruhr, Sommer speaking. What can I do for you?', bn: 'IT-Akademie Ruhr, Sommer বলছি। আপনার জন্য কী করতে পারি?' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Zillur', de: 'Guten Tag, mein Name ist Rahman. Ich würde mich gern für den Kurs Microsoft-365-Administration anmelden.', en: 'Hello, my name is Rahman. I would like to register for the Microsoft 365 administration course.', bn: 'শুভ দিন, আমার নাম Rahman। আমি Microsoft 365 অ্যাডমিনিস্ট্রেশন কোর্সে নিবন্ধন করতে চাই।' },
        { who: 'Frau Sommer', de: 'Sehr gern. Für die Anmeldung müssten Sie allerdings persönlich vorbeikommen.', en: 'Gladly. For the registration you would have to come by in person, though.', bn: 'অবশ্যই। তবে নিবন্ধনের জন্য আপনাকে সরাসরি আসতে হবে।' },
        { who: 'Zillur', de: 'Kein Problem. Welche Unterlagen wären das?', en: 'No problem. Which documents would that be?', bn: 'কোনো সমস্যা নেই। কোন কাগজপত্র লাগবে?' },
        { who: 'Frau Sommer', de: 'Ihren Lebenslauf, Ihre Zeugnisse und einen Nachweis über Ihre Deutschkenntnisse.', en: 'Your CV, your certificates and proof of your German skills.', bn: 'আপনার CV, সনদপত্র আর আপনার জার্মান জ্ঞানের প্রমাণপত্র।' },
        { who: 'Zillur', de: 'Hätten Sie am Donnerstagvormittag Zeit?', en: 'Would you have time on Thursday morning?', bn: 'বৃহস্পতিবার সকালে কি আপনার সময় হবে?' },
        { who: 'Frau Sommer', de: 'Ja, um zehn Uhr wäre perfekt.', en: 'Yes, ten o\u2019clock would be perfect.', bn: 'হ্যাঁ, দশটা হলে একদম ঠিক।' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Frau Sommer', de: 'Für die Anmeldung müssten Sie persönlich vorbeikommen.', en: 'For the registration you would have to come by in person.', bn: 'নিবন্ধনের জন্য আপনাকে সরাসরি আসতে হবে।' },
      options: ['Für die Anmeldung müssten Sie persönlich vorbeikommen.', 'Für die Anmeldung könnten Sie uns eine E-Mail schreiben.', 'Für die Anmeldung müssten Sie morgen anrufen.'],
      answer: 0,
    },
    { kind: 'words', ids: ['nachweis', 'berechtigung', 'vorbeikommen'] },
    {
      kind: 'rule',
      title: { en: 'Konjunktiv II: polite and careful', bn: 'Konjunktiv II: ভদ্র ও নম্র', de: 'Konjunktiv II: höflich' },
      text: {
        en: 'Requests and wishes sound polite in Konjunktiv II. Most verbs use würde + infinitive. sein, haben and the modal verbs have their own forms: wäre, hätte, könnte, müsste, dürfte, sollte.',
        bn: 'অনুরোধ আর ইচ্ছা Konjunktiv II-এ ভদ্র শোনায়। বেশিরভাগ verb-এর জন্য würde + infinitive। sein, haben আর modal verb-এর নিজস্ব রূপ আছে: wäre, hätte, könnte, müsste, dürfte, sollte।',
        de: 'Höfliche Bitten und Wünsche: würde + Infinitiv. Eigene Formen: wäre, hätte, könnte, müsste, dürfte, sollte.',
      },
      examples: [
        { de: 'Ich würde gern eine Fortbildung buchen.', en: 'I would like to book further training.', bn: 'আমি একটি প্রশিক্ষণ বুক করতে চাই।' },
        { de: 'Könnten Sie mich bitte zurückrufen?', en: 'Could you call me back, please?', bn: 'আপনি কি দয়া করে আমাকে আবার ফোন করতে পারবেন?' },
        { de: 'Ich hätte noch eine Frage.', en: 'I would have one more question.', bn: 'আমার আরও একটি প্রশ্ন ছিল।' },
      ],
    },
    {
      kind: 'match',
      prompt: { en: 'Infinitive and Konjunktiv II (ich).', bn: 'Infinitiv আর Konjunktiv II (ich)।', de: 'Infinitiv und Konjunktiv II (ich).' },
      pairs: [
        ['sein', 'wäre'],
        ['haben', 'hätte'],
        ['können', 'könnte'],
        ['müssen', 'müsste'],
        ['werden', 'würde'],
      ],
    },
    { kind: 'choice', question: '___ Sie mich bitte mit Frau Sommer verbinden?', options: ['Könnten', 'Würden gern', 'Hätten'], answer: 0, why: { en: 'A polite request: Könnten Sie …?', bn: 'ভদ্র অনুরোধ: Könnten Sie …?', de: 'Höfliche Bitte: Könnten Sie …?' } },
    { kind: 'choice', question: 'Ich ___ noch eine Frage zum Kurs.', options: ['hätte', 'würde', 'wäre'], answer: 0, why: { en: 'haben → hätte.', bn: 'haben → hätte।', de: 'haben → hätte.' } },
    { kind: 'choice', question: 'Um zehn Uhr ___ perfekt.', options: ['wäre', 'hätte', 'würde'], answer: 0, why: { en: 'sein → wäre.', bn: 'sein → wäre।', de: 'sein → wäre.' } },
    { kind: 'build', prompt: { en: 'Build: "Could you send me the information, please?"', bn: 'সাজান: "আপনি কি দয়া করে আমাকে তথ্যগুলো পাঠাতে পারবেন?"', de: 'Bauen Sie die Bitte.' }, answer: ['Könnten', 'Sie', 'mir', 'bitte', 'die', 'Informationen', 'schicken?'], extra: ['Können'] },
    {
      kind: 'roleplay',
      title: { en: 'Your call to the academy', bn: 'একাডেমিতে আপনার ফোন', de: 'Ihr Anruf bei der Akademie' },
      turns: [
        { who: 'Frau Sommer', de: 'IT-Akademie Ruhr, guten Tag!', en: 'IT Academy Ruhr, hello!', bn: 'IT-Akademie Ruhr, শুভ দিন!' },
        { who: 'Zillur', you: true, de: 'Guten Tag, ich hätte eine Frage zum Kurs.', en: 'Hello, I would have a question about the course.', bn: 'শুভ দিন, কোর্স নিয়ে আমার একটি প্রশ্ন ছিল।', extra: ['habe'] },
        { who: 'Frau Sommer', de: 'Gern, worum geht es?', en: 'Of course, what is it about?', bn: 'অবশ্যই, বিষয়টা কী?' },
        { who: 'Zillur', you: true, de: 'Wäre der Kurs auch nachmittags möglich?', en: 'Would the course also be possible in the afternoon?', bn: 'কোর্সটা কি বিকেলেও সম্ভব হবে?', extra: ['Ist'] },
        { who: 'Frau Sommer', de: 'Leider nein, aber es gäbe einen Onlinekurs am Abend.', en: 'Unfortunately not, but there would be an online course in the evening.', bn: 'দুঃখিত, না, তবে সন্ধ্যায় একটি অনলাইন কোর্স আছে।' },
        { who: 'Zillur', you: true, de: 'Könnten Sie mir bitte die Informationen schicken?', en: 'Could you send me the information, please?', bn: 'আপনি কি দয়া করে আমাকে তথ্যগুলো পাঠাতে পারবেন?', extra: ['Können'] },
        { who: 'Frau Sommer', de: 'Natürlich, ich schicke sie Ihnen noch heute.', en: 'Of course, I will send it to you today.', bn: 'অবশ্যই, আজই আপনাকে পাঠিয়ে দিচ্ছি।' },
      ],
    },
    { kind: 'dictate', line: { who: 'Zillur', de: 'Ich hätte noch eine Frage.', en: 'I would have one more question.', bn: 'আমার আরও একটি প্রশ্ন ছিল।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Ich würde mich gern für den Kurs anmelden.', en: 'I would like to register for the course.', bn: 'আমি কোর্সে নিবন্ধন করতে চাই।' } },
  ],
};
