import type { Sentence } from '../types';

/**
 * Profession details for Lektion 2 and 3. Sentences may use {job}, {city}
 * and the other gaps that persona.ts fills.
 */
export interface More {
  /** Plural noun, nominative/dative: "Pflegekräfte". */
  plural: Sentence;
  /** Two "damit" sentences to learn by heart. */
  damit: [Sentence, Sentence];
  /** Two strengths for the advice appointment. */
  strength: [Sentence, Sentence];
  /** A real workplace for an internship: dative phrase, accusative phrase. */
  real: { dat: Sentence; acc: Sentence };
  internAt: Sentence;
  /** Subject of a course: "Kurs für Intensivpflege". */
  courseFor: Sentence;
  /** A further training advertised by the academy. */
  ad: { name: string; learn: Sentence; need: Sentence };
  /** A short course in Lektion 3. */
  offer: { name: string; need: Sentence };
  /** "Bei meiner letzten Stelle war ich auch für … zuständig." */
  dutyLast: Sentence;
  /** Präteritum: "Dort war ich auch für … verantwortlich …" */
  dutyThere: Sentence;
  /** What someone in this job does (a predicate after "Die neue Köchin …"). */
  does: { long: Sentence; short: Sentence };
  where: Sentence;
  skills: Sentence;
  /** Accusative object after "Wenn ich … hätte". */
  cert: Sentence;
  would: Sentence;
  rich: Sentence;
  learnNext: Sentence;
  riddle: Sentence;
  forNora: Sentence;
}

const s = (de: string, en: string, bn: string): Sentence => ({ de, en, bn });

