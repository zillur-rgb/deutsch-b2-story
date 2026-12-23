import type { Episode, Lesson } from '../types';
import { fillDeep, ME, type Persona } from '../own/persona';
import { ANA, book, KLEIN, LENA, modulBook, s, t, WAGNER } from './kit';

const SPEAKER = 'Erzähler';

/** Modul 4 (Menschen A1.1, Lektion 10–12): travelling, the daily routine and the perfect tense, festivals. */
export function a1Modul4(p: Persona): Lesson {
  const e1: Episode = {
    id: 'a1-e10',
    title: 'Ich steige jetzt in den Zug ein.',
    art: 'fair',
    summary: s('{name} fährt mit Lena zum Karneval nach Köln.', '{name} goes to the carnival in Cologne with Lena.', '{name} Lena-র সাথে কোলনের কার্নিভালে যায়।'),
    book: book('1.1', 10, '57–60', 'travel, transport and separable verbs', 'ভ্রমণ, যানবাহন ও trennbare Verben', 'Reisen, Verkehrsmitteln und trennbaren Verben'),
    steps: [
      {
        kind: 'scene',
        art: 'fair',
        text: t(
          'February. Lena: "Carnival in Cologne – you have to see it!" Saturday morning at the station in {city}. Lots of people, loud announcements … and of course the train is late.',
          'ফেব্রুয়ারি। Lena: "কোলনের কার্নিভাল – তোমাকে দেখতেই হবে!" শনিবার সকাল, {city}-এর স্টেশন। অনেক মানুষ, জোরে ঘোষণা … আর অবশ্যই ট্রেন দেরিতে।',
          'Februar. Karneval in Köln! Samstagmorgen am Bahnhof in {city}.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: SPEAKER, de: 'Achtung an Gleis sieben: Der Zug nach Köln hat zehn Minuten Verspätung.', en: 'Attention at platform seven: the train to Cologne is ten minutes late.', bn: 'সাত নম্বর প্ল্যাটফর্মে মনোযোগ দিন: কোলনগামী ট্রেন দশ মিনিট দেরিতে।' },
          { who: LENA, de: 'Typisch! Hast du die Fahrkarte?', en: 'Typical! Do you have the ticket?', bn: 'যেমনটা হয়! টিকিট আছে তো?' },
          { who: ME, de: 'Ja, auf dem Handy. Wann kommen wir in Köln an?', en: 'Yes, on my phone. When do we arrive in Cologne?', bn: 'হ্যাঁ, ফোনে। আমরা কোলনে কখন পৌঁছাব?' },
          { who: LENA, de: 'Um elf Uhr. Wir müssen nicht umsteigen.', en: 'At eleven. We don’t have to change trains.', bn: 'এগারোটায়। আমাদের ট্রেন বদলাতে হবে না।' },
          { who: SPEAKER, de: 'Der Zug nach Köln fährt jetzt ein. Bitte Vorsicht an der Bahnsteigkante!', en: 'The train to Cologne is arriving now. Please mind the edge of the platform!', bn: 'কোলনগামী ট্রেন এখন আসছে। প্ল্যাটফর্মের কিনারা থেকে সাবধান!' },
          { who: ANA, de: 'Hallo {first}! Wo bist du? Ich rufe nur kurz an.', en: 'Hi {first}! Where are you? I’m just calling quickly.', bn: 'হ্যালো {first}! কোথায় তুমি? একটু ফোন করলাম।' },
          { who: ME, de: 'Hallo Ana! Ich bin am Bahnhof. Ich steige jetzt in den Zug ein. Ich rufe dich später an, ja?', en: 'Hi Ana! I’m at the station. I’m getting on the train now. I’ll call you later, OK?', bn: 'হ্যালো Ana! আমি স্টেশনে। এখন ট্রেনে উঠছি। পরে ফোন করব, ঠিক আছে?' },
          { who: ANA, de: 'Klar! Viel Spaß in Köln! Tschüss!', en: 'Sure! Have fun in Cologne! Bye!', bn: 'অবশ্যই! কোলনে মজা করো! বিদায়!' },
        ],
      },
      { kind: 'listen', line: { who: SPEAKER, de: 'Der Zug nach Köln hat zehn Minuten Verspätung.', en: 'The train to Cologne is ten minutes late.', bn: 'কোলনগামী ট্রেন দশ মিনিট দেরিতে।' }, question: t('What is the problem?', 'সমস্যা কী?', 'Was ist das Problem?'), options: ['10 Minuten Verspätung', 'Der Zug fällt aus.', 'Gleis 10'], answer: 0 },
      { kind: 'words', ids: ['zug', 'bus', 'u-bahn', 'bahnhof', 'gleis', 'fahrkarte', 'verspaetung'] },
      {
        kind: 'rule',
        title: t('Separable verbs', 'বিচ্ছেদযোগ্য verb', 'Trennbare Verben'),
        text: t(
          'Some verbs have a prefix that splits off: einsteigen → Ich steige ein. The verb goes to position 2, the prefix to the very end. The stress is on the prefix: EINsteigen, ANkommen, ABfahren, ANrufen, EINkaufen, AUFstehen.',
          'কিছু verb-এর prefix আলাদা হয়ে যায়: einsteigen → Ich steige ein। verb দ্বিতীয় স্থানে, prefix একেবারে শেষে। জোর prefix-এ: EINsteigen, ANkommen, ABfahren, ANrufen, EINkaufen, AUFstehen।',
          'Ich steige … ein. Der Zug kommt um elf Uhr an.',
        ),
        examples: [
          s('Der Zug fährt um neun Uhr ab.', 'The train departs at nine.', 'ট্রেন নয়টায় ছাড়ে।'),
          s('Wann kommen wir in Köln an?', 'When do we arrive in Cologne?', 'আমরা কোলনে কখন পৌঁছাব?'),
          s('Ich rufe dich später an.', 'I’ll call you later.', 'আমি তোমাকে পরে ফোন করব।'),
        ],
      },
      { kind: 'words', ids: ['abfahren', 'ankommen', 'einsteigen', 'umsteigen'] },
      { kind: 'choice', question: 'Der Zug ___ um elf Uhr in Köln ___.', options: ['kommt … an', 'ankommt … –', 'an … kommt'], answer: 0, why: t('Verb in position 2, prefix at the end.', 'verb দ্বিতীয় স্থানে, prefix শেষে।', 'Verb Position 2, Präfix am Ende.') },
      { kind: 'choice', question: 'Wir müssen in Essen ___.', options: ['umsteigen', 'steigen um', 'um steigen'], answer: 0, why: t('With a modal verb (müssen) the separable verb stays together at the end.', 'modal verb (müssen) থাকলে বিচ্ছেদযোগ্য verb শেষে একসাথে থাকে।', 'Mit Modalverb: Infinitiv am Ende, zusammen.') },
      { kind: 'build', prompt: t('Build: "I’m getting on the train now."', 'সাজান: "আমি এখন ট্রেনে উঠছি।"', 'Bauen Sie den Satz.'), answer: ['Ich', 'steige', 'jetzt', 'in', 'den', 'Zug', 'ein.'], extra: ['an'] },
      {
        kind: 'roleplay',
        title: t('At the ticket counter', 'টিকিট কাউন্টারে', 'Am Fahrkartenschalter'),
        turns: [
          { who: SPEAKER, de: 'Guten Morgen! Wohin möchten Sie?', en: 'Good morning! Where would you like to go?', bn: 'সুপ্রভাত! কোথায় যেতে চান?' },
          { who: ME, you: true, de: 'Eine Fahrkarte nach Köln, bitte.', en: 'A ticket to Cologne, please.', bn: 'কোলনের একটা টিকিট, প্লিজ।', extra: ['in'] },
          { who: SPEAKER, de: 'Hin und zurück?', en: 'Return?', bn: 'যাওয়া-আসা?' },
          { who: ME, you: true, de: 'Ja, bitte. Wann fährt der Zug ab?', en: 'Yes, please. When does the train leave?', bn: 'হ্যাঁ, প্লিজ। ট্রেন কখন ছাড়ে?', extra: ['an'] },
          { who: SPEAKER, de: 'Um neun Uhr zwölf, von Gleis sieben.', en: 'At 9:12, from platform seven.', bn: '৯টা ১২ মিনিটে, সাত নম্বর প্ল্যাটফর্ম থেকে।' },
          { who: ME, you: true, de: 'Muss ich umsteigen?', en: 'Do I have to change trains?', bn: 'আমাকে কি ট্রেন বদলাতে হবে?', extra: ['um'] },
          { who: SPEAKER, de: 'Nein, der Zug fährt direkt.', en: 'No, the train goes directly.', bn: 'না, ট্রেন সরাসরি যায়।' },
        ],
      },
      { kind: 'dictate', line: { who: LENA, de: 'Wann kommen wir in Köln an?', en: 'When do we arrive in Cologne?', bn: 'আমরা কোলনে কখন পৌঁছাব?' } },
      { kind: 'speak', line: { who: ME, de: 'Ich rufe dich später an.', en: 'I’ll call you later.', bn: 'আমি তোমাকে পরে ফোন করব।' } },
    ],
  };

  const e2: Episode = {
    id: 'a1-e11',
    title: 'Was hast du heute gemacht?',
    art: 'classroom',
    summary: s('Montag im Kurs: Alle erzählen von gestern.', 'Monday in class: everyone talks about yesterday.', 'সোমবার ক্লাসে: সবাই গতকালের কথা বলে।'),
    book: book('1.1', 11, '61–64', 'the daily routine and the perfect tense with haben', 'দৈনন্দিন রুটিন ও haben-সহ Perfekt', 'Tagesablauf und Perfekt mit haben'),
    steps: [
      {
        kind: 'scene',
        art: 'classroom',
        text: t(
          'Monday morning. Frau Klein writes on the board: "Was haben Sie gestern gemacht?" Today you learn to talk about the past. In spoken German we almost always use the perfect tense for this.',
          'সোমবার সকাল। Frau Klein বোর্ডে লেখেন: "Was haben Sie gestern gemacht?" আজ আপনি অতীত নিয়ে কথা বলা শিখবেন। মুখের জার্মানে এর জন্য প্রায় সবসময় Perfekt ব্যবহার হয়।',
          'Montagmorgen. „Was haben Sie gestern gemacht?"',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: KLEIN, de: 'Ana, was haben Sie gestern gemacht?', en: 'Ana, what did you do yesterday?', bn: 'Ana, গতকাল আপনি কী করেছেন?' },
          { who: ANA, de: 'Ich habe lange geschlafen. Dann habe ich mit meiner Tochter gefrühstückt.', en: 'I slept late. Then I had breakfast with my daughter.', bn: 'আমি অনেকক্ষণ ঘুমিয়েছি। তারপর মেয়ের সাথে নাশতা করেছি।' },
          { who: KLEIN, de: 'Schön! Und Sie, {formal}?', en: 'Nice! And you, {formal}?', bn: 'সুন্দর! আর আপনি, {formal}?' },
          { who: ME, de: 'Ich war in Köln, beim Karneval. Wir haben viel gelacht und getanzt!', en: 'I was in Cologne, at the carnival. We laughed and danced a lot!', bn: 'আমি কোলনে ছিলাম, কার্নিভালে। আমরা অনেক হেসেছি আর নেচেছি!' },
          { who: KLEIN, de: 'Toll! Und heute Morgen?', en: 'Great! And this morning?', bn: 'দারুণ! আর আজ সকালে?' },
          { who: ME, de: 'Heute Morgen habe ich schnell Kaffee getrunken und eingekauft.', en: 'This morning I quickly drank coffee and went shopping.', bn: 'আজ সকালে তাড়াতাড়ি কফি খেয়েছি আর কেনাকাটা করেছি।' },
          { who: KLEIN, de: 'Und die Hausaufgaben? Haben Sie die auch gemacht?', en: 'And the homework? Did you do that too?', bn: 'আর বাড়ির কাজ? সেটাও করেছেন?' },
          { who: ME, de: 'Äh … die mache ich jetzt!', en: 'Er … I’m doing it now!', bn: 'ইয়ে … এখন করছি!' },
        ],
      },
      { kind: 'listen', line: { who: ANA, de: 'Ich habe lange geschlafen.', en: 'I slept late.', bn: 'আমি অনেকক্ষণ ঘুমিয়েছি।' }, options: ['Ich habe lange geschlafen.', 'Ich habe lange gearbeitet.', 'Ich schlafe lange.'], answer: 0 },
      { kind: 'words', ids: ['aufstehen', 'fruehstuecken', 'einkaufen', 'putzen', 'schlafen', 'morgen', 'mittag', 'abend', 'gestern'] },
      {
        kind: 'rule',
        title: t('The perfect tense with haben', 'haben-সহ Perfekt', 'Perfekt mit haben'),
        text: t(
          'Past in spoken German = haben (position 2) + past participle (at the end). Regular verbs: ge- + stem + -t: machen → gemacht, kaufen → gekauft. Separable verbs put ge in the middle: einkaufen → eingekauft. Many irregular verbs end in -en: schlafen → geschlafen, trinken → getrunken.',
          'মুখের জার্মানে অতীত = haben (দ্বিতীয় স্থানে) + past participle (শেষে)। নিয়মিত verb: ge- + মূল + -t: machen → gemacht, kaufen → gekauft। বিচ্ছেদযোগ্য verb-এ ge মাঝখানে: einkaufen → eingekauft। অনেক অনিয়মিত verb -en দিয়ে শেষ হয়: schlafen → geschlafen, trinken → getrunken।',
          'haben + Partizip: gemacht, eingekauft, geschlafen.',
        ),
        examples: [
          s('Ich habe die Wohnung geputzt.', 'I cleaned the flat.', 'আমি ফ্ল্যাট পরিষ্কার করেছি।'),
          s('Hast du schon gefrühstückt?', 'Have you had breakfast yet?', 'তুমি কি নাশতা করেছ?'),
          s('Wir haben Tee getrunken.', 'We drank tea.', 'আমরা চা খেয়েছি।'),
        ],
      },
      {
        kind: 'match',
        prompt: t('Infinitive and participle', 'মূল রূপ ও Partizip', 'Infinitiv und Partizip'),
        pairs: [
          ['machen', 'gemacht'],
          ['einkaufen', 'eingekauft'],
          ['schlafen', 'geschlafen'],
          ['trinken', 'getrunken'],
          ['frühstücken', 'gefrühstückt'],
        ],
      },
      { kind: 'choice', question: 'Ich ___ gestern lange gearbeitet.', options: ['habe', 'bin', 'hat'], answer: 0, why: t('arbeiten → haben + gearbeitet.', 'arbeiten → haben + gearbeitet।', 'haben + gearbeitet.') },
      { kind: 'choice', question: 'Was hast du am Abend ___?', options: ['gemacht', 'macht', 'machen'], answer: 0, why: t('The participle goes to the end.', 'Partizip শেষে যায়।', 'Partizip am Ende.') },
      { kind: 'choice', question: 'Am Samstag habe ich ___.', options: ['eingekauft', 'geeinkauft', 'einkauft'], answer: 0, why: t('Separable: ein + ge + kauft.', 'বিচ্ছেদযোগ্য: ein + ge + kauft।', 'ein-ge-kauft.') },
      {
        kind: 'rule',
        title: t('von … bis, ab', 'von … bis, ab', 'von … bis, ab'),
        text: t('von neun bis zwölf Uhr = from nine to twelve. ab acht Uhr = from eight o’clock on. bis Montag = until Monday.', 'von neun bis zwölf Uhr = নয়টা থেকে বারোটা। ab acht Uhr = আটটা থেকে শুরু করে। bis Montag = সোমবার পর্যন্ত।', 'von … bis = Anfang und Ende.'),
        examples: [s('Der Kurs ist von neun bis zwölf Uhr.', 'The course is from nine to twelve.', 'কোর্স নয়টা থেকে বারোটা।'), s('Ab Montag habe ich Urlaub.', 'From Monday I’m on holiday.', 'সোমবার থেকে আমার ছুটি।')],
      },
      { kind: 'build', prompt: t('Build: "Yesterday I cleaned the flat."', 'সাজান: "গতকাল আমি ফ্ল্যাট পরিষ্কার করেছি।"', 'Bauen Sie den Satz.'), answer: ['Gestern', 'habe', 'ich', 'die', 'Wohnung', 'geputzt.'], extra: ['putze'] },
      {
        kind: 'roleplay',
        title: t('Ana asks about your weekend', 'Ana আপনার সপ্তাহান্ত নিয়ে জানতে চায়', 'Ana fragt nach dem Wochenende'),
        turns: [
          { who: ANA, de: 'Was hast du am Sonntag gemacht?', en: 'What did you do on Sunday?', bn: 'রবিবার তুমি কী করেছ?' },
          { who: ME, you: true, de: 'Ich habe lange geschlafen.', en: 'I slept late.', bn: 'আমি অনেকক্ষণ ঘুমিয়েছি।', extra: ['bin'] },
          { who: ANA, de: 'Und dann?', en: 'And then?', bn: 'আর তারপর?' },
          { who: ME, you: true, de: 'Dann habe ich meine Familie angerufen.', en: 'Then I called my family.', bn: 'তারপর আমার পরিবারকে ফোন করেছি।', extra: ['gerufen'] },
          { who: ANA, de: 'Schön! Wie geht es deiner Familie?', en: 'Nice! How is your family?', bn: 'সুন্দর! তোমার পরিবার কেমন আছে?' },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Ich habe Kaffee getrunken.', en: 'I drank coffee.', bn: 'আমি কফি খেয়েছি।' } },
      { kind: 'speak', line: { who: ME, de: 'Heute Morgen habe ich eingekauft.', en: 'This morning I went shopping.', bn: 'আজ সকালে আমি কেনাকাটা করেছি।' } },
      {
        kind: 'write',
        task: t('Write about your yesterday in 4 sentences (Perfekt).', 'Perfekt ব্যবহার করে আপনার গতকাল নিয়ে ৪টি বাক্য লিখুন।', 'Was haben Sie gestern gemacht? 4 Sätze im Perfekt.'),
        model: 'Gestern habe ich lange geschlafen. Dann habe ich gefrühstückt. Am Nachmittag habe ich eingekauft. Am Abend habe ich mit meiner Familie telefoniert.',
        checklist: [t('haben in position 2, participle at the end.', 'haben দ্বিতীয় স্থানে, Partizip শেষে।', 'haben Position 2, Partizip am Ende.')],
      },
    ],
  };

  const e3: Episode = {
    id: 'a1-e12',
    title: 'Was ist denn hier passiert?',
    art: 'home',
    summary: s('{name} erzählt Frau Wagner vom Karneval in Köln.', '{name} tells Frau Wagner about the carnival in Cologne.', '{name} Frau Wagner-কে কোলনের কার্নিভালের গল্প বলে।'),
    book: book('1.1', 12, '65–68', 'festivals, months and the perfect tense with sein', 'উৎসব, মাস ও sein-সহ Perfekt', 'Festen, Monaten und Perfekt mit sein'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: t(
          'Back home. There is still confetti on your jacket. Frau Wagner opens her door and laughs: "Was ist denn hier passiert?"',
          'বাড়ি ফিরেছেন। জ্যাকেটে এখনও রঙিন কাগজের টুকরো। Frau Wagner দরজা খুলে হাসেন: "Was ist denn hier passiert?"',
          'Wieder zu Hause. Auf der Jacke ist noch Konfetti.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: WAGNER, de: 'Was ist denn hier passiert? Sie haben ja überall Konfetti!', en: 'What happened here? You have confetti everywhere!', bn: 'এখানে কী হয়েছে? আপনার তো সব জায়গায় কনফেটি!' },
          { who: ME, de: 'Ich bin am Samstag nach Köln gefahren. Zum Karneval!', en: 'I went to Cologne on Saturday. To the carnival!', bn: 'শনিবার আমি কোলনে গিয়েছিলাম। কার্নিভালে!' },
          { who: WAGNER, de: 'Wie schön! Und wie war es?', en: 'How lovely! And how was it?', bn: 'কী সুন্দর! আর কেমন ছিল?' },
          { who: ME, de: 'Super! Wir sind den ganzen Tag durch die Stadt gegangen. Alle haben Kostüme getragen.', en: 'Great! We walked through the city all day. Everyone wore costumes.', bn: 'দারুণ! আমরা সারাদিন শহরে ঘুরেছি। সবাই পোশাক পরেছিল।' },
          { who: WAGNER, de: 'Und wann sind Sie zurückgekommen?', en: 'And when did you come back?', bn: 'আর কখন ফিরে এসেছেন?' },
          { who: ME, de: 'Sehr spät, um zwei Uhr nachts. Heute Morgen bin ich erst um zehn aufgestanden.', en: 'Very late, at two in the morning. This morning I only got up at ten.', bn: 'অনেক রাতে, দুইটায়। আজ সকালে দশটায় উঠেছি।' },
          { who: WAGNER, de: 'Im Sommer gibt es hier auch ein Straßenfest. Im Juli. Da müssen Sie kommen!', en: 'In summer there is a street party here too. In July. You must come!', bn: 'গ্রীষ্মে এখানেও একটা রাস্তার উৎসব হয়। জুলাইয়ে। আপনাকে আসতেই হবে!' },
        ],
      },
      { kind: 'listen', line: { who: ME, de: 'Ich bin am Samstag nach Köln gefahren.', en: 'I went to Cologne on Saturday.', bn: 'শনিবার আমি কোলনে গিয়েছিলাম।' }, options: ['Ich bin am Samstag nach Köln gefahren.', 'Ich habe am Samstag Köln gesehen.', 'Ich fahre am Samstag nach Köln.'], answer: 0 },
      { kind: 'words', ids: ['fest', 'geburtstag', 'feiern', 'reise', 'passieren'] },
      {
        kind: 'rule',
        title: t('The perfect tense with sein', 'sein-সহ Perfekt', 'Perfekt mit sein'),
        text: t(
          'Verbs of movement from A to B and change (fahren, gehen, kommen, fliegen, aufstehen, passieren) use sein, not haben: Ich bin gefahren. Also: Ich bin … gewesen (I have been), Ich bin … geblieben (I stayed).',
          'এক জায়গা থেকে আরেক জায়গায় যাওয়া আর পরিবর্তনের verb (fahren, gehen, kommen, fliegen, aufstehen, passieren) haben নয়, sein নেয়: Ich bin gefahren। এছাড়া: Ich bin … gewesen (ছিলাম), Ich bin … geblieben (থেকেছি)।',
          'Bewegung und Veränderung → sein: Ich bin gefahren, gegangen, aufgestanden.',
        ),
        examples: [
          s('Wir sind nach Köln gefahren.', 'We went to Cologne.', 'আমরা কোলনে গিয়েছিলাম।'),
          s('Ich bin um zehn Uhr aufgestanden.', 'I got up at ten.', 'আমি দশটায় উঠেছি।'),
          s('Was ist passiert?', 'What happened?', 'কী হয়েছে?'),
        ],
      },
      { kind: 'choice', question: 'Ich ___ nach Hause gegangen.', options: ['bin', 'habe', 'ist'], answer: 0, why: t('gehen = movement → sein.', 'gehen = চলাচল → sein।', 'Bewegung → sein.') },
      { kind: 'choice', question: 'Wir ___ viel getanzt.', options: ['haben', 'sind', 'hat'], answer: 0, why: t('tanzen: no movement from A to B → haben.', 'tanzen: A থেকে B-তে যাওয়া নয় → haben।', 'tanzen → haben.') },
      { kind: 'choice', question: 'Wann ___ du aufgestanden?', options: ['bist', 'hast', 'ist'], answer: 0, why: t('aufstehen → sein.', 'aufstehen → sein।', 'aufstehen → sein.') },
      {
        kind: 'rule',
        title: t('Months and seasons: im', 'মাস ও ঋতু: im', 'Monate und Jahreszeiten: im'),
        text: t('Months: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember. Seasons: der Frühling, der Sommer, der Herbst, der Winter. Both take im: im Juli, im Winter.', 'মাস: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember। ঋতু: der Frühling, der Sommer, der Herbst, der Winter। দুটোতেই im: im Juli, im Winter।', 'im + Monat / Jahreszeit.'),
        examples: [s('Im Februar ist Karneval.', 'Carnival is in February.', 'ফেব্রুয়ারিতে কার্নিভাল।'), s('Ich habe im Mai Geburtstag.', 'My birthday is in May.', 'মে মাসে আমার জন্মদিন।')],
      },
      { kind: 'words', ids: ['monat', 'sommer', 'winter'] },
      {
        kind: 'match',
        prompt: t('Which festival is when?', 'কোন উৎসব কখন?', 'Wann ist welches Fest?'),
        pairs: [
          ['Karneval', 'im Februar'],
          ['Ostern', 'im März oder April'],
          ['Oktoberfest', 'im September'],
          ['Weihnachten', 'im Dezember'],
        ],
      },
      { kind: 'build', prompt: t('Build: "We went to Cologne."', 'সাজান: "আমরা কোলনে গিয়েছিলাম।"', 'Bauen Sie den Satz.'), answer: ['Wir', 'sind', 'nach', 'Köln', 'gefahren.'], extra: ['haben'] },
      {
        kind: 'roleplay',
        title: t('Lena calls the next day', 'পরের দিন Lena ফোন করে', 'Lena ruft an'),
        turns: [
          { who: LENA, de: 'Na, bist du gut nach Hause gekommen?', en: 'So, did you get home all right?', bn: 'তো, ঠিকমতো বাড়ি পৌঁছেছ?' },
          { who: ME, you: true, de: 'Ja, ich bin um zwei Uhr angekommen.', en: 'Yes, I arrived at two.', bn: 'হ্যাঁ, দুইটায় পৌঁছেছি।', extra: ['habe'] },
          { who: LENA, de: 'Und was hast du heute gemacht?', en: 'And what did you do today?', bn: 'আর আজ কী করেছ?' },
          { who: ME, you: true, de: 'Ich habe lange geschlafen.', en: 'I slept late.', bn: 'অনেকক্ষণ ঘুমিয়েছি।', extra: ['bin'] },
          { who: LENA, de: 'Ich auch! Karneval ist anstrengend!', en: 'Me too! Carnival is exhausting!', bn: 'আমিও! কার্নিভাল খুব ক্লান্তিকর!' },
        ],
      },
      { kind: 'dictate', line: { who: WAGNER, de: 'Was ist denn hier passiert?', en: 'What happened here?', bn: 'এখানে কী হয়েছে?' } },
      { kind: 'speak', line: { who: ME, de: 'Ich habe im Mai Geburtstag.', en: 'My birthday is in May.', bn: 'মে মাসে আমার জন্মদিন।' } },
    ],
  };

  const test: Episode = {
    id: 'a1-m4-test',
    title: 'Test: Modul 4',
    art: 'cafe',
    summary: s('Was können Sie schon? Reisen, Tagesablauf, über Vergangenes sprechen.', 'What can you do now? Travelling, daily routine, talking about the past.', 'আপনি এখন কী পারেন? ভ্রমণ, দৈনন্দিন রুটিন, অতীত নিয়ে কথা বলা।'),
    book: modulBook('1.1', '69–72'),
    steps: [
      { kind: 'listen', line: { who: SPEAKER, de: 'Der Zug nach Hamburg fährt heute von Gleis drei ab.', en: 'The train to Hamburg leaves from platform three today.', bn: 'হামবুর্গগামী ট্রেন আজ তিন নম্বর প্ল্যাটফর্ম থেকে ছাড়বে।' }, question: t('Which platform?', 'কোন প্ল্যাটফর্ম?', 'Welches Gleis?'), options: ['3', '13', '30'], answer: 0 },
      { kind: 'choice', question: 'Ich ___ jeden Tag um sieben Uhr ___.', options: ['stehe … auf', 'aufstehe … –', 'stehe … an'], answer: 0, why: t('aufstehen: stehe … auf.', 'aufstehen: stehe … auf।', 'stehe … auf.') },
      { kind: 'choice', question: 'Gestern ___ ich mit dem Bus gefahren.', options: ['bin', 'habe', 'war'], answer: 0, why: t('fahren → sein.', 'fahren → sein।', 'fahren → sein.') },
      { kind: 'choice', question: 'Wir haben einen Kuchen ___.', options: ['gekauft', 'kaufen', 'gekaufen'], answer: 0, why: t('kaufen → gekauft.', 'kaufen → gekauft।', 'gekauft.') },
      { kind: 'match', prompt: t('Seasons', 'ঋতু', 'Jahreszeiten'), pairs: [['der Frühling', 'spring'], ['der Sommer', 'summer'], ['der Herbst', 'autumn'], ['der Winter', 'winter']] },
      { kind: 'build', listen: { who: ANA }, answer: ['Ich', 'habe', 'meine', 'Mutter', 'angerufen.'], extra: ['bin'] },
      { kind: 'dictate', line: { who: LENA, de: 'Wir sind nach Köln gefahren.', en: 'We went to Cologne.', bn: 'আমরা কোলনে গিয়েছিলাম।' } },
      {
        kind: 'write',
        task: t('Write a message to Ana about your weekend (4–5 sentences, perfect tense).', 'Ana-কে আপনার সপ্তাহান্ত নিয়ে বার্তা লিখুন (৪–৫ বাক্য, Perfekt)।', 'Schreiben Sie Ana über Ihr Wochenende.'),
        model: 'Hallo Ana, am Samstag bin ich mit Lena nach Köln gefahren. Wir haben Karneval gefeiert. Ich bin erst um zwei Uhr nach Hause gekommen. Am Sonntag habe ich lange geschlafen. Bis morgen! {first}',
        checklist: [t('sein for movement, haben for the rest.', 'চলাচলে sein, বাকিগুলোতে haben।', 'sein bei Bewegung.'), t('Participle at the end.', 'Partizip শেষে।', 'Partizip am Ende.')],
      },
    ],
  };

  return fillDeep(
    {
      number: 4,
      title: 'Unterwegs und Alltag',
      summary: s('Karneval in Köln, ein Montag im Kurs und Konfetti im Treppenhaus.', 'Carnival in Cologne, a Monday in class and confetti on the stairs.', 'কোলনে কার্নিভাল, ক্লাসের একটি সোমবার আর সিঁড়িতে কনফেটি।'),
      episodes: [e1, e2, e3, test],
    },
    p,
  );
}
