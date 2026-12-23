import type { Sentence, Text3 } from '../types';

export type TrialId = 'it' | 'kita' | 'pflege' | 'elektro' | 'buero' | 'koch' | 'lager';

/**
 * Everything about one profession that the learner's own story needs.
 * German noun forms: masculine, feminine, and a neutral form for people who
 * prefer no form of address (with its own grammatical gender).
 */
export interface Pack {
  id: string;
  icon: string;
  label: Text3;
  noun: { m: string; f: string; d: string; dArt: 'm' | 'f' | 'n' };
  /** English with a/an. */
  enA: string;
  bn: string;
  /** Experience used when the learner skips the question. */
  defaultYears: number;
  /** Where this kind of work happens: "in der Pflege". */
  field: Sentence;
  /** Two word ids (see words.ts). */
  words: [string, string];
  /** Second sentence after "Ja." when Lena asks about experience. */
  expLine: Sentence;
  /** Lena's answer after hearing the profession. */
  hook: Sentence;
  /** The learner's goal, to learn by heart. */
  goal: Sentence;
  /** Title of the role play at a stand of the job fair. */
  stand: Text3;
  /** Frau Weber: who is looking for people like you. */
  need: Sentence;
  standTitle: Text3;
  standIntro: Sentence;
  size: Sentence;
  teamQ: Sentence;
  /** Subject for "… sucht eine Köchin": "Die Klinik". */
  employer: Sentence;
  /** "kocht Essen." for the matching game. */
  activity: string;
  /** "weil ich gern Menschen helfe" (no full stop). */
  likes: Sentence;
  trial: TrialId;
}

const IT_STAND: Text3 = { en: 'At the stand of an IT company', bn: 'একটি IT কোম্পানির স্টলে', de: 'Am Stand einer IT-Firma' };
const CLINIC_INTRO: Sentence = {
  de: 'Das ist der Stand der Klinik. Fragen Sie ruhig!',
  en: "This is the clinic's stand. Go ahead and ask!",
  bn: 'এটা ক্লিনিকের স্টল। নিঃসংকোচে প্রশ্ন করুন!',
};
const CLINIC_TITLE: Text3 = { en: 'Questions at the clinic stand', bn: 'ক্লিনিকের স্টলে প্রশ্ন', de: 'Fragen am Stand der Klinik' };
const CITY_INTRO: Sentence = {
  de: 'Das ist der Stand der Stadtverwaltung. Fragen Sie ruhig!',
  en: "This is the city administration's stand. Go ahead and ask!",
  bn: 'এটা সিটি প্রশাসনের স্টল। নিঃসংকোচে প্রশ্ন করুন!',
};
const CITY_TITLE: Text3 = { en: 'Questions at the city stand', bn: 'সিটি প্রশাসনের স্টলে প্রশ্ন', de: 'Fragen am Stand der Stadt' };
const IT_TEAM: Sentence = { de: 'Wie viele Mitarbeiter hat die IT?', en: 'How many employees does IT have?', bn: 'IT বিভাগে কতজন কর্মী আছে?' };
const CLINIC: Sentence = { de: 'Die Klinik', en: 'The clinic', bn: 'ক্লিনিকটি' };

