import { book3 } from './lesson3a';
import type { Episode } from './types';

export const l3e5: Episode = {
  id: 'l3-e5',
  title: 'Wenn ich das hätte …',
  art: 'cafe',
  summary: {
    en: 'Karim dreams of what would be possible with recognition, and learns about certified copies.',
    bn: 'স্বীকৃতি পেলে কী কী সম্ভব হতো, Karim তা নিয়ে স্বপ্ন দেখে আর সত্যায়িত কপি সম্পর্কে জানে।',
    de: 'Karim träumt davon, was mit der Anerkennung möglich wäre, und lernt, was eine Beglaubigung ist.',
  },
  book: book3('unreal conditions and certified translations', 'অবাস্তব শর্ত বাক্য ও সত্যায়িত অনুবাদ', 'irrealen Bedingungssätzen und Übersetzung und Beglaubigung'),
  steps: [
    {
      kind: 'scene',
      art: 'cafe',
      text: {
        en: 'Karim\u2019s recognition is still running. In the café he sighs: "If I already had it, everything would be easier." Zillur knows the feeling.',
        bn: 'Karim-এর স্বীকৃতির কাজ এখনও চলছে। ক্যাফেতে সে দীর্ঘশ্বাস ফেলে: "যদি এটা আমার আগেই থাকত, সবকিছু সহজ হতো।" Zillur অনুভূতিটা বোঝে।',
        de: 'Karims Anerkennung läuft noch. Im Café seufzt er: „Wenn ich sie schon hätte, wäre alles leichter." Zillur kennt das Gefühl.',
      },
      line: { who: 'Karim', de: 'Wenn ich die Anerkennung schon hätte, wäre alles leichter.', en: 'If I already had the recognition, everything would be easier.', bn: 'যদি আমার স্বীকৃতি আগেই থাকত, সবকিছু সহজ হতো।' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Karim', de: 'Dann könnte ich sofort als Ingenieur arbeiten.', en: 'Then I could work as an engineer straight away.', bn: 'তাহলে আমি সঙ্গে সঙ্গে ইঞ্জিনিয়ার হিসেবে কাজ করতে পারতাম।' },
        { who: 'Zillur', de: 'Und wenn ich schon Erfahrung als Administrator hätte, würde ich mich bei großen Firmen bewerben.', en: 'And if I already had experience as an administrator, I would apply to big companies.', bn: 'আর যদি আমার আগেই অ্যাডমিনিস্ট্রেটর হিসেবে অভিজ্ঞতা থাকত, আমি বড় কোম্পানিতে আবেদন করতাম।' },
        { who: 'Karim', de: 'Die Beratungsstelle sagt, ich brauche beglaubigte Kopien meiner Zeugnisse.', en: 'The advice centre says I need certified copies of my certificates.', bn: 'পরামর্শ কেন্দ্র বলেছে, আমার সনদের সত্যায়িত কপি লাগবে।' },
        { who: 'Zillur', de: 'Eine Beglaubigung bestätigt offiziell, dass die Kopie mit dem Original übereinstimmt.', en: 'A certification officially confirms that the copy matches the original.', bn: 'সত্যায়ন আনুষ্ঠানিকভাবে নিশ্চিত করে যে কপিটি মূলের সাথে মিলে যায়।' },
        { who: 'Karim', de: 'Und die Übersetzung mache ich bei einem Übersetzungsbüro.', en: 'And I will get the translation done at a translation agency.', bn: 'আর অনুবাদটা আমি একটি অনুবাদ অফিস থেকে করাব।' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Karim', de: 'Dann könnte ich sofort als Ingenieur arbeiten.', en: 'Then I could work as an engineer straight away.', bn: 'তাহলে আমি সঙ্গে সঙ্গে ইঞ্জিনিয়ার হিসেবে কাজ করতে পারতাম।' },
      options: ['Dann könnte ich sofort als Ingenieur arbeiten.', 'Dann kann ich sofort als Ingenieur arbeiten.', 'Dann müsste ich sofort als Ingenieur arbeiten.'],
      answer: 0,
    },
    { kind: 'words', ids: ['beglaubigung', 'beglaubigte-kopie', 'uebersetzungsbuero', 'qualifikation'] },
    {
      kind: 'rule',
      title: { en: 'Unreal conditions: wenn … hätte / wäre / würde', bn: 'অবাস্তব শর্ত: wenn … hätte / wäre / würde', de: 'Irreale Bedingungssätze' },
      text: {
        en: 'For things that are not true now, use Konjunktiv II in both parts. The wenn-clause has the verb at the end. If the wenn-clause comes first, the main clause starts with the verb.',
        bn: 'যা এখন সত্য নয়, তার জন্য দুই অংশেই Konjunktiv II। wenn-অংশে verb শেষে থাকে। wenn-অংশ আগে এলে মূল অংশ verb দিয়ে শুরু হয়।',
        de: 'Für Dinge, die nicht real sind: Konjunktiv II in beiden Teilen. Im wenn-Satz steht das Verb am Ende.',
      },
      examples: [
        { de: 'Wenn ich das Abitur hätte, könnte ich studieren.', en: 'If I had the Abitur, I could study.', bn: 'যদি আমার Abitur থাকত, আমি পড়াশোনা করতে পারতাম।' },
        { de: 'Ich hätte mehr Möglichkeiten, wenn ich besser Deutsch sprechen würde.', en: 'I would have more options if I spoke better German.', bn: 'আমি আরও ভালো জার্মান বললে আমার আরও সুযোগ থাকত।' },
        { de: 'Wenn Karim die Anerkennung hätte, wäre er Ingenieur.', en: 'If Karim had the recognition, he would be an engineer.', bn: 'Karim-এর স্বীকৃতি থাকলে সে ইঞ্জিনিয়ার হতো।' },
      ],
    },
    {
      kind: 'match',
      prompt: { en: 'Which document is it?', bn: 'কোন কাগজ?', de: 'Welches Dokument ist das?' },
      pairs: [
        ['das Arbeitszeugnis', 'Beurteilung vom früheren Arbeitgeber'],
        ['das Abschlusszeugnis', 'zeigt einen fertigen Abschluss'],
        ['die beglaubigte Kopie', 'offiziell bestätigt wie das Original'],
        ['der Nachweis der Deutschkenntnisse', 'zum Beispiel ein B2-Zertifikat'],
      ],
    },
    { kind: 'choice', question: 'Wenn ich mehr Zeit ___, würde ich mehr lernen.', options: ['hätte', 'habe', 'würde'], answer: 0, why: { en: 'Unreal: haben → hätte.', bn: 'অবাস্তব: haben → hätte।', de: 'Irreal: hätte.' } },
    { kind: 'choice', question: 'Wenn Karim die Anerkennung hätte, ___ er als Ingenieur arbeiten.', options: ['könnte', 'kann', 'konnte'], answer: 0, why: { en: 'Konjunktiv II in both parts: könnte.', bn: 'দুই অংশেই Konjunktiv II: könnte।', de: 'Konjunktiv II: könnte.' } },
    { kind: 'choice', question: 'Ich ___ eine Ausbildung machen, wenn ich jünger wäre.', options: ['würde', 'werde', 'wurde'], answer: 0, why: { en: 'würde + infinitive for the result.', bn: 'ফলাফলের জন্য würde + infinitive।', de: 'würde + Infinitiv.' } },
    { kind: 'build', prompt: { en: 'Build: "If I had more experience, I would apply to big companies."', bn: 'সাজান: "যদি আমার আরও অভিজ্ঞতা থাকত, আমি বড় কোম্পানিতে আবেদন করতাম।"', de: 'Bauen Sie den Satz.' }, answer: ['Wenn', 'ich', 'mehr', 'Erfahrung', 'hätte,', 'würde', 'ich', 'mich', 'bei', 'großen', 'Firmen', 'bewerben.'], extra: ['habe'] },
    {
      kind: 'tip',
      title: { en: 'Dream, then plan', bn: 'স্বপ্ন দেখুন, তারপর পরিকল্পনা করুন', de: 'Erst träumen, dann planen' },
      text: {
        en: 'Unreal sentences help you talk about goals in interviews: what you would do with the job. Here are your own three.',
        bn: 'অবাস্তব বাক্য ইন্টারভিউতে লক্ষ্য নিয়ে কথা বলতে সাহায্য করে: চাকরিটা পেলে আপনি কী করতেন। এখানে আপনার নিজের তিনটি।',
        de: 'Irreale Sätze helfen im Gespräch, über Ziele zu sprechen. Hier sind Ihre drei Sätze.',
      },
      memorize: [
        {
          label: { en: 'Certificate', bn: 'সার্টিফিকেট', de: 'Zertifikat' },
          who: 'Zillur',
          de: 'Wenn ich ein Microsoft-Zertifikat hätte, hätte ich noch bessere Chancen.',
          en: 'If I had a Microsoft certificate, I would have even better chances.',
          bn: 'যদি আমার একটি Microsoft সার্টিফিকেট থাকত, আমার আরও ভালো সুযোগ থাকত।',
        },
        {
          label: { en: 'Your team', bn: 'আপনার টিম', de: 'Ihr Team' },
          who: 'Zillur',
          de: 'Wenn ich in Ihrem Team arbeiten würde, könnte ich meine Erfahrung aus dem Support direkt einbringen.',
          en: 'If I worked in your team, I could bring in my support experience directly.',
          bn: 'যদি আমি আপনার টিমে কাজ করতাম, আমার সাপোর্টের অভিজ্ঞতা সরাসরি কাজে লাগাতে পারতাম।',
        },
        {
          label: { en: 'Automation', bn: 'অটোমেশন', de: 'Automatisierung' },
          who: 'Zillur',
          de: 'Als Entwickler würde ich viele Aufgaben mit PowerShell automatisieren.',
          en: 'As a developer I would automate many tasks with PowerShell.',
          bn: 'ডেভেলপার হিসেবে আমি অনেক কাজ PowerShell দিয়ে স্বয়ংক্রিয় করতাম।',
        },
      ],
    },
    {
      kind: 'roleplay',
      title: { en: 'What would you do?', bn: 'তুমি কী করতে?', de: 'Was würdest du tun?' },
      turns: [
        { who: 'Karim', de: 'Was würdest du machen, wenn du morgen eine Stelle hättest?', en: 'What would you do if you had a job tomorrow?', bn: 'কাল চাকরি পেলে তুমি কী করতে?' },
        { who: 'Zillur', you: true, de: 'Ich würde zuerst das Netzwerk kennenlernen.', en: 'First I would get to know the network.', bn: 'আমি আগে নেটওয়ার্কটা চিনে নিতাম।', extra: ['werde'] },
        { who: 'Karim', de: 'Und wenn du viel Geld hättest?', en: 'And if you had a lot of money?', bn: 'আর যদি তোমার অনেক টাকা থাকত?' },
        { who: 'Zillur', you: true, de: 'Dann würde ich ein größeres Homelab bauen!', en: 'Then I would build a bigger home lab!', bn: 'তাহলে আমি আরও বড় একটা হোমল্যাব বানাতাম!', extra: ['großes'] },
        { who: 'Karim', de: 'Typisch Admin!', en: 'Typical admin!', bn: 'একেবারে অ্যাডমিনের মতো কথা!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Karim', de: 'Ich brauche eine beglaubigte Kopie.', en: 'I need a certified copy.', bn: 'আমার একটি সত্যায়িত কপি লাগবে।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Wenn ich ein Microsoft-Zertifikat hätte, hätte ich noch bessere Chancen.', en: 'If I had a Microsoft certificate, I would have even better chances.', bn: 'যদি আমার একটি Microsoft সার্টিফিকেট থাকত, আমার আরও ভালো সুযোগ থাকত।' } },
  ],
};

export const l3e6: Episode = {
  id: 'l3-e6',
  title: 'Ich werde mein eigener Chef',
  art: 'salon',
  summary: {
    en: 'Nora plans her own salon, Zillur talks about his future, and the friends play a job-guessing game.',
    bn: 'Nora নিজের সেলুনের পরিকল্পনা করে, Zillur নিজের ভবিষ্যৎ নিয়ে বলে, আর বন্ধুরা পেশা অনুমানের খেলা খেলে।',
    de: 'Nora plant ihren eigenen Salon, Zillur spricht über seine Zukunft, und alle spielen „Berufe raten".',
  },
  book: book3('starting a business and Futur I', 'ব্যবসা শুরু ও Futur I', 'Gründen und Futur I'),
  steps: [
    {
      kind: 'scene',
      art: 'salon',
      text: {
        en: 'Evening in Nora\u2019s salon, after closing time. Nora has big news: in two years she wants to be self-employed.',
        bn: 'সন্ধ্যায়, বন্ধ হওয়ার পরে Nora-র সেলুনে। Nora-র বড় খবর আছে: দুই বছরের মধ্যে সে নিজের ব্যবসা শুরু করতে চায়।',
        de: 'Abends in Noras Salon, nach Feierabend. Nora hat große Neuigkeiten: In zwei Jahren will sie sich selbstständig machen.',
      },
      line: { who: 'Nora', de: 'In zwei Jahren werde ich meinen eigenen Salon eröffnen!', en: 'In two years I will open my own salon!', bn: 'দুই বছরের মধ্যে আমি নিজের সেলুন খুলব!' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Zillur', de: 'Toll! Wirst du allein arbeiten?', en: 'Great! Will you work alone?', bn: 'দারুণ! তুমি কি একা কাজ করবে?' },
        { who: 'Nora', de: 'Am Anfang schon, als Einzelunternehmerin. Später werde ich eine Geschäftspartnerin suchen.', en: 'At first, yes, as a sole trader. Later I will look for a business partner.', bn: 'শুরুতে হ্যাঁ, একক মালিক হিসেবে। পরে একজন ব্যবসায়িক অংশীদার খুঁজব।' },
        { who: 'Zillur', de: 'Und ich werde dir eine Webseite mit Online-Terminbuchung bauen.', en: 'And I will build you a website with online booking.', bn: 'আর আমি তোমাকে অনলাইন অ্যাপয়েন্টমেন্ট বুকিংসহ একটি ওয়েবসাইট বানিয়ে দেব।' },
        { who: 'Nora', de: 'Und du? Wo wirst du in einem Jahr arbeiten?', en: 'And you? Where will you be working in a year?', bn: 'আর তুমি? এক বছর পরে কোথায় কাজ করবে?' },
        { who: 'Zillur', de: 'Ich werde als Systemadministrator in einem guten Team arbeiten. Ganz sicher!', en: 'I will be working as a system administrator in a good team. For sure!', bn: 'আমি একটি ভালো টিমে সিস্টেম অ্যাডমিনিস্ট্রেটর হিসেবে কাজ করব। নিশ্চিতভাবেই!' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Nora', de: 'Später werde ich eine Geschäftspartnerin suchen.', en: 'Later I will look for a business partner.', bn: 'পরে আমি একজন ব্যবসায়িক অংশীদার খুঁজব।' },
      options: ['Später werde ich eine Geschäftspartnerin suchen.', 'Später wurde ich eine Geschäftspartnerin.', 'Später werde ich einen Salon kaufen.'],
      answer: 0,
    },
    { kind: 'words', ids: ['gruenden', 'selbststaendig', 'einzelunternehmer', 'geschaeftspartner', 'freiberuflich'] },
    {
      kind: 'rule',
      title: { en: 'Futur I: werden + infinitive', bn: 'Futur I: werden + infinitive', de: 'Futur I: werden + Infinitiv' },
      text: {
        en: 'For plans and predictions: werden in position 2, infinitive at the end. In everyday speech Germans often use the present tense with a time word instead: "Nächstes Jahr eröffne ich einen Salon."',
        bn: 'পরিকল্পনা ও ভবিষ্যদ্বাণীর জন্য: দ্বিতীয় স্থানে werden, শেষে infinitive। দৈনন্দিন কথায় জার্মানরা প্রায়ই সময়বাচক শব্দসহ বর্তমান কাল ব্যবহার করে: "Nächstes Jahr eröffne ich einen Salon."',
        de: 'Pläne und Vermutungen: werden auf Position 2, Infinitiv am Ende. Oft genügt Präsens + Zeitangabe.',
      },
      examples: [
        { de: 'Ich werde bald ein Unternehmen gründen.', en: 'I will soon start a company.', bn: 'আমি শিগগিরই একটি কোম্পানি প্রতিষ্ঠা করব।' },
        { de: 'Wann werden wir die B2-Prüfung schaffen?', en: 'When will we pass the B2 exam?', bn: 'আমরা কবে B2 পরীক্ষায় পাস করব?' },
        { de: 'Im Sommer nehme ich zwei Wochen Urlaub.', en: 'In summer I am taking two weeks off.', bn: 'গ্রীষ্মে আমি দুই সপ্তাহ ছুটি নিচ্ছি।' },
      ],
    },
    { kind: 'choice', question: 'Nächstes Jahr ___ Nora ihren eigenen Salon eröffnen.', options: ['wird', 'werdet', 'wurde'], answer: 0, why: { en: 'Futur I with sie: wird + infinitive.', bn: 'sie-এর সাথে Futur I: wird + infinitive।', de: 'sie wird + Infinitiv.' } },
    { kind: 'choice', question: 'Wir werden die Prüfung bestimmt ___.', options: ['schaffen', 'geschafft', 'schafft'], answer: 0, why: { en: 'The infinitive goes at the end.', bn: 'infinitive শেষে বসে।', de: 'Infinitiv am Ende.' } },
    {
      kind: 'listen',
      line: { who: 'Lena', de: 'Ich arbeite mit Kindern, spiele mit ihnen, lese vor und spreche mit den Eltern. Wer bin ich?', en: 'I work with children, play with them, read aloud and talk to the parents. Who am I?', bn: 'আমি শিশুদের সাথে কাজ করি, তাদের সাথে খেলি, গল্প পড়ে শোনাই আর মা-বাবার সাথে কথা বলি। আমি কে?' },
      question: { en: 'Job-guessing game: who is speaking?', bn: 'পেশা অনুমানের খেলা: কে বলছে?', de: 'Berufe raten: Wer spricht?' },
      options: ['eine Erzieherin', 'eine Friseurin', 'eine Busfahrerin'],
      answer: 0,
    },
    {
      kind: 'listen',
      line: { who: 'Karim', de: 'Ich trage einen Helm und verbinde Metallteile mit großer Hitze. Wer bin ich?', en: 'I wear a helmet and join metal parts with great heat. Who am I?', bn: 'আমি হেলমেট পরি আর প্রচণ্ড তাপে ধাতুর টুকরো জোড়া লাগাই। আমি কে?' },
      question: { en: 'Job-guessing game: who is speaking?', bn: 'পেশা অনুমানের খেলা: কে বলছে?', de: 'Berufe raten: Wer spricht?' },
      options: ['ein Schweißer', 'ein Maler', 'ein Elektroniker'],
      answer: 0,
    },
    {
      kind: 'listen',
      line: { who: 'Zillur', de: 'Ich richte Benutzerkonten ein, mache Updates und sorge dafür, dass das Netzwerk läuft. Wer bin ich?', en: 'I set up user accounts, run updates and make sure the network works. Who am I?', bn: 'আমি ইউজার অ্যাকাউন্ট তৈরি করি, আপডেট দিই আর নিশ্চিত করি যে নেটওয়ার্ক চলছে। আমি কে?' },
      question: { en: 'Job-guessing game: who is speaking?', bn: 'পেশা অনুমানের খেলা: কে বলছে?', de: 'Berufe raten: Wer spricht?' },
      options: ['ein Systemadministrator', 'ein Busfahrer', 'ein Verkäufer'],
      answer: 0,
    },
    { kind: 'build', prompt: { en: 'Build: "In a year I will work as an administrator."', bn: 'সাজান: "এক বছর পরে আমি অ্যাডমিনিস্ট্রেটর হিসেবে কাজ করব।"', de: 'Bauen Sie den Satz.' }, answer: ['In', 'einem', 'Jahr', 'werde', 'ich', 'als', 'Administrator', 'arbeiten.'], extra: ['wurde'] },
    {
      kind: 'roleplay',
      title: { en: 'Nora asks about your plans', bn: 'Nora তোমার পরিকল্পনা জানতে চায়', de: 'Nora fragt nach deinen Plänen' },
      turns: [
        { who: 'Nora', de: 'Was wirst du als Nächstes lernen?', en: 'What will you learn next?', bn: 'এরপর তুমি কী শিখবে?' },
        { who: 'Zillur', you: true, de: 'Ich werde Active Directory und PowerShell lernen.', en: 'I will learn Active Directory and PowerShell.', bn: 'আমি Active Directory আর PowerShell শিখব।', extra: ['wurde'] },
        { who: 'Nora', de: 'Und wann machst du die nächste Prüfung?', en: 'And when are you taking the next exam?', bn: 'আর পরের পরীক্ষাটা কবে দেবে?' },
        { who: 'Zillur', you: true, de: 'Im Frühling werde ich ein Zertifikat machen.', en: 'In spring I will do a certificate.', bn: 'বসন্তে আমি একটি সার্টিফিকেট করব।', extra: ['mache'] },
        { who: 'Nora', de: 'Dann feiern wir im Sommer – in meinem neuen Salon!', en: 'Then we will celebrate in summer – in my new salon!', bn: 'তাহলে গ্রীষ্মে উদযাপন করব – আমার নতুন সেলুনে!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Nora', de: 'Ich werde mich selbstständig machen.', en: 'I will become self-employed.', bn: 'আমি নিজের ব্যবসা শুরু করব।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'In einem Jahr werde ich als Systemadministrator arbeiten.', en: 'In a year I will work as a system administrator.', bn: 'এক বছর পরে আমি সিস্টেম অ্যাডমিনিস্ট্রেটর হিসেবে কাজ করব।' } },
  ],
};

export const l3test: Episode = {
  id: 'l3-test',
  title: 'Test: Lektion 3',
  art: 'office',
  summary: {
    en: 'Check what you remember: a job profile, a counsellor\u2019s notes and an online application text.',
    bn: 'যা শিখলেন তা যাচাই করুন: একটি পেশার বিবরণ, পরামর্শদাতার নোট আর একটি অনলাইন আবেদনের লেখা।',
    de: 'Lernzielkontrolle: ein Berufsprofil, Notizen der Beratung und ein Text für die Onlinebewerbung.',
  },
  book: {
    en: 'Now do the Lernzielkontrolle 3 in your Arbeitsbuch (page 244).',
    bn: 'এবার Arbeitsbuch-এ Lernzielkontrolle 3 করুন (পৃষ্ঠা ২৪৪)।',
    de: 'Machen Sie jetzt die Lernzielkontrolle 3 im Arbeitsbuch (Seite 244).',
  },
  steps: [
    {
      kind: 'story',
      lines: [
        {
          who: 'Erzähler',
          de: 'Berufsprofil: Fachinformatiker/-in für Systemintegration. Fachinformatiker planen und installieren IT-Systeme, richten Netzwerke ein und helfen Benutzern bei Problemen. Sie arbeiten in IT-Firmen, aber auch in Kliniken, Schulen und der Verwaltung. Die duale Ausbildung dauert drei Jahre. Wer schon Berufserfahrung in der IT hat, kann auch ohne Ausbildung zur Prüfung zugelassen werden. Fachkräfte in diesem Beruf sind sehr gefragt.',
          en: 'Job profile: IT specialist for system integration. These specialists plan and install IT systems, set up networks and help users with problems. They work in IT companies, but also in clinics, schools and public administration. The dual training takes three years. People who already have IT work experience can also be admitted to the exam without the training. Skilled workers in this job are in high demand.',
          bn: 'পেশার বিবরণ: সিস্টেম ইন্টিগ্রেশনের IT বিশেষজ্ঞ। তাঁরা IT সিস্টেম পরিকল্পনা ও ইনস্টল করেন, নেটওয়ার্ক তৈরি করেন আর ব্যবহারকারীদের সমস্যায় সাহায্য করেন। তাঁরা IT কোম্পানিতে, আবার ক্লিনিক, স্কুল ও প্রশাসনেও কাজ করেন। দ্বৈত প্রশিক্ষণ তিন বছরের। যাঁদের আগে থেকেই IT-তে কাজের অভিজ্ঞতা আছে, তাঁরা প্রশিক্ষণ ছাড়াও পরীক্ষায় অংশ নিতে পারেন। এই পেশায় দক্ষ কর্মীদের চাহিদা অনেক।',
        },
      ],
    },
    { kind: 'choice', question: 'Fachinformatiker arbeiten nur in IT-Firmen.', options: ['richtig', 'falsch'], answer: 1, why: { en: 'Also in clinics, schools and administration.', bn: 'ক্লিনিক, স্কুল আর প্রশাসনেও।', de: 'Auch in Kliniken, Schulen und der Verwaltung.' } },
    { kind: 'choice', question: 'Die Ausbildung dauert drei Jahre.', options: ['richtig', 'falsch'], answer: 0, why: { en: 'The text says three years.', bn: 'লেখায় তিন বছর বলা আছে।', de: 'Im Text: drei Jahre.' } },
    { kind: 'choice', question: 'Mit IT-Berufserfahrung kann man auch ohne Ausbildung zur Prüfung.', options: ['richtig', 'falsch'], answer: 0, why: { en: 'Experienced people can be admitted to the exam.', bn: 'অভিজ্ঞরা পরীক্ষায় অংশ নিতে পারেন।', de: 'Mit Berufserfahrung ist eine Zulassung möglich.' } },
    {
      kind: 'listen',
      line: { who: 'Frau Weber', de: 'Herr Rahman, für die Prüfung brauchen Sie einen Nachweis über Ihre Berufserfahrung. Am besten bringen Sie Ihre Arbeitszeugnisse mit.', en: 'Mr Rahman, for the exam you need proof of your work experience. Best bring your employer references.', bn: 'Herr Rahman, পরীক্ষার জন্য আপনার কাজের অভিজ্ঞতার প্রমাণপত্র লাগবে। আপনার কাজের প্রশংসাপত্রগুলো নিয়ে আসা সবচেয়ে ভালো।' },
      question: { en: 'Listen to Frau Weber. What does Zillur need?', bn: 'Frau Weber-এর কথা শুনুন। Zillur-এর কী লাগবে?', de: 'Hören Sie Frau Weber. Was braucht Zillur?' },
      options: ['seine Arbeitszeugnisse', 'ein Abiturzeugnis', 'eine beglaubigte Übersetzung'],
      answer: 0,
    },
    { kind: 'choice', question: 'Ich würde mich gern für den Kurs ___.', options: ['anmelden', 'angemeldet', 'anmelde'], answer: 0, why: { en: 'würde + infinitive.', bn: 'würde + infinitive।', de: 'würde + Infinitiv.' } },
    { kind: 'choice', question: 'Erfahrener IT-Administrator sucht eine ___ Stelle.', options: ['feste', 'fester', 'festen'], answer: 0, why: { en: 'Accusative feminine after eine: -e.', bn: 'eine-এর পরে স্ত্রীলিঙ্গ Akkusativ: -e।', de: 'Akkusativ feminin nach eine: -e.' } },
    { kind: 'dictate', line: { who: 'Frau Weber', de: 'Bringen Sie bitte Ihre Arbeitszeugnisse mit.', en: 'Please bring your employer references.', bn: 'অনুগ্রহ করে আপনার কাজের প্রশংসাপত্রগুলো নিয়ে আসবেন।' } },
    {
      kind: 'write',
      task: {
        en: 'Online application: write a short text about yourself and your motivation for a job in IT support or system administration.',
        bn: 'অনলাইন আবেদন: IT সাপোর্ট বা সিস্টেম অ্যাডমিনিস্ট্রেশনের চাকরির জন্য নিজের সম্পর্কে আর আপনার আগ্রহ নিয়ে একটি ছোট লেখা লিখুন।',
        de: 'Onlinebewerbung: Schreiben Sie einen kurzen Text über sich und Ihre Motivation für eine Stelle im IT-Support oder in der Systemadministration.',
      },
      model: 'Mein Name ist Zillur Rahman. Ich habe einen Bachelor in Computer Science and Engineering und über drei Jahre Erfahrung als Software Engineer. Bei meiner letzten Firma war ich auch für den 2nd-Level-Support verantwortlich. Dort habe ich gemerkt, wie viel Spaß mir die Analyse von Problemen im laufenden System macht. Deshalb möchte ich jetzt in der Systemadministration arbeiten. Zurzeit lerne ich bei der Cisco Networking Academy und übe Windows Server in meinem Homelab. Ich würde mich sehr freuen, wenn ich mein Wissen in Ihrem Team einbringen könnte.',
      checklist: [
        { en: 'Who you are and your experience.', bn: 'আপনি কে আর আপনার অভিজ্ঞতা।', de: 'Wer Sie sind und Ihre Erfahrung.' },
        { en: 'Why this job (motivation).', bn: 'কেন এই চাকরি (আগ্রহ)।', de: 'Warum diese Stelle (Motivation).' },
        { en: 'One polite sentence with Konjunktiv II at the end.', bn: 'শেষে Konjunktiv II দিয়ে একটি ভদ্র বাক্য।', de: 'Am Ende ein höflicher Satz mit Konjunktiv II.' },
      ],
    },
  ],
};
