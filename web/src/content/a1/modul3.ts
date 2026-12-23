import type { Episode, Lesson } from '../types';
import { fillDeep, ME, type Persona } from '../own/persona';
import { ANA, book, LENA, modulBook, s, t, WAGNER } from './kit';

/** Modul 3 (Menschen A1.1, Lektion 7–9): hobbies and compliments, making plans, food and invitations. */
export function a1Modul3(p: Persona): Lesson {
  const e1: Episode = {
    id: 'a1-e7',
    title: 'Du kannst wirklich toll kochen!',
    art: 'kitchen',
    summary: s('Kursfest! Alle bringen etwas mit und zeigen, was sie können.', 'Course party! Everyone brings something and shows what they can do.', 'কোর্সের উৎসব! সবাই কিছু নিয়ে আসে আর দেখায় কে কী পারে।'),
    book: book('1.1', 7, '41–44', 'hobbies, compliments and können', 'শখ, প্রশংসা ও können', 'Freizeit, Komplimenten und können'),
    steps: [
      {
        kind: 'scene',
        art: 'kitchen',
        text: t(
          'Friday: the course has a small party. Everyone brings food from home. Ana brought Brazilian cheese bread, and Lena – a German friend of Ana – came along too.',
          'শুক্রবার: কোর্সে ছোট একটা উৎসব। সবাই বাসা থেকে খাবার আনে। Ana এনেছে ব্রাজিলের পনির-রুটি, আর Ana-র জার্মান বান্ধবী Lena-ও এসেছে।',
          'Freitag: Kursfest. Alle bringen Essen mit. Ana hat brasilianisches Käsebrot gebacken.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: LENA, de: 'Mmh, das ist lecker! Ana, du kannst wirklich toll kochen!', en: 'Mmm, that is delicious! Ana, you can really cook well!', bn: 'উম্‌, দারুণ সুস্বাদু! Ana, তুমি সত্যিই দারুণ রাঁধতে পারো!' },
          { who: ANA, de: 'Danke! Das ist nett. Kochst du auch gern, {first}?', en: 'Thanks! That’s nice. Do you like cooking too, {first}?', bn: 'ধন্যবাদ! খুব ভালো লাগল। {first}, তুমিও কি রান্না করতে ভালোবাসো?' },
          { who: ME, de: 'Ja, aber ich kann nicht so gut kochen. Ich spiele lieber Fußball.', en: 'Yes, but I can’t cook so well. I prefer playing football.', bn: 'হ্যাঁ, তবে আমি অত ভালো রাঁধতে পারি না। আমি বরং ফুটবল খেলি।' },
          { who: LENA, de: 'Fußball? Super! Wir spielen jeden Sonntag im Park. Kommst du mit?', en: 'Football? Great! We play every Sunday in the park. Will you come along?', bn: 'ফুটবল? দারুণ! আমরা প্রতি রবিবার পার্কে খেলি। তুমি আসবে?' },
          { who: ME, de: 'Gern! Und was machst du in deiner Freizeit, Lena?', en: 'Gladly! And what do you do in your free time, Lena?', bn: 'অবশ্যই! আর অবসরে তুমি কী করো, Lena?' },
          { who: LENA, de: 'Ich singe in einem Chor. Und ich tanze gern.', en: 'I sing in a choir. And I like dancing.', bn: 'আমি একটা কোরাসে গান গাই। আর নাচতে ভালোবাসি।' },
          { who: ANA, de: 'Dann tanzen wir jetzt! Musik, bitte!', en: 'Then let’s dance now! Music, please!', bn: 'তাহলে এখন নাচি! গান চালাও!' },
        ],
      },
      { kind: 'listen', line: { who: LENA, de: 'Du kannst wirklich toll kochen!', en: 'You can really cook well!', bn: 'তুমি সত্যিই দারুণ রাঁধতে পারো!' }, options: ['Du kannst wirklich toll kochen!', 'Du kochst wirklich viel!', 'Du kannst nicht gut kochen!'], answer: 0 },
      { kind: 'words', ids: ['hobby', 'kochen', 'singen', 'tanzen', 'schwimmen', 'fussball', 'fahrrad-fahren', 'toll'] },
      {
        kind: 'rule',
        title: t('können and the sentence bracket', 'können ও বাক্যের বন্ধনী', 'können und die Satzklammer'),
        text: t(
          'können (can) is a modal verb: ich kann, du kannst, er/sie kann, wir können, ihr könnt, sie/Sie können. It stands in position 2. The main verb goes to the very end, in the infinitive. Together they make a "bracket" around the sentence.',
          'können (পারা) একটি modal verb: ich kann, du kannst, er/sie kann, wir können, ihr könnt, sie/Sie können। এটা দ্বিতীয় স্থানে বসে। মূল verb মূল রূপে একেবারে শেষে যায়। দুটো মিলে বাক্যের চারপাশে একটা "বন্ধনী" তৈরি করে।',
          'Ich kann gut kochen. – kann (Position 2) … kochen (Ende).',
        ),
        examples: [
          s('Ich kann gut schwimmen.', 'I can swim well.', 'আমি ভালো সাঁতার কাটতে পারি।'),
          s('Kannst du Fahrrad fahren?', 'Can you ride a bike?', 'তুমি কি সাইকেল চালাতে পারো?'),
          s('Ana kann wirklich toll kochen.', 'Ana can really cook well.', 'Ana সত্যিই দারুণ রাঁধতে পারে।'),
        ],
      },
      { kind: 'choice', question: '___ du schwimmen?', options: ['Kannst', 'Kann', 'Könnt'], answer: 0, why: t('du → kannst.', 'du → kannst।', 'du kannst.') },
      { kind: 'choice', question: 'Lena kann sehr schön ___.', options: ['singen', 'singt', 'singst'], answer: 0, why: t('With können the main verb stays in the infinitive at the end.', 'können থাকলে মূল verb মূল রূপে শেষে থাকে।', 'Infinitiv am Ende.') },
      { kind: 'build', prompt: t('Build: "I can’t dance well."', 'সাজান: "আমি ভালো নাচতে পারি না।"', 'Bauen Sie den Satz.'), answer: ['Ich', 'kann', 'nicht', 'gut', 'tanzen.'], extra: ['tanze'] },
      {
        kind: 'tip',
        title: t('Giving compliments', 'প্রশংসা করা', 'Komplimente machen'),
        text: t('Germans like honest, simple compliments. Answer with "Danke!" or "Das ist nett!" – you do not need to say "No, no, it is not good".', 'জার্মানরা সৎ, সরল প্রশংসা পছন্দ করে। "Danke!" বা "Das ist nett!" বলে উত্তর দিন – "না না, ভালো হয়নি" বলার দরকার নেই।', 'Auf Komplimente antwortet man mit „Danke!" oder „Das ist nett!".'),
        memorize: [
          { label: t('Compliment', 'প্রশংসা', 'Kompliment'), who: ME, ...s('Du kannst wirklich toll kochen!', 'You can really cook well!', 'তুমি সত্যিই দারুণ রাঁধতে পারো!') },
          { label: t('Compliment', 'প্রশংসা', 'Kompliment'), who: ME, ...s('Das ist super!', 'That is great!', 'এটা দারুণ!') },
          { label: t('Answer', 'উত্তর', 'Antwort'), who: ME, ...s('Danke, das ist nett!', 'Thanks, that’s nice of you!', 'ধন্যবাদ, খুব ভালো লাগল!') },
        ],
      },
      {
        kind: 'roleplay',
        title: t('Lena asks about your hobbies', 'Lena আপনার শখ নিয়ে জানতে চায়', 'Lena fragt nach Ihren Hobbys'),
        turns: [
          { who: LENA, de: 'Was machst du gern?', en: 'What do you like doing?', bn: 'তুমি কী করতে ভালোবাসো?' },
          { who: ME, you: true, de: 'Ich fahre gern Fahrrad.', en: 'I like riding my bike.', bn: 'আমি সাইকেল চালাতে ভালোবাসি।', extra: ['fährst'] },
          { who: LENA, de: 'Und kannst du schwimmen?', en: 'And can you swim?', bn: 'আর তুমি কি সাঁতার জানো?' },
          { who: ME, you: true, de: 'Ja, ich kann ein bisschen schwimmen.', en: 'Yes, I can swim a little.', bn: 'হ্যাঁ, আমি একটু সাঁতার কাটতে পারি।', extra: ['kannst'] },
          { who: LENA, de: 'Toll! Im Sommer gehen wir zusammen ins Schwimmbad.', en: 'Great! In summer we’ll go to the pool together.', bn: 'দারুণ! গরমকালে আমরা একসাথে সুইমিং পুলে যাব।' },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Ich kann nicht gut kochen.', en: 'I can’t cook well.', bn: 'আমি ভালো রাঁধতে পারি না।' } },
      { kind: 'speak', line: { who: ME, de: 'Danke, das ist nett!', en: 'Thanks, that’s nice!', bn: 'ধন্যবাদ, খুব ভালো লাগল!' } },
    ],
  };

  const e2: Episode = {
    id: 'a1-e8',
    title: 'Hast du am Samstag Zeit?',
    art: 'home',
    summary: s('{name} und Lena wollen ins Kino. Aber wann?', '{name} and Lena want to go to the cinema. But when?', '{name} আর Lena সিনেমায় যেতে চায়। কিন্তু কখন?'),
    book: book('1.1', 8, '45–48', 'times, weekdays and making plans', 'সময়, সপ্তাহের দিন ও দেখা করার পরিকল্পনা', 'Uhrzeiten, Wochentagen und Verabredungen'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: t('Your phone buzzes. A message from Lena: "Kino?? 🎬" You write back – in German, of course.', 'আপনার ফোন বেজে ওঠে। Lena-র বার্তা: "Kino?? 🎬" আপনি উত্তর দেন – অবশ্যই জার্মানে।', 'Eine Nachricht von Lena: „Kino?? 🎬"'),
      },
      {
        kind: 'story',
        lines: [
          { who: LENA, de: 'Hast du am Freitag Zeit? Wir gehen ins Kino.', en: 'Do you have time on Friday? We’re going to the cinema.', bn: 'শুক্রবার তোমার সময় আছে? আমরা সিনেমায় যাচ্ছি।' },
          { who: ME, de: 'Am Freitag kann ich leider nicht. Da habe ich Kurs bis acht Uhr.', en: 'Unfortunately I can’t on Friday. I have class until eight.', bn: 'দুঃখিত, শুক্রবার পারব না। সেদিন আটটা পর্যন্ত ক্লাস।' },
          { who: LENA, de: 'Schade! Und am Samstag?', en: 'Too bad! And on Saturday?', bn: 'আফসোস! আর শনিবার?' },
          { who: ME, de: 'Am Samstag habe ich Zeit. Um wie viel Uhr?', en: 'On Saturday I have time. At what time?', bn: 'শনিবার আমার সময় আছে। কয়টায়?' },
          { who: LENA, de: 'Der Film beginnt um Viertel nach acht.', en: 'The film starts at quarter past eight.', bn: 'ছবিটা সোয়া আটটায় শুরু।' },
          { who: ME, de: 'Gut. Treffen wir uns um acht vor dem Kino?', en: 'Good. Shall we meet at eight in front of the cinema?', bn: 'ভালো। আটটায় সিনেমা হলের সামনে দেখা করি?' },
          { who: LENA, de: 'Perfekt! Bis Samstag! 😊', en: 'Perfect! See you on Saturday!', bn: 'চমৎকার! শনিবার দেখা হবে!' },
        ],
      },
      { kind: 'listen', line: { who: LENA, de: 'Der Film beginnt um Viertel nach acht.', en: 'The film starts at quarter past eight.', bn: 'ছবিটা সোয়া আটটায় শুরু।' }, question: t('When does the film start?', 'ছবিটা কখন শুরু?', 'Wann beginnt der Film?'), options: ['8:15', '7:45', '8:30'], answer: 0 },
      { kind: 'words', ids: ['zeit', 'uhrzeit', 'montag', 'wochenende', 'heute', 'morgen-adv', 'kino', 'leider', 'treffen'] },
      {
        kind: 'rule',
        title: t('Telling the time with friends', 'বন্ধুদের সাথে সময় বলা', 'Die Uhrzeit (informell)'),
        text: t(
          'Official: 20:15 = zwanzig Uhr fünfzehn. With friends: Viertel nach acht (8:15), halb neun (8:30 – "half to nine"!), Viertel vor neun (8:45), fünf nach acht (8:05), zehn vor neun (8:50). Careful: halb neun is 8:30, not 9:30!',
          'আনুষ্ঠানিক: 20:15 = zwanzig Uhr fünfzehn। বন্ধুদের সাথে: Viertel nach acht (৮:১৫), halb neun (৮:৩০ – "নয়টার অর্ধেক"!), Viertel vor neun (৮:৪৫), fünf nach acht (৮:০৫), zehn vor neun (৮:৫০)। সাবধান: halb neun মানে ৮:৩০, ৯:৩০ নয়!',
          'halb neun = 8:30. Viertel nach acht = 8:15. Viertel vor neun = 8:45.',
        ),
        examples: [s('Es ist halb acht.', 'It is half past seven (7:30).', 'এখন সাড়ে সাতটা।'), s('Wir treffen uns um Viertel vor sechs.', 'We meet at quarter to six (5:45).', 'আমরা পৌনে ছয়টায় দেখা করব।')],
      },
      {
        kind: 'match',
        prompt: t('What time is it?', 'কয়টা বাজে?', 'Wie spät ist es?'),
        pairs: [
          ['halb neun', '8:30'],
          ['Viertel nach neun', '9:15'],
          ['Viertel vor neun', '8:45'],
          ['zehn nach neun', '9:10'],
        ],
      },
      {
        kind: 'rule',
        title: t('am Montag, um acht Uhr', 'am Montag, um acht Uhr', 'am + Tag, um + Uhrzeit'),
        text: t('Days and parts of the day take am: am Montag, am Wochenende, am Abend (but: in der Nacht). Clock times take um: um acht Uhr. Weekdays: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.', 'দিন আর দিনের অংশের আগে am: am Montag, am Wochenende, am Abend (কিন্তু: in der Nacht)। ঘড়ির সময়ের আগে um: um acht Uhr। সপ্তাহের দিন: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag।', 'am Montag – um acht Uhr.'),
        examples: [s('Am Samstag gehen wir ins Kino.', 'On Saturday we go to the cinema.', 'শনিবার আমরা সিনেমায় যাই।'), s('Der Kurs beginnt um neun Uhr.', 'The course starts at nine.', 'কোর্স নয়টায় শুরু।')],
      },
      { kind: 'choice', question: '___ Sonntag spielen wir Fußball.', options: ['Am', 'Um', 'In'], answer: 0, why: t('Days → am.', 'দিন → am।', 'Tag → am.') },
      { kind: 'choice', question: 'Der Film beginnt ___ acht Uhr.', options: ['um', 'am', 'im'], answer: 0, why: t('Clock time → um.', 'ঘড়ির সময় → um।', 'Uhrzeit → um.') },
      {
        kind: 'rule',
        title: t('The verb is always in position 2', 'verb সবসময় দ্বিতীয় স্থানে', 'Verb auf Position 2'),
        text: t('In a German statement the verb stands in position 2 – even if the sentence starts with a time. Then the subject comes after the verb: Am Samstag habe ich Zeit.', 'জার্মান বিবৃতিতে verb দ্বিতীয় স্থানে বসে – বাক্য সময় দিয়ে শুরু হলেও। তখন কর্তা verb-এর পরে আসে: Am Samstag habe ich Zeit।', 'Am Samstag (1) habe (2) ich Zeit.'),
        examples: [s('Ich habe am Samstag Zeit.', 'I have time on Saturday.', 'শনিবার আমার সময় আছে।'), s('Am Samstag habe ich Zeit.', 'On Saturday I have time.', 'শনিবার আমার সময় আছে।')],
      },
      { kind: 'build', prompt: t('Build: "Unfortunately I can’t on Friday."', 'সাজান: "দুঃখিত, শুক্রবার পারব না।"', 'Bauen Sie den Satz.'), answer: ['Am', 'Freitag', 'kann', 'ich', 'leider', 'nicht.'], extra: ['um'] },
      {
        kind: 'roleplay',
        title: t('Making plans with Ana', 'Ana-র সাথে পরিকল্পনা', 'Verabredung mit Ana'),
        turns: [
          { who: ANA, de: 'Gehen wir morgen schwimmen?', en: 'Shall we go swimming tomorrow?', bn: 'কাল কি সাঁতার কাটতে যাব?' },
          { who: ME, you: true, de: 'Morgen kann ich leider nicht.', en: 'Unfortunately I can’t tomorrow.', bn: 'দুঃখিত, কাল পারব না।', extra: ['kannst'] },
          { who: ANA, de: 'Schade. Und am Donnerstag?', en: 'Too bad. And on Thursday?', bn: 'আফসোস। আর বৃহস্পতিবার?' },
          { who: ME, you: true, de: 'Am Donnerstag habe ich Zeit.', en: 'On Thursday I have time.', bn: 'বৃহস্পতিবার আমার সময় আছে।', extra: ['ich'] },
          { who: ANA, de: 'Super! Um halb vier am Schwimmbad?', en: 'Great! At half past three at the pool?', bn: 'দারুণ! সাড়ে তিনটায় সুইমিং পুলে?' },
          { who: ME, you: true, de: 'Gut, bis Donnerstag!', en: 'Good, see you on Thursday!', bn: 'ঠিক আছে, বৃহস্পতিবার দেখা হবে!', extra: ['am'] },
        ],
      },
      { kind: 'dictate', line: { who: LENA, de: 'Hast du am Samstag Zeit?', en: 'Do you have time on Saturday?', bn: 'শনিবার তোমার সময় আছে?' } },
      { kind: 'speak', line: { who: ME, de: 'Treffen wir uns um acht vor dem Kino?', en: 'Shall we meet at eight in front of the cinema?', bn: 'আটটায় সিনেমা হলের সামনে দেখা করি?' } },
      {
        kind: 'write',
        task: t('Write to Lena: you can’t on Saturday. Suggest another day and time.', 'Lena-কে লিখুন: শনিবার পারবেন না। অন্য দিন আর সময় প্রস্তাব করুন।', 'Schreiben Sie Lena: Samstag geht nicht. Schlagen Sie einen anderen Termin vor.'),
        model: 'Hallo Lena, am Samstag kann ich leider nicht. Hast du am Sonntag Zeit? Um sechs Uhr vielleicht? Liebe Grüße, {first}',
        checklist: [t('am + day, um + time.', 'am + দিন, um + সময়।', 'am + Tag, um + Uhrzeit.'), t('Verb in position 2.', 'verb দ্বিতীয় স্থানে।', 'Verb auf Position 2.')],
      },
    ],
  };

  const e3: Episode = {
    id: 'a1-e9',
    title: 'Möchten Sie noch etwas Suppe?',
    art: 'kitchen',
    summary: s('Frau Wagner lädt {name} zum Abendessen ein.', 'Frau Wagner invites {name} to dinner.', 'Frau Wagner {name}-কে রাতের খাবারে আমন্ত্রণ জানান।'),
    book: book('1.1', 9, '49–52', 'food, mögen and möchte', 'খাবার, mögen ও möchte', 'Essen, mögen und möchte'),
    steps: [
      {
        kind: 'scene',
        art: 'kitchen',
        text: t(
          'Frau Wagner has invited you for dinner at 7 p.m. In Germany: be on time (not early!) and bring something small, like flowers. At the table people say "Guten Appetit!" before they start eating.',
          'Frau Wagner আপনাকে সন্ধ্যা ৭টায় রাতের খাবারে ডেকেছেন। জার্মানিতে: ঠিক সময়ে যান (আগে নয়!) আর ছোট কিছু নিয়ে যান, যেমন ফুল। খাওয়া শুরুর আগে সবাই বলে "Guten Appetit!"।',
          'Frau Wagner hat Sie um 19 Uhr zum Abendessen eingeladen. Pünktlich sein und Blumen mitbringen!',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: ME, de: 'Guten Abend, Frau Wagner! Die Blumen sind für Sie.', en: 'Good evening, Frau Wagner! The flowers are for you.', bn: 'শুভ সন্ধ্যা, Frau Wagner! ফুলগুলো আপনার জন্য।' },
          { who: WAGNER, de: 'Oh, wie schön! Danke! Kommen Sie rein. Ich habe Kartoffelsuppe gekocht.', en: 'Oh, how lovely! Thank you! Come in. I made potato soup.', bn: 'বাহ, কী সুন্দর! ধন্যবাদ! ভেতরে আসুন। আমি আলুর স্যুপ রান্না করেছি।' },
          { who: WAGNER, de: 'Guten Appetit! Ist da Fleisch drin? Nein, nur Gemüse.', en: 'Enjoy your meal! Is there meat in it? No, only vegetables.', bn: 'Guten Appetit! এতে কি মাংস আছে? না, শুধু সবজি।' },
          { who: ME, de: 'Mmh, die Suppe schmeckt sehr gut!', en: 'Mmm, the soup tastes very good!', bn: 'উম্‌, স্যুপটা খুব মজা!' },
          { who: WAGNER, de: 'Möchten Sie noch etwas Suppe?', en: 'Would you like some more soup?', bn: 'আরও একটু স্যুপ নেবেন?' },
          { who: ME, de: 'Ja, gern. Und ein Glas Wasser, bitte.', en: 'Yes, please. And a glass of water, please.', bn: 'হ্যাঁ, অবশ্যই। আর এক গ্লাস পানি, প্লিজ।' },
          { who: WAGNER, de: 'Zum Nachtisch gibt es Apfelkuchen. Mögen Sie Kuchen?', en: 'For dessert there is apple cake. Do you like cake?', bn: 'ডেজার্টে আপেলের কেক আছে। আপনি কি কেক পছন্দ করেন?' },
          { who: ME, de: 'Ich liebe Kuchen! Aber ich bin schon satt … na gut, ein kleines Stück!', en: 'I love cake! But I am already full … oh well, a small piece!', bn: 'আমি কেক ভালোবাসি! কিন্তু পেট তো ভরে গেছে … আচ্ছা, ছোট এক টুকরো!' },
        ],
      },
      { kind: 'listen', line: { who: WAGNER, de: 'Möchten Sie noch etwas Suppe?', en: 'Would you like some more soup?', bn: 'আরও একটু স্যুপ নেবেন?' }, options: ['Möchten Sie noch etwas Suppe?', 'Mögen Sie noch etwas Suppe?', 'Möchten Sie noch etwas Kuchen?'], answer: 0 },
      { kind: 'words', ids: ['essen', 'trinken', 'brot', 'kaese', 'fleisch', 'fisch', 'gemuese', 'obst', 'kuchen'] },
      {
        kind: 'rule',
        title: t('mögen or möchte?', 'mögen নাকি möchte?', 'mögen oder möchte?'),
        text: t(
          'mögen = to like (in general): Ich mag Kuchen. möchte = would like (now, polite wish): Ich möchte ein Stück Kuchen. Forms: ich mag / möchte, du magst / möchtest, er/sie mag / möchte, wir mögen / möchten.',
          'mögen = সাধারণভাবে পছন্দ করা: Ich mag Kuchen। möchte = এখন চাই (ভদ্র ইচ্ছা): Ich möchte ein Stück Kuchen। রূপ: ich mag / möchte, du magst / möchtest, er/sie mag / möchte, wir mögen / möchten।',
          'mögen = generell gern haben. möchte = jetzt haben wollen (höflich).',
        ),
        examples: [s('Ich mag keinen Fisch.', 'I don’t like fish.', 'আমি মাছ পছন্দ করি না।'), s('Ich möchte einen Tee, bitte.', 'I would like a tea, please.', 'আমি এক কাপ চা চাই, প্লিজ।'), s('Magst du Käse?', 'Do you like cheese?', 'তুমি কি পনির পছন্দ করো?')],
      },
      { kind: 'choice', question: 'Ich ___ gern Gemüse. (in general)', options: ['mag', 'möchte', 'mögen'], answer: 0, why: t('In general → mögen: ich mag.', 'সাধারণভাবে → mögen: ich mag।', 'generell → mag.') },
      { kind: 'choice', question: 'Ich ___ ein Glas Wasser, bitte. (now)', options: ['möchte', 'mag', 'magst'], answer: 0, why: t('A wish now → möchte.', 'এখনকার ইচ্ছা → möchte।', 'Wunsch jetzt → möchte.') },
      { kind: 'choice', question: '___ du Fisch?', options: ['Magst', 'Mag', 'Möchte'], answer: 0, why: t('du → magst.', 'du → magst।', 'du magst.') },
      {
        kind: 'rule',
        title: t('Long words = short words together', 'লম্বা শব্দ = ছোট শব্দ জোড়া', 'Nomen + Nomen'),
        text: t('German builds new nouns by joining nouns. The last part decides the meaning and the article: die Kartoffel + die Suppe = die Kartoffelsuppe (a soup). der Apfel + der Kuchen = der Apfelkuchen.', 'জার্মানে noun জুড়ে নতুন noun হয়। শেষ অংশ অর্থ আর article ঠিক করে: die Kartoffel + die Suppe = die Kartoffelsuppe (একটা স্যুপ)। der Apfel + der Kuchen = der Apfelkuchen।', 'Das letzte Wort bestimmt den Artikel.'),
        examples: [s('das Wasser + das Glas = das Wasserglas', 'water glass', 'পানির গ্লাস'), s('der Käse + das Brot = das Käsebrot', 'cheese sandwich', 'পনির-রুটি')],
      },
      {
        kind: 'match',
        prompt: t('Which article? The last word decides!', 'কোন article? শেষ শব্দ ঠিক করে!', 'Welcher Artikel?'),
        pairs: [
          ['Kartoffel + Suppe', 'die Kartoffelsuppe'],
          ['Apfel + Kuchen', 'der Apfelkuchen'],
          ['Käse + Brot', 'das Käsebrot'],
          ['Obst + Salat', 'der Obstsalat'],
        ],
      },
      { kind: 'words', ids: ['moegen', 'moechte', 'schmecken', 'einladen'] },
      {
        kind: 'roleplay',
        title: t('At dinner', 'রাতের খাবারে', 'Beim Essen'),
        turns: [
          { who: WAGNER, de: 'Möchten Sie etwas trinken?', en: 'Would you like something to drink?', bn: 'কিছু পান করবেন?' },
          { who: ME, you: true, de: 'Ja, ich möchte einen Tee, bitte.', en: 'Yes, I’d like a tea, please.', bn: 'হ্যাঁ, এক কাপ চা চাই, প্লিজ।', extra: ['mag'] },
          { who: WAGNER, de: 'Mögen Sie Fisch? Ich habe auch Fisch.', en: 'Do you like fish? I have fish too.', bn: 'আপনি কি মাছ পছন্দ করেন? আমার কাছে মাছও আছে।' },
          { who: ME, you: true, de: 'Nein, danke. Ich mag keinen Fisch.', en: 'No, thanks. I don’t like fish.', bn: 'না, ধন্যবাদ। আমি মাছ পছন্দ করি না।', extra: ['kein'] },
          { who: WAGNER, de: 'Kein Problem. Schmeckt die Suppe?', en: 'No problem. Do you like the soup?', bn: 'কোনো সমস্যা নেই। স্যুপটা কেমন লাগছে?' },
          { who: ME, you: true, de: 'Ja, sie schmeckt sehr gut!', en: 'Yes, it tastes very good!', bn: 'হ্যাঁ, খুব মজা!', extra: ['er'] },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Die Suppe schmeckt sehr gut.', en: 'The soup tastes very good.', bn: 'স্যুপটা খুব মজা।' } },
      { kind: 'speak', line: { who: ME, de: 'Ja, gern. Und ein Glas Wasser, bitte.', en: 'Yes, please. And a glass of water, please.', bn: 'হ্যাঁ, অবশ্যই। আর এক গ্লাস পানি, প্লিজ।' } },
    ],
  };

  const test: Episode = {
    id: 'a1-m3-test',
    title: 'Test: Modul 3',
    art: 'cafe',
    summary: s('Was können Sie schon? Hobbys, Verabredungen, Essen.', 'What can you do now? Hobbies, making plans, food.', 'আপনি এখন কী পারেন? শখ, দেখা করার পরিকল্পনা, খাবার।'),
    book: modulBook('1.1', '53–56'),
    steps: [
      { kind: 'listen', line: { who: ANA, de: 'Wir treffen uns um halb sieben.', en: 'We meet at half past six.', bn: 'আমরা সাড়ে ছয়টায় দেখা করব।' }, question: t('When do they meet?', 'কখন দেখা করবে?', 'Wann treffen sie sich?'), options: ['6:30', '7:30', '6:15'], answer: 0 },
      { kind: 'choice', question: 'Ana ___ gut kochen.', options: ['kann', 'kannst', 'können'], answer: 0, why: t('er/sie → kann.', 'er/sie → kann।', 'sie kann.') },
      { kind: 'choice', question: 'Am Montag ___ ich Kurs.', options: ['habe', 'ich habe', 'hat'], answer: 0, why: t('Verb in position 2, then the subject.', 'verb দ্বিতীয় স্থানে, তারপর কর্তা।', 'Verb auf Position 2.') },
      { kind: 'choice', question: 'Ich ___ keinen Kaffee. Ich trinke lieber Tee.', options: ['mag', 'möchte', 'kann'], answer: 0, why: t('A general dislike → mögen.', 'সাধারণভাবে অপছন্দ → mögen।', 'generell → mögen.') },
      { kind: 'match', prompt: t('Weekdays', 'সপ্তাহের দিন', 'Wochentage'), pairs: [['Montag', 'Monday'], ['Mittwoch', 'Wednesday'], ['Donnerstag', 'Thursday'], ['Sonntag', 'Sunday']] },
      { kind: 'build', listen: { who: LENA }, answer: ['Kannst', 'du', 'am', 'Sonntag', 'kommen?'], extra: ['um'] },
      { kind: 'dictate', line: { who: WAGNER, de: 'Möchten Sie noch etwas Kuchen?', en: 'Would you like some more cake?', bn: 'আরও একটু কেক নেবেন?' } },
      {
        kind: 'write',
        task: t('Invite Ana to dinner: day, time, what you will cook.', 'Ana-কে রাতের খাবারে আমন্ত্রণ জানান: দিন, সময়, কী রান্না করবেন।', 'Laden Sie Ana zum Essen ein.'),
        model: 'Liebe Ana, ich lade dich am Samstag zum Essen ein. Kannst du um sieben Uhr kommen? Ich koche Reis mit Gemüse. Magst du das? Liebe Grüße, {first}',
        checklist: [t('am + day, um + time.', 'am + দিন, um + সময়।', 'am / um richtig.'), t('A question with a verb in position 1.', 'verb প্রথমে থাকা একটি প্রশ্ন।', 'Ja/Nein-Frage.')],
      },
    ],
  };

  return fillDeep(
    {
      number: 3,
      title: 'Freizeit und Essen',
      summary: s('Kursfest, Kino mit Lena und Abendessen bei Frau Wagner.', 'Course party, cinema with Lena and dinner at Frau Wagner’s.', 'কোর্সের উৎসব, Lena-র সাথে সিনেমা আর Frau Wagner-এর বাসায় রাতের খাবার।'),
      episodes: [e1, e2, e3, test],
    },
    p,
  );
}
