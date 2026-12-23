import type { Episode, Lesson } from '../types';
import { fillDeep, ME, type Persona } from '../own/persona';
import { ANA, book, modulBook, s, t, WAGNER, YILMAZ } from './kit';

const SELLER = 'Erzähler';

/** Modul 2 (Menschen A1.1, Lektion 4–6): furniture and prices, things, office and technology. */
export function a1Modul2(p: Persona): Lesson {
  const e1: Episode = {
    id: 'a1-e4',
    title: 'Der Tisch ist schön!',
    art: 'home',
    summary: s('Die Wohnung ist leer. {name} kauft Möbel.', 'The flat is empty. {name} buys furniture.', 'ফ্ল্যাট খালি। {name} আসবাব কেনে।'),
    book: book('1.1', 4, '25–28', 'furniture, prices and der/das/die', 'আসবাব, দাম ও der/das/die', 'Möbeln, Preisen und der/das/die'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: t(
          'Your flat in {city} has a kitchen – and nothing else. No bed, no table, no chair. Ana knows a second-hand furniture shop. "Come on, let’s go shopping!"',
          '{city}-তে আপনার ফ্ল্যাটে একটা রান্নাঘর আছে – আর কিছু না। বিছানা নেই, টেবিল নেই, চেয়ার নেই। Ana একটা পুরনো আসবাবের দোকান চেনে। "চলো, কেনাকাটা করি!"',
          'Die Wohnung in {city} hat eine Küche – und sonst nichts. Kein Bett, kein Tisch, kein Stuhl.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: ANA, de: 'Schau mal, der Tisch hier! Der ist schön.', en: 'Look at this table! It is nice.', bn: 'দেখো, এই টেবিলটা! এটা সুন্দর।' },
          { who: ME, de: 'Ja, er ist schön. Aber ist er nicht zu groß?', en: 'Yes, it is nice. But isn’t it too big?', bn: 'হ্যাঁ, এটা সুন্দর। কিন্তু খুব বড় না?' },
          { who: ANA, de: 'Nein, er ist perfekt. Und das Sofa? Das ist super bequem!', en: 'No, it is perfect. And the sofa? It is super comfortable!', bn: 'না, একদম ঠিক আছে। আর সোফাটা? খুব আরামদায়ক!' },
          { who: ME, de: 'Entschuldigung, wie viel kostet das Sofa?', en: 'Excuse me, how much is the sofa?', bn: 'মাফ করবেন, সোফাটার দাম কত?' },
          { who: SELLER, de: 'Das Sofa kostet dreihundertfünfzig Euro.', en: 'The sofa costs three hundred and fifty euros.', bn: 'সোফাটার দাম তিনশো পঞ্চাশ ইউরো।' },
          { who: ME, de: 'Oh, das ist zu teuer. Und der Tisch?', en: 'Oh, that is too expensive. And the table?', bn: 'ওহ, এটা খুব দামি। আর টেবিলটা?' },
          { who: SELLER, de: 'Der Tisch kostet achtzig Euro. Die Stühle sind heute billig: nur fünfzehn Euro.', en: 'The table costs eighty euros. The chairs are cheap today: only fifteen euros.', bn: 'টেবিলটার দাম আশি ইউরো। চেয়ারগুলো আজ সস্তা: মাত্র পনেরো ইউরো।' },
          { who: ME, de: 'Super! Dann nehme ich den Tisch und zwei Stühle.', en: 'Great! Then I’ll take the table and two chairs.', bn: 'দারুণ! তাহলে টেবিলটা আর দুটো চেয়ার নিচ্ছি।' },
        ],
      },
      { kind: 'listen', line: { who: SELLER, de: 'Das Sofa kostet dreihundertfünfzig Euro.', en: 'The sofa costs 350 euros.', bn: 'সোফাটার দাম ৩৫০ ইউরো।' }, question: t('How much is the sofa?', 'সোফাটার দাম কত?', 'Was kostet das Sofa?'), options: ['350 €', '530 €', '315 €'], answer: 0 },
      { kind: 'words', ids: ['tisch', 'stuhl', 'bett', 'sofa', 'schrank', 'lampe', 'regal'] },
      {
        kind: 'rule',
        title: t('der, das, die – and er, es, sie', 'der, das, die – আর er, es, sie', 'der, das, die – er, es, sie'),
        text: t(
          'Every German noun has a gender: der (masculine), das (neuter), die (feminine). Plural is always die. Learn each noun with its article! The pronoun follows the article: der Tisch → er, das Sofa → es, die Lampe → sie, die Stühle → sie.',
          'প্রতিটি জার্মান noun-এর লিঙ্গ আছে: der (পুং), das (ক্লীব), die (স্ত্রী)। বহুবচনে সবসময় die। প্রতিটি noun article সহ শিখুন! সর্বনাম article অনুযায়ী: der Tisch → er, das Sofa → es, die Lampe → sie, die Stühle → sie।',
          'der Tisch → er, das Sofa → es, die Lampe → sie, die Stühle → sie.',
        ),
        examples: [
          s('Der Tisch ist schön. Er ist aus Holz.', 'The table is nice. It is made of wood.', 'টেবিলটা সুন্দর। এটা কাঠের।'),
          s('Das Bett ist groß. Es kostet 200 Euro.', 'The bed is big. It costs 200 euros.', 'বিছানাটা বড়। এর দাম ২০০ ইউরো।'),
          s('Die Lampe ist modern. Sie ist nicht teuer.', 'The lamp is modern. It is not expensive.', 'বাতিটা আধুনিক। এটা দামি নয়।'),
        ],
      },
      {
        kind: 'match',
        prompt: t('der, das or die?', 'der, das নাকি die?', 'der, das oder die?'),
        pairs: [
          ['Tisch', 'der'],
          ['Sofa', 'das'],
          ['Lampe', 'die'],
          ['Stühle (Plural)', 'die (Plural)'],
        ],
      },
      { kind: 'choice', question: 'Das Bett ist schön. ___ ist nicht teuer.', options: ['Es', 'Er', 'Sie'], answer: 0, why: t('das Bett → es.', 'das Bett → es।', 'das → es.') },
      { kind: 'choice', question: 'Der Schrank? ___ kostet 120 Euro.', options: ['Er', 'Es', 'Sie'], answer: 0, why: t('der Schrank → er.', 'der Schrank → er।', 'der → er.') },
      { kind: 'choice', question: 'Wie viel kosten ___ Stühle?', options: ['die', 'der', 'das'], answer: 0, why: t('Plural → die.', 'বহুবচন → die।', 'Plural → die.') },
      { kind: 'words', ids: ['kosten', 'euro', 'teuer', 'billig', 'schoen', 'gross', 'klein'] },
      {
        kind: 'rule',
        title: t('Big numbers and prices', 'বড় সংখ্যা ও দাম', 'Große Zahlen und Preise'),
        text: t(
          '100 = (ein)hundert, 350 = dreihundertfünfzig, 1000 = (ein)tausend, 1.000.000 = eine Million. Germans write a dot for thousands and a comma for cents: 1.250,50 € = tausendzweihundertfünfzig Euro fünfzig.',
          '১০০ = (ein)hundert, ৩৫০ = dreihundertfünfzig, ১০০০ = (ein)tausend, ১০,০০,০০০ = eine Million। জার্মানরা হাজারের জন্য বিন্দু আর সেন্টের জন্য কমা লেখে: 1.250,50 € = tausendzweihundertfünfzig Euro fünfzig।',
          '1.250,50 € = tausendzweihundertfünfzig Euro fünfzig.',
        ),
        examples: [s('Das kostet hundertzwanzig Euro.', 'That costs 120 euros.', 'এর দাম ১২০ ইউরো।'), s('Das Auto kostet zwölftausend Euro.', 'The car costs 12,000 euros.', 'গাড়িটার দাম ১২,০০০ ইউরো।')],
      },
      {
        kind: 'match',
        prompt: t('Which price is it?', 'কোন দাম?', 'Welcher Preis?'),
        pairs: [
          ['hundertachtzig Euro', '180 €'],
          ['achthundertzehn Euro', '810 €'],
          ['zweitausend Euro', '2.000 €'],
          ['neun Euro neunzig', '9,90 €'],
        ],
      },
      { kind: 'build', prompt: t('Build: "How much does the lamp cost?"', 'সাজান: "বাতিটার দাম কত?"', 'Bauen Sie die Frage.'), answer: ['Wie', 'viel', 'kostet', 'die', 'Lampe?'], extra: ['der'] },
      {
        kind: 'roleplay',
        title: t('You buy a bed', 'আপনি বিছানা কেনেন', 'Sie kaufen ein Bett'),
        turns: [
          { who: SELLER, de: 'Kann ich Ihnen helfen?', en: 'Can I help you?', bn: 'আপনাকে কি সাহায্য করতে পারি?' },
          { who: ME, you: true, de: 'Ja, bitte. Was kostet das Bett?', en: 'Yes, please. How much is the bed?', bn: 'হ্যাঁ, অনুগ্রহ করে। বিছানাটার দাম কত?', extra: ['der'] },
          { who: SELLER, de: 'Zweihundertvierzig Euro. Es ist ganz neu.', en: '240 euros. It is brand new.', bn: '২৪০ ইউরো। এটা একদম নতুন।' },
          { who: ME, you: true, de: 'Das ist zu teuer für mich.', en: 'That is too expensive for me.', bn: 'এটা আমার জন্য খুব দামি।', extra: ['billig'] },
          { who: SELLER, de: 'Das Bett hier ist billiger: hundertzehn Euro.', en: 'This bed is cheaper: 110 euros.', bn: 'এই বিছানাটা সস্তা: ১১০ ইউরো।' },
          { who: ME, you: true, de: 'Gut, das nehme ich.', en: 'Good, I’ll take that one.', bn: 'ঠিক আছে, এটা নিচ্ছি।', extra: ['nimmt'] },
        ],
      },
      { kind: 'dictate', line: { who: ANA, de: 'Der Tisch ist sehr schön.', en: 'The table is very nice.', bn: 'টেবিলটা খুব সুন্দর।' } },
      { kind: 'speak', line: { who: ME, de: 'Entschuldigung, wie viel kostet das Sofa?', en: 'Excuse me, how much is the sofa?', bn: 'মাফ করবেন, সোফাটার দাম কত?' } },
    ],
  };

  const e2: Episode = {
    id: 'a1-e5',
    title: 'Was ist das?',
    art: 'fair',
    summary: s('Auf dem Flohmarkt findet {name} schöne Sachen – und fragt nach Wörtern.', 'At the flea market, {name} finds nice things – and asks for words.', 'পুরনো জিনিসের বাজারে {name} সুন্দর জিনিস খুঁজে পায় – আর শব্দ জিজ্ঞেস করে।'),
    book: book('1.1', 5, '29–32', 'things, colours and ein/kein', 'জিনিস, রং ও ein/kein', 'Gegenständen, Farben und ein/kein'),
    steps: [
      {
        kind: 'scene',
        art: 'fair',
        text: t(
          'Saturday: flea market on the square. Old watches, books, bags, lamps – and a lot of words you do not know yet. Herr Yilmaz from the shop has a stand too.',
          'শনিবার: চত্বরে পুরনো জিনিসের বাজার। পুরনো ঘড়ি, বই, ব্যাগ, বাতি – আর অনেক শব্দ যা আপনি এখনও জানেন না। দোকানের Herr Yilmaz-এরও একটা স্টল আছে।',
          'Samstag: Flohmarkt auf dem Platz. Uhren, Bücher, Taschen, Lampen – und viele neue Wörter.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: ME, de: 'Guten Tag, Herr Yilmaz! Was ist das?', en: 'Hello, Herr Yilmaz! What is that?', bn: 'শুভ দিন, Herr Yilmaz! ওটা কী?' },
          { who: YILMAZ, de: 'Das ist eine Uhr. Eine Kuckucksuhr aus dem Schwarzwald!', en: 'That is a clock. A cuckoo clock from the Black Forest!', bn: 'ওটা একটা ঘড়ি। ব্ল্যাক ফরেস্টের কুকু ঘড়ি!' },
          { who: ME, de: 'Und wie heißt das auf Deutsch?', en: 'And what is this called in German?', bn: 'আর এটাকে জার্মানে কী বলে?' },
          { who: YILMAZ, de: 'Das ist ein Föhn. Er ist alt, aber er funktioniert.', en: 'That is a hair dryer. It is old, but it works.', bn: 'ওটা একটা হেয়ার ড্রায়ার। পুরনো, তবে চলে।' },
          { who: ME, de: 'Ich habe keinen Föhn. Was kostet er?', en: 'I don’t have a hair dryer. How much is it?', bn: 'আমার হেয়ার ড্রায়ার নেই। এর দাম কত?' },
          { who: YILMAZ, de: 'Für Sie: drei Euro. Und die Tasche hier? Sie ist aus Leder.', en: 'For you: three euros. And this bag? It is made of leather.', bn: 'আপনার জন্য: তিন ইউরো। আর এই ব্যাগটা? এটা চামড়ার।' },
          { who: ME, de: 'Welche Farbe hat sie? Ist das Braun?', en: 'What colour is it? Is that brown?', bn: 'এর রং কী? এটা কি বাদামি?' },
          { who: YILMAZ, de: 'Ja, braun. Aber das ist keine Tasche für Sie – das ist eine Damentasche!', en: 'Yes, brown. But that is not a bag for you – it is a ladies’ handbag!', bn: 'হ্যাঁ, বাদামি। তবে এটা আপনার ব্যাগ নয় – এটা মেয়েদের হ্যান্ডব্যাগ!' },
        ],
      },
      { kind: 'listen', line: { who: YILMAZ, de: 'Das ist ein Föhn.', en: 'That is a hair dryer.', bn: 'ওটা একটা হেয়ার ড্রায়ার।' }, options: ['Das ist ein Föhn.', 'Das ist kein Föhn.', 'Das ist eine Uhr.'], answer: 0 },
      { kind: 'words', ids: ['flohmarkt', 'handy', 'tasche', 'uhr', 'buch', 'flasche', 'kaputt'] },
      {
        kind: 'rule',
        title: t('ein / eine – kein / keine', 'ein / eine – kein / keine', 'ein / eine – kein / keine'),
        text: t(
          'ein, eine = a, an (something new or not specific). der/das-words → ein, die-words → eine. The negative is kein / keine (no, not a). Plural: no article, negative keine.',
          'ein, eine = একটি (নতুন বা নির্দিষ্ট নয় এমন কিছু)। der/das-শব্দ → ein, die-শব্দ → eine। না-বাচক kein / keine (কোনো … নয়)। বহুবচনে article নেই, না-বাচক keine।',
          'der/das → ein/kein, die → eine/keine, Plural → –/keine.',
        ),
        examples: [
          s('Das ist ein Buch. Das ist kein Heft.', 'That is a book. It is not a notebook.', 'এটা একটা বই। এটা খাতা নয়।'),
          s('Das ist eine Uhr. Das ist keine Lampe.', 'That is a clock. It is not a lamp.', 'এটা একটা ঘড়ি। এটা বাতি নয়।'),
          s('Das sind Bücher. Das sind keine Hefte.', 'These are books. They are not notebooks.', 'এগুলো বই। এগুলো খাতা নয়।'),
        ],
      },
      { kind: 'choice', question: 'Das ist ___ Tasche.', options: ['eine', 'ein', 'einen'], answer: 0, why: t('die Tasche → eine.', 'die Tasche → eine।', 'die → eine.') },
      { kind: 'choice', question: 'Ist das ein Handy? – Nein, das ist ___ Handy. Das ist eine Uhr.', options: ['kein', 'keine', 'nicht'], answer: 0, why: t('das Handy → kein.', 'das Handy → kein।', 'das → kein.') },
      {
        kind: 'rule',
        title: t('Plurals: learn them with the word', 'বহুবচন: শব্দের সাথেই শিখুন', 'Plural: mitlernen'),
        text: t('German plurals have many forms: -e (Tische), -n (Lampen), -er (Bücher, often with umlaut), -s (Handys), or no change (Computer). Look at the word cards: the plural is always written there.', 'জার্মান বহুবচনের অনেক রূপ: -e (Tische), -n (Lampen), -er (Bücher, প্রায়ই umlaut সহ), -s (Handys), বা কোনো পরিবর্তন নেই (Computer)। শব্দের কার্ড দেখুন: সেখানে সবসময় বহুবচন লেখা থাকে।', 'Plural: -e, -n, -er, -s oder ohne Endung.'),
        examples: [s('ein Buch – zwei Bücher', 'one book – two books', 'একটা বই – দুটো বই'), s('eine Tasche – drei Taschen', 'one bag – three bags', 'একটা ব্যাগ – তিনটা ব্যাগ')],
      },
      {
        kind: 'match',
        prompt: t('Singular and plural', 'একবচন ও বহুবচন', 'Singular und Plural'),
        pairs: [
          ['das Buch', 'die Bücher'],
          ['die Flasche', 'die Flaschen'],
          ['der Tisch', 'die Tische'],
          ['das Handy', 'die Handys'],
        ],
      },
      { kind: 'words', ids: ['farbe', 'rot', 'blau', 'gruen', 'schwarz', 'weiss', 'holz'] },
      { kind: 'build', prompt: t('Build: "What is that called in German?"', 'সাজান: "এটাকে জার্মানে কী বলে?"', 'Bauen Sie die Frage.'), answer: ['Wie', 'heißt', 'das', 'auf', 'Deutsch?'], extra: ['in'] },
      {
        kind: 'roleplay',
        title: t('At the flea market', 'পুরনো জিনিসের বাজারে', 'Auf dem Flohmarkt'),
        turns: [
          { who: YILMAZ, de: 'Suchen Sie etwas?', en: 'Are you looking for something?', bn: 'কিছু খুঁজছেন?' },
          { who: ME, you: true, de: 'Ja, ich brauche eine Lampe.', en: 'Yes, I need a lamp.', bn: 'হ্যাঁ, আমার একটা বাতি দরকার।', extra: ['ein'] },
          { who: YILMAZ, de: 'Hier, die Lampe ist rot und kostet fünf Euro.', en: 'Here, this lamp is red and costs five euros.', bn: 'এই যে, বাতিটা লাল আর দাম পাঁচ ইউরো।' },
          { who: ME, you: true, de: 'Funktioniert sie?', en: 'Does it work?', bn: 'এটা কি চলে?', extra: ['er'] },
          { who: YILMAZ, de: 'Natürlich! Sie ist alt, aber nicht kaputt.', en: 'Of course! It is old, but not broken.', bn: 'অবশ্যই! পুরনো, তবে নষ্ট নয়।' },
        ],
      },
      { kind: 'dictate', line: { who: YILMAZ, de: 'Das ist keine Uhr.', en: 'That is not a clock.', bn: 'এটা ঘড়ি নয়।' } },
      { kind: 'speak', line: { who: ME, de: 'Wie heißt das auf Deutsch?', en: 'What is that called in German?', bn: 'এটাকে জার্মানে কী বলে?' } },
    ],
  };

  const e3: Episode = {
    id: 'a1-e6',
    title: 'Ich brauche Internet!',
    art: 'office',
    summary: s('{name} ruft beim Internet-Anbieter an. Am Telefon ist Deutsch schwer!', '{name} calls the internet provider. German on the phone is hard!', '{name} ইন্টারনেট সংস্থায় ফোন করে। ফোনে জার্মান কঠিন!'),
    book: book('1.1', 6, '33–36', 'office, technology, the accusative and phone calls', 'অফিস, প্রযুক্তি, Akkusativ ও ফোনালাপ', 'Büro, Technik, Akkusativ und Telefonieren'),
    steps: [
      {
        kind: 'scene',
        art: 'office',
        text: t(
          'You have furniture now – but no internet. You need it for emails, job sites and video calls with your family. You call the internet company. Tip: on the phone it is fine to ask again and again!',
          'এখন আসবাব আছে – কিন্তু ইন্টারনেট নেই। ইমেইল, চাকরির সাইট আর পরিবারের সাথে ভিডিও কলের জন্য এটা দরকার। আপনি ইন্টারনেট কোম্পানিতে ফোন করেন। পরামর্শ: ফোনে বারবার জিজ্ঞেস করা একদম ঠিক!',
          'Jetzt haben Sie Möbel – aber kein Internet. Sie rufen beim Anbieter an.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: 'Frau Sommer', de: 'NetzPlus, Sommer, guten Tag. Was kann ich für Sie tun?', en: 'NetzPlus, Sommer speaking, hello. What can I do for you?', bn: 'NetzPlus, Sommer বলছি, শুভ দিন। আপনার জন্য কী করতে পারি?' },
          { who: ME, de: 'Guten Tag. Ich brauche Internet für meine Wohnung.', en: 'Hello. I need internet for my flat.', bn: 'শুভ দিন। আমার ফ্ল্যাটের জন্য ইন্টারনেট দরকার।' },
          { who: 'Frau Sommer', de: 'Gern. Haben Sie schon einen Router?', en: 'Gladly. Do you already have a router?', bn: 'অবশ্যই। আপনার কি রাউটার আছে?' },
          { who: ME, de: 'Nein, ich habe keinen Router. Entschuldigung, wie bitte? Langsam, bitte.', en: 'No, I don’t have a router. Sorry, pardon? Slowly, please.', bn: 'না, আমার রাউটার নেই। মাফ করবেন, কী বললেন? ধীরে বলুন, প্লিজ।' },
          { who: 'Frau Sommer', de: 'Kein Problem. Wir schicken den Router. Wie ist Ihr Name, bitte?', en: 'No problem. We will send the router. What is your name, please?', bn: 'সমস্যা নেই। আমরা রাউটার পাঠাব। আপনার নাম কী, প্লিজ?' },
          { who: ME, de: '{last}. Ich buchstabiere.', en: '{last}. Let me spell it.', bn: '{last}। আমি বানান করছি।' },
          { who: 'Frau Sommer', de: 'Danke. Und Ihre E-Mail-Adresse?', en: 'Thanks. And your email address?', bn: 'ধন্যবাদ। আর আপনার ইমেইল ঠিকানা?' },
          { who: ME, de: 'Können Sie das bitte wiederholen?', en: 'Could you repeat that, please?', bn: 'আপনি কি দয়া করে আবার বলবেন?' },
        ],
      },
      { kind: 'listen', line: { who: 'Frau Sommer', de: 'Haben Sie schon einen Router?', en: 'Do you already have a router?', bn: 'আপনার কি রাউটার আছে?' }, options: ['Haben Sie schon einen Router?', 'Haben Sie schon einen Computer?', 'Haben Sie schon ein Handy?'], answer: 0 },
      { kind: 'words', ids: ['computer', 'laptop', 'drucker', 'internet', 'e-mail', 'anrufen-a1', 'funktionieren'] },
      {
        kind: 'rule',
        title: t('The accusative: einen, keinen, den', 'Akkusativ: einen, keinen, den', 'Akkusativ: einen, keinen, den'),
        text: t(
          'After verbs like haben, brauchen, kaufen and suchen, the object is in the accusative. Only der-words change: der → den, ein → einen, kein → keinen. das and die stay the same.',
          'haben, brauchen, kaufen, suchen ইত্যাদি verb-এর পরে কর্ম Akkusativ-এ থাকে। শুধু der-শব্দ বদলায়: der → den, ein → einen, kein → keinen। das আর die একই থাকে।',
          'Nur maskulin ändert sich: der → den, ein → einen, kein → keinen.',
        ),
        examples: [
          s('Ich brauche einen Laptop.', 'I need a laptop.', 'আমার একটা ল্যাপটপ দরকার।'),
          s('Ich habe keinen Drucker.', 'I don’t have a printer.', 'আমার প্রিন্টার নেই।'),
          s('Ana kauft eine Lampe und ein Regal.', 'Ana buys a lamp and a shelf.', 'Ana একটা বাতি আর একটা তাক কেনে।'),
        ],
      },
      { kind: 'choice', question: 'Ich brauche ___ Computer.', options: ['einen', 'ein', 'eine'], answer: 0, why: t('der Computer → einen (accusative).', 'der Computer → einen (Akkusativ)।', 'der → einen.') },
      { kind: 'choice', question: 'Hast du ___ Handy?', options: ['ein', 'einen', 'eine'], answer: 0, why: t('das Handy → ein (no change).', 'das Handy → ein (পরিবর্তন নেই)।', 'das → ein.') },
      { kind: 'choice', question: 'Wir haben ___ Drucker.', options: ['keinen', 'kein', 'keine'], answer: 0, why: t('der Drucker → keinen.', 'der Drucker → keinen।', 'der → keinen.') },
      {
        kind: 'tip',
        title: t('Survival phrases on the phone', 'ফোনে কাজে লাগার বাক্য', 'Sätze für das Telefon'),
        text: t('Learn these by heart. They save every phone call.', 'এগুলো মুখস্থ করুন। প্রতিটি ফোনালাপে কাজে লাগে।', 'Diese Sätze retten jedes Telefonat.'),
        memorize: [
          { label: t('Again', 'আবার', 'Nochmal'), who: ME, ...s('Wie bitte?', 'Pardon?', 'কী বললেন?') },
          { label: t('Repeat', 'পুনরাবৃত্তি', 'Wiederholen'), who: ME, ...s('Können Sie das bitte wiederholen?', 'Could you repeat that, please?', 'আপনি কি দয়া করে আবার বলবেন?') },
          { label: t('Slowly', 'ধীরে', 'Langsam'), who: ME, ...s('Bitte sprechen Sie langsam.', 'Please speak slowly.', 'দয়া করে ধীরে বলুন।') },
          { label: t('Spell', 'বানান', 'Buchstabieren'), who: ME, ...s('Können Sie das bitte buchstabieren?', 'Could you spell that, please?', 'আপনি কি দয়া করে বানান করবেন?') },
        ],
      },
      { kind: 'words', ids: ['wiederholen', 'buchstabieren'] },
      { kind: 'build', prompt: t('Build: "I don’t have a laptop."', 'সাজান: "আমার ল্যাপটপ নেই।"', 'Bauen Sie den Satz.'), answer: ['Ich', 'habe', 'keinen', 'Laptop.'], extra: ['kein'] },
      {
        kind: 'roleplay',
        title: t('The router does not work', 'রাউটার কাজ করছে না', 'Der Router funktioniert nicht'),
        turns: [
          { who: 'Frau Sommer', de: 'NetzPlus, guten Tag!', en: 'NetzPlus, hello!', bn: 'NetzPlus, শুভ দিন!' },
          { who: ME, you: true, de: 'Guten Tag, mein Internet funktioniert nicht.', en: 'Hello, my internet doesn’t work.', bn: 'শুভ দিন, আমার ইন্টারনেট কাজ করছে না।', extra: ['meine'] },
          { who: 'Frau Sommer', de: 'Ist das Licht am Router grün oder rot?', en: 'Is the light on the router green or red?', bn: 'রাউটারের আলো সবুজ না লাল?' },
          { who: ME, you: true, de: 'Wie bitte? Bitte sprechen Sie langsam.', en: 'Pardon? Please speak slowly.', bn: 'কী বললেন? দয়া করে ধীরে বলুন।', extra: ['schnell'] },
          { who: 'Frau Sommer', de: 'Das Licht. Ist es grün oder rot?', en: 'The light. Is it green or red?', bn: 'আলোটা। এটা সবুজ না লাল?' },
          { who: ME, you: true, de: 'Es ist rot.', en: 'It is red.', bn: 'এটা লাল।', extra: ['Er'] },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Ich brauche einen Drucker.', en: 'I need a printer.', bn: 'আমার একটা প্রিন্টার দরকার।' } },
      { kind: 'speak', line: { who: ME, de: 'Können Sie das bitte wiederholen?', en: 'Could you repeat that, please?', bn: 'আপনি কি দয়া করে আবার বলবেন?' } },
    ],
  };

  const test: Episode = {
    id: 'a1-m2-test',
    title: 'Test: Modul 2',
    art: 'home',
    summary: s('Was können Sie schon? Einkaufen, Dinge benennen, telefonieren.', 'What can you do now? Shopping, naming things, phoning.', 'আপনি এখন কী পারেন? কেনাকাটা, জিনিসের নাম বলা, ফোন করা।'),
    book: modulBook('1.1', '37–40'),
    steps: [
      { kind: 'listen', line: { who: YILMAZ, de: 'Die Uhr kostet vierzig Euro.', en: 'The clock costs 40 euros.', bn: 'ঘড়িটার দাম ৪০ ইউরো।' }, question: t('How much is the clock?', 'ঘড়িটার দাম কত?', 'Was kostet die Uhr?'), options: ['40 €', '14 €', '4 €'], answer: 0 },
      { kind: 'choice', question: 'Die Lampe ist schön. ___ ist aus Holz.', options: ['Sie', 'Er', 'Es'], answer: 0, why: t('die Lampe → sie.', 'die Lampe → sie।', 'die → sie.') },
      { kind: 'choice', question: 'Ich kaufe ___ Tisch.', options: ['einen', 'ein', 'eine'], answer: 0, why: t('der Tisch, accusative → einen.', 'der Tisch, Akkusativ → einen।', 'der → einen.') },
      { kind: 'choice', question: 'Das sind ___ Taschen, das sind Rucksäcke.', options: ['keine', 'kein', 'nicht'], answer: 0, why: t('Plural → keine.', 'বহুবচন → keine।', 'Plural → keine.') },
      { kind: 'match', prompt: t('Opposites', 'বিপরীত শব্দ', 'Gegenteile'), pairs: [['teuer', 'billig'], ['groß', 'klein'], ['neu', 'alt'], ['schwarz', 'weiß']] },
      { kind: 'build', listen: { who: WAGNER }, answer: ['Das', 'Sofa', 'ist', 'sehr', 'bequem.'], extra: ['der'] },
      { kind: 'dictate', line: { who: ME, de: 'Wie viel kostet das Bett?', en: 'How much is the bed?', bn: 'বিছানাটার দাম কত?' } },
      {
        kind: 'write',
        task: t('Write to Frau Wagner: what furniture do you have, what do you still need?', 'Frau Wagner-কে লিখুন: আপনার কী আসবাব আছে, আর কী দরকার?', 'Schreiben Sie Frau Wagner: Was haben Sie, was brauchen Sie noch?'),
        model: 'Liebe Frau Wagner, ich habe jetzt einen Tisch und zwei Stühle. Das Bett ist neu. Ich habe noch keinen Schrank und keine Lampe. Viele Grüße, {first}',
        checklist: [t('einen / keinen for der-words.', 'der-শব্দে einen / keinen।', 'einen / keinen bei maskulin.'), t('Greeting and your name.', 'সম্বোধন আর আপনার নাম।', 'Anrede und Gruß.')],
      },
    ],
  };

  return fillDeep(
    {
      number: 2,
      title: 'Einkaufen und Dinge',
      summary: s('{name} kauft Möbel, geht auf den Flohmarkt und bestellt Internet.', '{name} buys furniture, goes to the flea market and orders internet.', '{name} আসবাব কেনে, পুরনো জিনিসের বাজারে যায় আর ইন্টারনেট নেয়।'),
      episodes: [e1, e2, e3, test],
    },
    p,
  );
}