export const PACKS: Pack[] = [
  {
    id: 'it-admin',
    icon: '🖥️',
    label: { en: 'IT / system administration', bn: 'IT / সিস্টেম অ্যাডমিনিস্ট্রেশন', de: 'IT-Systemadministration' },
    noun: { m: 'Systemadministrator', f: 'Systemadministratorin', d: 'IT-Fachkraft', dArt: 'f' },
    enA: 'a system administrator',
    bn: 'সিস্টেম অ্যাডমিনিস্ট্রেটর',
    defaultYears: 3,
    field: { de: 'in der IT', en: 'in IT', bn: 'IT খাতে' },
    words: ['systemadministrator', 'server'],
    expLine: {
      de: 'Und zu Hause habe ich ein eigenes Testlabor mit Windows Server.',
      en: 'And at home I have my own test lab with Windows Server.',
      bn: 'আর বাসায় Windows Server দিয়ে আমার নিজের একটি টেস্ট ল্যাব আছে।',
    },
    hook: {
      de: 'Ich bin Erzieherin in einer Kita. Unsere Computer machen oft Probleme!',
      en: 'I am a childcare worker at a daycare. Our computers often cause problems!',
      bn: 'আমি একটি ডে-কেয়ারে শিশু-শিক্ষিকা। আমাদের কম্পিউটারগুলো প্রায়ই ঝামেলা করে!',
    },
    goal: {
      de: 'Jetzt möchte ich in der Systemadministration oder im IT-Support arbeiten.',
      en: 'Now I would like to work in system administration or IT support.',
      bn: 'এখন আমি সিস্টেম অ্যাডমিনিস্ট্রেশন বা IT সাপোর্টে কাজ করতে চাই।',
    },
    stand: IT_STAND,
    need: {
      de: 'Nicht alle. Aber alle brauchen Hilfe: Computer einrichten, Passwörter ändern, Daten sichern.',
      en: 'Not all. But all of them need help: setting up computers, changing passwords, backing up data.',
      bn: 'সবার না। তবে সবারই সাহায্য লাগে: কম্পিউটার সেট আপ, পাসওয়ার্ড বদলানো, ডেটা ব্যাকআপ।',
    },
    standTitle: CLINIC_TITLE,
    standIntro: CLINIC_INTRO,
    size: { de: 'Ja, ab September. Wir haben zweihundert Computer.', en: 'Yes, from September. We have two hundred computers.', bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। আমাদের দুইশ কম্পিউটার আছে।' },
    teamQ: IT_TEAM,
    employer: CLINIC,
    activity: 'verwaltet Server.',
    likes: { de: 'weil mir Server und Netzwerke Spaß machen', en: 'because I enjoy servers and networks', bn: 'কারণ সার্ভার আর নেটওয়ার্ক নিয়ে কাজ করতে আমার ভালো লাগে' },
    trial: 'it',
  },
  {
    id: 'software',
    icon: '👩‍💻',
    label: { en: 'Software development', bn: 'সফটওয়্যার ডেভেলপমেন্ট', de: 'Softwareentwicklung' },
    noun: { m: 'Softwareentwickler', f: 'Softwareentwicklerin', d: 'Fachkraft für Softwareentwicklung', dArt: 'f' },
    enA: 'a software developer',
    bn: 'সফটওয়্যার ডেভেলপার',
    defaultYears: 4,
    field: { de: 'in der Softwareentwicklung', en: 'in software development', bn: 'সফটওয়্যার ডেভেলপমেন্টে' },
    words: ['softwareentwickler', 'programmieren'],
    expLine: {
      de: 'Ich habe Webanwendungen mit JavaScript und Python entwickelt.',
      en: 'I have built web applications with JavaScript and Python.',
      bn: 'আমি JavaScript আর Python দিয়ে ওয়েব অ্যাপ্লিকেশন বানিয়েছি।',
    },
    hook: {
      de: 'Ich bin Erzieherin in einer Kita. Wir brauchen dringend eine einfache App für die Eltern!',
      en: 'I am a childcare worker at a daycare. We urgently need a simple app for the parents!',
      bn: 'আমি একটি ডে-কেয়ারে শিশু-শিক্ষিকা। মা-বাবাদের জন্য আমাদের জরুরি ভিত্তিতে একটা সহজ অ্যাপ দরকার!',
    },
    goal: {
      de: 'Jetzt möchte ich in einem agilen Team Software entwickeln, am liebsten im Backend.',
      en: 'Now I would like to develop software in an agile team, ideally in the backend.',
      bn: 'এখন আমি একটি agile টিমে সফটওয়্যার বানাতে চাই, সবচেয়ে ভালো হয় backend-এ।',
    },
    stand: IT_STAND,
    need: {
      de: 'Nicht alle. Aber viele wollen digitaler werden: eine App, ein Online-Portal, ein besseres Programm.',
      en: 'Not all. But many want to go more digital: an app, an online portal, a better program.',
      bn: 'সবাই না। তবে অনেকেই আরও ডিজিটাল হতে চায়: একটা অ্যাপ, একটা অনলাইন পোর্টাল, একটা ভালো প্রোগ্রাম।',
    },
    standTitle: CITY_TITLE,
    standIntro: CITY_INTRO,
    size: { de: 'Ja, ab September. Wir bauen ein neues Online-Portal.', en: 'Yes, from September. We are building a new online portal.', bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। আমরা একটি নতুন অনলাইন পোর্টাল বানাচ্ছি।' },
    teamQ: { de: 'Wie viele Leute arbeiten im Entwicklerteam?', en: 'How many people work in the development team?', bn: 'ডেভেলপার টিমে কতজন কাজ করেন?' },
    employer: { de: 'Die Stadtverwaltung', en: 'The city administration', bn: 'সিটি প্রশাসন' },
    activity: 'programmiert Software.',
    likes: { de: 'weil ich gern Probleme mit Code löse', en: 'because I like solving problems with code', bn: 'কারণ কোড দিয়ে সমস্যার সমাধান করতে আমার ভালো লাগে' },
    trial: 'it',
  },
  {
    id: 'network',
    icon: '🌐',
    label: { en: 'Network engineering', bn: 'নেটওয়ার্ক ইঞ্জিনিয়ারিং', de: 'Netzwerktechnik' },
    noun: { m: 'Netzwerktechniker', f: 'Netzwerktechnikerin', d: 'Fachkraft für Netzwerktechnik', dArt: 'f' },
    enA: 'a network engineer',
    bn: 'নেটওয়ার্ক ইঞ্জিনিয়ার',
    defaultYears: 3,
    field: { de: 'im Netzwerkbereich', en: 'in networking', bn: 'নেটওয়ার্কিং খাতে' },
    words: ['netzwerktechniker', 'konfigurieren'],
    expLine: {
      de: 'Ich habe Router, Switches und Firewalls konfiguriert.',
      en: 'I have configured routers, switches and firewalls.',
      bn: 'আমি রাউটার, সুইচ আর ফায়ারওয়াল কনফিগার করেছি।',
    },
    hook: {
      de: 'Ich bin Erzieherin in einer Kita. Unser WLAN funktioniert fast nie!',
      en: 'I am a childcare worker at a daycare. Our Wi-Fi hardly ever works!',
      bn: 'আমি একটি ডে-কেয়ারে শিশু-শিক্ষিকা। আমাদের WLAN প্রায় কখনোই কাজ করে না!',
    },
    goal: {
      de: 'Jetzt möchte ich Netzwerke planen und betreuen, am liebsten in einem großen Unternehmen.',
      en: 'Now I would like to plan and look after networks, ideally in a large company.',
      bn: 'এখন আমি নেটওয়ার্ক পরিকল্পনা ও দেখাশোনা করতে চাই, সবচেয়ে ভালো হয় একটি বড় কোম্পানিতে।',
    },
    stand: IT_STAND,
    need: {
      de: 'Nicht alle. Aber alle brauchen ein sicheres Netzwerk: WLAN, Firewall und VPN.',
      en: 'Not all. But all of them need a secure network: Wi-Fi, firewall and VPN.',
      bn: 'সবার না। তবে সবারই নিরাপদ নেটওয়ার্ক দরকার: WLAN, ফায়ারওয়াল আর VPN।',
    },
    standTitle: CLINIC_TITLE,
    standIntro: CLINIC_INTRO,
    size: { de: 'Ja, ab September. Wir haben drei Standorte und zweihundert Geräte.', en: 'Yes, from September. We have three sites and two hundred devices.', bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। আমাদের তিনটি শাখা আর দুইশ ডিভাইস আছে।' },
    teamQ: IT_TEAM,
    employer: CLINIC,
    activity: 'konfiguriert Netzwerke.',
    likes: { de: 'weil mich Netzwerktechnik fasziniert', en: 'because network technology fascinates me', bn: 'কারণ নেটওয়ার্ক প্রযুক্তি আমাকে মুগ্ধ করে' },
    trial: 'it',
  },
  {
    id: 'erzieher',
    icon: '🧸',
    label: { en: 'Childcare (Erzieher/in)', bn: 'শিশু-শিক্ষা (Erzieher/in)', de: 'Erzieher/in' },
    noun: { m: 'Erzieher', f: 'Erzieherin', d: 'pädagogische Fachkraft', dArt: 'f' },
    enA: 'a childcare worker',
    bn: 'শিশু-শিক্ষক',
    defaultYears: 3,
    field: { de: 'in einer Kita', en: 'at a daycare', bn: 'একটি ডে-কেয়ারে' },
    words: ['erzieherin', 'kita'],
    expLine: {
      de: 'Ich habe in einer Kita mit Kindern von drei bis sechs Jahren gearbeitet.',
      en: 'I have worked at a daycare with children aged three to six.',
      bn: 'আমি একটি ডে-কেয়ারে তিন থেকে ছয় বছরের শিশুদের সাথে কাজ করেছি।',
    },
    hook: {
      de: 'Ich bin auch Erzieherin! Unsere Kita sucht gerade Verstärkung.',
      en: 'I am a childcare worker too! Our daycare is looking for more staff right now.',
      bn: 'আমিও শিশু-শিক্ষিকা! আমাদের ডে-কেয়ার এখন নতুন লোক খুঁজছে।',
    },
    goal: {
      de: 'Jetzt möchte ich in einer Kita arbeiten, am liebsten mit Kindern im Vorschulalter.',
      en: 'Now I would like to work at a daycare, ideally with pre-school children.',
      bn: 'এখন আমি একটি ডে-কেয়ারে কাজ করতে চাই, সবচেয়ে ভালো হয় স্কুলে যাওয়ার আগের বয়সী শিশুদের সাথে।',
    },
    stand: { en: 'At the stand of a daycare provider', bn: 'একটি ডে-কেয়ার প্রতিষ্ঠানের স্টলে', de: 'Am Stand eines Kita-Trägers' },
    need: {
      de: 'Nicht alle. Aber die Stadt hat viele Kitas, und dort fehlt überall Personal.',
      en: 'Not all. But the city has many daycares, and they are short of staff everywhere.',
      bn: 'সবাই না। তবে শহরে অনেক ডে-কেয়ার আছে, আর সবখানেই লোকের অভাব।',
    },
    standTitle: CITY_TITLE,
    standIntro: {
      de: 'Das ist der Stand der Stadt. Sie hat zwanzig Kitas. Fragen Sie ruhig!',
      en: "This is the city's stand. It runs twenty daycares. Go ahead and ask!",
      bn: 'এটা সিটির স্টল। তাদের বিশটি ডে-কেয়ার আছে। নিঃসংকোচে প্রশ্ন করুন!',
    },
    size: { de: 'Ja, ab September. Die neue Kita hat vier Gruppen.', en: 'Yes, from September. The new daycare has four groups.', bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। নতুন ডে-কেয়ারে চারটি দল আছে।' },
    teamQ: { de: 'Wie viele Erzieherinnen und Erzieher arbeiten dort?', en: 'How many childcare workers work there?', bn: 'সেখানে কতজন শিশু-শিক্ষক কাজ করেন?' },
    employer: { de: 'Die Kita', en: 'The daycare', bn: 'ডে-কেয়ারটি' },
    activity: 'betreut Kinder.',
    likes: { de: 'weil ich gern mit Kindern arbeite', en: 'because I like working with children', bn: 'কারণ শিশুদের সাথে কাজ করতে আমার ভালো লাগে' },
    trial: 'kita',
  },
  {
    id: 'pflege',
    icon: '🩺',
    label: { en: 'Nursing and care', bn: 'নার্সিং ও সেবা', de: 'Pflege' },
    noun: { m: 'Pflegefachmann', f: 'Pflegefachfrau', d: 'Pflegefachkraft', dArt: 'f' },
    enA: 'a nurse',
    bn: 'নার্স',
    defaultYears: 3,
    field: { de: 'in der Pflege', en: 'in nursing', bn: 'নার্সিং খাতে' },
    words: ['pflegefachkraft', 'station'],
    expLine: {
      de: 'Ich habe auf einer Station im Krankenhaus gearbeitet.',
      en: 'I have worked on a ward in a hospital.',
      bn: 'আমি একটি হাসপাতালের ওয়ার্ডে কাজ করেছি।',
    },
    hook: {
      de: 'Ich bin Erzieherin. Meine Mutter arbeitet auch in der Pflege, im Klinikum Nord.',
      en: 'I am a childcare worker. My mother also works in nursing, at the Klinikum Nord.',
      bn: 'আমি শিশু-শিক্ষিকা। আমার মা-ও নার্সিংয়ে কাজ করেন, Klinikum Nord-এ।',
    },
    goal: {
      de: 'Jetzt möchte ich in einem Krankenhaus oder in einem Pflegeheim arbeiten.',
      en: 'Now I would like to work in a hospital or a care home.',
      bn: 'এখন আমি একটি হাসপাতাল বা বৃদ্ধাশ্রমে কাজ করতে চাই।',
    },
    stand: { en: 'At the stand of a hospital', bn: 'একটি হাসপাতালের স্টলে', de: 'Am Stand eines Krankenhauses' },
    need: {
      de: 'Nicht alle. Aber die Klinik sucht sehr viele Pflegekräfte, auch für die Nacht.',
      en: 'Not all. But the clinic is looking for a lot of nurses, also for night shifts.',
      bn: 'সবাই না। তবে ক্লিনিকটি অনেক নার্স খুঁজছে, রাতের শিফটের জন্যও।',
    },
    standTitle: CLINIC_TITLE,
    standIntro: CLINIC_INTRO,
    size: { de: 'Ja, ab September. Wir haben dreihundert Betten.', en: 'Yes, from September. We have three hundred beds.', bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। আমাদের তিনশ বেড আছে।' },
    teamQ: { de: 'Wie viele Mitarbeiter hat die Station?', en: 'How many employees does the ward have?', bn: 'ওয়ার্ডে কতজন কর্মী আছে?' },
    employer: CLINIC,
    activity: 'pflegt Patienten.',
    likes: { de: 'weil ich gern Menschen helfe', en: 'because I like helping people', bn: 'কারণ মানুষকে সাহায্য করতে আমার ভালো লাগে' },
    trial: 'pflege',
  },
  {
    id: 'elektro',
    icon: '⚡',
    label: { en: 'Electrician', bn: 'ইলেকট্রিশিয়ান', de: 'Elektroniker/in' },
    noun: { m: 'Elektroniker', f: 'Elektronikerin', d: 'Elektrofachkraft', dArt: 'f' },
    enA: 'an electrician',
    bn: 'ইলেকট্রিশিয়ান',
    defaultYears: 4,
    field: { de: 'im Elektrohandwerk', en: 'in the electrical trade', bn: 'ইলেকট্রিক্যাল কাজে' },
    words: ['elektroniker', 'leitung'],
    expLine: {
      de: 'Ich habe Elektroanlagen in Wohnhäusern installiert.',
      en: 'I have installed electrical systems in houses.',
      bn: 'আমি বাসাবাড়িতে বৈদ্যুতিক সংযোগ বসিয়েছি।',
    },
    hook: {
      de: 'Ich bin Erzieherin in einer Kita. Bei uns ist ständig das Licht kaputt!',
      en: 'I am a childcare worker at a daycare. Our lights are broken all the time!',
      bn: 'আমি একটি ডে-কেয়ারে শিশু-শিক্ষিকা। আমাদের ওখানে সারাক্ষণ লাইট নষ্ট থাকে!',
    },
    goal: {
      de: 'Jetzt möchte ich in einem Handwerksbetrieb arbeiten, am liebsten mit moderner Gebäudetechnik.',
      en: 'Now I would like to work for a trade business, ideally with modern building technology.',
      bn: 'এখন আমি একটি কারিগরি প্রতিষ্ঠানে কাজ করতে চাই, সবচেয়ে ভালো হয় আধুনিক বিল্ডিং প্রযুক্তি নিয়ে।',
    },
    stand: { en: 'At the stand of an electrical company', bn: 'একটি ইলেকট্রিক্যাল প্রতিষ্ঠানের স্টলে', de: 'Am Stand eines Elektrobetriebs' },
    need: {
      de: 'Nicht alle. Aber der Handwerksbetrieb sucht dringend Leute für Elektroinstallationen.',
      en: 'Not all. But the trade business urgently needs people for electrical installations.',
      bn: 'সবাই না। তবে কারিগরি প্রতিষ্ঠানটি বৈদ্যুতিক কাজের জন্য জরুরি ভিত্তিতে লোক খুঁজছে।',
    },
    standTitle: { en: 'Questions at the trade business', bn: 'কারিগরি প্রতিষ্ঠানের স্টলে প্রশ্ন', de: 'Fragen am Stand des Handwerksbetriebs' },
    standIntro: {
      de: 'Das ist der Stand des Handwerksbetriebs. Fragen Sie ruhig!',
      en: "This is the trade business's stand. Go ahead and ask!",
      bn: 'এটা কারিগরি প্রতিষ্ঠানের স্টল। নিঃসংকোচে প্রশ্ন করুন!',
    },
    size: { de: 'Ja, ab September. Wir haben viele Aufträge in Neubauten.', en: 'Yes, from September. We have many orders in new buildings.', bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। নতুন ভবনে আমাদের অনেক কাজ আছে।' },
    teamQ: { de: 'Wie viele Elektriker arbeiten bei Ihnen?', en: 'How many electricians work for you?', bn: 'আপনাদের এখানে কতজন ইলেকট্রিশিয়ান কাজ করেন?' },
    employer: { de: 'Der Betrieb', en: 'The business', bn: 'প্রতিষ্ঠানটি' },
    activity: 'installiert Leitungen.',
    likes: { de: 'weil ich gern mit meinen Händen arbeite', en: 'because I like working with my hands', bn: 'কারণ হাতে কাজ করতে আমার ভালো লাগে' },
    trial: 'elektro',
  },
  {
    id: 'buero',
    icon: '🗂️',
    label: { en: 'Office and administration', bn: 'অফিস ও প্রশাসন', de: 'Büro und Verwaltung' },
    noun: { m: 'Bürokaufmann', f: 'Bürokauffrau', d: 'Bürofachkraft', dArt: 'f' },
    enA: 'an office administrator',
    bn: 'অফিস কর্মী',
    defaultYears: 3,
    field: { de: 'im Büro', en: 'in an office', bn: 'অফিসে' },
    words: ['buerokaufmann', 'termin'],
    expLine: {
      de: 'Ich habe Termine organisiert und Rechnungen geschrieben.',
      en: 'I have organised appointments and written invoices.',
      bn: 'আমি অ্যাপয়েন্টমেন্ট ঠিক করেছি আর ইনভয়েস লিখেছি।',
    },
    hook: {
      de: 'Ich bin Erzieherin. In unserer Kita liegt im Büro überall Papier!',
      en: 'I am a childcare worker. In our daycare, there is paper everywhere in the office!',
      bn: 'আমি শিশু-শিক্ষিকা। আমাদের ডে-কেয়ারের অফিসে সবখানে কাগজ!',
    },
    goal: {
      de: 'Jetzt möchte ich in einem Büro arbeiten, am liebsten in der Verwaltung.',
      en: 'Now I would like to work in an office, ideally in administration.',
      bn: 'এখন আমি একটি অফিসে কাজ করতে চাই, সবচেয়ে ভালো হয় প্রশাসনে।',
    },
    stand: { en: 'At the stand of an insurance company', bn: 'একটি বীমা কোম্পানির স্টলে', de: 'Am Stand einer Versicherung' },
    need: {
      de: 'Nicht alle. Aber fast alle brauchen Leute für Termine, Post und Rechnungen.',
      en: 'Not all. But almost all of them need people for appointments, mail and invoices.',
      bn: 'সবাই না। তবে প্রায় সবারই অ্যাপয়েন্টমেন্ট, চিঠিপত্র আর ইনভয়েসের জন্য লোক দরকার।',
    },
    standTitle: CITY_TITLE,
    standIntro: CITY_INTRO,
    size: { de: 'Ja, ab September. Unser Bürgerbüro hat sehr viel zu tun.', en: "Yes, from September. Our citizens' office is very busy.", bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। আমাদের নাগরিক অফিসে অনেক কাজ।' },
    teamQ: { de: 'Wie viele Mitarbeiter hat das Büro?', en: 'How many employees does the office have?', bn: 'অফিসে কতজন কর্মী আছে?' },
    employer: { de: 'Die Stadtverwaltung', en: 'The city administration', bn: 'সিটি প্রশাসন' },
    activity: 'organisiert Termine.',
    likes: { de: 'weil ich gern organisiere', en: 'because I like organising things', bn: 'কারণ গুছিয়ে কাজ করতে আমার ভালো লাগে' },
    trial: 'buero',
  },
  {
    id: 'koch',
    icon: '🍳',
    label: { en: 'Cook / chef', bn: 'রাঁধুনি / শেফ', de: 'Koch/Köchin' },
    noun: { m: 'Koch', f: 'Köchin', d: 'Küchenfachkraft', dArt: 'f' },
    enA: 'a cook',
    bn: 'রাঁধুনি',
    defaultYears: 5,
    field: { de: 'in der Gastronomie', en: 'in catering', bn: 'রেস্তোরাঁ খাতে' },
    words: ['koch', 'kueche'],
    expLine: {
      de: 'Ich habe in einem Restaurant und in einer Kantine gekocht.',
      en: 'I have cooked in a restaurant and in a canteen.',
      bn: 'আমি একটি রেস্তোরাঁ আর একটি ক্যান্টিনে রান্না করেছি।',
    },
    hook: {
      de: 'Ich bin Erzieherin in einer Kita. Unsere Köchin geht bald in Rente!',
      en: 'I am a childcare worker at a daycare. Our cook is retiring soon!',
      bn: 'আমি একটি ডে-কেয়ারে শিশু-শিক্ষিকা। আমাদের রাঁধুনি শিগগিরই অবসরে যাচ্ছেন!',
    },
    goal: {
      de: 'Jetzt möchte ich in einem Restaurant oder in einem Hotel kochen.',
      en: 'Now I would like to cook in a restaurant or a hotel.',
      bn: 'এখন আমি একটি রেস্তোরাঁ বা হোটেলে রান্না করতে চাই।',
    },
    stand: { en: 'At the stand of a hotel', bn: 'একটি হোটেলের স্টলে', de: 'Am Stand eines Hotels' },
    need: {
      de: 'Nicht alle. Aber die Klinik hat eine große Kantine, und dort fehlt Personal in der Küche.',
      en: 'Not all. But the clinic has a big canteen, and its kitchen is short of staff.',
      bn: 'সবাই না। তবে ক্লিনিকে একটি বড় ক্যান্টিন আছে, আর সেখানে রান্নাঘরে লোকের অভাব।',
    },
    standTitle: CLINIC_TITLE,
    standIntro: CLINIC_INTRO,
    size: { de: 'Ja, ab September. Wir kochen jeden Tag fünfhundert Essen.', en: 'Yes, from September. We cook five hundred meals every day.', bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। আমরা প্রতিদিন পাঁচশ জনের খাবার রান্না করি।' },
    teamQ: { de: 'Wie viele Mitarbeiter hat die Küche?', en: 'How many employees does the kitchen have?', bn: 'রান্নাঘরে কতজন কর্মী আছে?' },
    employer: CLINIC,
    activity: 'kocht Essen.',
    likes: { de: 'weil Kochen meine Leidenschaft ist', en: 'because cooking is my passion', bn: 'কারণ রান্না আমার ভালোবাসা' },
    trial: 'koch',
  },
  {
    id: 'lager',
    icon: '📦',
    label: { en: 'Warehouse and logistics', bn: 'গুদাম ও লজিস্টিকস', de: 'Lager und Logistik' },
    noun: { m: 'Lagerist', f: 'Lageristin', d: 'Fachkraft für Lagerlogistik', dArt: 'f' },
    enA: 'a warehouse worker',
    bn: 'গুদামকর্মী',
    defaultYears: 2,
    field: { de: 'in der Logistik', en: 'in logistics', bn: 'লজিস্টিকস খাতে' },
    words: ['lagerist', 'lieferung'],
    expLine: {
      de: 'Ich habe Waren angenommen, kontrolliert und mit dem Gabelstapler transportiert.',
      en: 'I have received goods, checked them and moved them with a forklift.',
      bn: 'আমি মাল গ্রহণ করেছি, যাচাই করেছি আর ফর্কলিফট দিয়ে সরিয়েছি।',
    },
    hook: {
      de: 'Ich bin Erzieherin. Mein Bruder arbeitet in einem großen Logistikzentrum hier in Dortmund.',
      en: 'I am a childcare worker. My brother works at a big logistics centre here in Dortmund.',
      bn: 'আমি শিশু-শিক্ষিকা। আমার ভাই এখানে Dortmund-এর একটি বড় লজিস্টিকস সেন্টারে কাজ করে।',
    },
    goal: {
      de: 'Jetzt möchte ich in einem Logistikzentrum arbeiten, gern auch im Schichtdienst.',
      en: 'Now I would like to work at a logistics centre, shift work is fine too.',
      bn: 'এখন আমি একটি লজিস্টিকস সেন্টারে কাজ করতে চাই, শিফটে কাজ হলেও অসুবিধা নেই।',
    },
    stand: { en: 'At the stand of a haulage company', bn: 'একটি পরিবহন কোম্পানির স্টলে', de: 'Am Stand einer Spedition' },
    need: {
      de: 'Nicht alle. Aber dort drüben ist eine große Spedition, und die sucht Lagerpersonal.',
      en: 'Not all. But over there is a big haulage company, and it is looking for warehouse staff.',
      bn: 'সবাই না। তবে ওদিকে একটি বড় পরিবহন কোম্পানি আছে, তারা গুদামের লোক খুঁজছে।',
    },
    standTitle: { en: 'Questions at the haulage company', bn: 'পরিবহন কোম্পানির স্টলে প্রশ্ন', de: 'Fragen am Stand der Spedition' },
    standIntro: {
      de: 'Das ist der Stand der Spedition. Fragen Sie ruhig!',
      en: "This is the haulage company's stand. Go ahead and ask!",
      bn: 'এটা পরিবহন কোম্পানির স্টল। নিঃসংকোচে প্রশ্ন করুন!',
    },
    size: { de: 'Ja, ab September. Unser Lager ist so groß wie drei Fußballfelder.', en: 'Yes, from September. Our warehouse is as big as three football pitches.', bn: 'হ্যাঁ, সেপ্টেম্বর থেকে। আমাদের গুদাম তিনটি ফুটবল মাঠের সমান বড়।' },
    teamQ: { de: 'Wie viele Mitarbeiter hat das Lager?', en: 'How many employees does the warehouse have?', bn: 'গুদামে কতজন কর্মী আছে?' },
    employer: { de: 'Die Spedition', en: 'The haulage company', bn: 'পরিবহন কোম্পানিটি' },
    activity: 'lagert Waren ein.',
    likes: { de: 'weil ich gern aktiv bin und mich bewege', en: 'because I like being active and on the move', bn: 'কারণ সক্রিয় থাকতে আর চলাফেরা করতে আমার ভালো লাগে' },
    trial: 'lager',
  },
];
