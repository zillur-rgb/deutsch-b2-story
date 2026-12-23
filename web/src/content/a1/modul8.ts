import type { Episode, Lesson } from '../types';
import { fillDeep, ME, type Persona } from '../own/persona';
import { ANA, book, KLEIN, LENA, modulBook, s, t, WAGNER, YILMAZ } from './kit';

const SELLER = 'Erzähler';
const KARIM = 'Karim';

/** Modul 8 (Menschen A1.2, Lektion 22–24): clothes and comparisons, weather, celebrations. */
export function a1Modul8(p: Persona): Lesson {
  const e1: Episode = {
    id: 'a1-e22',
    title: 'Am besten gefällt mir die Jacke!',
    art: 'salon',
    summary: s('{name} braucht neue Kleidung für die Prüfung. Lena hilft beim Einkaufen.', '{name} needs new clothes for the exam. Lena helps with shopping.', 'পরীক্ষার জন্য {name}-এর নতুন পোশাক দরকার। Lena কেনাকাটায় সাহায্য করে।'),
    book: book('1.2', 22, '57–60', 'clothes and comparisons', 'পোশাক ও তুলনা', 'Kleidung und Komparation'),
    steps: [
      {
        kind: 'scene',
        art: 'salon',
        text: t('Next week is the A1 exam – and afterwards the course party. Your old jacket has a hole. Lena says: "Shopping! I know a good shop – not expensive."', 'আগামী সপ্তাহে A1 পরীক্ষা – আর তারপর কোর্সের পার্টি। আপনার পুরনো জ্যাকেটে ফুটো। Lena বলে: "কেনাকাটা! আমি একটা ভালো দোকান চিনি – দামি না।"', 'Nächste Woche ist die A1-Prüfung. Lena hilft beim Einkaufen.'),
      },
      {
        kind: 'story',
        lines: [
          { who: LENA, de: 'Schau mal, die blaue Jacke! Die ist schön.', en: 'Look, the blue jacket! That’s nice.', bn: 'দেখো, নীল জ্যাকেটটা! এটা সুন্দর।' },
          { who: ME, de: 'Ja, aber die schwarze gefällt mir besser. Kann ich sie anprobieren?', en: 'Yes, but I like the black one better. Can I try it on?', bn: 'হ্যাঁ, কিন্তু কালোটা আমার বেশি ভালো লাগে। আমি কি পরে দেখতে পারি?' },
          { who: SELLER, de: 'Natürlich. Welche Größe haben Sie?', en: 'Of course. What size are you?', bn: 'অবশ্যই। আপনার মাপ কত?' },
          { who: ME, de: 'Größe M, glaube ich.', en: 'Size M, I think.', bn: 'M মাপ, মনে হয়।' },
          { who: LENA, de: 'Hm, die ist zu groß. Probier die hier! Die ist kleiner.', en: 'Hm, that’s too big. Try this one! It’s smaller.', bn: 'হুম, এটা খুব বড়। এটা পরে দেখো! এটা ছোট।' },
          { who: ME, de: 'Die passt! Und sie ist billiger als die blaue.', en: 'This one fits! And it’s cheaper than the blue one.', bn: 'এটা ঠিক মাপের! আর নীলটার চেয়ে সস্তা।' },
          { who: LENA, de: 'Und die Schuhe hier? Die sind genauso schön wie die Jacke!', en: 'And these shoes? They’re just as nice as the jacket!', bn: 'আর এই জুতোগুলো? এগুলো জ্যাকেটের মতোই সুন্দর!' },
          { who: ME, de: 'Am liebsten würde ich alles kaufen. Aber ich nehme nur die Jacke.', en: 'I’d love to buy everything. But I’ll just take the jacket.', bn: 'সব কিনতে ইচ্ছে করছে। কিন্তু শুধু জ্যাকেটটা নিচ্ছি।' },
        ],
      },
      { kind: 'listen', line: { who: ME, de: 'Die schwarze Jacke gefällt mir besser.', en: 'I like the black jacket better.', bn: 'কালো জ্যাকেটটা আমার বেশি ভালো লাগে।' }, options: ['Die schwarze Jacke gefällt mir besser.', 'Die blaue Jacke gefällt mir besser.', 'Die schwarze Jacke gefällt mir nicht.'], answer: 0 },
      { kind: 'words', ids: ['kleidung', 'hose', 'hemd', 'kleid', 'jacke', 'schuh', 'groesse', 'anprobieren'] },
      {
        kind: 'rule',
        title: t('Comparing: -er als, am -sten', 'তুলনা: -er als, am -sten', 'Komparativ und Superlativ'),
        text: t(
          'billig → billiger (als) → am billigsten. Short words often get an umlaut: groß → größer → am größten, alt → älter → am ältesten. Irregular: gut → besser → am besten, gern → lieber → am liebsten, viel → mehr → am meisten. Equal: genauso … wie.',
          'billig → billiger (als) → am billigsten। ছোট শব্দে প্রায়ই umlaut হয়: groß → größer → am größten, alt → älter → am ältesten। অনিয়মিত: gut → besser → am besten, gern → lieber → am liebsten, viel → mehr → am meisten। সমান: genauso … wie।',
          'billiger als, am billigsten. gut – besser – am besten.',
        ),
        examples: [
          s('Die Jacke ist billiger als die Hose.', 'The jacket is cheaper than the trousers.', 'জ্যাকেটটা প্যান্টের চেয়ে সস্তা।'),
          s('Ich trinke lieber Tee als Kaffee.', 'I prefer tea to coffee.', 'আমি কফির চেয়ে চা বেশি পছন্দ করি।'),
          s('Am besten gefällt mir das Kleid.', 'I like the dress best.', 'পোশাকটা আমার সবচেয়ে ভালো লাগে।'),
        ],
      },
      { kind: 'words', ids: ['besser', 'lieber'] },
      { kind: 'match', prompt: t('Good, better, best', 'ভালো, আরও ভালো, সবচেয়ে ভালো', 'gut – besser – am besten'), pairs: [['gut', 'besser'], ['gern', 'lieber'], ['viel', 'mehr'], ['groß', 'größer']] },
      { kind: 'choice', question: 'Das Hemd ist teurer ___ die Hose.', options: ['als', 'wie', 'dann'], answer: 0, why: t('Comparative + als.', 'তুলনা + als।', 'Komparativ + als.') },
      { kind: 'choice', question: 'Die Schuhe sind genauso schön ___ die Jacke.', options: ['wie', 'als', 'so'], answer: 0, why: t('Equal → genauso … wie.', 'সমান → genauso … wie।', 'genauso … wie.') },
      { kind: 'choice', question: 'Ich trinke ___ Tee als Kaffee.', options: ['lieber', 'gerner', 'besser'], answer: 0, why: t('gern → lieber.', 'gern → lieber।', 'gern → lieber.') },
      { kind: 'build', prompt: t('Build: "Can I try on the jacket?"', 'সাজান: "আমি কি জ্যাকেটটা পরে দেখতে পারি?"', 'Bauen Sie die Frage.'), answer: ['Kann', 'ich', 'die', 'Jacke', 'anprobieren?'], extra: ['probiere'] },
      {
        kind: 'roleplay',
        title: t('In the shop', 'দোকানে', 'Im Geschäft'),
        turns: [
          { who: SELLER, de: 'Kann ich Ihnen helfen?', en: 'Can I help you?', bn: 'আপনাকে কি সাহায্য করতে পারি?' },
          { who: ME, you: true, de: 'Ja, ich suche eine Hose.', en: 'Yes, I’m looking for trousers.', bn: 'হ্যাঁ, আমি একটা প্যান্ট খুঁজছি।', extra: ['einen'] },
          { who: SELLER, de: 'Hier, die graue ist sehr beliebt.', en: 'Here, the grey ones are very popular.', bn: 'এই যে, ধূসরটা খুব জনপ্রিয়।' },
          { who: ME, you: true, de: 'Haben Sie die auch in Größe L?', en: 'Do you have them in size L too?', bn: 'এটা কি L মাপেও আছে?', extra: ['im'] },
          { who: SELLER, de: 'Ja, hier. Die Umkleide ist dort hinten.', en: 'Yes, here. The changing room is back there.', bn: 'হ্যাঁ, এই যে। চেঞ্জিং রুম ওই পেছনে।' },
          { who: ME, you: true, de: 'Danke. Die Hose passt sehr gut!', en: 'Thanks. The trousers fit very well!', bn: 'ধন্যবাদ। প্যান্টটা একদম ঠিক মাপের!', extra: ['passen'] },
        ],
      },
      { kind: 'dictate', line: { who: LENA, de: 'Die Jacke ist billiger als die Schuhe.', en: 'The jacket is cheaper than the shoes.', bn: 'জ্যাকেটটা জুতোর চেয়ে সস্তা।' } },
      { kind: 'speak', line: { who: ME, de: 'Am besten gefällt mir die schwarze Jacke.', en: 'I like the black jacket best.', bn: 'কালো জ্যাকেটটা আমার সবচেয়ে ভালো লাগে।' } },
    ],
  };

  const e2: Episode = {
    id: 'a1-e23',
    title: 'Ins Wasser gefallen?',
    art: 'cafe',
    summary: s('Ein Ausflug ans Meer – aber das Wetter macht nicht mit.', 'A trip to the sea – but the weather doesn’t play along.', 'সমুদ্রে বেড়াতে যাওয়া – কিন্তু আবহাওয়া সঙ্গ দেয় না।'),
    book: book('1.2', 23, '61–64', 'weather, compass points and denn', 'আবহাওয়া, দিক ও denn', 'Wetter, Himmelsrichtungen und denn'),
    steps: [
      {
        kind: 'scene',
        art: 'cafe',
        text: t(
          'After the exam you travel with Ana’s family to the North Sea for two days. The weather report said: sun. But now it is raining – the trip has "fallen into the water", as Germans say (ins Wasser gefallen = cancelled).',
          'পরীক্ষার পরে আপনি Ana-র পরিবারের সাথে দুই দিনের জন্য উত্তর সাগরে যান। আবহাওয়ার খবর বলেছিল: রোদ। কিন্তু এখন বৃষ্টি – জার্মানরা যেমন বলে, ভ্রমণটা "পানিতে পড়ে গেছে" (ins Wasser gefallen = ভেস্তে গেছে)।',
          'Ausflug an die Nordsee. Der Wetterbericht sagt Sonne – aber es regnet.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: ANA, de: 'So ein Pech! Es regnet und es ist so kalt. Nur zwölf Grad!', en: 'What bad luck! It’s raining and it’s so cold. Only twelve degrees!', bn: 'কী দুর্ভাগ্য! বৃষ্টি হচ্ছে আর এত ঠান্ডা। মাত্র বারো ডিগ্রি!' },
          { who: ME, de: 'Und so viel Wind! Ich gehe nicht an den Strand, denn ich habe keine warme Jacke dabei.', en: 'And so much wind! I’m not going to the beach, because I don’t have a warm jacket with me.', bn: 'আর এত বাতাস! আমি সৈকতে যাব না, কারণ সাথে গরম জ্যাকেট নেই।' },
          { who: ANA, de: 'Aber du hast doch eine neue Jacke!', en: 'But you have a new jacket!', bn: 'কিন্তু তোমার তো নতুন জ্যাকেট আছে!' },
          { who: ME, de: 'Die ist zu Hause. Sie ist zu schön für den Regen!', en: 'It’s at home. It’s too nice for the rain!', bn: 'ওটা বাসায়। বৃষ্টির জন্য খুব সুন্দর!' },
          { who: ANA, de: 'Dann gehen wir ins Café. Die Leute hier im Norden trinken viel Tee.', en: 'Then let’s go to the café. People here in the north drink a lot of tea.', bn: 'তাহলে ক্যাফেতে যাই। এখানে উত্তরের মানুষ অনেক চা খায়।' },
          { who: ME, de: 'Gute Idee! Und morgen? Wie wird das Wetter?', en: 'Good idea! And tomorrow? What will the weather be like?', bn: 'ভালো বুদ্ধি! আর কাল? আবহাওয়া কেমন হবে?' },
          { who: ANA, de: 'Morgen scheint die Sonne. Es wird warm, zweiundzwanzig Grad!', en: 'Tomorrow the sun will shine. It’ll be warm, twenty-two degrees!', bn: 'কাল রোদ উঠবে। গরম হবে, বাইশ ডিগ্রি!' },
        ],
      },
      { kind: 'listen', line: { who: ANA, de: 'Es regnet und es ist kalt. Nur zwölf Grad!', en: 'It’s raining and cold. Only twelve degrees!', bn: 'বৃষ্টি হচ্ছে আর ঠান্ডা। মাত্র বারো ডিগ্রি!' }, question: t('How warm is it?', 'কত গরম?', 'Wie warm ist es?'), options: ['12 Grad', '20 Grad', '2 Grad'], answer: 0 },
      { kind: 'words', ids: ['wetter', 'sonne', 'regen', 'regnen', 'wind', 'warm', 'kalt', 'grad', 'meer'] },
      {
        kind: 'rule',
        title: t('Talking about the weather: es', 'আবহাওয়া নিয়ে কথা: es', 'Wetter mit es'),
        text: t('Weather sentences start with es: Es regnet. Es schneit. Es ist sonnig / windig / bewölkt / kalt. Es sind 20 Grad. Or: Die Sonne scheint.', 'আবহাওয়ার বাক্য es দিয়ে শুরু হয়: Es regnet। Es schneit। Es ist sonnig / windig / bewölkt / kalt। Es sind 20 Grad। অথবা: Die Sonne scheint।', 'Es regnet. Es ist windig. Es sind 20 Grad.'),
        examples: [s('Heute ist es sonnig und warm.', 'Today it’s sunny and warm.', 'আজ রোদেলা আর গরম।'), s('Im Norden regnet es.', 'In the north it’s raining.', 'উত্তরে বৃষ্টি হচ্ছে।')],
      },
      {
        kind: 'rule',
        title: t('denn = because (verb stays in position 2)', 'denn = কারণ (verb দ্বিতীয় স্থানেই থাকে)', 'denn + Hauptsatz'),
        text: t('denn gives a reason. It joins two normal sentences and does not change the word order: Ich bleibe zu Hause, denn es regnet.', 'denn কারণ বলে। এটা দুটো সাধারণ বাক্য জোড়ে আর শব্দক্রম বদলায় না: Ich bleibe zu Hause, denn es regnet।', 'denn: Position 0, danach normal.'),
        examples: [s('Ich trinke Tee, denn es ist kalt.', 'I’m drinking tea because it’s cold.', 'আমি চা খাচ্ছি, কারণ ঠান্ডা।'), s('Wir fahren ans Meer, denn das Wetter ist schön.', 'We’re going to the sea because the weather is nice.', 'আমরা সমুদ্রে যাচ্ছি, কারণ আবহাওয়া সুন্দর।')],
      },
      { kind: 'words', ids: ['denn'] },
      { kind: 'build', prompt: t('Build: "I’m staying at home because it’s raining."', 'সাজান: "আমি বাসায় থাকছি, কারণ বৃষ্টি হচ্ছে।"', 'Bauen Sie den Satz.'), answer: ['Ich', 'bleibe', 'zu', 'Hause,', 'denn', 'es', 'regnet.'], extra: ['ist'] },
      { kind: 'choice', question: 'Wir gehen ins Café, denn ___.', options: ['es ist kalt', 'ist es kalt', 'es kalt ist'], answer: 0, why: t('After denn: normal word order (verb in position 2).', 'denn-এর পরে স্বাভাবিক শব্দক্রম (verb দ্বিতীয় স্থানে)।', 'Nach denn: normale Wortstellung.') },
      {
        kind: 'match',
        prompt: t('North, south, east, west', 'উত্তর, দক্ষিণ, পূর্ব, পশ্চিম', 'Himmelsrichtungen'),
        pairs: [
          ['im Norden', 'Hamburg, die Nordsee'],
          ['im Süden', 'München, die Alpen'],
          ['im Osten', 'Berlin, Dresden'],
          ['im Westen', 'Köln, Düsseldorf'],
        ],
      },
      {
        kind: 'roleplay',
        title: t('Frau Wagner calls', 'Frau Wagner ফোন করেন', 'Frau Wagner ruft an'),
        turns: [
          { who: WAGNER, de: 'Und, wie ist das Wetter bei Ihnen am Meer?', en: 'So, what’s the weather like for you at the sea?', bn: 'তো, সমুদ্রে আপনার ওখানে আবহাওয়া কেমন?' },
          { who: ME, you: true, de: 'Es regnet und es ist kalt.', en: 'It’s raining and it’s cold.', bn: 'বৃষ্টি হচ্ছে আর ঠান্ডা।', extra: ['warm'] },
          { who: WAGNER, de: 'Oh, schade! Hier in {city} scheint die Sonne.', en: 'Oh, what a shame! Here in {city} the sun is shining.', bn: 'আহা, আফসোস! এখানে {city}-তে রোদ উঠেছে।' },
          { who: ME, you: true, de: 'Wir gehen ins Café, denn es ist so windig.', en: 'We’re going to the café because it’s so windy.', bn: 'আমরা ক্যাফেতে যাচ্ছি, কারণ খুব বাতাস।', extra: ['ist'] },
        ],
      },
      { kind: 'dictate', line: { who: ANA, de: 'Morgen scheint die Sonne.', en: 'Tomorrow the sun will shine.', bn: 'কাল রোদ উঠবে।' } },
      { kind: 'speak', line: { who: ME, de: 'Heute ist es kalt, denn es regnet.', en: 'Today it’s cold because it’s raining.', bn: 'আজ ঠান্ডা, কারণ বৃষ্টি হচ্ছে।' } },
      {
        kind: 'write',
        task: t('Write a postcard from the sea to Frau Wagner: where you are, the weather, what you do.', 'সমুদ্র থেকে Frau Wagner-কে একটা পোস্টকার্ড লিখুন: কোথায় আছেন, আবহাওয়া, কী করছেন।', 'Schreiben Sie eine Postkarte an Frau Wagner.'),
        model: 'Liebe Frau Wagner, viele Grüße von der Nordsee! Gestern hat es geregnet, aber heute scheint die Sonne. Es sind 22 Grad. Wir gehen an den Strand, denn das Wetter ist so schön. Bis bald! {first}',
        checklist: [t('Weather sentences with es.', 'es দিয়ে আবহাওয়ার বাক্য।', 'Wetter mit es.'), t('One sentence with denn.', 'denn দিয়ে একটি বাক্য।', 'Ein Satz mit denn.')],
      },
    ],
  };

  const e3: Episode = {
    id: 'a1-e24',
    title: 'Herzlichen Glückwunsch!',
    art: 'classroom',
    summary: s('Die A1-Prüfung ist bestanden! Jetzt wird gefeiert.', 'The A1 exam is passed! Time to celebrate.', 'A1 পরীক্ষায় পাস! এবার উৎসব।'),
    book: book('1.2', 24, '65–68', 'celebrations, dates and würde', 'উৎসব, তারিখ ও würde', 'Festen, Datum und würde'),
    steps: [
      {
        kind: 'scene',
        art: 'classroom',
        text: t('The results are here. Frau Klein comes in with a big smile and a cake. Everyone has passed! Today is the last day of the A1 course – a party, of course.', 'ফলাফল এসেছে। Frau Klein বড় হাসি আর একটা কেক নিয়ে ঢোকেন। সবাই পাস করেছে! আজ A1 কোর্সের শেষ দিন – অবশ্যই একটা পার্টি।', 'Die Ergebnisse sind da. Alle haben bestanden!'),
      },
      {
        kind: 'story',
        lines: [
          { who: KLEIN, de: 'Liebe Kursteilnehmer: Sie haben alle bestanden! Herzlichen Glückwunsch!', en: 'Dear course participants: you have all passed! Congratulations!', bn: 'প্রিয় কোর্সের সবাই: আপনারা সবাই পাস করেছেন! আন্তরিক অভিনন্দন!' },
          { who: ANA, de: 'Wahnsinn! {first}, wir haben es geschafft!', en: 'Amazing! {first}, we did it!', bn: 'অবিশ্বাস্য! {first}, আমরা পেরেছি!' },
          { who: ME, de: 'Ich bin so froh! Vor einem Jahr habe ich nur „Hallo" gesagt.', en: 'I’m so happy! A year ago I only said “Hallo”.', bn: 'আমি খুব খুশি! এক বছর আগে শুধু "Hallo" বলতাম।' },
          { who: KLEIN, de: 'Und heute erzählen Sie Geschichten! Was würden Sie jetzt am liebsten machen?', en: 'And today you tell stories! What would you most like to do now?', bn: 'আর আজ আপনি গল্প বলেন! এখন আপনি সবচেয়ে বেশি কী করতে চাইতেন?' },
          { who: ME, de: 'Ich würde am liebsten meine Familie anrufen. Und dann würde ich gern feiern!', en: 'I’d most like to call my family. And then I’d like to celebrate!', bn: 'সবচেয়ে বেশি আমার পরিবারকে ফোন করতে চাইতাম। আর তারপর উৎসব করতে চাইতাম!' },
          { who: ANA, de: 'Und am zwölften Juli feiern wir noch einmal: Lia hat Geburtstag. Ihr seid alle eingeladen!', en: 'And on the twelfth of July we’ll celebrate again: it’s Lia’s birthday. You’re all invited!', bn: 'আর বারোই জুলাই আবার উৎসব: Lia-র জন্মদিন। তোমরা সবাই আমন্ত্রিত!' },
          { who: KLEIN, de: 'Und im September beginnt der A2-Kurs. Ich hoffe, ich sehe Sie alle wieder!', en: 'And in September the A2 course starts. I hope I’ll see you all again!', bn: 'আর সেপ্টেম্বরে A2 কোর্স শুরু। আশা করি আবার সবার সাথে দেখা হবে!' },
          { who: ME, de: 'Natürlich! Danke für alles, Frau Klein!', en: 'Of course! Thank you for everything, Frau Klein!', bn: 'অবশ্যই! সবকিছুর জন্য ধন্যবাদ, Frau Klein!' },
        ],
      },
      { kind: 'listen', line: { who: ANA, de: 'Am zwölften Juli hat Lia Geburtstag.', en: 'On the twelfth of July it’s Lia’s birthday.', bn: 'বারোই জুলাই Lia-র জন্মদিন।' }, question: t('When is Lia’s birthday?', 'Lia-র জন্মদিন কবে?', 'Wann hat Lia Geburtstag?'), options: ['12.07.', '20.07.', '12.06.'], answer: 0 },
      { kind: 'words', ids: ['bestehen', 'gratulieren', 'herzlichen-glueckwunsch', 'geschenk', 'einladung', 'wuerde'] },
      {
        kind: 'rule',
        title: t('Dates: der erste, am zwölften', 'তারিখ: der erste, am zwölften', 'Ordinalzahlen und Datum'),
        text: t(
          '1–19: number + -te: der erste (!), zweite, dritte (!), vierte, siebte (!), achte, zwölfte. From 20: + -ste: der zwanzigste, einunddreißigste. "On" a date: am + -ten: am ersten Mai, am zwölften Juli. Written: 12.07. = der zwölfte Juli.',
          '১–১৯: সংখ্যা + -te: der erste (!), zweite, dritte (!), vierte, siebte (!), achte, zwölfte। ২০ থেকে: + -ste: der zwanzigste, einunddreißigste। কোনো তারিখে বোঝাতে: am + -ten: am ersten Mai, am zwölften Juli। লিখিত: 12.07. = der zwölfte Juli।',
          'Heute ist der zwölfte Juli. Am zwölften Juli …',
        ),
        examples: [s('Heute ist der erste Mai.', 'Today is the first of May.', 'আজ পয়লা মে।'), s('Ich habe am dritten März Geburtstag.', 'My birthday is on the third of March.', 'তেসরা মার্চ আমার জন্মদিন।')],
      },
      { kind: 'match', prompt: t('Which date?', 'কোন তারিখ?', 'Welches Datum?'), pairs: [['am ersten Mai', '1.5.'], ['am dritten Oktober', '3.10.'], ['am siebten Juni', '7.6.'], ['am zwanzigsten April', '20.4.']] },
      { kind: 'choice', question: 'Ich habe ___ Geburtstag. (12.07.)', options: ['am zwölften Juli', 'am zwölf Juli', 'im zwölften Juli'], answer: 0, why: t('am + ordinal number + -en.', 'am + ক্রমবাচক সংখ্যা + -en।', 'am zwölften.') },
      {
        kind: 'rule',
        title: t('würde gern: dreams and wishes', 'würde gern: স্বপ্ন ও ইচ্ছা', 'würde + Infinitiv'),
        text: t('For dreams and polite wishes: würde (position 2) + infinitive (end). ich würde, du würdest, er/sie würde, wir würden, ihr würdet, sie würden. With gern / am liebsten: Ich würde gern reisen. Am liebsten würde ich jeden Tag feiern!', 'স্বপ্ন আর ভদ্র ইচ্ছার জন্য: würde (দ্বিতীয় স্থানে) + মূল রূপ (শেষে)। ich würde, du würdest, er/sie würde, wir würden, ihr würdet, sie würden। gern / am liebsten-এর সাথে: Ich würde gern reisen। Am liebsten würde ich jeden Tag feiern!', 'Ich würde gern … + Infinitiv.'),
        examples: [s('Ich würde gern nach Wien fahren.', 'I’d like to go to Vienna.', 'আমি ভিয়েনা যেতে চাইতাম।'), s('Was würdest du am liebsten machen?', 'What would you most like to do?', 'তুমি সবচেয়ে বেশি কী করতে চাইতে?')],
      },
      { kind: 'choice', question: 'Was ___ du gern machen?', options: ['würdest', 'würde', 'würdet'], answer: 0, why: t('du → würdest.', 'du → würdest।', 'du würdest.') },
      {
        kind: 'match',
        prompt: t('What do you say?', 'কী বলবেন?', 'Was sagt man?'),
        pairs: [
          ['Geburtstag', 'Alles Gute zum Geburtstag!'],
          ['Prüfung bestanden', 'Herzlichen Glückwunsch!'],
          ['31. Dezember', 'Guten Rutsch!'],
          ['24. Dezember', 'Frohe Weihnachten!'],
        ],
      },
      { kind: 'build', prompt: t('Build: "I would like to celebrate with you."', 'সাজান: "আমি তোমার সাথে উৎসব করতে চাইতাম।"', 'Bauen Sie den Satz.'), answer: ['Ich', 'würde', 'gern', 'mit', 'dir', 'feiern.'], extra: ['feiere'] },
      {
        kind: 'roleplay',
        title: t('Telling the neighbours', 'প্রতিবেশীদের সুখবর দেওয়া', 'Die gute Nachricht'),
        turns: [
          { who: WAGNER, de: 'Na, wie war die Prüfung?', en: 'So, how was the exam?', bn: 'তো, পরীক্ষা কেমন হলো?' },
          { who: ME, you: true, de: 'Ich habe die Prüfung bestanden!', en: 'I passed the exam!', bn: 'আমি পরীক্ষায় পাস করেছি!', extra: ['bin'] },
          { who: WAGNER, de: 'Herzlichen Glückwunsch! Das müssen wir feiern!', en: 'Congratulations! We have to celebrate that!', bn: 'আন্তরিক অভিনন্দন! এটা উদযাপন করতেই হবে!' },
          { who: ME, you: true, de: 'Ich würde Sie gern zum Kaffee einladen.', en: 'I’d like to invite you for coffee.', bn: 'আমি আপনাকে কফিতে আমন্ত্রণ জানাতে চাইতাম।', extra: ['Ihnen'] },
          { who: YILMAZ, de: 'Und ich bringe den Kuchen! Gut gemacht, Nachbar!', en: 'And I’ll bring the cake! Well done, neighbour!', bn: 'আর আমি কেক আনব! দারুণ করেছেন, প্রতিবেশী!' },
        ],
      },
      { kind: 'dictate', line: { who: KLEIN, de: 'Sie haben alle bestanden!', en: 'You have all passed!', bn: 'আপনারা সবাই পাস করেছেন!' } },
      { kind: 'speak', line: { who: ME, de: 'Danke für alles, Frau Klein!', en: 'Thank you for everything, Frau Klein!', bn: 'সবকিছুর জন্য ধন্যবাদ, Frau Klein!' } },
    ],
  };

  const test: Episode = {
    id: 'a1-m8-test',
    title: 'Abschlusstest A1',
    art: 'classroom',
    summary: s('Der große Test: alles aus A1.', 'The big test: everything from A1.', 'বড় পরীক্ষা: A1-এর সবকিছু।'),
    book: modulBook('1.2', '69–72'),
    steps: [
      { kind: 'listen', line: { who: KARIM, de: 'Am Wochenende soll es regnen. Es wird nur zehn Grad warm.', en: 'At the weekend it’s supposed to rain. It’ll only be ten degrees.', bn: 'সপ্তাহান্তে বৃষ্টি হওয়ার কথা। মাত্র দশ ডিগ্রি হবে।' }, question: t('What’s the weather at the weekend?', 'সপ্তাহান্তে আবহাওয়া কেমন?', 'Wie wird das Wetter?'), options: ['Regen, 10 Grad', 'Sonne, 10 Grad', 'Regen, 20 Grad'], answer: 0 },
      { kind: 'choice', question: 'Woher ___ du?', options: ['kommst', 'kommt', 'komme'], answer: 0, why: t('du → -st.', 'du → -st।', 'du kommst.') },
      { kind: 'choice', question: 'Ich brauche ___ Computer.', options: ['einen', 'ein', 'eine'], answer: 0, why: t('der Computer, accusative → einen.', 'der Computer, Akkusativ → einen।', 'einen.') },
      { kind: 'choice', question: 'Gestern ___ ich nach Köln gefahren.', options: ['bin', 'habe', 'war'], answer: 0, why: t('fahren → sein.', 'fahren → sein।', 'sein.') },
      { kind: 'choice', question: 'Das Café ist neben ___ Post.', options: ['der', 'die', 'dem'], answer: 0, why: t('Where? die Post → dative: der.', 'কোথায়? die Post → Dativ: der।', 'Dativ: der.') },
      { kind: 'choice', question: 'Mein Bruder ist älter ___ ich.', options: ['als', 'wie', 'dann'], answer: 0, why: t('Comparative + als.', 'তুলনা + als।', 'als.') },
      { kind: 'choice', question: 'Hier ___ man nicht rauchen.', options: ['darf', 'muss', 'will'], answer: 0, why: t('Forbidden → nicht dürfen.', 'নিষিদ্ধ → nicht dürfen।', 'verboten.') },
      { kind: 'match', prompt: t('Questions and answers', 'প্রশ্ন ও উত্তর', 'Fragen und Antworten'), pairs: [['Wie geht es Ihnen?', 'Danke, gut!'], ['Was kostet das?', 'Zehn Euro.'], ['Wann kommst du?', 'Um acht Uhr.'], ['Was fehlt Ihnen?', 'Mein Kopf tut weh.']] },
      { kind: 'build', listen: { who: ANA }, answer: ['Ich', 'würde', 'gern', 'den', 'A2-Kurs', 'machen.'], extra: ['mache'] },
      { kind: 'dictate', line: { who: KLEIN, de: 'Herzlichen Glückwunsch zur Prüfung!', en: 'Congratulations on the exam!', bn: 'পরীক্ষার জন্য আন্তরিক অভিনন্দন!' } },
      {
        kind: 'write',
        task: t('Your A1 story: write 5–6 sentences about your first year in {city}.', 'আপনার A1 গল্প: {city}-তে প্রথম বছর নিয়ে ৫–৬টি বাক্য লিখুন।', 'Schreiben Sie über Ihr erstes Jahr in {city}.'),
        model: 'Vor einem Jahr bin ich nach {city} gekommen. Am Anfang war alles neu. Im Kurs habe ich Ana kennengelernt. Meine Nachbarin Frau Wagner hilft mir oft. Jetzt spreche ich schon gut Deutsch. Im September würde ich gern den A2-Kurs machen.',
        checklist: [t('Perfekt for the past (sein/haben).', 'অতীতের জন্য Perfekt (sein/haben)।', 'Perfekt.'), t('One sentence with würde.', 'würde দিয়ে একটি বাক্য।', 'würde.'), t('Verb in position 2.', 'verb দ্বিতীয় স্থানে।', 'Verb Position 2.')],
      },
    ],
  };

  return fillDeep(
    {
      number: 8,
      title: 'Kleidung, Wetter, Feste',
      summary: s('Eine neue Jacke, Regen an der Nordsee und die bestandene A1-Prüfung.', 'A new jacket, rain at the North Sea and the passed A1 exam.', 'নতুন জ্যাকেট, উত্তর সাগরে বৃষ্টি আর A1 পরীক্ষায় পাস।'),
      episodes: [e1, e2, e3, test],
    },
    p,
  );
}