export const MORE: Record<string, More> = {
  'it-admin': {
    plural: s('Systemadministratoren', 'system administrators', 'সিস্টেম অ্যাডমিনিস্ট্রেটর'),
    damit: [
      s(
        'Ich habe zu Hause ein Testlabor mit Windows Server, damit ich DHCP, DNS und Active Directory praktisch üben kann.',
        'I have a test lab with Windows Server at home so that I can practise DHCP, DNS and Active Directory hands-on.',
        'আমার বাসায় Windows Server দিয়ে একটি টেস্ট ল্যাব আছে, যাতে আমি হাতে-কলমে DHCP, DNS আর Active Directory অনুশীলন করতে পারি।',
      ),
      s(
        'Ich mache einen Online-Kurs für Netzwerke, damit ich sie wirklich verstehe.',
        'I am doing an online course in networking so that I really understand networks.',
        'আমি নেটওয়ার্কের একটি অনলাইন কোর্স করছি, যাতে নেটওয়ার্ক সত্যিই বুঝতে পারি।',
      ),
    ],
    strength: [
      s(
        'Ich bin sehr lernbereit: Neue Systeme verstehe ich schnell, weil ich sie zu Hause selbst teste.',
        'I am very willing to learn: I understand new systems quickly because I test them myself at home.',
        'আমি শিখতে খুব আগ্রহী: নতুন সিস্টেম দ্রুত বুঝি, কারণ বাসায় নিজে পরীক্ষা করে দেখি।',
      ),
      s(
        'Im Support habe ich viele schwierige Probleme analysiert und gelöst.',
        'In support I analysed and solved many difficult problems.',
        'সাপোর্টে আমি অনেক কঠিন সমস্যা বিশ্লেষণ করে সমাধান করেছি।',
      ),
    ],
    real: { dat: s('in einem echten Netzwerk', 'in a real network', 'একটি আসল নেটওয়ার্কে'), acc: s('ein echtes Netzwerk', 'a real network', 'একটি আসল নেটওয়ার্ক') },
    internAt: s('Bei einem Systemhaus hier in {city}.', 'At an IT services company here in {city}.', 'এখানে {city}-এর একটি IT সার্ভিস কোম্পানিতে।'),
    courseFor: s('Netzwerktechnik', 'network technology', 'নেটওয়ার্ক প্রযুক্তি'),
    ad: {
      name: 'Netzwerkadministration',
      learn: s('Netzwerke, Server und IT-Sicherheit', 'networks, servers and IT security', 'নেটওয়ার্ক, সার্ভার আর IT নিরাপত্তা'),
      need: s('Erfahrung in der IT', 'IT experience', 'IT-তে অভিজ্ঞতা'),
    },
    offer: { name: 'Microsoft-365-Administration', need: s('Grundlagen Netzwerke', 'networking basics', 'নেটওয়ার্কের মৌলিক জ্ঞান') },
    dutyLast: s(
      'Bei meiner letzten Stelle war ich auch für den 2nd-Level-Support zuständig.',
      'At my last job I was also responsible for 2nd-level support.',
      'আমার শেষ চাকরিতে আমি 2nd-level সাপোর্টের দায়িত্বেও ছিলাম।',
    ),
    dutyThere: s(
      'Dort war ich auch für den Support verantwortlich und löste Probleme im Live-System.',
      'There I was also responsible for support and solved problems in the live system.',
      'সেখানে আমি সাপোর্টের দায়িত্বেও ছিলাম আর লাইভ সিস্টেমের সমস্যা সমাধান করতাম।',
    ),
    does: {
      long: s(
        'betreut das ganze Netzwerk und hilft den Kollegen bei technischen Problemen',
        'looks after the whole network and helps colleagues with technical problems',
        'পুরো নেটওয়ার্ক দেখাশোনা করেন আর সহকর্মীদের প্রযুক্তিগত সমস্যায় সাহায্য করেন',
      ),
      short: s('betreut das Netzwerk', 'looks after the network', 'নেটওয়ার্ক দেখাশোনা করেন'),
    },
    where: s('In Firmen, Schulen, Kliniken und in der Verwaltung.', 'In companies, schools, clinics and in public administration.', 'কোম্পানি, স্কুল, ক্লিনিক আর প্রশাসনে।'),
    skills: s(
      'Ich kenne mich mit Windows Server, Active Directory und Netzwerken aus.',
      'I know my way around Windows Server, Active Directory and networks.',
      'আমি Windows Server, Active Directory আর নেটওয়ার্ক ভালো জানি।',
    ),
    cert: s('ein Microsoft-Zertifikat', 'a Microsoft certificate', 'একটি Microsoft সার্টিফিকেট'),
    would: s(
      'Als {job} würde ich viele Aufgaben mit PowerShell automatisieren.',
      'As {job} I would automate many tasks with PowerShell.',
      '{job} হিসেবে আমি অনেক কাজ PowerShell দিয়ে স্বয়ংক্রিয় করতাম।',
    ),
    rich: s('Dann würde ich ein größeres Testlabor bauen!', 'Then I would build a bigger test lab!', 'তাহলে আমি আরও বড় একটা টেস্ট ল্যাব বানাতাম!'),
    learnNext: s('Ich werde Active Directory und PowerShell lernen.', 'I will learn Active Directory and PowerShell.', 'আমি Active Directory আর PowerShell শিখব।'),
    riddle: s(
      'Ich richte Benutzerkonten ein, mache Updates und sorge dafür, dass das Netzwerk läuft. Wer bin ich?',
      'I set up user accounts, run updates and make sure the network works. Who am I?',
      'আমি ইউজার অ্যাকাউন্ট তৈরি করি, আপডেট দিই আর নিশ্চিত করি যে নেটওয়ার্ক চলছে। আমি কে?',
    ),
    forNora: s(
      'Und ich werde dir ein sicheres WLAN und eine Kasse mit Kartenzahlung einrichten.',
      'And I will set up a secure Wi-Fi and a card payment till for you.',
      'আর আমি তোমার জন্য একটি নিরাপদ WLAN আর কার্ডে পেমেন্টের ব্যবস্থা করে দেব।',
    ),
  },

  software: {
    plural: s('Softwareentwickler', 'software developers', 'সফটওয়্যার ডেভেলপার'),
    damit: [
      s(
        'Ich programmiere jeden Abend an einem eigenen Projekt, damit ich neue Technologien praktisch lerne.',
        'I code on my own project every evening so that I learn new technologies hands-on.',
        'আমি প্রতি সন্ধ্যায় নিজের একটি প্রজেক্টে কোড লিখি, যাতে হাতে-কলমে নতুন প্রযুক্তি শিখতে পারি।',
      ),
      s(
        'Ich lese jeden Tag Fachartikel auf Deutsch, damit ich die Fachwörter kenne.',
        'I read technical articles in German every day so that I know the technical terms.',
        'আমি প্রতিদিন জার্মানে প্রযুক্তি বিষয়ক লেখা পড়ি, যাতে পেশার শব্দগুলো জানতে পারি।',
      ),
    ],
    strength: [
      s(
        'Ich bin sehr lernbereit: Eine neue Programmiersprache lerne ich in wenigen Wochen.',
        'I am very willing to learn: I can learn a new programming language in a few weeks.',
        'আমি শিখতে খুব আগ্রহী: কয়েক সপ্তাহে একটি নতুন প্রোগ্রামিং ভাষা শিখে ফেলি।',
      ),
      s(
        'In meinem letzten Projekt habe ich eine langsame Anwendung viel schneller gemacht.',
        'In my last project I made a slow application much faster.',
        'আমার শেষ প্রজেক্টে আমি একটি ধীর অ্যাপ্লিকেশনকে অনেক দ্রুত করেছি।',
      ),
    ],
    real: { dat: s('in einem echten Entwicklerteam', 'in a real development team', 'একটি আসল ডেভেলপার টিমে'), acc: s('ein echtes Entwicklerteam', 'a real development team', 'একটি আসল ডেভেলপার টিম') },
    internAt: s('Bei einer Softwarefirma hier in {city}.', 'At a software company here in {city}.', 'এখানে {city}-এর একটি সফটওয়্যার কোম্পানিতে।'),
    courseFor: s('Cloud-Entwicklung', 'cloud development', 'ক্লাউড ডেভেলপমেন্ট'),
    ad: {
      name: 'Cloud-Entwicklung',
      learn: s('Cloud-Dienste, Container und automatische Tests', 'cloud services, containers and automated testing', 'ক্লাউড সার্ভিস, কন্টেইনার আর স্বয়ংক্রিয় টেস্ট'),
      need: s('Erfahrung in der Programmierung', 'programming experience', 'প্রোগ্রামিংয়ের অভিজ্ঞতা'),
    },
    offer: { name: 'Scrum und agiles Arbeiten', need: s('Erfahrung in einem Entwicklerteam', 'experience in a development team', 'ডেভেলপার টিমে কাজের অভিজ্ঞতা') },
    dutyLast: s(
      'Bei meiner letzten Stelle war ich auch für die Code-Reviews im Team zuständig.',
      'At my last job I was also responsible for code reviews in the team.',
      'আমার শেষ চাকরিতে টিমের কোড রিভিউয়ের দায়িত্বেও আমি ছিলাম।',
    ),
    dutyThere: s(
      'Dort war ich auch für die Tests verantwortlich und fand viele Fehler vor dem Release.',
      'There I was also responsible for testing and found many bugs before the release.',
      'সেখানে টেস্টের দায়িত্বেও আমি ছিলাম আর রিলিজের আগে অনেক ভুল খুঁজে পেতাম।',
    ),
    does: {
      long: s(
        'entwickelt neue Funktionen und arbeitet eng mit dem Team zusammen',
        'develops new features and works closely with the team',
        'নতুন ফিচার তৈরি করেন আর টিমের সাথে ঘনিষ্ঠভাবে কাজ করেন',
      ),
      short: s('entwickelt neue Funktionen', 'develops new features', 'নতুন ফিচার তৈরি করেন'),
    },
    where: s(
      'In Softwarefirmen, Banken, Versicherungen und in der Verwaltung.',
      'In software companies, banks, insurance companies and public administration.',
      'সফটওয়্যার কোম্পানি, ব্যাংক, বীমা কোম্পানি আর প্রশাসনে।',
    ),
    skills: s('Ich kenne mich mit JavaScript, Python und Datenbanken aus.', 'I know my way around JavaScript, Python and databases.', 'আমি JavaScript, Python আর ডেটাবেস ভালো জানি।'),
    cert: s('ein AWS-Zertifikat', 'an AWS certificate', 'একটি AWS সার্টিফিকেট'),
    would: s('Als {job} würde ich viele langweilige Aufgaben automatisieren.', 'As {job} I would automate many boring tasks.', '{job} হিসেবে আমি অনেক একঘেয়ে কাজ স্বয়ংক্রিয় করতাম।'),
    rich: s('Dann würde ich meine eigene App entwickeln!', 'Then I would develop my own app!', 'তাহলে আমি নিজের একটা অ্যাপ বানাতাম!'),
    learnNext: s('Ich werde Docker und Kubernetes lernen.', 'I will learn Docker and Kubernetes.', 'আমি Docker আর Kubernetes শিখব।'),
    riddle: s(
      'Ich schreibe Code, teste neue Funktionen und finde Fehler im Programm. Wer bin ich?',
      'I write code, test new features and find bugs in the program. Who am I?',
      'আমি কোড লিখি, নতুন ফিচার পরীক্ষা করি আর প্রোগ্রামের ভুল খুঁজি। আমি কে?',
    ),
    forNora: s(
      'Und ich werde dir eine Webseite mit Online-Terminbuchung bauen.',
      'And I will build you a website with online booking.',
      'আর আমি তোমাকে অনলাইন অ্যাপয়েন্টমেন্ট বুকিংসহ একটি ওয়েবসাইট বানিয়ে দেব।',
    ),
  },

  network: {
    plural: s('Netzwerktechniker', 'network engineers', 'নেটওয়ার্ক ইঞ্জিনিয়ার'),
    damit: [
      s(
        'Ich habe zu Hause ein kleines Labor mit Routern und Switches, damit ich Konfigurationen üben kann.',
        'I have a small lab with routers and switches at home so that I can practise configurations.',
        'আমার বাসায় রাউটার আর সুইচ দিয়ে একটি ছোট ল্যাব আছে, যাতে কনফিগারেশন অনুশীলন করতে পারি।',
      ),
      s(
        'Ich lerne für das CCNA-Zertifikat, damit ich meine Kenntnisse zeigen kann.',
        'I am studying for the CCNA certificate so that I can prove my knowledge.',
        'আমি CCNA সার্টিফিকেটের জন্য পড়ছি, যাতে নিজের জ্ঞান প্রমাণ করতে পারি।',
      ),
    ],
    strength: [
      s(
        'Ich bin sehr lernbereit: Neue Netzwerkgeräte teste ich zuerst in meinem eigenen Labor.',
        'I am very willing to learn: I test new network devices in my own lab first.',
        'আমি শিখতে খুব আগ্রহী: নতুন নেটওয়ার্ক যন্ত্র আগে নিজের ল্যাবে পরীক্ষা করি।',
      ),
      s(
        'Bei meiner letzten Firma habe ich ein Netzwerk mit drei Standorten geplant.',
        'At my last company I planned a network with three sites.',
        'আমার শেষ কোম্পানিতে আমি তিনটি শাখার একটি নেটওয়ার্ক পরিকল্পনা করেছি।',
      ),
    ],
    real: { dat: s('in einem echten Rechenzentrum', 'in a real data centre', 'একটি আসল ডেটা সেন্টারে'), acc: s('ein echtes Rechenzentrum', 'a real data centre', 'একটি আসল ডেটা সেন্টার') },
    internAt: s('Bei einem Internetanbieter hier in {city}.', 'At an internet provider here in {city}.', 'এখানে {city}-এর একটি ইন্টারনেট প্রোভাইডারে।'),
    courseFor: s('IT-Sicherheit', 'IT security', 'IT নিরাপত্তা'),
    ad: {
      name: 'Netzwerkadministration',
      learn: s('Routing, Firewalls und IT-Sicherheit', 'routing, firewalls and IT security', 'রাউটিং, ফায়ারওয়াল আর IT নিরাপত্তা'),
      need: s('Erfahrung mit Netzwerken', 'networking experience', 'নেটওয়ার্কের অভিজ্ঞতা'),
    },
    offer: { name: 'Cisco CCNA', need: s('Grundlagen Netzwerke', 'networking basics', 'নেটওয়ার্কের মৌলিক জ্ঞান') },
    dutyLast: s(
      'Bei meiner letzten Stelle war ich auch für die Firewall zuständig.',
      'At my last job I was also responsible for the firewall.',
      'আমার শেষ চাকরিতে ফায়ারওয়ালের দায়িত্বেও আমি ছিলাম।',
    ),
    dutyThere: s(
      'Dort war ich auch für das WLAN verantwortlich und löste viele Verbindungsprobleme.',
      'There I was also responsible for the Wi-Fi and solved many connection problems.',
      'সেখানে WLAN-এর দায়িত্বেও আমি ছিলাম আর অনেক সংযোগ সমস্যা সমাধান করতাম।',
    ),
    does: {
      long: s(
        'plant das Netzwerk und sorgt dafür, dass alle Standorte verbunden sind',
        'plans the network and makes sure all sites are connected',
        'নেটওয়ার্ক পরিকল্পনা করেন আর নিশ্চিত করেন যে সব শাখা সংযুক্ত',
      ),
      short: s('plant das Netzwerk', 'plans the network', 'নেটওয়ার্ক পরিকল্পনা করেন'),
    },
    where: s(
      'In IT-Firmen, bei Internetanbietern, in Kliniken und Universitäten.',
      'In IT companies, at internet providers, in clinics and universities.',
      'IT কোম্পানি, ইন্টারনেট প্রোভাইডার, ক্লিনিক আর বিশ্ববিদ্যালয়ে।',
    ),
    skills: s('Ich kenne mich mit Routing, VLANs und Firewalls aus.', 'I know my way around routing, VLANs and firewalls.', 'আমি রাউটিং, VLAN আর ফায়ারওয়াল ভালো জানি।'),
    cert: s('das CCNA-Zertifikat', 'the CCNA certificate', 'CCNA সার্টিফিকেট'),
    would: s('Als {job} würde ich zuerst die Sicherheit im Netzwerk prüfen.', "As {job} I would first check the network's security.", '{job} হিসেবে আমি আগে নেটওয়ার্কের নিরাপত্তা পরীক্ষা করতাম।'),
    rich: s('Dann würde ich ein eigenes kleines Rechenzentrum bauen!', 'Then I would build my own small data centre!', 'তাহলে আমি নিজের একটা ছোট ডেটা সেন্টার বানাতাম!'),
    learnNext: s('Ich werde Firewalls und VPN lernen.', 'I will learn firewalls and VPN.', 'আমি ফায়ারওয়াল আর VPN শিখব।'),
    riddle: s(
      'Ich verbinde Computer, konfiguriere Router und sorge für schnelles Internet. Wer bin ich?',
      'I connect computers, configure routers and make sure the internet is fast. Who am I?',
      'আমি কম্পিউটার সংযুক্ত করি, রাউটার কনফিগার করি আর দ্রুত ইন্টারনেট নিশ্চিত করি। আমি কে?',
    ),
    forNora: s(
      'Und ich werde dir ein schnelles WLAN für deine Kundinnen einrichten.',
      'And I will set up fast Wi-Fi for your customers.',
      'আর আমি তোমার গ্রাহকদের জন্য দ্রুত WLAN বসিয়ে দেব।',
    ),
  },

  erzieher: {
    plural: s('Erzieherinnen und Erzieher', 'childcare workers', 'শিশু-শিক্ষক'),
    damit: [
      s(
        'Ich lese jeden Abend deutsche Kinderbücher, damit ich sie später gut vorlesen kann.',
        "I read German children's books every evening so that I can read them aloud well later.",
        'আমি প্রতি সন্ধ্যায় জার্মান শিশুদের বই পড়ি, যাতে পরে ভালোভাবে পড়ে শোনাতে পারি।',
      ),
      s(
        'Ich lerne deutsche Kinderlieder, damit ich mit den Kindern singen kann.',
        "I learn German children's songs so that I can sing with the children.",
        'আমি জার্মান শিশুদের গান শিখি, যাতে বাচ্চাদের সাথে গাইতে পারি।',
      ),
    ],
    strength: [
      s(
        'Ich bin sehr geduldig: Auch wenn zwanzig Kinder gleichzeitig rufen, bleibe ich ruhig.',
        'I am very patient: even when twenty children shout at once, I stay calm.',
        'আমি খুব ধৈর্যশীল: বিশটা বাচ্চা একসাথে ডাকলেও আমি শান্ত থাকি।',
      ),
      s(
        'In meiner letzten Kita habe ich ein Projekt über gesunde Ernährung geleitet.',
        'At my last daycare I led a project about healthy eating.',
        'আমার শেষ ডে-কেয়ারে আমি স্বাস্থ্যকর খাবার নিয়ে একটি প্রজেক্ট পরিচালনা করেছি।',
      ),
    ],
    real: { dat: s('in einer echten Kita', 'in a real daycare', 'একটি আসল ডে-কেয়ারে'), acc: s('eine echte Kita', 'a real daycare', 'একটি আসল ডে-কেয়ার') },
    internAt: s('In einer Kita hier in {city}.', 'At a daycare here in {city}.', 'এখানে {city}-এর একটি ডে-কেয়ারে।'),
    courseFor: s('Sprachförderung', 'language support for children', 'শিশুদের ভাষা সহায়তা'),
    ad: {
      name: 'Sprachförderung in der Kita',
      learn: s('Sprachspiele, Elterngespräche und Beobachtung', 'language games, talks with parents and observation', 'ভাষার খেলা, মা-বাবার সাথে আলোচনা আর পর্যবেক্ষণ'),
      need: s('Erfahrung mit Kindern', 'experience with children', 'শিশুদের সাথে কাজের অভিজ্ঞতা'),
    },
    offer: { name: 'Erste Hilfe am Kind', need: s('keine', 'none', 'কিছু লাগবে না') },
    dutyLast: s(
      'Bei meiner letzten Stelle war ich auch für die Elterngespräche zuständig.',
      'At my last job I was also responsible for talks with parents.',
      'আমার শেষ চাকরিতে মা-বাবার সাথে আলোচনার দায়িত্বেও আমি ছিলাম।',
    ),
    dutyThere: s(
      'Dort war ich auch für die Vorschulkinder verantwortlich und bereitete sie auf die Schule vor.',
      'There I was also responsible for the pre-school children and prepared them for school.',
      'সেখানে স্কুলে যাওয়ার আগের বয়সী শিশুদের দায়িত্বেও আমি ছিলাম আর তাদের স্কুলের জন্য তৈরি করতাম।',
    ),
    does: {
      long: s(
        'betreut eine Gruppe mit zwanzig Kindern und spricht regelmäßig mit den Eltern',
        'looks after a group of twenty children and talks to the parents regularly',
        'বিশটি শিশুর একটি দল দেখাশোনা করেন আর নিয়মিত মা-বাবার সাথে কথা বলেন',
      ),
      short: s('betreut die Kinder', 'looks after the children', 'শিশুদের দেখাশোনা করেন'),
    },
    where: s(
      'In Kitas, Horten, Kinderheimen und Ganztagsschulen.',
      "In daycares, after-school clubs, children's homes and all-day schools.",
      'ডে-কেয়ার, স্কুল-পরবর্তী ক্লাব, শিশু নিবাস আর সারাদিনের স্কুলে।',
    ),
    skills: s(
      'Ich kenne mich mit Sprachförderung, Bewegungsspielen und Elternarbeit aus.',
      'I know my way around language support, movement games and working with parents.',
      'আমি ভাষা সহায়তা, নড়াচড়ার খেলা আর মা-বাবার সাথে কাজে দক্ষ।',
    ),
    cert: s('die deutsche Anerkennung', 'the German recognition', 'জার্মান স্বীকৃতি'),
    would: s('Als {job} würde ich jeden Tag mit den Kindern nach draußen gehen.', 'As {job} I would go outside with the children every day.', '{job} হিসেবে আমি প্রতিদিন বাচ্চাদের নিয়ে বাইরে যেতাম।'),
    rich: s('Dann würde ich eine eigene kleine Kita eröffnen!', 'Then I would open my own small daycare!', 'তাহলে আমি নিজের একটা ছোট ডে-কেয়ার খুলতাম!'),
    learnNext: s('Ich werde mehr über Sprachförderung lernen.', 'I will learn more about language support.', 'আমি ভাষা সহায়তা সম্পর্কে আরও শিখব।'),
    riddle: s(
      'Ich lese Geschichten vor, tröste Kinder und spreche mit den Eltern. Wer bin ich?',
      'I read stories aloud, comfort children and talk to the parents. Who am I?',
      'আমি গল্প পড়ে শোনাই, বাচ্চাদের সান্ত্বনা দিই আর মা-বাবার সাথে কথা বলি। আমি কে?',
    ),
    forNora: s(
      'Und ich werde mit den Kita-Kindern ein buntes Plakat für deinen Salon malen.',
      'And I will paint a colourful poster for your salon with the daycare children.',
      'আর আমি ডে-কেয়ারের বাচ্চাদের নিয়ে তোমার সেলুনের জন্য একটা রঙিন পোস্টার আঁকব।',
    ),
  },

  pflege: {
    plural: s('Pflegekräfte', 'nurses', 'নার্স'),
    damit: [
      s(
        'Ich lerne jeden Tag medizinische Wörter, damit ich die Ärzte gut verstehe.',
        'I learn medical words every day so that I understand the doctors well.',
        'আমি প্রতিদিন চিকিৎসার শব্দ শিখি, যাতে ডাক্তারদের ভালো বুঝতে পারি।',
      ),
      s(
        'Ich übe Gespräche mit Patienten, damit ich auch in schwierigen Situationen ruhig sprechen kann.',
        'I practise conversations with patients so that I can speak calmly in difficult situations too.',
        'আমি রোগীদের সাথে কথোপকথন অনুশীলন করি, যাতে কঠিন পরিস্থিতিতেও শান্তভাবে কথা বলতে পারি।',
      ),
    ],
    strength: [
      s(
        'Ich bin belastbar: Auch in einer stressigen Nachtschicht bleibe ich ruhig und freundlich.',
        'I can handle pressure: even on a stressful night shift I stay calm and friendly.',
        'আমি চাপ সামলাতে পারি: ব্যস্ত রাতের শিফটেও আমি শান্ত আর বন্ধুসুলভ থাকি।',
      ),
      s(
        'Auf meiner letzten Station habe ich neue Kolleginnen und Kollegen eingearbeitet.',
        'On my last ward I trained new colleagues.',
        'আমার শেষ ওয়ার্ডে আমি নতুন সহকর্মীদের কাজ শিখিয়েছি।',
      ),
    ],
    real: { dat: s('auf einer echten Station', 'on a real ward', 'একটি আসল ওয়ার্ডে'), acc: s('eine echte Station', 'a real ward', 'একটি আসল ওয়ার্ড') },
    internAt: s('In einer Klinik hier in {city}.', 'At a clinic here in {city}.', 'এখানে {city}-এর একটি ক্লিনিকে।'),
    courseFor: s('Intensivpflege', 'intensive care', 'নিবিড় পরিচর্যা'),
    ad: {
      name: 'Anpassungslehrgang Pflege',
      learn: s('Pflegeplanung, Dokumentation und Notfälle', 'care planning, documentation and emergencies', 'সেবা পরিকল্পনা, নথিপত্র আর জরুরি অবস্থা'),
      need: s('eine Ausbildung in der Pflege', 'nursing training', 'নার্সিং প্রশিক্ষণ'),
    },
    offer: { name: 'Wundmanagement', need: s('Erfahrung in der Pflege', 'nursing experience', 'নার্সিং অভিজ্ঞতা') },
    dutyLast: s(
      'Bei meiner letzten Stelle war ich auch für die Medikamente auf der Station zuständig.',
      'At my last job I was also responsible for the medication on the ward.',
      'আমার শেষ চাকরিতে ওয়ার্ডের ওষুধের দায়িত্বেও আমি ছিলাম।',
    ),
    dutyThere: s(
      'Dort war ich auch für die Dokumentation verantwortlich und arbeitete oft in der Nachtschicht.',
      'There I was also responsible for documentation and often worked night shifts.',
      'সেখানে নথিপত্রের দায়িত্বেও আমি ছিলাম আর প্রায়ই রাতের শিফটে কাজ করতাম।',
    ),
    does: {
      long: s(
        'pflegt die Patienten und arbeitet eng mit den Ärzten zusammen',
        'cares for the patients and works closely with the doctors',
        'রোগীদের সেবা করেন আর ডাক্তারদের সাথে ঘনিষ্ঠভাবে কাজ করেন',
      ),
      short: s('pflegt die Patienten', 'cares for the patients', 'রোগীদের সেবা করেন'),
    },
    where: s(
      'In Krankenhäusern, Pflegeheimen und bei ambulanten Pflegediensten.',
      'In hospitals, care homes and with home care services.',
      'হাসপাতাল, বৃদ্ধাশ্রম আর বাড়িতে সেবাদানকারী প্রতিষ্ঠানে।',
    ),
    skills: s(
      'Ich kenne mich mit Grundpflege, Wundversorgung und Pflegedokumentation aus.',
      'I know my way around basic care, wound care and care documentation.',
      'আমি মৌলিক সেবা, ক্ষতের যত্ন আর সেবার নথিপত্রে দক্ষ।',
    ),
    cert: s('die deutsche Anerkennung', 'the German recognition', 'জার্মান স্বীকৃতি'),
    would: s('Als {job} würde ich mir für jeden Patienten Zeit nehmen.', 'As {job} I would take time for every patient.', '{job} হিসেবে আমি প্রত্যেক রোগীর জন্য সময় দিতাম।'),
    rich: s('Dann würde ich ein schönes Pflegeheim eröffnen!', 'Then I would open a lovely care home!', 'তাহলে আমি একটা সুন্দর বৃদ্ধাশ্রম খুলতাম!'),
    learnNext: s('Ich werde mehr über Intensivpflege lernen.', 'I will learn more about intensive care.', 'আমি নিবিড় পরিচর্যা সম্পর্কে আরও শিখব।'),
    riddle: s(
      'Ich messe den Blutdruck, gebe Medikamente und helfe Patienten beim Aufstehen. Wer bin ich?',
      'I take blood pressure, give medication and help patients get up. Who am I?',
      'আমি রক্তচাপ মাপি, ওষুধ দিই আর রোগীদের উঠতে সাহায্য করি। আমি কে?',
    ),
    forNora: s(
      'Und ich werde zur Eröffnung alle meine Kolleginnen mitbringen!',
      'And I will bring all my colleagues to the opening!',
      'আর আমি উদ্বোধনে আমার সব সহকর্মীকে নিয়ে আসব!',
    ),
  },

  elektro: {
    plural: s('Elektroniker', 'electricians', 'ইলেকট্রিশিয়ান'),
    damit: [
      s(
        'Ich lerne die deutschen Normen für Elektroinstallationen, damit ich sicher arbeiten kann.',
        'I learn the German standards for electrical installations so that I can work safely.',
        'আমি বৈদ্যুতিক কাজের জার্মান নিয়মগুলো শিখি, যাতে নিরাপদে কাজ করতে পারি।',
      ),
      s(
        'Ich schaue Videos über Smart-Home-Technik, damit ich bei neuen Projekten mitreden kann.',
        'I watch videos about smart home technology so that I can join in on new projects.',
        'আমি স্মার্ট হোম প্রযুক্তি নিয়ে ভিডিও দেখি, যাতে নতুন প্রজেক্টে মতামত দিতে পারি।',
      ),
    ],
    strength: [
      s('Ich arbeite sehr genau: Bei Strom darf man keine Fehler machen.', 'I work very precisely: with electricity you must not make mistakes.', 'আমি খুব নিখুঁতভাবে কাজ করি: বিদ্যুতের কাজে ভুল করা চলে না।'),
      s(
        'In meinem letzten Betrieb habe ich die Elektrik in einem ganzen Mehrfamilienhaus installiert.',
        'At my last company I installed the wiring in a whole apartment building.',
        'আমার শেষ প্রতিষ্ঠানে আমি একটি পুরো বহুতল ভবনের বৈদ্যুতিক সংযোগ বসিয়েছি।',
      ),
    ],
    real: { dat: s('auf einer echten Baustelle', 'on a real building site', 'একটি আসল নির্মাণস্থলে'), acc: s('eine echte Baustelle', 'a real building site', 'একটি আসল নির্মাণস্থল') },
    internAt: s('Bei einem Elektrobetrieb hier in {city}.', 'At an electrical company here in {city}.', 'এখানে {city}-এর একটি ইলেকট্রিক্যাল প্রতিষ্ঠানে।'),
    courseFor: s('Photovoltaik', 'solar power systems', 'সৌর বিদ্যুৎ ব্যবস্থা'),
    ad: {
      name: 'Photovoltaik und Speichertechnik',
      learn: s('Solaranlagen, Batteriespeicher und Sicherheit', 'solar systems, battery storage and safety', 'সোলার সিস্টেম, ব্যাটারি স্টোরেজ আর নিরাপত্তা'),
      need: s('Erfahrung im Elektrohandwerk', 'experience in the electrical trade', 'ইলেকট্রিক্যাল কাজের অভিজ্ঞতা'),
    },
    offer: { name: 'Smart-Home-Technik', need: s('Grundlagen Elektrotechnik', 'basic electrical engineering', 'ইলেকট্রিক্যাল প্রকৌশলের মৌলিক জ্ঞান') },
    dutyLast: s(
      'Bei meiner letzten Stelle war ich auch für die Prüfung der Anlagen zuständig.',
      'At my last job I was also responsible for testing the installations.',
      'আমার শেষ চাকরিতে বৈদ্যুতিক ব্যবস্থা পরীক্ষার দায়িত্বেও আমি ছিলাম।',
    ),
    dutyThere: s(
      'Dort war ich auch für die Sicherheit verantwortlich und prüfte alle Anlagen.',
      'There I was also responsible for safety and tested all the installations.',
      'সেখানে নিরাপত্তার দায়িত্বেও আমি ছিলাম আর সব ব্যবস্থা পরীক্ষা করতাম।',
    ),
    does: {
      long: s(
        'installiert Leitungen in Neubauten und repariert Anlagen bei Kunden',
        'installs wiring in new buildings and repairs systems for customers',
        'নতুন ভবনে তার বসান আর গ্রাহকদের বৈদ্যুতিক ব্যবস্থা মেরামত করেন',
      ),
      short: s('installiert die Leitungen', 'installs the wiring', 'তার বসান'),
    },
    where: s(
      'In Handwerksbetrieben, in der Industrie und bei Energieversorgern.',
      'In trade businesses, in industry and at energy suppliers.',
      'কারিগরি প্রতিষ্ঠান, শিল্পকারখানা আর বিদ্যুৎ সরবরাহকারী প্রতিষ্ঠানে।',
    ),
    skills: s(
      'Ich kenne mich mit Elektroinstallation, Beleuchtung und Smart-Home-Technik aus.',
      'I know my way around electrical installation, lighting and smart home technology.',
      'আমি বৈদ্যুতিক সংযোগ, আলোর ব্যবস্থা আর স্মার্ট হোম প্রযুক্তিতে দক্ষ।',
    ),
    cert: s('einen deutschen Meisterbrief', 'a German master craftsman certificate', 'একটি জার্মান মাস্টার সনদ'),
    would: s('Als {job} würde ich am liebsten Solaranlagen auf Dächern installieren.', 'As {job} I would most like to install solar panels on roofs.', '{job} হিসেবে আমি সবচেয়ে বেশি ছাদে সোলার প্যানেল বসাতে চাইতাম।'),
    rich: s('Dann würde ich meinen eigenen Elektrobetrieb gründen!', 'Then I would start my own electrical business!', 'তাহলে আমি নিজের একটা ইলেকট্রিক্যাল প্রতিষ্ঠান খুলতাম!'),
    learnNext: s('Ich werde Photovoltaik und Speichertechnik lernen.', 'I will learn solar power and battery storage.', 'আমি সৌর বিদ্যুৎ আর ব্যাটারি স্টোরেজ শিখব।'),
    riddle: s(
      'Ich verlege Kabel, schließe Steckdosen an und repariere das Licht. Wer bin ich?',
      'I lay cables, connect sockets and repair the lights. Who am I?',
      'আমি তার বসাই, সকেট লাগাই আর লাইট মেরামত করি। আমি কে?',
    ),
    forNora: s(
      'Und ich werde dir schöne Lampen im Salon installieren.',
      'And I will install beautiful lamps in your salon.',
      'আর আমি তোমার সেলুনে সুন্দর লাইট বসিয়ে দেব।',
    ),
  },

  buero: {
    plural: s('Bürokaufleute', 'office administrators', 'অফিস কর্মী'),
    damit: [
      s(
        'Ich schreibe jeden Tag eine E-Mail auf Deutsch, damit ich im Büro sicher schreibe.',
        'I write an email in German every day so that I write confidently at the office.',
        'আমি প্রতিদিন জার্মানে একটি ইমেইল লিখি, যাতে অফিসে আত্মবিশ্বাসের সাথে লিখতে পারি।',
      ),
      s(
        'Ich übe Telefongespräche, damit ich Kunden höflich und schnell helfen kann.',
        'I practise phone calls so that I can help customers politely and quickly.',
        'আমি ফোনে কথা বলা অনুশীলন করি, যাতে গ্রাহকদের ভদ্রভাবে আর দ্রুত সাহায্য করতে পারি।',
      ),
    ],
    strength: [
      s('Ich bin sehr organisiert: Bei mir geht kein Termin verloren.', 'I am very organised: I never lose track of an appointment.', 'আমি খুব গোছানো: আমার কাছে কোনো অ্যাপয়েন্টমেন্ট হারায় না।'),
      s(
        'In meiner letzten Firma habe ich ein neues System für die Ablage eingeführt.',
        'At my last company I introduced a new filing system.',
        'আমার শেষ কোম্পানিতে আমি কাগজপত্র রাখার একটি নতুন পদ্ধতি চালু করেছি।',
      ),
    ],
    real: { dat: s('in einem echten Büro', 'in a real office', 'একটি আসল অফিসে'), acc: s('ein echtes Büro', 'a real office', 'একটি আসল অফিস') },
    internAt: s('Bei einer Versicherung hier in {city}.', 'At an insurance company here in {city}.', 'এখানে {city}-এর একটি বীমা কোম্পানিতে।'),
    courseFor: s('Buchhaltung', 'bookkeeping', 'হিসাবরক্ষণ'),
    ad: {
      name: 'Buchhaltung mit DATEV',
      learn: s('Rechnungen, Buchungen und Lohnabrechnung', 'invoices, bookkeeping entries and payroll', 'ইনভয়েস, হিসাব আর বেতনের হিসাব'),
      need: s('Erfahrung im Büro', 'office experience', 'অফিসে কাজের অভিজ্ঞতা'),
    },
    offer: { name: 'Excel für Profis', need: s('Grundlagen Computer', 'computer basics', 'কম্পিউটারের মৌলিক জ্ঞান') },
    dutyLast: s(
      'Bei meiner letzten Stelle war ich auch für die Rechnungen zuständig.',
      'At my last job I was also responsible for the invoices.',
      'আমার শেষ চাকরিতে ইনভয়েসের দায়িত্বেও আমি ছিলাম।',
    ),
    dutyThere: s(
      'Dort war ich auch für den Kalender des Chefs verantwortlich und organisierte alle Termine.',
      "There I was also responsible for the boss's calendar and organised all appointments.",
      'সেখানে বসের ক্যালেন্ডারের দায়িত্বেও আমি ছিলাম আর সব অ্যাপয়েন্টমেন্ট ঠিক করতাম।',
    ),
    does: {
      long: s(
        'organisiert Termine und beantwortet die Fragen der Kunden',
        "organises appointments and answers customers' questions",
        'অ্যাপয়েন্টমেন্ট ঠিক করেন আর গ্রাহকদের প্রশ্নের উত্তর দেন',
      ),
      short: s('organisiert die Termine', 'organises the appointments', 'অ্যাপয়েন্টমেন্ট ঠিক করেন'),
    },
    where: s(
      'In Firmen, Versicherungen, Arztpraxen und in der Verwaltung.',
      "In companies, insurance companies, doctors' practices and public administration.",
      'কোম্পানি, বীমা কোম্পানি, ডাক্তারের চেম্বার আর প্রশাসনে।',
    ),
    skills: s('Ich kenne mich mit Word, Excel und Buchhaltung aus.', 'I know my way around Word, Excel and bookkeeping.', 'আমি Word, Excel আর হিসাবরক্ষণ ভালো জানি।'),
    cert: s('ein Excel-Zertifikat', 'an Excel certificate', 'একটি Excel সার্টিফিকেট'),
    would: s('Als {job} würde ich die Ablage endlich digital machen.', 'As {job} I would finally make the filing digital.', '{job} হিসেবে আমি শেষ পর্যন্ত কাগজপত্র ডিজিটাল করে ফেলতাম।'),
    rich: s('Dann würde ich ein eigenes Büro für Buchhaltung eröffnen!', 'Then I would open my own bookkeeping office!', 'তাহলে আমি নিজের একটা হিসাবরক্ষণ অফিস খুলতাম!'),
    learnNext: s('Ich werde Buchhaltung mit DATEV lernen.', 'I will learn bookkeeping with DATEV.', 'আমি DATEV দিয়ে হিসাবরক্ষণ শিখব।'),
    riddle: s(
      'Ich beantworte E-Mails, organisiere Termine und schreibe Rechnungen. Wer bin ich?',
      'I answer emails, organise appointments and write invoices. Who am I?',
      'আমি ইমেইলের উত্তর দিই, অ্যাপয়েন্টমেন্ট ঠিক করি আর ইনভয়েস লিখি। আমি কে?',
    ),
    forNora: s('Und ich werde dir bei den Rechnungen und Steuern helfen.', 'And I will help you with the invoices and taxes.', 'আর আমি তোমাকে ইনভয়েস আর ট্যাক্সে সাহায্য করব।'),
  },

  koch: {
    plural: s('Köche', 'cooks', 'রাঁধুনি'),
    damit: [
      s(
        'Ich koche zu Hause deutsche Rezepte nach, damit ich die Küche hier besser kenne.',
        'I cook German recipes at home so that I know the cuisine here better.',
        'আমি বাসায় জার্মান রেসিপি রান্না করি, যাতে এখানকার রান্না আরও ভালো জানতে পারি।',
      ),
      s(
        'Ich lerne die Wörter für Zutaten und Allergene, damit ich keine Fehler mache.',
        "I learn the words for ingredients and allergens so that I don't make mistakes.",
        'আমি উপকরণ আর অ্যালার্জেনের শব্দগুলো শিখি, যাতে কোনো ভুল না করি।',
      ),
    ],
    strength: [
      s(
        'Ich bleibe ruhig, auch wenn um zwölf Uhr hundert Gäste gleichzeitig bestellen.',
        "I stay calm even when a hundred guests order at once at twelve o'clock.",
        'বারোটায় একসাথে একশ অতিথি অর্ডার দিলেও আমি শান্ত থাকি।',
      ),
      s('In meinem letzten Restaurant habe ich eine neue Mittagskarte entwickelt.', 'At my last restaurant I created a new lunch menu.', 'আমার শেষ রেস্তোরাঁয় আমি একটি নতুন দুপুরের মেনু তৈরি করেছি।'),
    ],
    real: { dat: s('in einer echten Hotelküche', 'in a real hotel kitchen', 'একটি আসল হোটেলের রান্নাঘরে'), acc: s('eine echte Hotelküche', 'a real hotel kitchen', 'একটি আসল হোটেলের রান্নাঘর') },
    internAt: s('In einem Hotel hier in {city}.', 'At a hotel here in {city}.', 'এখানে {city}-এর একটি হোটেলে।'),
    courseFor: s('Hygiene und Lebensmittelsicherheit', 'hygiene and food safety', 'স্বাস্থ্যবিধি ও খাদ্য নিরাপত্তা'),
    ad: {
      name: 'Küchenleitung',
      learn: s('Planung, Einkauf und Führung eines Teams', 'planning, purchasing and leading a team', 'পরিকল্পনা, কেনাকাটা আর একটি দল পরিচালনা'),
      need: s('Erfahrung in der Küche', 'kitchen experience', 'রান্নাঘরে কাজের অভিজ্ঞতা'),
    },
    offer: { name: 'Vegane Küche', need: s('Erfahrung in der Küche', 'kitchen experience', 'রান্নাঘরে কাজের অভিজ্ঞতা') },
    dutyLast: s('Bei meiner letzten Stelle war ich auch für den Einkauf zuständig.', 'At my last job I was also responsible for purchasing.', 'আমার শেষ চাকরিতে কেনাকাটার দায়িত্বেও আমি ছিলাম।'),
    dutyThere: s(
      'Dort war ich auch für die Hygiene verantwortlich und plante die Wochenkarte.',
      'There I was also responsible for hygiene and planned the weekly menu.',
      'সেখানে স্বাস্থ্যবিধির দায়িত্বেও আমি ছিলাম আর সাপ্তাহিক মেনু পরিকল্পনা করতাম।',
    ),
    does: {
      long: s(
        'kocht jeden Tag für viele Gäste und achtet auf Hygiene',
        'cooks for many guests every day and pays attention to hygiene',
        'প্রতিদিন অনেক অতিথির জন্য রান্না করেন আর স্বাস্থ্যবিধি মেনে চলেন',
      ),
      short: s('kocht für die Gäste', 'cooks for the guests', 'অতিথিদের জন্য রান্না করেন'),
    },
    where: s('In Restaurants, Hotels, Kantinen und Krankenhäusern.', 'In restaurants, hotels, canteens and hospitals.', 'রেস্তোরাঁ, হোটেল, ক্যান্টিন আর হাসপাতালে।'),
    skills: s(
      'Ich kenne mich mit internationaler Küche, Hygiene und Planung aus.',
      'I know my way around international cuisine, hygiene and planning.',
      'আমি আন্তর্জাতিক রান্না, স্বাস্থ্যবিধি আর পরিকল্পনায় দক্ষ।',
    ),
    cert: s('einen deutschen Berufsabschluss', 'a German vocational qualification', 'একটি জার্মান পেশাগত সনদ'),
    would: s('Als {job} würde ich Gerichte aus meiner Heimat auf die Karte setzen.', 'As {job} I would put dishes from my home country on the menu.', '{job} হিসেবে আমি মেনুতে আমার দেশের খাবার রাখতাম।'),
    rich: s('Dann würde ich mein eigenes Restaurant eröffnen!', 'Then I would open my own restaurant!', 'তাহলে আমি নিজের একটা রেস্তোরাঁ খুলতাম!'),
    learnNext: s('Ich werde die vegane Küche lernen.', 'I will learn vegan cooking.', 'আমি ভেগান রান্না শিখব।'),
    riddle: s(
      'Ich schneide Gemüse, brate Fleisch und probiere jede Soße. Wer bin ich?',
      'I chop vegetables, fry meat and taste every sauce. Who am I?',
      'আমি সবজি কাটি, মাংস ভাজি আর প্রতিটি সস চেখে দেখি। আমি কে?',
    ),
    forNora: s('Und ich werde für die Eröffnungsfeier kochen!', 'And I will cook for the opening party!', 'আর আমি উদ্বোধনী অনুষ্ঠানের জন্য রান্না করব!'),
  },

  lager: {
    plural: s('Lagerfachkräfte', 'warehouse workers', 'গুদামকর্মী'),
    damit: [
      s(
        'Ich lerne die Wörter auf den Lieferscheinen, damit ich alles richtig kontrolliere.',
        'I learn the words on delivery notes so that I check everything correctly.',
        'আমি ডেলিভারি নোটের শব্দগুলো শিখি, যাতে সব ঠিকভাবে যাচাই করতে পারি।',
      ),
      s(
        'Ich mache den Staplerschein, damit ich mehr Aufgaben übernehmen kann.',
        'I am getting a forklift licence so that I can take on more tasks.',
        'আমি ফর্কলিফট লাইসেন্স করছি, যাতে আরও বেশি কাজ করতে পারি।',
      ),
    ],
    strength: [
      s(
        'Ich bin körperlich fit und arbeite auch in der Nachtschicht zuverlässig.',
        'I am physically fit and work reliably on the night shift too.',
        'আমি শারীরিকভাবে সুস্থ আর রাতের শিফটেও নির্ভরযোগ্যভাবে কাজ করি।',
      ),
      s(
        'In meinem letzten Lager habe ich jeden Tag über hundert Paletten kontrolliert.',
        'In my last warehouse I checked more than a hundred pallets every day.',
        'আমার শেষ গুদামে আমি প্রতিদিন একশর বেশি প্যালেট যাচাই করেছি।',
      ),
    ],
    real: {
      dat: s('in einem echten Logistikzentrum', 'in a real logistics centre', 'একটি আসল লজিস্টিকস সেন্টারে'),
      acc: s('ein echtes Logistikzentrum', 'a real logistics centre', 'একটি আসল লজিস্টিকস সেন্টার'),
    },
    internAt: s('Bei einer Spedition hier in {city}.', 'At a haulage company here in {city}.', 'এখানে {city}-এর একটি পরিবহন কোম্পানিতে।'),
    courseFor: s('Lagerlogistik', 'warehouse logistics', 'গুদাম লজিস্টিকস'),
    ad: {
      name: 'Fachkraft für Lagerlogistik',
      learn: s('Warenwirtschaft, Scanner und Arbeitssicherheit', 'inventory systems, scanners and workplace safety', 'পণ্যের হিসাব, স্ক্যানার আর কাজের নিরাপত্তা'),
      need: s('Erfahrung im Lager', 'warehouse experience', 'গুদামে কাজের অভিজ্ঞতা'),
    },
    offer: { name: 'Staplerschein', need: s('keine', 'none', 'কিছু লাগবে না') },
    dutyLast: s('Bei meiner letzten Stelle war ich auch für die Inventur zuständig.', 'At my last job I was also responsible for stocktaking.', 'আমার শেষ চাকরিতে মজুত গণনার দায়িত্বেও আমি ছিলাম।'),
    dutyThere: s(
      'Dort war ich auch für den Wareneingang verantwortlich und kontrollierte alle Lieferungen.',
      'There I was also responsible for incoming goods and checked all deliveries.',
      'সেখানে মাল গ্রহণের দায়িত্বেও আমি ছিলাম আর সব ডেলিভারি যাচাই করতাম।',
    ),
    does: {
      long: s(
        'nimmt Waren an, lagert sie ein und bereitet Lieferungen vor',
        'receives goods, stores them and prepares deliveries',
        'মাল গ্রহণ করেন, গুদামে রাখেন আর ডেলিভারি প্রস্তুত করেন',
      ),
      short: s('nimmt die Waren an', 'receives the goods', 'মাল গ্রহণ করেন'),
    },
    where: s(
      'In Logistikzentren, Speditionen, Supermärkten und in der Industrie.',
      'In logistics centres, haulage companies, supermarkets and in industry.',
      'লজিস্টিকস সেন্টার, পরিবহন কোম্পানি, সুপারমার্কেট আর শিল্পকারখানায়।',
    ),
    skills: s('Ich kenne mich mit Scannern, Warenwirtschaft und Gabelstaplern aus.', 'I know my way around scanners, inventory systems and forklifts.', 'আমি স্ক্যানার, পণ্যের হিসাব আর ফর্কলিফটে দক্ষ।'),
    cert: s('einen Staplerschein', 'a forklift licence', 'একটি ফর্কলিফট লাইসেন্স'),
    would: s('Als {job} würde ich gern bald ein kleines Team leiten.', 'As {job} I would like to lead a small team soon.', '{job} হিসেবে আমি শিগগিরই একটি ছোট দল পরিচালনা করতে চাইতাম।'),
    rich: s('Dann würde ich meine eigene kleine Spedition gründen!', 'Then I would start my own small haulage company!', 'তাহলে আমি নিজের একটা ছোট পরিবহন কোম্পানি খুলতাম!'),
    learnNext: s('Ich werde den Staplerschein machen.', 'I will get my forklift licence.', 'আমি ফর্কলিফট লাইসেন্স করব।'),
    riddle: s(
      'Ich nehme Lieferungen an, fahre Gabelstapler und packe Pakete. Wer bin ich?',
      'I take in deliveries, drive forklifts and pack parcels. Who am I?',
      'আমি ডেলিভারি গ্রহণ করি, ফর্কলিফট চালাই আর প্যাকেট গোছাই। আমি কে?',
    ),
    forNora: s('Und ich werde dir beim Umzug in den neuen Salon helfen!', 'And I will help you move into the new salon!', 'আর আমি নতুন সেলুনে যাওয়ার সময় তোমাকে মালপত্র সরাতে সাহায্য করব!'),
  },
};
