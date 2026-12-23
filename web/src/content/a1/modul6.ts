import type { Episode, Lesson } from '../types';
import { fillDeep, ME, type Persona } from '../own/persona';
import { ANA, book, KLEIN, LENA, modulBook, s, t, WAGNER } from './kit';

const CARETAKER = 'Herr Brandt';
const DOCTOR = 'Frau Sommer';

/** Modul 6 (Menschen A1.2, Lektion 16–18): asking for help and appointments, plans and wishes, health. */
export function a1Modul6(p: Persona): Lesson {
  const e1: Episode = {
    id: 'a1-e16',
    title: 'Wir haben hier ein Problem.',
    art: 'home',
    summary: s('Die Heizung ist kaputt – und es ist Januar!', 'The heating is broken – and it’s January!', 'হিটার নষ্ট – আর এখন জানুয়ারি!'),
    book: book('1.2', 16, '25–28', 'asking for help, appointments and vor/nach/in/für', 'সাহায্য চাওয়া, অ্যাপয়েন্টমেন্ট ও vor/nach/in/für', 'Hilfe, Terminen und vor/nach/in/für'),
    steps: [
      {
        kind: 'scene',
        art: 'home',
        text: t(
          'January, minus five degrees outside. You wake up – and the flat is ice cold. The heating is not working. Frau Wagner says: "Call the caretaker, Herr Brandt. He fixes everything."',
          'জানুয়ারি, বাইরে মাইনাস পাঁচ ডিগ্রি। ঘুম ভেঙে দেখেন – ফ্ল্যাট বরফ-ঠান্ডা। হিটার কাজ করছে না। Frau Wagner বলেন: "তত্ত্বাবধায়ক Herr Brandt-কে ফোন করুন। তিনি সব ঠিক করেন।"',
          'Januar, minus fünf Grad. Die Heizung funktioniert nicht!',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: CARETAKER, de: 'Brandt, guten Morgen. Was kann ich für Sie tun?', en: 'Brandt, good morning. What can I do for you?', bn: 'Brandt বলছি, সুপ্রভাত। আপনার জন্য কী করতে পারি?' },
          { who: ME, de: 'Guten Morgen, hier ist {last} aus der Nummer zwölf. Wir haben hier ein Problem: Die Heizung funktioniert nicht.', en: 'Good morning, this is {last} from number twelve. We have a problem here: the heating isn’t working.', bn: 'সুপ্রভাত, আমি বারো নম্বর থেকে {last}। এখানে একটা সমস্যা: হিটার কাজ করছে না।' },
          { who: CARETAKER, de: 'Oh nein! Seit wann?', en: 'Oh no! Since when?', bn: 'হায় হায়! কবে থেকে?' },
          { who: ME, de: 'Seit gestern Abend. Es ist sehr kalt hier. Können Sie einen Techniker schicken?', en: 'Since last night. It’s very cold here. Can you send a technician?', bn: 'গতকাল রাত থেকে। এখানে খুব ঠান্ডা। আপনি কি একজন কারিগর পাঠাতে পারেন?' },
          { who: CARETAKER, de: 'Ich kümmere mich sofort darum. Der Techniker kommt in einer Stunde.', en: 'I’ll take care of it right away. The technician will come in an hour.', bn: 'আমি এখনই ব্যবস্থা করছি। এক ঘণ্টার মধ্যে কারিগর আসবেন।' },
          { who: ME, de: 'In einer Stunde? Oh, da habe ich einen Termin beim Bürgeramt.', en: 'In an hour? Oh, I have an appointment at the citizens’ office then.', bn: 'এক ঘণ্টায়? ওহ, তখন আমার নাগরিক অফিসে অ্যাপয়েন্টমেন্ট আছে।' },
          { who: CARETAKER, de: 'Kein Problem. Dann kommt er nach dem Mittagessen, um zwei Uhr.', en: 'No problem. Then he’ll come after lunch, at two o’clock.', bn: 'সমস্যা নেই। তাহলে তিনি দুপুরের খাবারের পরে, দুইটায় আসবেন।' },
          { who: ME, de: 'Super, vielen Dank!', en: 'Great, thank you very much!', bn: 'দারুণ, অনেক ধন্যবাদ!' },
        ],
      },
      { kind: 'listen', line: { who: CARETAKER, de: 'Der Techniker kommt in einer Stunde.', en: 'The technician will come in an hour.', bn: 'এক ঘণ্টার মধ্যে কারিগর আসবেন।' }, question: t('When does the technician come first?', 'কারিগর প্রথমে কখন আসবেন?', 'Wann kommt der Techniker?'), options: ['in einer Stunde', 'in einer Woche', 'vor einer Stunde'], answer: 0 },
      { kind: 'words', ids: ['heizung', 'hausmeister', 'techniker', 'sich-kuemmern', 'termin', 'verschieben', 'puenktlich'] },
      {
        kind: 'tip',
        title: t('Asking for help politely', 'ভদ্রভাবে সাহায্য চাওয়া', 'Höflich um Hilfe bitten'),
        text: t('Name the problem in one short sentence, then ask with "Können Sie …?". These phrases work at home, in a hotel or at work.', 'এক ছোট বাক্যে সমস্যা বলুন, তারপর "Können Sie …?" দিয়ে জিজ্ঞেস করুন। এই বাক্যগুলো বাসা, হোটেল বা কাজে – সব জায়গায় চলে।', 'Problem nennen, dann: Können Sie …?'),
        memorize: [
          { label: t('Problem', 'সমস্যা', 'Problem'), who: ME, ...s('Wir haben ein Problem.', 'We have a problem.', 'আমাদের একটা সমস্যা আছে।') },
          { label: t('Broken', 'নষ্ট', 'Kaputt'), who: ME, ...s('Die Heizung funktioniert nicht.', 'The heating isn’t working.', 'হিটার কাজ করছে না।') },
          { label: t('Ask', 'অনুরোধ', 'Bitte'), who: ME, ...s('Können Sie mir bitte helfen?', 'Can you help me, please?', 'আপনি কি দয়া করে আমাকে সাহায্য করতে পারেন?') },
        ],
      },
      {
        kind: 'rule',
        title: t('When? vor, nach, in + dative – for + accusative', 'কখন? vor, nach, in + Dativ – für + Akkusativ', 'vor, nach, in + Dativ – für + Akkusativ'),
        text: t(
          'vor = before, nach = after, in = in (from now): + dative: vor dem Essen, nach der Arbeit, in einer Stunde. für = for (how long?) + accusative: für eine Woche, für einen Tag.',
          'vor = আগে, nach = পরে, in = (এখন থেকে) পরে: + Dativ: vor dem Essen, nach der Arbeit, in einer Stunde। für = (কতক্ষণের জন্য?) + Akkusativ: für eine Woche, für einen Tag।',
          'Wann? vor/nach/in + Dativ. Wie lange? für + Akkusativ.',
        ),
        examples: [
          s('Nach dem Kurs gehe ich einkaufen.', 'After the course I go shopping.', 'কোর্সের পরে আমি কেনাকাটা করতে যাই।'),
          s('In zwei Wochen habe ich Urlaub.', 'In two weeks I’m on holiday.', 'দুই সপ্তাহ পরে আমার ছুটি।'),
          s('Ich fahre für eine Woche nach Berlin.', 'I’m going to Berlin for a week.', 'আমি এক সপ্তাহের জন্য বার্লিনে যাচ্ছি।'),
        ],
      },
      { kind: 'choice', question: 'Der Techniker kommt ___ einer Stunde.', options: ['in', 'für', 'vor'], answer: 0, why: t('From now on, later → in + dative.', 'এখন থেকে পরে → in + Dativ।', 'in einer Stunde.') },
      { kind: 'choice', question: '___ dem Essen wasche ich die Hände.', options: ['Vor', 'In', 'Für'], answer: 0, why: t('Before → vor.', 'আগে → vor।', 'vor = vorher.') },
      { kind: 'choice', question: 'Ana fährt ___ eine Woche nach Brasilien.', options: ['für', 'in', 'nach'], answer: 0, why: t('How long? → für + accusative.', 'কতক্ষণ? → für + Akkusativ।', 'Wie lange? → für.') },
      { kind: 'build', prompt: t('Build: "Can we postpone the appointment?"', 'সাজান: "আমরা কি অ্যাপয়েন্টমেন্টটা পিছিয়ে দিতে পারি?"', 'Bauen Sie die Frage.'), answer: ['Können', 'wir', 'den', 'Termin', 'verschieben?'], extra: ['der'] },
      {
        kind: 'roleplay',
        title: t('You postpone coffee with Lena', 'Lena-র সাথে কফির সময় পিছিয়ে দেন', 'Sie verschieben den Termin mit Lena'),
        turns: [
          { who: LENA, de: 'Hallo! Wir treffen uns heute um drei, oder?', en: 'Hi! We’re meeting today at three, right?', bn: 'হ্যালো! আজ তিনটায় দেখা হচ্ছে, তাই না?' },
          { who: ME, you: true, de: 'Tut mir leid, heute kann ich leider nicht.', en: 'Sorry, unfortunately I can’t today.', bn: 'দুঃখিত, আজ পারছি না।', extra: ['kannst'] },
          { who: LENA, de: 'Oh, was ist los?', en: 'Oh, what’s up?', bn: 'ওহ, কী হয়েছে?' },
          { who: ME, you: true, de: 'Um zwei Uhr kommt der Techniker.', en: 'The technician is coming at two.', bn: 'দুইটায় কারিগর আসবেন।', extra: ['am'] },
          { who: LENA, de: 'Kein Problem! Und morgen nach dem Kurs?', en: 'No problem! And tomorrow after the course?', bn: 'সমস্যা নেই! আর কাল কোর্সের পরে?' },
          { who: ME, you: true, de: 'Ja, morgen passt es mir gut.', en: 'Yes, tomorrow suits me well.', bn: 'হ্যাঁ, কাল আমার জন্য ভালো।', extra: ['mich'] },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Die Heizung funktioniert nicht.', en: 'The heating isn’t working.', bn: 'হিটার কাজ করছে না।' } },
      { kind: 'speak', line: { who: ME, de: 'Können Sie einen Techniker schicken?', en: 'Can you send a technician?', bn: 'আপনি কি একজন কারিগর পাঠাতে পারেন?' } },
    ],
  };

  const e2: Episode = {
    id: 'a1-e17',
    title: 'Was willst du werden?',
    art: 'classroom',
    summary: s('Im Kurs sprechen alle über ihre Pläne und Wünsche.', 'In class everyone talks about their plans and wishes.', 'ক্লাসে সবাই নিজেদের পরিকল্পনা আর ইচ্ছার কথা বলে।'),
    book: book('1.2', 17, '29–32', 'plans, wishes, wollen and mit/ohne', 'পরিকল্পনা, ইচ্ছা, wollen ও mit/ohne', 'Plänen, Wünschen, wollen und mit/ohne'),
    steps: [
      {
        kind: 'scene',
        art: 'classroom',
        text: t('Frau Klein draws a big tree on the board: a wish tree. "Everyone writes one wish on a card. What do you want to do in one year?"', 'Frau Klein বোর্ডে একটা বড় গাছ আঁকেন: ইচ্ছার গাছ। "সবাই একটা কার্ডে একটা ইচ্ছা লিখুন। এক বছরে আপনি কী করতে চান?"', 'Frau Klein malt einen Wunschbaum an die Tafel.'),
      },
      {
        kind: 'story',
        lines: [
          { who: KLEIN, de: 'Ana, was wollen Sie in einem Jahr machen?', en: 'Ana, what do you want to do in a year?', bn: 'Ana, এক বছরে আপনি কী করতে চান?' },
          { who: ANA, de: 'Ich will wieder als Ärztin arbeiten. Dafür muss ich die Prüfung machen.', en: 'I want to work as a doctor again. For that I have to take the exam.', bn: 'আমি আবার ডাক্তার হিসেবে কাজ করতে চাই। এজন্য আমাকে পরীক্ষা দিতে হবে।' },
          { who: KLEIN, de: 'Sehr gut! Und Sie, {formal}?', en: 'Very good! And you, {formal}?', bn: 'খুব ভালো! আর আপনি, {formal}?' },
          { who: ME, de: 'Ich will gut Deutsch sprechen und eine gute Arbeit finden.', en: 'I want to speak good German and find a good job.', bn: 'আমি ভালো জার্মান বলতে আর একটা ভালো কাজ খুঁজে পেতে চাই।' },
          { who: ME, de: 'Und ich will den Führerschein machen. Dann fahre ich mit dem Auto, nicht mehr mit dem Bus!', en: 'And I want to get my driving licence. Then I’ll go by car, not by bus any more!', bn: 'আর আমি ড্রাইভিং লাইসেন্স নিতে চাই। তখন বাসে নয়, গাড়িতে যাব!' },
          { who: ANA, de: 'Und ohne Wörterbuch telefonieren!', en: 'And make phone calls without a dictionary!', bn: 'আর অভিধান ছাড়া ফোনে কথা বলা!' },
          { who: KLEIN, de: 'Das sind tolle Pläne. Und mein Wunsch: Alle bestehen die Prüfung!', en: 'Those are great plans. And my wish: everyone passes the exam!', bn: 'দারুণ পরিকল্পনা। আর আমার ইচ্ছা: সবাই পরীক্ষায় পাস করুক!' },
        ],
      },
      { kind: 'listen', line: { who: ANA, de: 'Ich will wieder als Ärztin arbeiten.', en: 'I want to work as a doctor again.', bn: 'আমি আবার ডাক্তার হিসেবে কাজ করতে চাই।' }, options: ['Ich will wieder als Ärztin arbeiten.', 'Ich muss wieder als Ärztin arbeiten.', 'Ich will nicht als Ärztin arbeiten.'], answer: 0 },
      { kind: 'words', ids: ['wollen', 'plan', 'wunsch', 'pruefung', 'fuehrerschein'] },
      {
        kind: 'rule',
        title: t('wollen: I want to …', 'wollen: আমি … চাই', 'Modalverb wollen'),
        text: t('wollen works like können: ich will, du willst, er/sie will, wir wollen, ihr wollt, sie/Sie wollen. Careful: "ich will" (no -e!). The main verb goes to the end. "Ich will" is direct – for polite requests use "ich möchte".', 'wollen চলে können-এর মতো: ich will, du willst, er/sie will, wir wollen, ihr wollt, sie/Sie wollen। লক্ষ করুন: "ich will" (-e নেই!)। মূল verb শেষে যায়। "Ich will" সরাসরি – ভদ্র অনুরোধে "ich möchte" বলুন।', 'ich will, du willst, er will … Infinitiv am Ende.'),
        examples: [s('Ich will den Führerschein machen.', 'I want to get my driving licence.', 'আমি ড্রাইভিং লাইসেন্স নিতে চাই।'), s('Was willst du werden?', 'What do you want to become?', 'তুমি কী হতে চাও?')],
      },
      { kind: 'choice', question: 'Ana ___ als Ärztin arbeiten.', options: ['will', 'willt', 'wollt'], answer: 0, why: t('er/sie → will.', 'er/sie → will।', 'sie will.') },
      { kind: 'choice', question: 'Was ___ ihr am Wochenende machen?', options: ['wollt', 'will', 'willst'], answer: 0, why: t('ihr → wollt.', 'ihr → wollt।', 'ihr wollt.') },
      {
        kind: 'rule',
        title: t('mit + dative, ohne + accusative', 'mit + Dativ, ohne + Akkusativ', 'mit + Dativ, ohne + Akkusativ'),
        text: t('mit (with) takes the dative: mit dem Bus, mit der Familie, mit meinem Freund. ohne (without) takes the accusative: ohne den Hund, ohne mein Handy, ohne einen Plan.', 'mit (সাথে) Dativ নেয়: mit dem Bus, mit der Familie, mit meinem Freund। ohne (ছাড়া) Akkusativ নেয়: ohne den Hund, ohne mein Handy, ohne einen Plan।', 'mit + Dativ, ohne + Akkusativ.'),
        examples: [s('Ich fahre mit dem Fahrrad.', 'I go by bike.', 'আমি সাইকেলে যাই।'), s('Ich gehe nie ohne mein Handy aus dem Haus.', 'I never leave the house without my phone.', 'আমি কখনো ফোন ছাড়া বাসা থেকে বের হই না।')],
      },
      { kind: 'words', ids: ['mit', 'ohne'] },
      { kind: 'choice', question: 'Ich lerne ___ meiner Freundin.', options: ['mit', 'ohne', 'für'], answer: 0, why: t('With someone → mit + dative (meiner).', 'কারো সাথে → mit + Dativ (meiner)।', 'mit + Dativ.') },
      { kind: 'choice', question: 'Ich trinke Kaffee ohne ___ Zucker.', options: ['–', 'dem', 'einem'], answer: 0, why: t('Zucker has no article here (an amount): ohne Zucker.', 'এখানে Zucker-এর article নেই (পরিমাণ): ohne Zucker।', 'ohne Zucker.') },
      { kind: 'build', prompt: t('Build: "I want to find a good job."', 'সাজান: "আমি একটা ভালো কাজ খুঁজে পেতে চাই।"', 'Bauen Sie den Satz.'), answer: ['Ich', 'will', 'eine', 'gute', 'Arbeit', 'finden.'], extra: ['finde'] },
      {
        kind: 'roleplay',
        title: t('Your wishes', 'আপনার ইচ্ছা', 'Ihre Wünsche'),
        turns: [
          { who: ANA, de: 'Was willst du in einem Jahr machen?', en: 'What do you want to do in a year?', bn: 'এক বছরে তুমি কী করতে চাও?' },
          { who: ME, you: true, de: 'Ich will die B1-Prüfung machen.', en: 'I want to take the B1 exam.', bn: 'আমি B1 পরীক্ষা দিতে চাই।', extra: ['willst'] },
          { who: ANA, de: 'Toll! Und was willst du auf keinen Fall?', en: 'Great! And what do you definitely not want?', bn: 'দারুণ! আর কী তুমি কিছুতেই চাও না?' },
          { who: ME, you: true, de: 'Ich will nicht ohne Arbeit sein.', en: 'I don’t want to be without work.', bn: 'আমি কাজ ছাড়া থাকতে চাই না।', extra: ['mit'] },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Ich will den Führerschein machen.', en: 'I want to get my driving licence.', bn: 'আমি ড্রাইভিং লাইসেন্স নিতে চাই।' } },
      { kind: 'speak', line: { who: ME, de: 'Ich will gut Deutsch sprechen.', en: 'I want to speak German well.', bn: 'আমি ভালো জার্মান বলতে চাই।' } },
      {
        kind: 'write',
        task: t('Write your card for the wish tree: three things you want to do.', 'ইচ্ছার গাছের জন্য কার্ড লিখুন: তিনটি জিনিস যা আপনি করতে চান।', 'Schreiben Sie drei Wünsche.'),
        model: 'In einem Jahr will ich gut Deutsch sprechen. Ich will eine Arbeit finden. Und ich will mit meiner Familie Urlaub machen.',
        checklist: [t('will + infinitive at the end.', 'will + মূল রূপ শেষে।', 'will … Infinitiv.')],
      },
    ],
  };

  const e3: Episode = {
    id: 'a1-e18',
    title: 'Was fehlt Ihnen?',
    art: 'clinic',
    summary: s('{name} ist krank und geht zur Ärztin.', '{name} is ill and goes to the doctor.', '{name} অসুস্থ আর ডাক্তারের কাছে যায়।'),
    book: book('1.2', 18, '33–36', 'health, parts of the body, the imperative (Sie) and sollen', 'স্বাস্থ্য, শরীরের অংশ, Imperativ (Sie) ও sollen', 'Gesundheit, Körperteilen, Imperativ und sollen'),
    steps: [
      {
        kind: 'scene',
        art: 'clinic',
        text: t(
          'After the cold days your head hurts and you are coughing. Frau Wagner brings you tea and says: "Go to the doctor – and call the course to say you are ill!" In Germany you first go to a family doctor (Hausarzt) and show your health insurance card.',
          'ঠান্ডা দিনগুলোর পর আপনার মাথাব্যথা আর কাশি। Frau Wagner চা এনে বলেন: "ডাক্তারের কাছে যান – আর কোর্সে ফোন করে বলুন আপনি অসুস্থ!" জার্মানিতে প্রথমে পারিবারিক ডাক্তারের (Hausarzt) কাছে যেতে হয় আর স্বাস্থ্যবীমা কার্ড দেখাতে হয়।',
          'Sie sind krank. Zuerst geht man zum Hausarzt – mit der Versichertenkarte.',
        ),
      },
      {
        kind: 'story',
        lines: [
          { who: DOCTOR, de: 'Guten Tag, {formal}. Was fehlt Ihnen?', en: 'Hello, {formal}. What’s the matter?', bn: 'শুভ দিন, {formal}। আপনার কী সমস্যা?' },
          { who: ME, de: 'Mein Kopf tut weh, und ich habe Husten.', en: 'My head hurts, and I have a cough.', bn: 'আমার মাথাব্যথা, আর কাশি হচ্ছে।' },
          { who: DOCTOR, de: 'Seit wann haben Sie die Schmerzen?', en: 'Since when have you had the pain?', bn: 'কবে থেকে ব্যথা?' },
          { who: ME, de: 'Seit drei Tagen. Und heute Nacht hatte ich Fieber.', en: 'For three days. And last night I had a fever.', bn: 'তিন দিন ধরে। আর কাল রাতে জ্বর ছিল।' },
          { who: DOCTOR, de: 'Machen Sie bitte den Mund auf. Sagen Sie „Aaah".', en: 'Please open your mouth. Say “Aaah”.', bn: 'দয়া করে মুখ খুলুন। বলুন "আআআ"।' },
          { who: DOCTOR, de: 'Sie haben eine Erkältung. Bleiben Sie zwei Tage im Bett und trinken Sie viel Tee.', en: 'You have a cold. Stay in bed for two days and drink a lot of tea.', bn: 'আপনার সর্দি-জ্বর হয়েছে। দুই দিন বিছানায় থাকুন আর অনেক চা খান।' },
          { who: ME, de: 'Muss ich Tabletten nehmen?', en: 'Do I have to take tablets?', bn: 'আমাকে কি ট্যাবলেট খেতে হবে?' },
          { who: DOCTOR, de: 'Hier ist ein Rezept. Die Tabletten bekommen Sie in der Apotheke. Gute Besserung!', en: 'Here is a prescription. You get the tablets at the pharmacy. Get well soon!', bn: 'এই যে প্রেসক্রিপশন। ট্যাবলেট ফার্মেসিতে পাবেন। তাড়াতাড়ি সুস্থ হয়ে উঠুন!' },
        ],
      },
      { kind: 'listen', line: { who: DOCTOR, de: 'Bleiben Sie zwei Tage im Bett.', en: 'Stay in bed for two days.', bn: 'দুই দিন বিছানায় থাকুন।' }, question: t('What should {first} do?', '{first}-এর কী করা উচিত?', 'Was soll {first} machen?'), options: ['zwei Tage im Bett bleiben', 'zwei Tage arbeiten', 'zwei Wochen Urlaub machen'], answer: 0 },
      { kind: 'words', ids: ['arzt', 'krank', 'kopf', 'hals', 'bauch', 'ruecken', 'fieber', 'husten', 'wehtun', 'apotheke'] },
      {
        kind: 'rule',
        title: t('What hurts? weh tun and Schmerzen', 'কী ব্যথা? weh tun ও Schmerzen', 'weh tun und Schmerzen'),
        text: t('Two ways: Mein Kopf tut weh (one thing) / Meine Füße tun weh (plural). Or: Ich habe Kopfschmerzen, Bauchschmerzen, Halsschmerzen, Rückenschmerzen.', 'দুইভাবে বলা যায়: Mein Kopf tut weh (একটি) / Meine Füße tun weh (বহুবচন)। অথবা: Ich habe Kopfschmerzen, Bauchschmerzen, Halsschmerzen, Rückenschmerzen।', 'Mein Kopf tut weh. = Ich habe Kopfschmerzen.'),
        examples: [s('Mein Bauch tut weh.', 'My stomach hurts.', 'আমার পেট ব্যথা করছে।'), s('Ich habe Halsschmerzen.', 'I have a sore throat.', 'আমার গলাব্যথা।')],
      },
      {
        kind: 'match',
        prompt: t('Which pain?', 'কোন ব্যথা?', 'Welche Schmerzen?'),
        pairs: [
          ['Der Kopf tut weh.', 'Kopfschmerzen'],
          ['Der Bauch tut weh.', 'Bauchschmerzen'],
          ['Der Hals tut weh.', 'Halsschmerzen'],
          ['Der Rücken tut weh.', 'Rückenschmerzen'],
        ],
      },
      {
        kind: 'rule',
        title: t('Instructions: the imperative with Sie', 'নির্দেশ: Sie-সহ Imperativ', 'Imperativ mit Sie'),
        text: t('To tell someone (politely) what to do: verb first, then Sie: Trinken Sie viel! Bleiben Sie im Bett! With "bitte" and "doch" it sounds friendlier: Nehmen Sie doch einen Tee!', 'কাউকে (ভদ্রভাবে) কী করতে হবে বলতে: আগে verb, তারপর Sie: Trinken Sie viel! Bleiben Sie im Bett! "bitte" আর "doch" দিলে আরও বন্ধুত্বপূর্ণ শোনায়: Nehmen Sie doch einen Tee!', 'Verb + Sie: Trinken Sie viel!'),
        examples: [s('Gehen Sie zum Arzt!', 'Go to the doctor!', 'ডাক্তারের কাছে যান!'), s('Machen Sie bitte den Mund auf.', 'Please open your mouth.', 'দয়া করে মুখ খুলুন।')],
      },
      { kind: 'build', prompt: t('Build: "Drink a lot of tea!" (Sie)', 'সাজান: "অনেক চা খান!" (Sie)', 'Bauen Sie den Ratschlag.'), answer: ['Trinken', 'Sie', 'viel', 'Tee!'], extra: ['Trinkst'] },
      {
        kind: 'rule',
        title: t('sollen: someone else says so', 'sollen: অন্য কেউ বলেছে', 'Modalverb sollen'),
        text: t('sollen = should, because another person said so: Die Ärztin sagt, ich soll im Bett bleiben. Forms: ich soll, du sollst, er/sie soll, wir sollen, ihr sollt, sie/Sie sollen.', 'sollen = উচিত, কারণ অন্য কেউ বলেছে: Die Ärztin sagt, ich soll im Bett bleiben। রূপ: ich soll, du sollst, er/sie soll, wir sollen, ihr sollt, sie/Sie sollen।', 'Die Ärztin sagt: „Bleiben Sie im Bett!" → Ich soll im Bett bleiben.'),
        examples: [s('Ich soll viel Tee trinken.', 'I’m supposed to drink a lot of tea.', 'আমার অনেক চা খাওয়া উচিত।'), s('Was soll ich machen?', 'What should I do?', 'আমার কী করা উচিত?')],
      },
      { kind: 'words', ids: ['sollen'] },
      { kind: 'choice', question: 'Die Ärztin sagt: „Nehmen Sie die Tabletten!" → Ich ___ die Tabletten nehmen.', options: ['soll', 'sollst', 'will'], answer: 0, why: t('Someone else’s instruction → sollen: ich soll.', 'অন্যের নির্দেশ → sollen: ich soll।', 'ich soll.') },
      {
        kind: 'roleplay',
        title: t('You call the course', 'আপনি কোর্সে ফোন করেন', 'Sie melden sich krank'),
        turns: [
          { who: KLEIN, de: 'Klein, guten Morgen.', en: 'Klein, good morning.', bn: 'Klein বলছি, সুপ্রভাত।' },
          { who: ME, you: true, de: 'Guten Morgen, hier ist {first}. Ich bin krank.', en: 'Good morning, this is {first}. I’m ill.', bn: 'সুপ্রভাত, আমি {first}। আমি অসুস্থ।', extra: ['habe'] },
          { who: KLEIN, de: 'Oh, das tut mir leid. Was haben Sie denn?', en: 'Oh, I’m sorry. What’s wrong?', bn: 'ওহ, দুঃখিত। কী হয়েছে?' },
          { who: ME, you: true, de: 'Ich habe Fieber und Husten.', en: 'I have a fever and a cough.', bn: 'আমার জ্বর আর কাশি।', extra: ['bin'] },
          { who: KLEIN, de: 'Bleiben Sie zu Hause. Gute Besserung!', en: 'Stay at home. Get well soon!', bn: 'বাসায় থাকুন। তাড়াতাড়ি সুস্থ হয়ে উঠুন!' },
          { who: ME, you: true, de: 'Danke. Die Ärztin sagt, ich soll zwei Tage im Bett bleiben.', en: 'Thanks. The doctor says I should stay in bed for two days.', bn: 'ধন্যবাদ। ডাক্তার বলেছেন আমার দুই দিন বিছানায় থাকা উচিত।', extra: ['will'] },
        ],
      },
      { kind: 'dictate', line: { who: ME, de: 'Mein Kopf tut weh.', en: 'My head hurts.', bn: 'আমার মাথাব্যথা।' } },
      { kind: 'speak', line: { who: ME, de: 'Ich habe seit drei Tagen Husten.', en: 'I’ve had a cough for three days.', bn: 'তিন দিন ধরে আমার কাশি।' } },
    ],
  };

  const test: Episode = {
    id: 'a1-m6-test',
    title: 'Test: Modul 6',
    art: 'home',
    summary: s('Was können Sie schon? Hilfe holen, Pläne, beim Arzt.', 'What can you do now? Getting help, plans, at the doctor’s.', 'আপনি এখন কী পারেন? সাহায্য চাওয়া, পরিকল্পনা, ডাক্তারের কাছে।'),
    book: modulBook('1.2', '37–40'),
    steps: [
      { kind: 'listen', line: { who: WAGNER, de: 'Nehmen Sie doch einen Kamillentee. Das hilft!', en: 'Why don’t you have a camomile tea. That helps!', bn: 'একটা ক্যামোমাইল চা খান না। এতে কাজ হয়!' }, question: t('What does Frau Wagner recommend?', 'Frau Wagner কী পরামর্শ দেন?', 'Was empfiehlt Frau Wagner?'), options: ['Tee', 'Tabletten', 'Sport'], answer: 0 },
      { kind: 'choice', question: 'Ich gehe ___ dem Kurs einkaufen.', options: ['nach', 'für', 'in'], answer: 0, why: t('After → nach + dative.', 'পরে → nach + Dativ।', 'nach + Dativ.') },
      { kind: 'choice', question: 'Lena ___ in Berlin studieren.', options: ['will', 'willst', 'wollen'], answer: 0, why: t('sie → will.', 'sie → will।', 'sie will.') },
      { kind: 'choice', question: '___ Sie bitte im Bett!', options: ['Bleiben', 'Bleibt', 'Bleibst'], answer: 0, why: t('Imperative with Sie: Bleiben Sie!', 'Sie-সহ Imperativ: Bleiben Sie!', 'Bleiben Sie!') },
      { kind: 'match', prompt: t('Body', 'শরীর', 'Körper'), pairs: [['der Kopf', 'head'], ['der Bauch', 'stomach'], ['der Rücken', 'back'], ['der Hals', 'throat']] },
      { kind: 'build', listen: { who: DOCTOR }, answer: ['Sie', 'sollen', 'viel', 'trinken.'], extra: ['soll'] },
      { kind: 'dictate', line: { who: CARETAKER, de: 'Ich kümmere mich sofort darum.', en: 'I’ll take care of it right away.', bn: 'আমি এখনই ব্যবস্থা করছি।' } },
      {
        kind: 'write',
        task: t('Write to Frau Klein: you are ill and cannot come to class. What did the doctor say?', 'Frau Klein-কে লিখুন: আপনি অসুস্থ, ক্লাসে আসতে পারবেন না। ডাক্তার কী বলেছেন?', 'Schreiben Sie Frau Klein: Sie sind krank.'),
        model: 'Liebe Frau Klein, leider bin ich krank. Ich habe Fieber und Kopfschmerzen. Die Ärztin sagt, ich soll zwei Tage im Bett bleiben. Am Donnerstag komme ich wieder. Viele Grüße, {first} {last}',
        checklist: [t('sollen in position 2, infinitive at the end.', 'sollen দ্বিতীয় স্থানে, মূল রূপ শেষে।', 'soll … Infinitiv.'), t('Polite greeting: Liebe Frau Klein.', 'ভদ্র সম্বোধন: Liebe Frau Klein।', 'Anrede.')],
      },
    ],
  };

  return fillDeep(
    {
      number: 6,
      title: 'Termine, Pläne, Gesundheit',
      summary: s('Die Heizung ist kaputt, der Wunschbaum im Kurs und ein Besuch bei der Ärztin.', 'Broken heating, the wish tree in class and a visit to the doctor.', 'নষ্ট হিটার, ক্লাসে ইচ্ছার গাছ আর ডাক্তারের কাছে যাওয়া।'),
      episodes: [e1, e2, e3, test],
    },
    p,
  );
}
