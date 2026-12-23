import type { Episode, Lesson } from '../types';
import { fillDeep, ME, type Persona } from '../own/persona';
import { ANA, book, LENA, modulBook, s, t, WAGNER, YILMAZ } from './kit';

const PASSERBY = 'Erzähler';

/** Modul 5 (Menschen A1.2, Lektion 13–15): finding the way, flats, the neighbourhood. */
export function a1Modul5(p: Persona): Lesson {
  const e1: Episode = {
    id: 'a1-e13',
    title: 'Wo ist das Bürgeramt?',
    art: 'agency',
    summary: s('{name} muss sich im Bürgeramt anmelden – aber wo ist es?', '{name} has to register at the citizens’ office – but where is it?', '{name}-কে নাগরিক অফিসে নিবন্ধন করতে হবে – কিন্তু সেটা কোথায়?'),
    book: book('1.2', 13, '9–12', 'asking for and giving directions, places + dative', 'পথ জিজ্ঞেস করা ও বলা, স্থান + Dativ', 'Wegbeschreibungen und lokalen Präpositionen mit Dativ'),
    steps: [
      {
        kind: 'scene',
        art: 'agency',
        text: t(
          'Everyone who moves to Germany has to register their address at the Bürgeramt (citizens’ office) within two weeks. You have an appointment at 10:00 – but you cannot find the building. You ask a man on the street.',
          'জার্মানিতে যে-ই আসে, তাকে দুই সপ্তাহের মধ্যে Bürgeramt-এ (নাগরিক অফিস) ঠিকানা নিবন্ধন করতে হয়। আপনার ১০টায় অ্যাপয়েন্টমেন্ট – কিন্তু ভবনটা খুঁজে পাচ্ছেন না। রাস্তায় একজনকে জিজ্ঞেস করেন।',
          'Wer nach Deutschland zieht, muss sich im Bürgeramt anmelden. Termin um 10 Uhr – aber wo ist es?',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: ME, de: 'Entschuldigung, können Sie mir helfen? Ich suche das Bürgeramt.', en: 'Excuse me, can you help me? I’m looking for the citizens’ office.', bn: 'মাফ করবেন, আপনি কি আমাকে সাহায্য করতে পারেন? আমি নাগরিক অফিস খুঁজছি।' },
          { who: PASSERBY, de: 'Das Bürgeramt? Das ist im Rathaus. Gehen Sie hier geradeaus bis zur Ampel.', en: 'The citizens’ office? That’s in the town hall. Go straight on here to the traffic light.', bn: 'নাগরিক অফিস? সেটা নগর ভবনে। এখান থেকে সোজা ট্রাফিক বাতি পর্যন্ত যান।' },
          { who: PASSERBY, de: 'An der Ampel gehen Sie links. Dann sehen Sie die Post.', en: 'At the traffic light, go left. Then you’ll see the post office.', bn: 'ট্রাফিক বাতিতে বাঁয়ে যান। তারপর ডাকঘর দেখবেন।' },
          { who: ME, de: 'Ist das Rathaus neben der Post?', en: 'Is the town hall next to the post office?', bn: 'নগর ভবন কি ডাকঘরের পাশে?' },
          { who: PASSERBY, de: 'Nein, gegenüber. Zwischen der Bank und dem Café. Das ist ganz in der Nähe, fünf Minuten zu Fuß.', en: 'No, opposite. Between the bank and the café. It’s very close, five minutes on foot.', bn: 'না, উল্টোদিকে। ব্যাংক আর ক্যাফের মাঝখানে। খুব কাছে, হেঁটে পাঁচ মিনিট।' },
          { who: ME, de: 'Also: geradeaus, an der Ampel links, gegenüber der Post. Vielen Dank!', en: 'So: straight on, left at the traffic light, opposite the post office. Thanks a lot!', bn: 'তাহলে: সোজা, ট্রাফিক বাতিতে বাঁয়ে, ডাকঘরের উল্টোদিকে। অনেক ধন্যবাদ!' },
          { who: PASSERBY, de: 'Bitte, gern. Viel Glück!', en: 'You’re welcome. Good luck!', bn: 'স্বাগতম। শুভকামনা!' },
        ],
      },
      { kind: 'listen', line: { who: PASSERBY, de: 'An der Ampel gehen Sie links.', en: 'At the traffic light, go left.', bn: 'ট্রাফিক বাতিতে বাঁয়ে যান।' }, options: ['An der Ampel gehen Sie links.', 'An der Ampel gehen Sie rechts.', 'An der Post gehen Sie links.'], answer: 0 },
      { kind: 'words', ids: ['strasse', 'ampel', 'post', 'bank', 'rathaus', 'links', 'rechts', 'geradeaus', 'in-der-naehe'] },
      {
        kind: 'rule',
        title: t('Where? → preposition + dative', 'কোথায়? → Präposition + Dativ', 'Wo? → Präposition + Dativ'),
        text: t(
          'For "where?" (a fixed place), in, an, auf, neben, zwischen, vor, hinter, über, unter take the dative: der → dem, das → dem, die → der, plural → den (+n). Short forms: in dem = im, an dem = am.',
          '"কোথায়?" (নির্দিষ্ট স্থান) বোঝাতে in, an, auf, neben, zwischen, vor, hinter, über, unter-এর পরে Dativ: der → dem, das → dem, die → der, বহুবচন → den (+n)। সংক্ষিপ্ত রূপ: in dem = im, an dem = am।',
          'Wo? der/das → dem, die → der, Plural → den. in dem = im, an dem = am.',
        ),
        examples: [
          s('Das Café ist neben dem Bahnhof.', 'The café is next to the station.', 'ক্যাফেটা স্টেশনের পাশে।'),
          s('Das Bürgeramt ist im Rathaus.', 'The citizens’ office is in the town hall.', 'নাগরিক অফিস নগর ভবনে।'),
          s('An der Ampel gehen Sie links.', 'At the traffic light, go left.', 'ট্রাফিক বাতিতে বাঁয়ে যান।'),
        ],
      },
      { kind: 'words', ids: ['neben', 'zwischen'] },
      { kind: 'choice', question: 'Die Bank ist neben ___ Post.', options: ['der', 'die', 'dem'], answer: 0, why: t('die Post → dative: der Post.', 'die Post → Dativ: der Post।', 'die → der.') },
      { kind: 'choice', question: 'Wir treffen uns vor ___ Kino.', options: ['dem', 'das', 'den'], answer: 0, why: t('das Kino → dative: dem Kino.', 'das Kino → Dativ: dem Kino।', 'das → dem.') },
      { kind: 'choice', question: 'Ich wohne ___ Zentrum.', options: ['im', 'in', 'am'], answer: 0, why: t('in + dem Zentrum = im Zentrum.', 'in + dem Zentrum = im Zentrum।', 'in dem = im.') },
      {
        kind: 'match',
        prompt: t('Where is it?', 'কোথায় এটা?', 'Wo ist das?'),
        pairs: [
          ['der Bahnhof', 'neben dem Bahnhof'],
          ['die Post', 'neben der Post'],
          ['das Café', 'neben dem Café'],
          ['die Häuser', 'neben den Häusern'],
        ],
      },
      { kind: 'build', prompt: t('Build: "Excuse me, can you help me?"', 'সাজান: "মাফ করবেন, আপনি কি আমাকে সাহায্য করতে পারেন?"', 'Bauen Sie die Bitte.'), answer: ['Entschuldigung,', 'können', 'Sie', 'mir', 'helfen?'], extra: ['mich'] },
      {
        kind: 'roleplay',
        title: t('A tourist asks you the way', 'একজন পর্যটক আপনার কাছে পথ জানতে চায়', 'Ein Tourist fragt Sie'),
        turns: [
          { who: PASSERBY, de: 'Entschuldigung, wo ist hier ein Supermarkt?', en: 'Excuse me, where is a supermarket here?', bn: 'মাফ করবেন, এখানে সুপারমার্কেট কোথায়?' },
          { who: ME, you: true, de: 'Gehen Sie geradeaus bis zur Ampel.', en: 'Go straight on to the traffic light.', bn: 'ট্রাফিক বাতি পর্যন্ত সোজা যান।', extra: ['links'] },
          { who: PASSERBY, de: 'Und dann?', en: 'And then?', bn: 'আর তারপর?' },
          { who: ME, you: true, de: 'Dann rechts. Der Supermarkt ist neben der Bank.', en: 'Then right. The supermarket is next to the bank.', bn: 'তারপর ডানে। সুপারমার্কেট ব্যাংকের পাশে।', extra: ['die'] },
          { who: PASSERBY, de: 'Super, vielen Dank!', en: 'Great, thanks a lot!', bn: 'দারুণ, অনেক ধন্যবাদ!' },
          { who: ME, you: true, de: 'Bitte, gern!', en: 'You’re welcome!', bn: 'স্বাগতম!', extra: ['Danke'] },
        ],
      },
      { kind: 'dictate', line: { who: PASSERBY, de: 'Das ist ganz in der Nähe.', en: 'That is very close.', bn: 'এটা খুব কাছে।' } },
      { kind: 'speak', line: { who: ME, de: 'Entschuldigung, ich suche das Bürgeramt.', en: 'Excuse me, I’m looking for the citizens’ office.', bn: 'মাফ করবেন, আমি নাগরিক অফিস খুঁজছি।' } },
    ],
  };

  const e2: Episode = {
    id: 'a1-e14',
    title: 'Wie findest du die Wohnung?',
    art: 'home',
    summary: s('Ana sucht eine größere Wohnung. {name} hilft bei der Besichtigung.', 'Ana is looking for a bigger flat. {name} helps at the viewing.', 'Ana বড় ফ্ল্যাট খুঁজছে। {name} দেখতে যাওয়ায় সাহায্য করে।'),
    book: book('1.2', 14, '13–16', 'flats, ads and sein/ihr', 'ফ্ল্যাট, বিজ্ঞাপন ও sein/ihr', 'Wohnungen, Anzeigen und sein/ihr'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: t(
          'Ana’s flat is too small for three people. She found an ad: "3-Zimmer-Wohnung, 75 m², Balkon, 650 € + 150 € NK". NK means Nebenkosten – extra costs for water, heating and rubbish. You go to the viewing together.',
          'Ana-র ফ্ল্যাট তিনজনের জন্য খুব ছোট। সে একটা বিজ্ঞাপন পেয়েছে: "3-Zimmer-Wohnung, 75 m², Balkon, 650 € + 150 € NK"। NK মানে Nebenkosten – পানি, হিটিং আর ময়লার অতিরিক্ত খরচ। আপনারা একসাথে দেখতে যান।',
          'Ana sucht eine größere Wohnung. „3 Zimmer, 75 m², Balkon, 650 € + 150 € NK".',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: 'Herr Brandt', de: 'Guten Tag! Ich bin der Vermieter. Kommen Sie rein. Hier links ist die Küche.', en: 'Hello! I’m the landlord. Come in. Here on the left is the kitchen.', bn: 'শুভ দিন! আমি বাড়িওয়ালা। ভেতরে আসুন। এখানে বাঁয়ে রান্নাঘর।' },
          { who: ANA, de: 'Oh, die Küche ist groß! Und hell.', en: 'Oh, the kitchen is big! And bright.', bn: 'বাহ, রান্নাঘরটা বড়! আর আলো-ঝলমলে।' },
          { who: 'Herr Brandt', de: 'Das Bad ist hier. Es hat leider kein Fenster. Und hier ist das Wohnzimmer mit Balkon.', en: 'The bathroom is here. Unfortunately it has no window. And here is the living room with balcony.', bn: 'বাথরুম এখানে। দুঃখের বিষয়, এতে জানালা নেই। আর এই যে বারান্দাসহ বসার ঘর।' },
          { who: ME, de: 'Ana, wie findest du die Wohnung?', en: 'Ana, what do you think of the flat?', bn: 'Ana, ফ্ল্যাটটা কেমন লাগছে?' },
          { who: ANA, de: 'Ihr Balkon ist toll! Und das Zimmer hier ist perfekt für Lia.', en: 'Its balcony is great! And this room is perfect for Lia.', bn: 'এর বারান্দাটা দারুণ! আর এই ঘরটা Lia-র জন্য একদম ঠিক।' },
          { who: ME, de: 'Entschuldigung, wie hoch sind die Nebenkosten?', en: 'Excuse me, how high are the utility costs?', bn: 'মাফ করবেন, আনুষঙ্গিক খরচ কত?' },
          { who: 'Herr Brandt', de: 'Hundertfünfzig Euro im Monat. Die Wohnung ist ab ersten Mai frei.', en: 'A hundred and fifty euros a month. The flat is free from the first of May.', bn: 'মাসে একশো পঞ্চাশ ইউরো। ফ্ল্যাটটা পয়লা মে থেকে খালি।' },
          { who: ANA, de: 'Wir nehmen sie! Ich meine … ich muss noch mit meinem Mann sprechen.', en: 'We’ll take it! I mean … I still have to talk to my husband.', bn: 'আমরা এটা নেব! মানে … আগে আমার স্বামীর সাথে কথা বলতে হবে।' },
        ],
      },
      { kind: 'listen', line: { who: 'Herr Brandt', de: 'Die Wohnung ist ab ersten Mai frei.', en: 'The flat is free from the first of May.', bn: 'ফ্ল্যাটটা পয়লা মে থেকে খালি।' }, question: t('When is the flat free?', 'ফ্ল্যাট কখন খালি?', 'Ab wann ist die Wohnung frei?'), options: ['1. Mai', '1. März', 'sofort'], answer: 0 },
      { kind: 'words', ids: ['wohnung', 'zimmer', 'kueche', 'bad', 'balkon', 'miete', 'nebenkosten', 'vermieter', 'stock'] },
      {
        kind: 'rule',
        title: t('sein / ihr: his, her', 'sein / ihr: তার (পুরুষ / নারী)', 'sein / ihr'),
        text: t('sein = his (for a man), ihr = her (for a woman). Endings like mein: sein Balkon, seine Küche; ihr Balkon, ihre Küche. Accusative masculine: seinen / ihren.', 'sein = তার (পুরুষের), ihr = তার (নারীর)। শেষাংশ mein-এর মতো: sein Balkon, seine Küche; ihr Balkon, ihre Küche। Akkusativ পুংলিঙ্গে: seinen / ihren।', 'er → sein, sie → ihr.'),
        examples: [s('Ana sucht eine Wohnung. Ihre Wohnung ist zu klein.', 'Ana is looking for a flat. Her flat is too small.', 'Ana ফ্ল্যাট খুঁজছে। তার ফ্ল্যাট খুব ছোট।'), s('Paulo ist Anas Mann. Sein Auto ist rot.', 'Paulo is Ana’s husband. His car is red.', 'Paulo, Ana-র স্বামী। তার গাড়ি লাল।')],
      },
      { kind: 'choice', question: 'Ana zeigt mir ___ Wohnung.', options: ['ihre', 'seine', 'ihr'], answer: 0, why: t('Ana (a woman) + die Wohnung → ihre.', 'Ana (নারী) + die Wohnung → ihre।', 'sie + die → ihre.') },
      { kind: 'choice', question: 'Herr Brandt wohnt im Erdgeschoss. ___ Balkon ist sehr groß.', options: ['Sein', 'Ihr', 'Seine'], answer: 0, why: t('Herr Brandt (a man) + der Balkon → sein.', 'Herr Brandt (পুরুষ) + der Balkon → sein।', 'er + der → sein.') },
      {
        kind: 'rule',
        title: t('Anas Wohnung: names with -s', 'Anas Wohnung: নামের সাথে -s', 'Genitiv bei Namen'),
        text: t('To say whose something is, add -s to the name (no apostrophe!): Anas Wohnung = Ana’s flat, Lenas Fahrrad. In speech people also say: die Wohnung von Ana.', 'কারো জিনিস বোঝাতে নামের সাথে -s যোগ করুন (ঊর্ধ্বকমা নয়!): Anas Wohnung = Ana-র ফ্ল্যাট, Lenas Fahrrad। কথায় এটাও বলা হয়: die Wohnung von Ana।', 'Anas Wohnung = die Wohnung von Ana.'),
        examples: [s('Das ist Lenas Fahrrad.', 'That is Lena’s bike.', 'এটা Lena-র সাইকেল।')],
      },
      {
        kind: 'match',
        prompt: t('What does it mean?', 'এর মানে কী?', 'Was bedeutet das?'),
        pairs: [
          ['die Miete', 'Geld für die Wohnung, jeden Monat'],
          ['die Nebenkosten', 'Geld für Wasser, Heizung, Müll'],
          ['der Vermieter', 'Ihm gehört die Wohnung.'],
          ['möbliert', 'Die Möbel sind schon da.'],
        ],
      },
      { kind: 'build', prompt: t('Build: "How high are the utility costs?"', 'সাজান: "আনুষঙ্গিক খরচ কত?"', 'Bauen Sie die Frage.'), answer: ['Wie', 'hoch', 'sind', 'die', 'Nebenkosten?'], extra: ['ist'] },
      {
        kind: 'roleplay',
        title: t('You call about a flat', 'আপনি একটি ফ্ল্যাটের জন্য ফোন করেন', 'Sie rufen wegen einer Wohnung an'),
        turns: [
          { who: 'Herr Brandt', de: 'Brandt, guten Tag.', en: 'Brandt speaking, hello.', bn: 'Brandt বলছি, শুভ দিন।' },
          { who: ME, you: true, de: 'Guten Tag, ist die Wohnung noch frei?', en: 'Hello, is the flat still available?', bn: 'শুভ দিন, ফ্ল্যাটটা কি এখনও খালি?', extra: ['das'] },
          { who: 'Herr Brandt', de: 'Ja. Sie hat zwei Zimmer, Küche und Bad.', en: 'Yes. It has two rooms, a kitchen and a bathroom.', bn: 'হ্যাঁ। এতে দুটো ঘর, রান্নাঘর আর বাথরুম আছে।' },
          { who: ME, you: true, de: 'Wie hoch ist die Miete?', en: 'How high is the rent?', bn: 'ভাড়া কত?', extra: ['sind'] },
          { who: 'Herr Brandt', de: 'Vierhundertachtzig Euro plus Nebenkosten.', en: '480 euros plus utilities.', bn: '৪৮০ ইউরো, আনুষঙ্গিক খরচ বাদে।' },
          { who: ME, you: true, de: 'Kann ich die Wohnung ansehen?', en: 'Can I see the flat?', bn: 'আমি কি ফ্ল্যাটটা দেখতে পারি?', extra: ['an'] },
        ],
      },
      { kind: 'dictate', line: { who: ANA, de: 'Die Küche ist groß und hell.', en: 'The kitchen is big and bright.', bn: 'রান্নাঘরটা বড় আর আলো-ঝলমলে।' } },
      { kind: 'speak', line: { who: ME, de: 'Ist die Wohnung noch frei?', en: 'Is the flat still available?', bn: 'ফ্ল্যাটটা কি এখনও খালি?' } },
    ],
  };

  const e3: Episode = {
    id: 'a1-e15',
    title: 'Mein Viertel gefällt mir.',
    art: 'cafe',
    summary: s('Was gibt es in {name}s Viertel? Und wie gefällt es {name}?', 'What is there in {name}’s neighbourhood? And does {name} like it?', '{name}-এর এলাকায় কী আছে? আর {name}-এর কেমন লাগে?'),
    book: book('1.2', 15, '17–20', 'the neighbourhood, verbs with the dative and mir/dir', 'এলাকা, Dativ-সহ verb ও mir/dir', 'Stadtviertel, Verben mit Dativ und mir/dir'),
    steps: [
      {
        kind: 'scene',
        art: 'cafe',
        text: t(
          'Three months in {city}. Saturday morning in the café on the corner. Herr Yilmaz is there, and Frau Wagner with her newspaper. It feels like home already.',
          '{city}-তে তিন মাস। শনিবার সকাল, মোড়ের ক্যাফেতে। Herr Yilmaz আছেন, আর পত্রিকা হাতে Frau Wagner। এখনই বাড়ির মতো লাগছে।',
          'Drei Monate in {city}. Samstag im Café an der Ecke.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: WAGNER, de: 'Na, wie gefällt Ihnen unser Viertel?', en: 'So, how do you like our neighbourhood?', bn: 'তো, আমাদের এলাকা আপনার কেমন লাগছে?' },
          { who: ME, de: 'Es gefällt mir sehr gut! Hier gibt es alles: Geschäfte, eine Bäckerei, einen Park.', en: 'I like it very much! There is everything here: shops, a bakery, a park.', bn: 'খুব ভালো লাগছে! এখানে সব আছে: দোকান, বেকারি, একটা পার্ক।' },
          { who: YILMAZ, de: 'Und die Leute sind nett, oder? Wir helfen uns hier.', en: 'And the people are nice, aren’t they? We help each other here.', bn: 'আর মানুষগুলো ভালো, তাই না? আমরা এখানে একে অপরকে সাহায্য করি।' },
          { who: ME, de: 'Ja! Frau Wagner hilft mir immer mit den Briefen vom Amt.', en: 'Yes! Frau Wagner always helps me with the letters from the authorities.', bn: 'হ্যাঁ! Frau Wagner সবসময় সরকারি চিঠি নিয়ে আমাকে সাহায্য করেন।' },
          { who: WAGNER, de: 'Das mache ich gern. Was gefällt Ihnen nicht so?', en: 'I’m happy to do that. What don’t you like so much?', bn: 'আমি সানন্দে করি। কী আপনার অত ভালো লাগে না?' },
          { who: ME, de: 'Am Abend ist die Straße ein bisschen laut. Und es gibt kein Kino.', en: 'In the evening the street is a bit noisy. And there is no cinema.', bn: 'সন্ধ্যায় রাস্তাটা একটু কোলাহলপূর্ণ। আর কোনো সিনেমা হল নেই।' },
          { who: YILMAZ, de: 'Übrigens: Gehört Ihnen das blaue Fahrrad vor meinem Laden?', en: 'By the way: does the blue bike in front of my shop belong to you?', bn: 'আচ্ছা: আমার দোকানের সামনের নীল সাইকেলটা কি আপনার?' },
          { who: ME, de: 'Nein, das gehört mir nicht. Ich habe kein Fahrrad.', en: 'No, it doesn’t belong to me. I don’t have a bike.', bn: 'না, ওটা আমার নয়। আমার সাইকেল নেই।' },
        ],
      },
      { kind: 'listen', line: { who: WAGNER, de: 'Wie gefällt Ihnen unser Viertel?', en: 'How do you like our neighbourhood?', bn: 'আমাদের এলাকা আপনার কেমন লাগছে?' }, options: ['Wie gefällt Ihnen unser Viertel?', 'Wie finden Sie unsere Stadt?', 'Wo ist Ihr Viertel?'], answer: 0 },
      { kind: 'words', ids: ['viertel', 'park', 'geschaeft', 'ruhig', 'laut', 'gefallen', 'helfen', 'gehoeren'] },
      {
        kind: 'rule',
        title: t('Verbs with the dative: mir, dir, ihm, ihr …', 'Dativ-সহ verb: mir, dir, ihm, ihr …', 'Verben mit Dativ'),
        text: t(
          'Some verbs always take the dative: gefallen, helfen, gehören, danken, schmecken. Dative pronouns: ich → mir, du → dir, er → ihm, sie → ihr, wir → uns, ihr → euch, sie/Sie → ihnen/Ihnen. Careful: "Das gefällt mir" = I like it (literally: it pleases me).',
          'কিছু verb সবসময় Dativ নেয়: gefallen, helfen, gehören, danken, schmecken। Dativ সর্বনাম: ich → mir, du → dir, er → ihm, sie → ihr, wir → uns, ihr → euch, sie/Sie → ihnen/Ihnen। লক্ষ করুন: "Das gefällt mir" = আমার এটা ভালো লাগে (আক্ষরিক: এটা আমাকে খুশি করে)।',
          'gefallen, helfen, gehören, danken + Dativ: mir, dir, ihm, ihr, uns, euch, ihnen/Ihnen.',
        ),
        examples: [
          s('Das Viertel gefällt mir.', 'I like the neighbourhood.', 'এলাকাটা আমার ভালো লাগে।'),
          s('Kann ich Ihnen helfen?', 'Can I help you?', 'আমি কি আপনাকে সাহায্য করতে পারি?'),
          s('Das Fahrrad gehört ihm.', 'The bike belongs to him.', 'সাইকেলটা তার।'),
        ],
      },
      {
        kind: 'match',
        prompt: t('Nominative → dative', 'Nominativ → Dativ', 'Nominativ → Dativ'),
        pairs: [
          ['ich', 'mir'],
          ['du', 'dir'],
          ['er', 'ihm'],
          ['wir', 'uns'],
          ['Sie', 'Ihnen'],
        ],
      },
      { kind: 'choice', question: 'Wie gefällt ___ die Wohnung, Ana?', options: ['dir', 'du', 'dich'], answer: 0, why: t('gefallen + dative: du → dir.', 'gefallen + Dativ: du → dir।', 'du → dir.') },
      { kind: 'choice', question: 'Frau Wagner hilft ___ immer.', options: ['mir', 'mich', 'ich'], answer: 0, why: t('helfen + dative: ich → mir.', 'helfen + Dativ: ich → mir।', 'ich → mir.') },
      { kind: 'choice', question: 'Gehört das Handy Lena? – Ja, es gehört ___.', options: ['ihr', 'ihm', 'sie'], answer: 0, why: t('Lena → sie → dative: ihr.', 'Lena → sie → Dativ: ihr।', 'sie → ihr.') },
      { kind: 'build', prompt: t('Build: "I like the park very much."', 'সাজান: "পার্কটা আমার খুব ভালো লাগে।"', 'Bauen Sie den Satz.'), answer: ['Der', 'Park', 'gefällt', 'mir', 'sehr', 'gut.'], extra: ['mich'] },
      {
        kind: 'roleplay',
        title: t('Lena wants to move to your area', 'Lena আপনার এলাকায় আসতে চায়', 'Lena fragt nach Ihrem Viertel'),
        turns: [
          { who: LENA, de: 'Wie ist dein Viertel? Ich suche eine Wohnung.', en: 'What is your neighbourhood like? I’m looking for a flat.', bn: 'তোমার এলাকা কেমন? আমি একটা ফ্ল্যাট খুঁজছি।' },
          { who: ME, you: true, de: 'Es ist ruhig und es gefällt mir.', en: 'It is quiet and I like it.', bn: 'এটা শান্ত আর আমার ভালো লাগে।', extra: ['mich'] },
          { who: LENA, de: 'Gibt es auch einen Supermarkt?', en: 'Is there a supermarket too?', bn: 'সুপারমার্কেটও আছে?' },
          { who: ME, you: true, de: 'Ja, neben dem Park.', en: 'Yes, next to the park.', bn: 'হ্যাঁ, পার্কের পাশে।', extra: ['den'] },
          { who: LENA, de: 'Super! Kannst du mir bei der Suche helfen?', en: 'Great! Can you help me with the search?', bn: 'দারুণ! খোঁজায় তুমি কি আমাকে সাহায্য করতে পারো?' },
          { who: ME, you: true, de: 'Klar, ich helfe dir gern!', en: 'Sure, I’m happy to help you!', bn: 'অবশ্যই, আমি সানন্দে তোমাকে সাহায্য করব!', extra: ['dich'] },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Das Viertel gefällt mir.', en: 'I like the neighbourhood.', bn: 'এলাকাটা আমার ভালো লাগে।' } },
      { kind: 'speak', line: { who: ME, de: 'Hier gibt es alles: Geschäfte und einen Park.', en: 'There is everything here: shops and a park.', bn: 'এখানে সব আছে: দোকান আর একটা পার্ক।' } },
      {
        kind: 'write',
        task: t('Write about your neighbourhood: what is there, what do you like, what is missing?', 'আপনার এলাকা নিয়ে লিখুন: কী আছে, কী ভালো লাগে, কী নেই?', 'Schreiben Sie über Ihr Viertel.'),
        model: 'Ich wohne in {city}. In meinem Viertel gibt es einen Park, eine Bäckerei und viele Geschäfte. Der Park gefällt mir sehr gut. Leider gibt es kein Kino.',
        checklist: [t('gefallen + mir.', 'gefallen + mir।', 'gefällt mir.'), t('es gibt + accusative (einen Park).', 'es gibt + Akkusativ (einen Park)।', 'es gibt + Akkusativ.')],
      },
    ],
  };

  const test: Episode = {
    id: 'a1-m5-test',
    title: 'Test: Modul 5',
    art: 'agency',
    summary: s('Was können Sie schon? Den Weg beschreiben, Wohnungen, das Viertel.', 'What can you do now? Directions, flats, the neighbourhood.', 'আপনি এখন কী পারেন? পথ বলা, ফ্ল্যাট, এলাকা।'),
    book: modulBook('1.2', '21–24'),
    steps: [
      { kind: 'listen', line: { who: PASSERBY, de: 'Die Apotheke ist zwischen der Post und dem Supermarkt.', en: 'The pharmacy is between the post office and the supermarket.', bn: 'ফার্মেসিটা ডাকঘর আর সুপারমার্কেটের মাঝখানে।' }, question: t('Where is the pharmacy?', 'ফার্মেসি কোথায়?', 'Wo ist die Apotheke?'), options: ['zwischen Post und Supermarkt', 'neben der Bank', 'gegenüber vom Bahnhof'], answer: 0 },
      { kind: 'choice', question: 'Das Café ist neben ___ Bahnhof.', options: ['dem', 'der', 'den'], answer: 0, why: t('der Bahnhof → dem.', 'der Bahnhof → dem।', 'der → dem.') },
      { kind: 'choice', question: 'Lena zeigt mir ___ Fahrrad.', options: ['ihr', 'sein', 'ihre'], answer: 0, why: t('Lena + das Fahrrad → ihr.', 'Lena + das Fahrrad → ihr।', 'sie + das → ihr.') },
      { kind: 'choice', question: 'Der Kuchen schmeckt ___.', options: ['uns', 'wir', 'unser'], answer: 0, why: t('schmecken + dative: wir → uns.', 'schmecken + Dativ: wir → uns।', 'wir → uns.') },
      { kind: 'match', prompt: t('Directions', 'দিক', 'Richtungen'), pairs: [['links', 'left'], ['rechts', 'right'], ['geradeaus', 'straight on'], ['gegenüber', 'opposite']] },
      { kind: 'build', listen: { who: WAGNER }, answer: ['Kann', 'ich', 'Ihnen', 'helfen?'], extra: ['Sie'] },
      { kind: 'dictate', line: { who: ANA, de: 'Die Wohnung hat einen Balkon.', en: 'The flat has a balcony.', bn: 'ফ্ল্যাটে একটা বারান্দা আছে।' } },
      {
        kind: 'write',
        task: t('Explain to Ana how to get from the station to your flat.', 'Ana-কে বুঝিয়ে দিন স্টেশন থেকে আপনার ফ্ল্যাটে কীভাবে আসবে।', 'Beschreiben Sie Ana den Weg vom Bahnhof zu Ihrer Wohnung.'),
        model: 'Hallo Ana, vom Bahnhof gehst du geradeaus bis zur Ampel. Dann gehst du links. Meine Wohnung ist neben der Bäckerei, im zweiten Stock. Bis Samstag! {first}',
        checklist: [t('Prepositions + dative (neben der, an dem).', 'Präposition + Dativ (neben der, an dem)।', 'Präposition + Dativ.'), t('du-form with a friend.', 'বন্ধুর সাথে du-রূপ।', 'du-Form.')],
      },
    ],
  };

  return fillDeep(
    {
      number: 5,
      title: 'Stadt und Wohnen',
      summary: s('Der Weg zum Bürgeramt, Anas neue Wohnung und das eigene Viertel.', 'The way to the citizens’ office, Ana’s new flat and your own neighbourhood.', 'নাগরিক অফিসের পথ, Ana-র নতুন ফ্ল্যাট আর নিজের এলাকা।'),
      episodes: [e1, e2, e3, test],
    },
    p,
  );
}
