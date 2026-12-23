import type { Line, SceneId, Text3, Turn } from '../types';
import type { TrialId } from './packs';

/**
 * Episode 3 of Lektion 1: a first day at work in the learner's field, to
 * practise separable and modal verbs. "ME" is the learner; {name}, {er},
 * {Sein} … are filled in later.
 */
export interface Trial {
  title: string;
  art: SceneId;
  summary: Text3;
  scene: Text3;
  story: Line[];
  /** Which story line to recognise, and two wrong versions of it. */
  listen: { index: number; wrong: [string, string] };
  build: { prompt: Text3; answer: string[]; extra?: string[] };
  /** A sentence the learner hears and builds. */
  hear: string[];
  call: { title: Text3; turns: Turn[] };
  speak: Line;
}

const ME = 'ME';
const BRANDT = 'Herr Brandt';

const callAgain: Text3 = { en: 'Herr Brandt calls again', bn: 'Herr Brandt আবার ফোন করেন', de: 'Herr Brandt ruft wieder an' };
const canDo = (extra = 'muss'): Turn => ({
  who: ME,
  you: true,
  de: 'Klar, das kann ich machen.',
  en: 'Sure, I can do that.',
  bn: 'অবশ্যই, আমি সেটা করতে পারব।',
  extra: [extra],
});
const thanks = (when: { de: string; en: string; bn: string }): Turn => ({
  who: BRANDT,
  de: `Danke! Bis ${when.de}!`,
  en: `Thanks! See you ${when.en}!`,
  bn: `ধন্যবাদ! ${when.bn} দেখা হবে!`,
});
const TOMORROW = { de: 'morgen', en: 'tomorrow', bn: 'কাল' };
const MONDAY = { de: 'Montag', en: 'on Monday', bn: 'সোমবার' };
const SATURDAY = { de: 'Samstag', en: 'on Saturday', bn: 'শনিবার' };

