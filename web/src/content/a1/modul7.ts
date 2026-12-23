import type { Episode, Lesson } from '../types';
import { fillDeep, ME, type Persona } from '../own/persona';
import { ANA, book, LENA, modulBook, s, t, WAGNER, YILMAZ } from './kit';

const KARIM = 'Karim';

/** Modul 7 (Menschen A1.2, Lektion 19–21): looks and character, housework, rules. */
export function a1Modul7(p: Persona): Lesson {
  const e1: Episode = {
    id: 'a1-e19',
    title: 'Der hatte doch keinen Bart!',
    art: 'cafe',
    summary: s('Auf Lenas Party: Wer ist der Mann mit dem Bart?', 'At Lena’s party: who is the man with the beard?', 'Lena-র পার্টিতে: দাড়িওয়ালা লোকটা কে?'),
    book: book('1.2', 19, '41–44', 'looks, character and war/hatte', 'চেহারা, স্বভাব ও war/hatte', 'Aussehen, Charakter und war/hatte'),
    steps: [
      {
        kind: 'scene',
        art: 'cafe',
        text: t('Lena’s birthday party. Lots of people. Lena points at a man by the window: "Look, that’s Karim – my old friend from school. He looks totally different now!"', 'Lena-র জন্মদিনের পার্টি। অনেক মানুষ। Lena জানালার পাশে একজনকে দেখায়: "দেখো, ও Karim – স্কুলের পুরনো বন্ধু। এখন একদম অন্যরকম দেখায়!"', 'Lenas Geburtstagsparty. Lena zeigt auf einen Mann: „Das ist Karim!"'),
      },
      {
        kind: 'story',
        lines: [
          { who: LENA, de: 'Siehst du den Mann da? Mit dem Bart und der Brille? Das ist Karim!', en: 'Do you see the man over there? With the beard and the glasses? That’s Karim!', bn: 'ওই লোকটাকে দেখছ? দাড়ি আর চশমা পরা? ও Karim!' },
          { who: ME, de: 'Karim? Ist er dein Freund?', en: 'Karim? Is he your boyfriend?', bn: 'Karim? ও কি তোমার বন্ধু?' },
          { who: LENA, de: 'Nein, ein alter Schulfreund. Früher war er klein und dünn und hatte lange Haare. Und er hatte keinen Bart!', en: 'No, an old school friend. He used to be small and thin and had long hair. And he had no beard!', bn: 'না, স্কুলের পুরনো বন্ধু। আগে সে ছোট আর রোগা ছিল, লম্বা চুল ছিল। আর তার দাড়ি ছিল না!' },
          { who: ME, de: 'Und jetzt hat er kurze Haare. Er sieht sympathisch aus.', en: 'And now he has short hair. He looks nice.', bn: 'আর এখন তার চুল ছোট। দেখতে বেশ মনকাড়া।' },
          { who: KARIM, de: 'Lena! Wahnsinn! Ich habe dich fast nicht erkannt!', en: 'Lena! Amazing! I almost didn’t recognise you!', bn: 'Lena! অবিশ্বাস্য! তোমাকে প্রায় চিনতেই পারিনি!' },
          { who: LENA, de: 'Karim! Das ist {first}, mein Freund aus dem Fußballteam.', en: 'Karim! This is {first}, my friend from the football team.', bn: 'Karim! এ হলো {first}, ফুটবল দলের আমার বন্ধু।' },
          { who: KARIM, de: 'Hallo {first}! Ich habe dich schon gesehen – du tanzt super!', en: 'Hi {first}! I’ve already seen you – you dance brilliantly!', bn: 'হ্যালো {first}! তোমাকে আগেই দেখেছি – তুমি দারুণ নাচো!' },
          { who: ME, de: 'Ach komm! Ich habe nur Spaß gehabt.', en: 'Oh come on! I was just having fun.', bn: 'আরে যাও! আমি শুধু মজা করছিলাম।' },
        ],
      },
      { kind: 'listen', line: { who: LENA, de: 'Früher hatte er lange Haare.', en: 'He used to have long hair.', bn: 'আগে তার লম্বা চুল ছিল।' }, options: ['Früher hatte er lange Haare.', 'Früher hatte er kurze Haare.', 'Jetzt hat er lange Haare.'], answer: 0 },
      { kind: 'words', ids: ['haare', 'bart', 'brille', 'lang', 'kurz', 'aussehen', 'nett', 'lustig', 'sympathisch', 'frueher'] },
      {
        kind: 'rule',
        title: t('war and hatte: the past of sein and haben', 'war ও hatte: sein আর haben-এর অতীত', 'Präteritum: war, hatte'),
        text: t(
          'For sein and haben Germans use the simple past, not the perfect: ich war, du warst, er/sie war, wir waren, ihr wart, sie waren – ich hatte, du hattest, er/sie hatte, wir hatten, ihr hattet, sie hatten.',
          'sein আর haben-এর জন্য জার্মানরা Perfekt নয়, সাধারণ অতীত ব্যবহার করে: ich war, du warst, er/sie war, wir waren, ihr wart, sie waren – ich hatte, du hattest, er/sie hatte, wir hatten, ihr hattet, sie hatten।',
          'sein → war, haben → hatte.',
        ),
        examples: [s('Früher war ich sehr schüchtern.', 'I used to be very shy.', 'আগে আমি খুব লাজুক ছিলাম।'), s('Wir hatten ein kleines Haus.', 'We had a small house.', 'আমাদের একটা ছোট বাড়ি ছিল।')],
      },
      { kind: 'choice', question: 'Früher ___ Karim sehr dünn.', options: ['war', 'hatte', 'ist'], answer: 0, why: t('sein → war.', 'sein → war।', 'sein → war.') },
      { kind: 'choice', question: 'Ihr ___ früher keine Brille.', options: ['hattet', 'hatten', 'wart'], answer: 0, why: t('haben, ihr → hattet.', 'haben, ihr → hattet।', 'ihr hattet.') },
      { kind: 'choice', question: 'Ich habe dich nicht ___.', options: ['erkannt', 'geerkannt', 'erkennt'], answer: 0, why: t('Verbs with er-, be-, ver- get no ge-: erkennen → erkannt.', 'er-, be-, ver- দিয়ে শুরু verb-এ ge- হয় না: erkennen → erkannt।', 'erkennen → erkannt (ohne ge-).') },
      {
        kind: 'rule',
        title: t('un- = the opposite', 'un- = বিপরীত', 'un- = Gegenteil'),
        text: t('Many adjectives get their opposite with un-: sympathisch → unsympathisch, freundlich → unfreundlich, glücklich → unglücklich, interessant → uninteressant.', 'অনেক adjective-এর আগে un- বসালে বিপরীত হয়: sympathisch → unsympathisch, freundlich → unfreundlich, glücklich → unglücklich, interessant → uninteressant।', 'un- macht das Gegenteil.'),
        examples: [s('Der Kellner war sehr unfreundlich.', 'The waiter was very unfriendly.', 'ওয়েটার খুব অভদ্র ছিল।')],
      },
      { kind: 'match', prompt: t('Opposites', 'বিপরীত শব্দ', 'Gegenteile'), pairs: [['freundlich', 'unfreundlich'], ['glücklich', 'unglücklich'], ['lang', 'kurz'], ['dick', 'dünn']] },
      { kind: 'build', prompt: t('Build: "He used to have a beard."', 'সাজান: "আগে তার দাড়ি ছিল।"', 'Bauen Sie den Satz.'), answer: ['Früher', 'hatte', 'er', 'einen', 'Bart.'], extra: ['war'] },
      {
        kind: 'roleplay',
        title: t('Karim asks about you', 'Karim আপনার সম্পর্কে জানতে চায়', 'Karim fragt nach Ihnen'),
        turns: [
          { who: KARIM, de: 'Und du? Wie warst du früher?', en: 'And you? What were you like before?', bn: 'আর তুমি? আগে তুমি কেমন ছিলে?' },
          { who: ME, you: true, de: 'Früher war ich sehr schüchtern.', en: 'I used to be very shy.', bn: 'আগে আমি খুব লাজুক ছিলাম।', extra: ['hatte'] },
          { who: KARIM, de: 'Echt? Jetzt nicht mehr!', en: 'Really? Not any more!', bn: 'সত্যি? এখন তো আর না!' },
          { who: ME, you: true, de: 'Und ich hatte lange Haare.', en: 'And I had long hair.', bn: 'আর আমার লম্বা চুল ছিল।', extra: ['war'] },
        ],
      },
      { kind: 'dictate', line: { who: LENA, de: 'Er sieht sympathisch aus.', en: 'He looks nice.', bn: 'ওকে দেখতে বেশ মনকাড়া লাগে।' } },
      { kind: 'speak', line: { who: ME, de: 'Früher war ich sehr schüchtern.', en: 'I used to be very shy.', bn: 'আগে আমি খুব লাজুক ছিলাম।' } },
    ],
  };

  const e2: Episode = {
    id: 'a1-e20',
    title: 'Trag bitte den Karton!',
    art: 'home',
    summary: s('Anas Umzug: Alle helfen – und Ana gibt die Befehle.', 'Ana is moving: everyone helps – and Ana gives the orders.', 'Ana বাসা বদলাচ্ছে: সবাই সাহায্য করে – আর Ana নির্দেশ দেয়।'),
    book: book('1.2', 20, '45–48', 'housework, the imperative (du/ihr) and mich/dich/ihn', 'ঘরের কাজ, Imperativ (du/ihr) ও mich/dich/ihn', 'Haushalt, Imperativ (du/ihr) und Akkusativpronomen'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: t('Saturday, 8 a.m. Ana got the flat! Today is moving day. You, Lena and Karim are helping. In Germany friends help each other move – and afterwards there is pizza.', 'শনিবার, সকাল ৮টা। Ana ফ্ল্যাটটা পেয়েছে! আজ বাসা বদলের দিন। আপনি, Lena আর Karim সাহায্য করছেন। জার্মানিতে বন্ধুরা বাসা বদলে একে অপরকে সাহায্য করে – আর শেষে পিৎজা থাকে।', 'Samstag, 8 Uhr: Anas Umzug. Alle helfen.'),
      },
      {
        kind: 'story',
        lines: [
          { who: ANA, de: 'Guten Morgen! Danke, dass ihr da seid! {first}, trag bitte den Karton in die Küche.', en: 'Good morning! Thanks for being here! {first}, please carry the box into the kitchen.', bn: 'সুপ্রভাত! তোমরা এসেছ, ধন্যবাদ! {first}, কার্টনটা রান্নাঘরে নিয়ে যাও, প্লিজ।' },
          { who: ME, de: 'Oh, der ist schwer! Karim, hilfst du mir? Ich kann ihn nicht allein tragen.', en: 'Oh, it’s heavy! Karim, will you help me? I can’t carry it alone.', bn: 'ওহ, এটা ভারী! Karim, আমাকে সাহায্য করবে? একা বইতে পারছি না।' },
          { who: KARIM, de: 'Klar! Ich nehme ihn hier unten.', en: 'Sure! I’ll take it here at the bottom.', bn: 'অবশ্যই! আমি নিচ থেকে ধরছি।' },
          { who: ANA, de: 'Lena und Karim, bringt bitte das Sofa ins Wohnzimmer. Und seid vorsichtig!', en: 'Lena and Karim, please bring the sofa into the living room. And be careful!', bn: 'Lena আর Karim, সোফাটা বসার ঘরে নিয়ে যাও, প্লিজ। আর সাবধানে!' },
          { who: LENA, de: 'Ana, wo ist der Schrank? Ich sehe ihn nicht.', en: 'Ana, where is the wardrobe? I can’t see it.', bn: 'Ana, আলমারিটা কোথায়? আমি দেখতে পাচ্ছি না।' },
          { who: ANA, de: 'Der kommt morgen. Mach bitte die Fenster auf – es ist so warm!', en: 'That’s coming tomorrow. Please open the windows – it’s so warm!', bn: 'ওটা কাল আসবে। জানালাগুলো খুলে দাও প্লিজ – খুব গরম!' },
          { who: ME, de: 'Ana, du bist ja schlimmer als ein Chef!', en: 'Ana, you’re worse than a boss!', bn: 'Ana, তুমি তো বসের চেয়েও খারাপ!' },
          { who: ANA, de: 'Ha ha! Aber dann gibt es Pizza für euch. Ich lade euch ein!', en: 'Ha ha! But then there’s pizza for you. My treat!', bn: 'হা হা! কিন্তু তারপর তোমাদের জন্য পিৎজা। আমি খাওয়াব!' },
        ],
      },
      { kind: 'listen', line: { who: ANA, de: 'Trag bitte den Karton in die Küche.', en: 'Please carry the box into the kitchen.', bn: 'কার্টনটা রান্নাঘরে নিয়ে যাও, প্লিজ।' }, options: ['Trag bitte den Karton in die Küche.', 'Trag bitte den Tisch in die Küche.', 'Trägst du den Karton in die Küche?'], answer: 0 },
      { kind: 'words', ids: ['umzug', 'karton', 'schwer', 'tragen', 'aufraeumen-a1', 'muell', 'waesche', 'geschirr'] },
      {
        kind: 'rule',
        title: t('The imperative with du and ihr', 'du আর ihr-এর Imperativ', 'Imperativ mit du und ihr'),
        text: t(
          'du: take the du-form, drop -st and the word du: du machst → Mach! du bringst → Bring! (Vowel change e→i stays: du nimmst → Nimm! But a→ä goes: du trägst → Trag!) ihr: the ihr-form without ihr: ihr bringt → Bringt! sein: Sei! / Seid!',
          'du: du-রূপ থেকে -st আর du বাদ দিন: du machst → Mach! du bringst → Bring! (e→i পরিবর্তন থাকে: du nimmst → Nimm! কিন্তু a→ä চলে যায়: du trägst → Trag!) ihr: ihr বাদে ihr-রূপ: ihr bringt → Bringt! sein: Sei! / Seid!',
          'du machst → Mach! ihr bringt → Bringt! Sei! / Seid!',
        ),
        examples: [s('Bring bitte den Müll raus!', 'Please take the rubbish out!', 'ময়লাটা বাইরে ফেলে এসো, প্লিজ!'), s('Räumt bitte eure Zimmer auf!', 'Please tidy your rooms!', 'তোমাদের ঘর গুছিয়ে রাখো, প্লিজ!'), s('Sei vorsichtig!', 'Be careful!', 'সাবধান!')],
      },
      { kind: 'choice', question: 'Lena, ___ bitte die Fenster auf!', options: ['mach', 'machst', 'macht'], answer: 0, why: t('du → Mach!', 'du → Mach!', 'du → Mach!') },
      { kind: 'choice', question: 'Kinder, ___ bitte den Tisch!', options: ['deckt', 'deck', 'deckst'], answer: 0, why: t('ihr → Deckt!', 'ihr → Deckt!', 'ihr → Deckt!') },
      { kind: 'choice', question: '___ nicht so laut, bitte!', options: ['Sei', 'Bist', 'Seist'], answer: 0, why: t('sein, du → Sei!', 'sein, du → Sei!', 'Sei!') },
      {
        kind: 'rule',
        title: t('mich, dich, ihn … (accusative pronouns)', 'mich, dich, ihn … (Akkusativ সর্বনাম)', 'Personalpronomen im Akkusativ'),
        text: t('ich → mich, du → dich, er → ihn, es → es, sie → sie, wir → uns, ihr → euch, sie/Sie → sie/Sie. Use them after verbs like sehen, tragen, abholen, anrufen, einladen.', 'ich → mich, du → dich, er → ihn, es → es, sie → sie, wir → uns, ihr → euch, sie/Sie → sie/Sie। sehen, tragen, abholen, anrufen, einladen ইত্যাদি verb-এর পরে ব্যবহার করুন।', 'ich → mich, du → dich, er → ihn …'),
        examples: [s('Der Schrank? Ich sehe ihn nicht.', 'The wardrobe? I can’t see it.', 'আলমারিটা? আমি দেখতে পাচ্ছি না।'), s('Ich lade euch ein.', 'I’m inviting you (all).', 'আমি তোমাদের খাওয়াব।'), s('Holst du mich ab?', 'Will you pick me up?', 'তুমি কি আমাকে নিতে আসবে?')],
      },
      { kind: 'match', prompt: t('Nominative → accusative', 'Nominativ → Akkusativ', 'Nominativ → Akkusativ'), pairs: [['ich', 'mich'], ['du', 'dich'], ['er', 'ihn'], ['ihr', 'euch']] },
      { kind: 'choice', question: 'Der Karton ist schwer. Kannst du ___ tragen?', options: ['ihn', 'er', 'ihm'], answer: 0, why: t('der Karton → accusative: ihn.', 'der Karton → Akkusativ: ihn।', 'der → ihn.') },
      { kind: 'build', prompt: t('Build: "Please take the rubbish out!" (du)', 'সাজান: "ময়লাটা বাইরে ফেলে এসো!" (du)', 'Bauen Sie den Imperativ.'), answer: ['Bring', 'bitte', 'den', 'Müll', 'raus!'], extra: ['Bringst'] },
      {
        kind: 'roleplay',
        title: t('After the move', 'বাসা বদলের পরে', 'Nach dem Umzug'),
        turns: [
          { who: ANA, de: 'Puh, fertig! {first}, hast du Hunger?', en: 'Phew, done! {first}, are you hungry?', bn: 'উফ, শেষ! {first}, খিদে পেয়েছে?' },
          { who: ME, you: true, de: 'Ja! Ruf bitte die Pizzeria an!', en: 'Yes! Please call the pizzeria!', bn: 'হ্যাঁ! পিৎজার দোকানে ফোন করো, প্লিজ!', extra: ['Rufst'] },
          { who: ANA, de: 'Mach ich. Und Karim? Wo ist er?', en: 'Will do. And Karim? Where is he?', bn: 'করছি। আর Karim? সে কোথায়?' },
          { who: ME, you: true, de: 'Ich sehe ihn nicht. Er ist vielleicht unten.', en: 'I can’t see him. Maybe he’s downstairs.', bn: 'আমি তাকে দেখতে পাচ্ছি না। হয়তো নিচে।', extra: ['ihm'] },
        ],
      },
      { kind: 'dictate', line: { who: ANA, de: 'Mach bitte das Fenster auf.', en: 'Please open the window.', bn: 'জানালাটা খুলে দাও, প্লিজ।' } },
      { kind: 'speak', line: { who: ME, de: 'Kannst du mir helfen? Der Karton ist schwer.', en: 'Can you help me? The box is heavy.', bn: 'তুমি কি আমাকে সাহায্য করতে পারো? কার্টনটা ভারী।' } },
    ],
  };

  const e3: Episode = {
    id: 'a1-e21',
    title: 'Hier darf man nicht parken!',
    art: 'home',
    summary: s('Die Hausordnung: Was darf man, was muss man?', 'The house rules: what may you do, what must you do?', 'বাড়ির নিয়মাবলি: কী করা যায়, কী করতেই হবে?'),
    book: book('1.2', 21, '49–52', 'rules, dürfen and müssen', 'নিয়ম, dürfen ও müssen', 'Regeln, dürfen und müssen'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: t(
          'A note on the door downstairs: "Hausordnung" – the house rules. Many German houses have them: quiet times, rubbish separation, the stairwell. Frau Wagner explains them to you.',
          'নিচের দরজায় একটা নোটিশ: "Hausordnung" – বাড়ির নিয়মাবলি। অনেক জার্মান বাড়িতে থাকে: চুপ থাকার সময়, ময়লা আলাদা করা, সিঁড়িঘর। Frau Wagner আপনাকে বুঝিয়ে দেন।',
          'Die Hausordnung: Ruhezeiten, Mülltrennung, Treppenhaus.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: WAGNER, de: 'Haben Sie die Hausordnung schon gelesen?', en: 'Have you read the house rules yet?', bn: 'আপনি কি বাড়ির নিয়মাবলি পড়েছেন?' },
          { who: ME, de: 'Ja, aber ich verstehe nicht alles. Was ist „Ruhezeit"?', en: 'Yes, but I don’t understand everything. What is “Ruhezeit”?', bn: 'হ্যাঁ, কিন্তু সব বুঝিনি। "Ruhezeit" কী?' },
          { who: WAGNER, de: 'Von zweiundzwanzig bis sechs Uhr muss es ruhig sein. Da darf man keine laute Musik machen.', en: 'From ten at night to six it has to be quiet. You may not play loud music then.', bn: 'রাত দশটা থেকে সকাল ছয়টা পর্যন্ত চুপ থাকতে হবে। তখন জোরে গান বাজানো যাবে না।' },
          { who: ME, de: 'Und der Müll? Muss ich ihn trennen?', en: 'And the rubbish? Do I have to separate it?', bn: 'আর ময়লা? আমাকে কি আলাদা করতে হবে?' },
          { who: WAGNER, de: 'Ja! Papier in die blaue Tonne, Plastik in die gelbe, Bio in die braune. Und der Rest in die schwarze.', en: 'Yes! Paper in the blue bin, plastic in the yellow one, organic in the brown one. And the rest in the black one.', bn: 'হ্যাঁ! কাগজ নীল বিনে, প্লাস্টিক হলুদে, জৈব ময়লা বাদামিতে। আর বাকিটা কালোতে।' },
          { who: YILMAZ, de: 'Und Fahrräder dürfen nicht im Treppenhaus stehen. Das sagt der Vermieter jede Woche!', en: 'And bikes may not stand in the stairwell. The landlord says so every week!', bn: 'আর সাইকেল সিঁড়িঘরে রাখা যাবে না। বাড়িওয়ালা প্রতি সপ্তাহে এটা বলেন!' },
          { who: ME, de: 'So viele Regeln! Darf man im Hof grillen?', en: 'So many rules! Are you allowed to barbecue in the yard?', bn: 'এত নিয়ম! উঠোনে কি বারবিকিউ করা যায়?' },
          { who: WAGNER, de: 'Ja, im Sommer ist das erlaubt. Und dann laden Sie mich ein!', en: 'Yes, in summer that’s allowed. And then you invite me!', bn: 'হ্যাঁ, গ্রীষ্মে অনুমতি আছে। আর তখন আমাকে দাওয়াত দেবেন!' },
        ],
      },
      { kind: 'listen', line: { who: WAGNER, de: 'Von zweiundzwanzig bis sechs Uhr muss es ruhig sein.', en: 'From 10 p.m. to 6 a.m. it has to be quiet.', bn: 'রাত ১০টা থেকে সকাল ৬টা পর্যন্ত চুপ থাকতে হবে।' }, question: t('When is quiet time?', 'চুপ থাকার সময় কখন?', 'Wann ist Ruhezeit?'), options: ['22–6 Uhr', '20–6 Uhr', '22–8 Uhr'], answer: 0 },
      { kind: 'words', ids: ['regel', 'hausordnung', 'ruhe', 'trennen', 'verboten', 'erlaubt'] },
      {
        kind: 'rule',
        title: t('dürfen and müssen', 'dürfen ও müssen', 'dürfen und müssen'),
        text: t(
          'dürfen = may, to be allowed: ich darf, du darfst, er/sie darf, wir dürfen, ihr dürft, sie dürfen. müssen = must, to have to: ich muss, du musst, er/sie muss, wir müssen, ihr müsst, sie müssen. Careful: "nicht dürfen" = forbidden; "nicht müssen" = not necessary.',
          'dürfen = অনুমতি থাকা: ich darf, du darfst, er/sie darf, wir dürfen, ihr dürft, sie dürfen। müssen = করতেই হবে: ich muss, du musst, er/sie muss, wir müssen, ihr müsst, sie müssen। সাবধান: "nicht dürfen" = নিষিদ্ধ; "nicht müssen" = দরকার নেই।',
          'nicht dürfen = verboten. nicht müssen = nicht nötig.',
        ),
        examples: [
          s('Hier darf man nicht rauchen.', 'You may not smoke here.', 'এখানে ধূমপান নিষেধ।'),
          s('Wir müssen den Müll trennen.', 'We have to separate the rubbish.', 'আমাদের ময়লা আলাদা করতে হবে।'),
          s('Am Sonntag muss ich nicht arbeiten.', 'On Sunday I don’t have to work.', 'রবিবার আমার কাজ করতে হয় না।'),
        ],
      },
      { kind: 'words', ids: ['duerfen', 'muessen'] },
      { kind: 'choice', question: 'Im Bus ___ man nicht essen.', options: ['darf', 'muss', 'dürft'], answer: 0, why: t('Forbidden → nicht dürfen.', 'নিষিদ্ধ → nicht dürfen।', 'verboten → darf nicht.') },
      { kind: 'choice', question: 'Bei Rot ___ du stehen bleiben.', options: ['musst', 'darfst', 'muss'], answer: 0, why: t('An obligation → müssen, du musst.', 'বাধ্যবাধকতা → müssen, du musst।', 'Pflicht → musst.') },
      { kind: 'choice', question: 'Morgen ist Sonntag. Ich ___ nicht früh aufstehen. (not necessary)', options: ['muss', 'darf', 'kann'], answer: 0, why: t('Not necessary → nicht müssen.', 'দরকার নেই → nicht müssen।', 'nicht nötig → muss nicht.') },
      {
        kind: 'match',
        prompt: t('Which bin?', 'কোন বিন?', 'Welche Tonne?'),
        pairs: [
          ['die Zeitung', 'blaue Tonne (Papier)'],
          ['die Plastikflasche', 'gelbe Tonne (Plastik)'],
          ['die Bananenschale', 'braune Tonne (Bio)'],
          ['der alte Schuh', 'schwarze Tonne (Rest)'],
        ],
      },
      { kind: 'build', prompt: t('Build: "You may not park here."', 'সাজান: "এখানে পার্ক করা যাবে না।"', 'Bauen Sie den Satz.'), answer: ['Hier', 'darf', 'man', 'nicht', 'parken.'], extra: ['muss'] },
      {
        kind: 'roleplay',
        title: t('A new neighbour asks you', 'নতুন একজন প্রতিবেশী আপনাকে জিজ্ঞেস করেন', 'Ein neuer Nachbar fragt'),
        turns: [
          { who: KARIM, de: 'Hallo! Ich bin neu hier. Darf ich mein Fahrrad in den Flur stellen?', en: 'Hi! I’m new here. May I put my bike in the hall?', bn: 'হ্যালো! আমি এখানে নতুন। আমার সাইকেল কি হলওয়েতে রাখতে পারি?' },
          { who: ME, you: true, de: 'Nein, das ist leider verboten.', en: 'No, unfortunately that’s forbidden.', bn: 'না, দুঃখের বিষয় এটা নিষিদ্ধ।', extra: ['erlaubt'] },
          { who: KARIM, de: 'Und wann muss es ruhig sein?', en: 'And when does it have to be quiet?', bn: 'আর কখন চুপ থাকতে হবে?' },
          { who: ME, you: true, de: 'Ab zweiundzwanzig Uhr.', en: 'From ten p.m.', bn: 'রাত দশটা থেকে।', extra: ['Um'] },
          { who: KARIM, de: 'Danke! Gut, dass ich dich gefragt habe.', en: 'Thanks! Good that I asked you.', bn: 'ধন্যবাদ! ভালো হলো তোমাকে জিজ্ঞেস করলাম।' },
        ],
      },
      { kind: 'dictate', line: { who: WAGNER, de: 'Hier darf man nicht rauchen.', en: 'You may not smoke here.', bn: 'এখানে ধূমপান নিষেধ।' } },
      { kind: 'speak', line: { who: ME, de: 'Wir müssen den Müll trennen.', en: 'We have to separate the rubbish.', bn: 'আমাদের ময়লা আলাদা করতে হবে।' } },
    ],
  };

  const test: Episode = {
    id: 'a1-m7-test',
    title: 'Test: Modul 7',
    art: 'cafe',
    summary: s('Was können Sie schon? Personen beschreiben, bitten, Regeln.', 'What can you do now? Describing people, asking, rules.', 'আপনি এখন কী পারেন? মানুষের বর্ণনা, অনুরোধ, নিয়ম।'),
    book: modulBook('1.2', '53–56'),
    steps: [
      { kind: 'listen', line: { who: LENA, de: 'Meine Schwester hat lange, schwarze Haare und trägt eine Brille.', en: 'My sister has long black hair and wears glasses.', bn: 'আমার বোনের লম্বা কালো চুল আর চশমা পরে।' }, question: t('What does Lena’s sister look like?', 'Lena-র বোন দেখতে কেমন?', 'Wie sieht Lenas Schwester aus?'), options: ['lange Haare, Brille', 'kurze Haare, Brille', 'lange Haare, keine Brille'], answer: 0 },
      { kind: 'choice', question: 'Gestern ___ ich keine Zeit.', options: ['hatte', 'war', 'habe'], answer: 0, why: t('haben → hatte.', 'haben → hatte।', 'haben → hatte.') },
      { kind: 'choice', question: 'Kinder, ___ bitte leise!', options: ['seid', 'sei', 'seit'], answer: 0, why: t('ihr → Seid!', 'ihr → Seid!', 'ihr → Seid!') },
      { kind: 'choice', question: 'Ich rufe ___ morgen an, Lena.', options: ['dich', 'dir', 'du'], answer: 0, why: t('anrufen + accusative: du → dich.', 'anrufen + Akkusativ: du → dich।', 'du → dich.') },
      { kind: 'choice', question: 'Im Krankenhaus ___ man leise sein.', options: ['muss', 'darf', 'müsst'], answer: 0, why: t('Obligation → man muss.', 'বাধ্যবাধকতা → man muss।', 'man muss.') },
      { kind: 'build', listen: { who: ANA }, answer: ['Räum', 'bitte', 'dein', 'Zimmer', 'auf!'], extra: ['Räumst'] },
      { kind: 'dictate', line: { who: KARIM, de: 'Früher war ich sehr dünn.', en: 'I used to be very thin.', bn: 'আগে আমি খুব রোগা ছিলাম।' } },
      {
        kind: 'write',
        task: t('Write a note for a new neighbour: three house rules (dürfen / müssen).', 'নতুন প্রতিবেশীর জন্য একটা নোট লিখুন: বাড়ির তিনটি নিয়ম (dürfen / müssen)।', 'Schreiben Sie drei Regeln der Hausordnung.'),
        model: 'Hallo und willkommen! Ab 22 Uhr muss es ruhig sein. Fahrräder dürfen nicht im Treppenhaus stehen. Wir müssen den Müll trennen. Viele Grüße, {first} {last}',
        checklist: [t('Modal verb in position 2, infinitive at the end.', 'modal verb দ্বিতীয় স্থানে, মূল রূপ শেষে।', 'Modalverb Position 2.')],
      },
    ],
  };

  return fillDeep(
    {
      number: 7,
      title: 'Menschen und Regeln',
      summary: s('Lenas Party, Anas Umzug und die Hausordnung.', 'Lena’s party, Ana’s move and the house rules.', 'Lena-র পার্টি, Ana-র বাসা বদল আর বাড়ির নিয়মাবলি।'),
      episodes: [e1, e2, e3, test],
    },
    p,
  );
}