export const TRIALS: Record<TrialId, Trial> = {
  it: {
    title: 'Ein Tag in der Kita',
    art: 'kita',
    summary: {
      en: "{name} helps Lena's daycare with its computers for one day.",
      bn: '{name} একদিনের জন্য Lena-র ডে-কেয়ারের কম্পিউটার ঠিক করতে যায়।',
      de: '{name} hilft einen Tag lang in Lenas Kita.',
    },
    scene: {
      en: 'A week later Lena calls: the daycare printer is broken, and nobody knows what to do. {name} offers to help for one day. {Sein} first real IT job in Germany!',
      bn: 'এক সপ্তাহ পরে Lena ফোন করে: ডে-কেয়ারের প্রিন্টার নষ্ট, কেউ বুঝতে পারছে না কী করবে। {name} একদিন সাহায্য করতে রাজি হয়। জার্মানিতে প্রথম আসল IT কাজ!',
      de: 'Eine Woche später ruft Lena an: Der Drucker in der Kita ist kaputt, und niemand weiß weiter. {name} hilft einen Tag lang. Der erste echte IT-Einsatz in Deutschland!',
    },
    story: [
      { who: 'Erzähler', de: '{name} steht um 7 Uhr auf. Um 8 Uhr kommt {er} in der Kita an.', en: '{name} gets up at 7. At 8 {er} arrives at the daycare.', bn: '{name} ৭টায় ঘুম থেকে ওঠে। ৮টায় ডে-কেয়ারে পৌঁছায়।' },
      { who: 'Lena', de: 'Gut, dass du da bist! Der Drucker druckt nicht. Kannst du ihn neu einrichten?', en: 'Good that you are here! The printer does not print. Can you set it up again?', bn: 'তুমি এসেছ, ভালো হলো! প্রিন্টার প্রিন্ট করছে না। তুমি কি এটা আবার সেট আপ করতে পারবে?' },
      { who: ME, de: 'Klar. Ich muss zuerst das Netzwerk prüfen.', en: 'Sure. First I have to check the network.', bn: 'অবশ্যই। আগে আমাকে নেটওয়ার্ক পরীক্ষা করতে হবে।' },
      { who: 'Lena', de: 'Um 10 Uhr räumen die Kinder auf. Dann darfst du in den Gruppenraum.', en: 'At 10 the children tidy up. Then you may go into the group room.', bn: '১০টায় বাচ্চারা গোছায়। তারপর তুমি গ্রুপ রুমে যেতে পারবে।' },
      { who: ME, de: 'Fertig! Der Drucker läuft. Ich rufe dich an, wenn es noch Probleme gibt.', en: 'Done! The printer works. I will call you if there are still problems.', bn: 'হয়ে গেছে! প্রিন্টার চলছে। আর সমস্যা হলে আমি তোমাকে ফোন করব।' },
    ],
    listen: { index: 1, wrong: ['Der Drucker ist nicht da. Kannst du ihn neu einrichten?', 'Der Computer startet nicht. Kannst du ihn neu einrichten?'] },
    build: { prompt: { en: 'Build: "Can you set up the printer?"', bn: 'সাজান: "তুমি কি প্রিন্টার সেট আপ করতে পারবে?"', de: 'Bauen Sie die Frage.' }, answer: ['Kannst', 'du', 'den', 'Drucker', 'einrichten?'], extra: ['ein'] },
    hear: ['Ich', 'muss', 'zuerst', 'das', 'Netzwerk', 'prüfen.'],
    call: {
      title: { en: 'Lena calls again', bn: 'Lena আবার ফোন করে', de: 'Lena ruft wieder an' },
      turns: [
        { who: 'Lena', de: 'Hallo {name}! Jetzt funktioniert das WLAN nicht.', en: 'Hi {name}! Now the Wi-Fi does not work.', bn: 'হ্যালো {name}! এবার WLAN কাজ করছে না।' },
        { who: ME, you: true, de: 'Ich komme morgen um acht Uhr vorbei.', en: 'I will come by tomorrow at eight.', bn: 'আমি কাল আটটায় চলে আসব।', extra: ['an'] },
        { who: 'Lena', de: 'Super! Kannst du auch den Laptop von Frau Kaya ansehen?', en: "Great! Can you also look at Frau Kaya's laptop?", bn: 'দারুণ! তুমি কি Frau Kaya-র ল্যাপটপটাও দেখতে পারবে?' },
        canDo(),
        { who: 'Lena', de: 'Danke! Bis morgen!', en: 'Thanks! See you tomorrow!', bn: 'ধন্যবাদ! কাল দেখা হবে!' },
      ],
    },
    speak: { who: 'Lena', de: 'Kannst du den Drucker einrichten?', en: 'Can you set up the printer?', bn: 'তুমি কি প্রিন্টারটা সেট আপ করতে পারবে?' },
  },

  kita: {
    title: 'Ein Tag in Lenas Kita',
    art: 'kita',
    summary: {
      en: "{name} spends a trial day in Lena's daycare.",
      bn: '{name} Lena-র ডে-কেয়ারে একদিন পরীক্ষামূলক কাজ করে।',
      de: '{name} hospitiert einen Tag in Lenas Kita.',
    },
    scene: {
      en: 'A week later Lena calls: her daycare needs new staff. Would {name} like to join them for a day? Of course!',
      bn: 'এক সপ্তাহ পরে Lena ফোন করে: তার ডে-কেয়ারে নতুন লোক দরকার। {name} কি একদিন এসে দেখতে চায়? অবশ্যই!',
      de: 'Eine Woche später ruft Lena an: Ihre Kita sucht Personal. Möchte {name} einen Tag hospitieren? Na klar!',
    },
    story: [
      { who: 'Erzähler', de: '{name} steht um 6 Uhr auf. Um 7 Uhr kommen die ersten Kinder an.', en: '{name} gets up at 6. At 7 the first children arrive.', bn: '{name} ৬টায় ওঠে। ৭টায় প্রথম শিশুরা আসে।' },
      { who: 'Lena', de: 'Gut, dass du da bist! Kannst du mit den Kindern das Frühstück vorbereiten?', en: 'Good that you are here! Can you prepare breakfast with the children?', bn: 'তুমি এসেছ, ভালো হলো! তুমি কি বাচ্চাদের সাথে নাস্তা তৈরি করতে পারবে?' },
      { who: ME, de: 'Klar. Ich muss mir nur zuerst die Hände waschen.', en: 'Sure. I just have to wash my hands first.', bn: 'অবশ্যই। শুধু আগে হাত ধুয়ে নিতে হবে।' },
      { who: 'Lena', de: 'Um 10 Uhr räumen die Kinder auf. Dann gehen wir auf den Spielplatz.', en: 'At 10 the children tidy up. Then we go to the playground.', bn: '১০টায় বাচ্চারা গোছায়। তারপর আমরা খেলার মাঠে যাই।' },
      { who: ME, de: 'Das war ein schöner Tag! Ich rufe dich heute Abend an.', en: 'That was a lovely day! I will call you this evening.', bn: 'দারুণ একটা দিন গেল! আজ সন্ধ্যায় তোমাকে ফোন করব।' },
    ],
    listen: { index: 1, wrong: ['Gut, dass du da bist! Kannst du mit den Kindern das Mittagessen vorbereiten?', 'Gut, dass du da bist! Kannst du den Kindern das Frühstück bringen?'] },
    build: { prompt: { en: 'Build: "Can you prepare breakfast?"', bn: 'সাজান: "তুমি কি নাস্তা তৈরি করতে পারবে?"', de: 'Bauen Sie die Frage.' }, answer: ['Kannst', 'du', 'das', 'Frühstück', 'vorbereiten?'], extra: ['vor'] },
    hear: ['Ich', 'muss', 'mir', 'zuerst', 'die', 'Hände', 'waschen.'],
    call: {
      title: { en: 'Lena calls again', bn: 'Lena আবার ফোন করে', de: 'Lena ruft wieder an' },
      turns: [
        { who: 'Lena', de: 'Hallo {name}! Unsere Leiterin möchte dich kennenlernen.', en: 'Hi {name}! Our manager would like to meet you.', bn: 'হ্যালো {name}! আমাদের প্রধান তোমার সাথে পরিচিত হতে চান।' },
        { who: ME, you: true, de: 'Ich komme morgen um acht Uhr vorbei.', en: 'I will come by tomorrow at eight.', bn: 'আমি কাল আটটায় চলে আসব।', extra: ['an'] },
        { who: 'Lena', de: 'Super! Kannst du auch deine Zeugnisse mitbringen?', en: 'Great! Can you also bring your certificates?', bn: 'দারুণ! তুমি কি তোমার সনদপত্রগুলোও আনতে পারবে?' },
        canDo(),
        { who: 'Lena', de: 'Danke! Bis morgen!', en: 'Thanks! See you tomorrow!', bn: 'ধন্যবাদ! কাল দেখা হবে!' },
      ],
    },
    speak: { who: 'Lena', de: 'Kannst du das Frühstück vorbereiten?', en: 'Can you prepare breakfast?', bn: 'তুমি কি নাস্তা তৈরি করতে পারবে?' },
  },

  pflege: {
    title: 'Der Probetag',
    art: 'clinic',
    summary: { en: '{name} spends a trial day on a hospital ward.', bn: '{name} একটি হাসপাতালের ওয়ার্ডে একদিন পরীক্ষামূলক কাজ করে।', de: '{name} macht einen Probetag im Krankenhaus.' },
    scene: {
      en: 'A week later Herr Brandt from the fair calls: would {name} like to come for a trial day on his ward? {name} says yes at once.',
      bn: 'এক সপ্তাহ পরে মেলার Herr Brandt ফোন করেন: {name} কি তাঁর ওয়ার্ডে একদিন পরীক্ষামূলক কাজ করতে আসবে? {name} সাথে সাথে রাজি।',
      de: 'Eine Woche später ruft Herr Brandt von der Messe an: Möchte {name} einen Probetag auf seiner Station machen? {name} sagt sofort ja.',
    },
    story: [
      { who: 'Erzähler', de: '{name} steht um 5 Uhr auf. Um 6 Uhr fängt die Frühschicht an.', en: '{name} gets up at 5. At 6 the early shift starts.', bn: '{name} ৫টায় ওঠে। ৬টায় সকালের শিফট শুরু হয়।' },
      { who: BRANDT, de: 'Willkommen auf Station 3! Können Sie mit mir die Medikamente vorbereiten?', en: 'Welcome to ward 3! Can you prepare the medication with me?', bn: 'ওয়ার্ড ৩-এ স্বাগতম! আপনি কি আমার সাথে ওষুধগুলো প্রস্তুত করতে পারবেন?' },
      { who: ME, de: 'Gern. Ich muss mir zuerst die Hände desinfizieren.', en: 'Gladly. First I have to disinfect my hands.', bn: 'অবশ্যই। আগে আমাকে হাত জীবাণুমুক্ত করতে হবে।' },
      { who: BRANDT, de: 'Um 9 Uhr kommt die Ärztin. Dann dürfen Sie bei der Visite zuhören.', en: 'At 9 the doctor comes. Then you may listen in on the ward round.', bn: '৯টায় ডাক্তার আসেন। তখন আপনি রাউন্ডে শুনতে পারবেন।' },
      { who: ME, de: 'Das war ein toller Tag! Ich rufe Sie morgen an.', en: 'That was a great day! I will call you tomorrow.', bn: 'দারুণ একটা দিন গেল! আমি আপনাকে কাল ফোন করব।' },
    ],
    listen: { index: 1, wrong: ['Willkommen auf Station 3! Können Sie mit mir die Betten vorbereiten?', 'Willkommen auf Station 3! Können Sie mir die Medikamente bringen?'] },
    build: { prompt: { en: 'Build: "Can you prepare the medication?"', bn: 'সাজান: "আপনি কি ওষুধগুলো প্রস্তুত করতে পারবেন?"', de: 'Bauen Sie die Frage.' }, answer: ['Können', 'Sie', 'die', 'Medikamente', 'vorbereiten?'], extra: ['vor'] },
    hear: ['Ich', 'muss', 'mir', 'zuerst', 'die', 'Hände', 'desinfizieren.'],
    call: {
      title: callAgain,
      turns: [
        { who: BRANDT, de: 'Hallo! Wir haben morgen zu wenig Personal. Können Sie einspringen?', en: 'Hello! We are short of staff tomorrow. Can you step in?', bn: 'হ্যালো! কাল আমাদের লোক কম। আপনি কি এসে সাহায্য করতে পারবেন?' },
        { who: ME, you: true, de: 'Ja, ich fange morgen um sechs Uhr an.', en: 'Yes, I will start tomorrow at six.', bn: 'হ্যাঁ, আমি কাল ছয়টায় শুরু করব।', extra: ['auf'] },
        { who: BRANDT, de: 'Super! Können Sie auch am Wochenende arbeiten?', en: 'Great! Can you also work at the weekend?', bn: 'দারুণ! আপনি কি সপ্তাহান্তেও কাজ করতে পারবেন?' },
        { who: ME, you: true, de: 'Am Samstag kann ich, am Sonntag leider nicht.', en: 'On Saturday I can, on Sunday unfortunately not.', bn: 'শনিবার পারব, রবিবার দুঃখিত পারব না।', extra: ['muss'] },
        thanks(TOMORROW),
      ],
    },
    speak: { who: BRANDT, de: 'Können Sie die Medikamente vorbereiten?', en: 'Can you prepare the medication?', bn: 'আপনি কি ওষুধগুলো প্রস্তুত করতে পারবেন?' },
  },

  elektro: {
    title: 'Der Probetag',
    art: 'workshop',
    summary: { en: '{name} spends a trial day on a building site.', bn: '{name} একটি নির্মাণস্থলে একদিন পরীক্ষামূলক কাজ করে।', de: '{name} macht einen Probetag auf der Baustelle.' },
    scene: {
      en: 'A week later Herr Brandt from the fair calls: would {name} like a trial day on one of his building sites? {name} says yes at once.',
      bn: 'এক সপ্তাহ পরে মেলার Herr Brandt ফোন করেন: {name} কি তাঁর একটি নির্মাণস্থলে একদিন পরীক্ষামূলক কাজ করবে? {name} সাথে সাথে রাজি।',
      de: 'Eine Woche später ruft Herr Brandt von der Messe an: Möchte {name} einen Probetag auf einer Baustelle machen? {name} sagt sofort ja.',
    },
    story: [
      { who: 'Erzähler', de: '{name} steht um 6 Uhr auf. Um 7 Uhr fängt die Arbeit auf der Baustelle an.', en: '{name} gets up at 6. At 7 work starts on the building site.', bn: '{name} ৬টায় ওঠে। ৭টায় নির্মাণস্থলে কাজ শুরু হয়।' },
      { who: BRANDT, de: 'Guten Morgen! Können Sie zuerst die Kabel abmessen?', en: 'Good morning! Can you measure the cables first?', bn: 'সুপ্রভাত! আপনি কি আগে তারগুলো মেপে নিতে পারবেন?' },
      { who: ME, de: 'Klar. Aber ich muss zuerst den Strom abschalten.', en: 'Sure. But first I have to switch off the power.', bn: 'অবশ্যই। তবে আগে আমাকে বিদ্যুৎ বন্ধ করতে হবে।' },
      { who: BRANDT, de: 'Um 12 Uhr machen wir Pause. Danach schließen Sie die Steckdosen an.', en: 'At 12 we take a break. After that you connect the sockets.', bn: '১২টায় আমরা বিরতি নিই। তারপর আপনি সকেটগুলো লাগাবেন।' },
      { who: ME, de: 'Fertig! Alles funktioniert. Ich rufe Sie morgen an.', en: 'Done! Everything works. I will call you tomorrow.', bn: 'হয়ে গেছে! সব কাজ করছে। আমি আপনাকে কাল ফোন করব।' },
    ],
    listen: { index: 1, wrong: ['Guten Morgen! Können Sie zuerst die Kabel abholen?', 'Guten Morgen! Können Sie zuerst die Lampen abmessen?'] },
    build: { prompt: { en: 'Build: "Can you measure the cables?"', bn: 'সাজান: "আপনি কি তারগুলো মাপতে পারবেন?"', de: 'Bauen Sie die Frage.' }, answer: ['Können', 'Sie', 'die', 'Kabel', 'abmessen?'], extra: ['ab'] },
    hear: ['Ich', 'muss', 'zuerst', 'den', 'Strom', 'abschalten.'],
    call: {
      title: callAgain,
      turns: [
        { who: BRANDT, de: 'Hallo! Morgen fängt eine neue Baustelle an. Haben Sie Zeit?', en: 'Hello! A new building site starts tomorrow. Do you have time?', bn: 'হ্যালো! কাল একটি নতুন নির্মাণকাজ শুরু হচ্ছে। আপনার কি সময় আছে?' },
        { who: ME, you: true, de: 'Ja, ich komme morgen um sieben Uhr vorbei.', en: 'Yes, I will come by tomorrow at seven.', bn: 'হ্যাঁ, আমি কাল সাতটায় চলে আসব।', extra: ['an'] },
        { who: BRANDT, de: 'Super! Können Sie auch Ihre Arbeitsschuhe mitbringen?', en: 'Great! Can you also bring your work boots?', bn: 'দারুণ! আপনি কি কাজের জুতাও নিয়ে আসতে পারবেন?' },
        canDo(),
        thanks(TOMORROW),
      ],
    },
    speak: { who: BRANDT, de: 'Können Sie die Kabel abmessen?', en: 'Can you measure the cables?', bn: 'আপনি কি তারগুলো মাপতে পারবেন?' },
  },

  buero: {
    title: 'Der Probetag',
    art: 'office',
    summary: { en: '{name} spends a trial day in an office.', bn: '{name} একটি অফিসে একদিন পরীক্ষামূলক কাজ করে।', de: '{name} macht einen Probetag im Büro.' },
    scene: {
      en: 'A week later Herr Brandt from the fair calls: would {name} like a trial day in his office? {name} says yes at once.',
      bn: 'এক সপ্তাহ পরে মেলার Herr Brandt ফোন করেন: {name} কি তাঁর অফিসে একদিন পরীক্ষামূলক কাজ করবে? {name} সাথে সাথে রাজি।',
      de: 'Eine Woche später ruft Herr Brandt von der Messe an: Möchte {name} einen Probetag in seinem Büro machen? {name} sagt sofort ja.',
    },
    story: [
      { who: 'Erzähler', de: '{name} steht um 7 Uhr auf. Um 8 Uhr fängt der Probetag im Büro an.', en: '{name} gets up at 7. At 8 the trial day in the office starts.', bn: '{name} ৭টায় ওঠে। ৮টায় অফিসে পরীক্ষামূলক দিন শুরু হয়।' },
      { who: BRANDT, de: 'Willkommen! Können Sie zuerst die Post aufmachen?', en: 'Welcome! Can you open the mail first?', bn: 'স্বাগতম! আপনি কি আগে চিঠিপত্রগুলো খুলতে পারবেন?' },
      { who: ME, de: 'Gern. Ich muss mich nur zuerst am Computer anmelden.', en: 'Gladly. I just have to log in on the computer first.', bn: 'অবশ্যই। শুধু আগে কম্পিউটারে লগ ইন করতে হবে।' },
      { who: BRANDT, de: 'Um 11 Uhr ruft eine Kundin an. Dann dürfen Sie zuhören.', en: 'At 11 a customer calls. Then you may listen.', bn: '১১টায় একজন গ্রাহক ফোন করবেন। তখন আপনি শুনতে পারবেন।' },
      { who: ME, de: 'Fertig! Alle Termine stehen im Kalender. Ich rufe Sie morgen an.', en: 'Done! All appointments are in the calendar. I will call you tomorrow.', bn: 'হয়ে গেছে! সব অ্যাপয়েন্টমেন্ট ক্যালেন্ডারে আছে। আমি আপনাকে কাল ফোন করব।' },
    ],
    listen: { index: 1, wrong: ['Willkommen! Können Sie zuerst die Post abholen?', 'Willkommen! Können Sie zuerst die Tür aufmachen?'] },
    build: { prompt: { en: 'Build: "Can you open the mail?"', bn: 'সাজান: "আপনি কি চিঠিপত্রগুলো খুলতে পারবেন?"', de: 'Bauen Sie die Frage.' }, answer: ['Können', 'Sie', 'die', 'Post', 'aufmachen?'], extra: ['auf'] },
    hear: ['Ich', 'muss', 'mich', 'zuerst', 'am', 'Computer', 'anmelden.'],
    call: {
      title: callAgain,
      turns: [
        { who: BRANDT, de: 'Hallo! Nächste Woche ist eine Kollegin im Urlaub. Können Sie aushelfen?', en: 'Hello! A colleague is on holiday next week. Can you help out?', bn: 'হ্যালো! আগামী সপ্তাহে একজন সহকর্মী ছুটিতে। আপনি কি সাহায্য করতে পারবেন?' },
        { who: ME, you: true, de: 'Ja, ich komme am Montag um acht Uhr vorbei.', en: 'Yes, I will come by on Monday at eight.', bn: 'হ্যাঁ, আমি সোমবার আটটায় চলে আসব।', extra: ['an'] },
        { who: BRANDT, de: 'Super! Können Sie auch Ihre Unterlagen mitbringen?', en: 'Great! Can you also bring your documents?', bn: 'দারুণ! আপনি কি আপনার কাগজপত্রও আনতে পারবেন?' },
        canDo(),
        thanks(MONDAY),
      ],
    },
    speak: { who: BRANDT, de: 'Können Sie die Post aufmachen?', en: 'Can you open the mail?', bn: 'আপনি কি চিঠিপত্রগুলো খুলতে পারবেন?' },
  },

  koch: {
    title: 'Der Probetag',
    art: 'kitchen',
    summary: { en: '{name} spends a trial day in a hotel kitchen.', bn: '{name} একটি হোটেলের রান্নাঘরে একদিন পরীক্ষামূলক কাজ করে।', de: '{name} macht einen Probetag in der Hotelküche.' },
    scene: {
      en: 'A week later Herr Brandt from the fair calls: would {name} like a trial day in the hotel kitchen? {name} says yes at once.',
      bn: 'এক সপ্তাহ পরে মেলার Herr Brandt ফোন করেন: {name} কি হোটেলের রান্নাঘরে একদিন পরীক্ষামূলক কাজ করবে? {name} সাথে সাথে রাজি।',
      de: 'Eine Woche später ruft Herr Brandt von der Messe an: Möchte {name} einen Probetag in der Hotelküche machen? {name} sagt sofort ja.',
    },
    story: [
      { who: 'Erzähler', de: '{name} steht um 5 Uhr auf. Um 6 Uhr fängt der Dienst in der Hotelküche an.', en: '{name} gets up at 5. At 6 the shift in the hotel kitchen starts.', bn: '{name} ৫টায় ওঠে। ৬টায় হোটেলের রান্নাঘরে কাজ শুরু হয়।' },
      { who: BRANDT, de: 'Guten Morgen! Können Sie zuerst das Gemüse vorbereiten?', en: 'Good morning! Can you prepare the vegetables first?', bn: 'সুপ্রভাত! আপনি কি আগে সবজিগুলো প্রস্তুত করতে পারবেন?' },
      { who: ME, de: 'Gern. Ich muss mir nur zuerst die Hände waschen.', en: 'Gladly. I just have to wash my hands first.', bn: 'অবশ্যই। শুধু আগে হাত ধুয়ে নিতে হবে।' },
      { who: BRANDT, de: 'Um 11 Uhr kommen die ersten Gäste an. Dann muss alles fertig sein.', en: 'At 11 the first guests arrive. Then everything must be ready.', bn: '১১টায় প্রথম অতিথিরা আসবেন। তখন সব তৈরি থাকতে হবে।' },
      { who: ME, de: 'Geschafft! Die Gäste sind zufrieden. Ich rufe Sie morgen an.', en: 'Done! The guests are happy. I will call you tomorrow.', bn: 'হয়ে গেছে! অতিথিরা খুশি। আমি আপনাকে কাল ফোন করব।' },
    ],
    listen: { index: 1, wrong: ['Guten Morgen! Können Sie zuerst das Obst vorbereiten?', 'Guten Morgen! Können Sie zuerst das Gemüse einkaufen?'] },
    build: { prompt: { en: 'Build: "Can you prepare the vegetables?"', bn: 'সাজান: "আপনি কি সবজিগুলো প্রস্তুত করতে পারবেন?"', de: 'Bauen Sie die Frage.' }, answer: ['Können', 'Sie', 'das', 'Gemüse', 'vorbereiten?'], extra: ['vor'] },
    hear: ['Ich', 'muss', 'mir', 'zuerst', 'die', 'Hände', 'waschen.'],
    call: {
      title: callAgain,
      turns: [
        { who: BRANDT, de: 'Hallo! Am Samstag haben wir eine Hochzeit mit hundert Gästen. Können Sie mitarbeiten?', en: 'Hello! On Saturday we have a wedding with a hundred guests. Can you work with us?', bn: 'হ্যালো! শনিবার আমাদের এখানে একশ অতিথির একটি বিয়ে। আপনি কি কাজ করতে পারবেন?' },
        { who: ME, you: true, de: 'Ja, ich komme am Samstag um sieben Uhr vorbei.', en: 'Yes, I will come by on Saturday at seven.', bn: 'হ্যাঁ, আমি শনিবার সাতটায় চলে আসব।', extra: ['an'] },
        { who: BRANDT, de: 'Super! Können Sie auch Ihre Messer mitbringen?', en: 'Great! Can you also bring your knives?', bn: 'দারুণ! আপনি কি আপনার ছুরিগুলোও আনতে পারবেন?' },
        canDo(),
        thanks(SATURDAY),
      ],
    },
    speak: { who: BRANDT, de: 'Können Sie das Gemüse vorbereiten?', en: 'Can you prepare the vegetables?', bn: 'আপনি কি সবজিগুলো প্রস্তুত করতে পারবেন?' },
  },

  lager: {
    title: 'Der Probetag',
    art: 'warehouse',
    summary: { en: '{name} spends a trial day in a big warehouse.', bn: '{name} একটি বড় গুদামে একদিন পরীক্ষামূলক কাজ করে।', de: '{name} macht einen Probetag im Lager.' },
    scene: {
      en: 'A week later Herr Brandt from the fair calls: would {name} like a trial day in the warehouse? {name} says yes at once.',
      bn: 'এক সপ্তাহ পরে মেলার Herr Brandt ফোন করেন: {name} কি গুদামে একদিন পরীক্ষামূলক কাজ করবে? {name} সাথে সাথে রাজি।',
      de: 'Eine Woche später ruft Herr Brandt von der Messe an: Möchte {name} einen Probetag im Lager machen? {name} sagt sofort ja.',
    },
    story: [
      { who: 'Erzähler', de: '{name} steht um 5 Uhr auf. Um 6 Uhr fängt die Frühschicht im Lager an.', en: '{name} gets up at 5. At 6 the early shift in the warehouse starts.', bn: '{name} ৫টায় ওঠে। ৬টায় গুদামে সকালের শিফট শুরু হয়।' },
      { who: BRANDT, de: 'Guten Morgen! Können Sie zuerst die Lieferung annehmen?', en: 'Good morning! Can you take in the delivery first?', bn: 'সুপ্রভাত! আপনি কি আগে ডেলিভারিটা গ্রহণ করতে পারবেন?' },
      { who: ME, de: 'Klar. Aber ich muss zuerst die Sicherheitsschuhe anziehen.', en: 'Sure. But first I have to put on my safety shoes.', bn: 'অবশ্যই। তবে আগে আমাকে সেফটি জুতা পরতে হবে।' },
      { who: BRANDT, de: 'Um 10 Uhr kommt der nächste Lkw an. Dann laden wir zusammen aus.', en: 'At 10 the next truck arrives. Then we unload together.', bn: '১০টায় পরের ট্রাক আসবে। তখন আমরা একসাথে মাল নামাব।' },
      { who: ME, de: 'Fertig! Alle Paletten stehen im Regal. Ich rufe Sie morgen an.', en: 'Done! All pallets are on the shelves. I will call you tomorrow.', bn: 'হয়ে গেছে! সব প্যালেট তাকে রাখা হয়েছে। আমি আপনাকে কাল ফোন করব।' },
    ],
    listen: { index: 1, wrong: ['Guten Morgen! Können Sie zuerst die Lieferung abholen?', 'Guten Morgen! Können Sie zuerst die Rechnung annehmen?'] },
    build: { prompt: { en: 'Build: "Can you take in the delivery?"', bn: 'সাজান: "আপনি কি ডেলিভারিটা গ্রহণ করতে পারবেন?"', de: 'Bauen Sie die Frage.' }, answer: ['Können', 'Sie', 'die', 'Lieferung', 'annehmen?'], extra: ['an'] },
    hear: ['Ich', 'muss', 'zuerst', 'die', 'Sicherheitsschuhe', 'anziehen.'],
    call: {
      title: callAgain,
      turns: [
        { who: BRANDT, de: 'Hallo! Nächste Woche haben wir viele Bestellungen. Können Sie in der Spätschicht arbeiten?', en: 'Hello! Next week we have lots of orders. Can you work the late shift?', bn: 'হ্যালো! আগামী সপ্তাহে আমাদের অনেক অর্ডার। আপনি কি বিকেলের শিফটে কাজ করতে পারবেন?' },
        { who: ME, you: true, de: 'Ja, ich fange am Montag um zwei Uhr an.', en: 'Yes, I will start on Monday at two.', bn: 'হ্যাঁ, আমি সোমবার দুইটায় শুরু করব।', extra: ['auf'] },
        { who: BRANDT, de: 'Super! Können Sie auch Ihren Staplerschein mitbringen?', en: 'Great! Can you also bring your forklift licence?', bn: 'দারুণ! আপনি কি আপনার ফর্কলিফট লাইসেন্সও আনতে পারবেন?' },
        canDo(),
        thanks(MONDAY),
      ],
    },
    speak: { who: BRANDT, de: 'Können Sie die Lieferung annehmen?', en: 'Can you take in the delivery?', bn: 'আপনি কি ডেলিভারিটা গ্রহণ করতে পারবেন?' },
  },
};

