import type { Episode } from './types';

export const book2 = (topic: string, topicBn: string, topicDe: string) => ({
  en: `In your book (Lektion 2: Kursbuch p. 22–30, Arbeitsbuch p. 225–234), now do the exercises on ${topic}.`,
  bn: `এবার বইয়ে (Lektion 2: Kursbuch পৃ. ২২–৩০, Arbeitsbuch পৃ. ২২৫–২৩৪) ${topicBn} অনুশীলনগুলো করুন।`,
  de: `Machen Sie jetzt im Buch (Lektion 2: Kursbuch S. 22–30, Arbeitsbuch S. 225–234) die Übungen zu ${topicDe}.`,
});

export const l2e1: Episode = {
  id: 'l2-e1',
  title: 'Damit es klappt',
  art: 'salon',
  summary: {
    en: 'Before his career advice appointment, Zillur goes to Nora, a hairdresser with a big dream.',
    bn: 'ক্যারিয়ার পরামর্শের আগে Zillur নাপিত Nora-র কাছে যায়, যার একটি বড় স্বপ্ন আছে।',
    de: 'Vor seinem Beratungstermin geht Zillur zu Nora, einer Friseurin mit einem großen Traum.',
  },
  book: book2('the hairdresser and sentences with damit', 'নাপিতের পেশা ও damit বাক্য', 'Beruf Friseur und Sätzen mit damit'),
  steps: [
    {
      kind: 'scene',
      art: 'salon',
      text: {
        en: 'Tomorrow Zillur has an appointment with a career adviser. He wants to look good, so today he visits Nora, Lena\u2019s friend, in her hair salon.',
        bn: 'কাল Zillur-এর একজন ক্যারিয়ার পরামর্শদাতার সাথে অ্যাপয়েন্টমেন্ট। সে সুন্দর দেখাতে চায়, তাই আজ সে Lena-র বান্ধবী Nora-র সেলুনে যায়।',
        de: 'Morgen hat Zillur einen Termin bei der Berufsberatung. Er möchte gut aussehen, deshalb geht er heute zu Nora, Lenas Freundin, in den Friseursalon.',
      },
      line: { who: 'Nora', de: 'Hallo Zillur, setz dich! Lena hat mir schon von dir erzählt.', en: 'Hi Zillur, take a seat! Lena has already told me about you.', bn: 'হ্যালো Zillur, বসো! Lena আমাকে তোমার কথা আগেই বলেছে।' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Nora', de: 'Was machen wir heute? Kurz schneiden und den Bart rasieren?', en: 'What are we doing today? Cut it short and shave the beard?', bn: 'আজ কী করব? চুল ছোট করে কাটব আর দাড়ি কামাব?' },
        { who: 'Zillur', de: 'Nur kurz schneiden, bitte. Den Bart möchte ich behalten, damit ich wie ich selbst aussehe.', en: 'Just a short cut, please. I want to keep the beard so that I look like myself.', bn: 'শুধু ছোট করে কাটো, প্লিজ। দাড়িটা রাখতে চাই, যাতে আমাকে আমার মতোই দেখায়।' },
        { who: 'Nora', de: 'Gute Idee. Weißt du, ich schneide nicht nur Haare. Ich schminke auch sehr gern.', en: 'Good idea. You know, I do not only cut hair. I also love doing make-up.', bn: 'ভালো বুদ্ধি। জানো, আমি শুধু চুল কাটি না। মেকআপ করতেও খুব ভালোবাসি।' },
        { who: 'Zillur', de: 'Wirklich? Was ist denn dein Traum?', en: 'Really? So what is your dream?', bn: 'সত্যি? তাহলে তোমার স্বপ্ন কী?' },
        { who: 'Nora', de: 'Ich möchte Maskenbildnerin im Theater werden. Ich mache bald eine Weiterbildung, damit ich auch Perücken machen kann.', en: 'I want to become a make-up artist at the theatre. Soon I will do further training so that I can make wigs too.', bn: 'আমি থিয়েটারে মেকআপ শিল্পী হতে চাই। শিগগিরই একটি প্রশিক্ষণ করব, যাতে পরচুলাও বানাতে পারি।' },
        { who: 'Zillur', de: 'Toll! Und ich gehe morgen zur Beratung, damit ich mehr über Weiterbildungen in der IT erfahre.', en: 'Great! And tomorrow I am going for advice so that I learn more about further training in IT.', bn: 'দারুণ! আর আমি কাল পরামর্শ নিতে যাচ্ছি, যাতে IT-তে প্রশিক্ষণ সম্পর্কে আরও জানতে পারি।' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Nora', de: 'Kurz schneiden und den Bart rasieren?', en: 'Cut it short and shave the beard?', bn: 'ছোট করে কাটব আর দাড়ি কামাব?' },
      options: ['Kurz schneiden und den Bart rasieren?', 'Kurz schneiden und die Haare färben?', 'Die Haare waschen und den Bart schneiden?'],
      answer: 0,
    },
    { kind: 'words', ids: ['haare-schneiden', 'faerben', 'schminken', 'peruecke', 'weiterbildung'] },
    {
      kind: 'match',
      prompt: { en: 'What goes together?', bn: 'কোনটার সাথে কোনটা যায়?', de: 'Was passt zusammen?' },
      pairs: [
        ['den Bart', 'rasieren'],
        ['die Haare', 'färben'],
        ['eine Dauerwelle', 'machen'],
        ['die Augenbrauen', 'zupfen'],
        ['die Schauspieler', 'schminken'],
      ],
    },
    {
      kind: 'rule',
      title: { en: 'damit: saying what something is for', bn: 'damit: কোনো কিছুর উদ্দেশ্য বলা', de: 'damit: einen Zweck nennen' },
      text: {
        en: '"damit" answers "Wozu?" (what for?). It starts a subordinate clause, so the conjugated verb goes to the very end. If both parts have the same subject, you can also use "um … zu" + infinitive.',
        bn: '"damit" উত্তর দেয় "Wozu?" (কী উদ্দেশ্যে?)। এটি একটি উপবাক্য শুরু করে, তাই রূপান্তরিত verb একদম শেষে যায়। দুই অংশের subject একই হলে "um … zu" + infinitive-ও ব্যবহার করা যায়।',
        de: '„damit" antwortet auf „Wozu?". Es leitet einen Nebensatz ein: Das konjugierte Verb steht am Ende. Bei gleichem Subjekt geht auch „um … zu" + Infinitiv.',
      },
      examples: [
        { de: 'Nora macht eine Weiterbildung, damit sie Perücken machen kann.', en: 'Nora does further training so that she can make wigs.', bn: 'Nora প্রশিক্ষণ করছে, যাতে সে পরচুলা বানাতে পারে।' },
        { de: 'Damit ich gut aussehe, gehe ich zum Friseur.', en: 'So that I look good, I go to the hairdresser.', bn: 'যাতে আমাকে ভালো দেখায়, আমি নাপিতের কাছে যাই।' },
        { de: 'Ich lerne jeden Tag, um die Prüfung zu bestehen.', en: 'I study every day in order to pass the exam.', bn: 'পরীক্ষায় পাস করার জন্য আমি প্রতিদিন পড়ি।' },
      ],
    },
    {
      kind: 'tip',
      title: { en: 'weil or damit?', bn: 'weil নাকি damit?', de: 'weil oder damit?' },
      text: {
        en: '"weil" gives a reason (Why? Because …). "damit" gives a purpose (What for? So that …). Test: if you can say "so that" in English, use damit.',
        bn: '"weil" কারণ বলে (কেন? কারণ …)। "damit" উদ্দেশ্য বলে (কী জন্য? যাতে …)। পরীক্ষা: বাংলায় "যাতে" বলা গেলে damit ব্যবহার করুন।',
        de: '„weil" nennt einen Grund (Warum?). „damit" nennt ein Ziel (Wozu?). Test: Passt „mit dem Ziel, dass …"? Dann nehmen Sie damit.',
      },
      memorize: [
        {
          label: { en: 'German', bn: 'জার্মান', de: 'Deutsch' },
          who: 'Zillur',
          de: 'Ich lerne jeden Tag Deutsch, damit ich im Job sicher kommuniziere.',
          en: 'I learn German every day so that I communicate confidently at work.',
          bn: 'আমি প্রতিদিন জার্মান শিখি, যাতে কাজে আত্মবিশ্বাসের সাথে কথা বলতে পারি।',
        },
        {
          label: { en: 'Practice', bn: 'অনুশীলন', de: 'Praxis' },
          who: 'Zillur',
          de: 'Ich habe zu Hause ein Homelab mit Windows Server 2025, damit ich DHCP, DNS und Active Directory praktisch üben kann.',
          en: 'I have a home lab with Windows Server 2025 so that I can practise DHCP, DNS and Active Directory hands-on.',
          bn: 'আমার বাসায় Windows Server 2025 দিয়ে একটি হোমল্যাব আছে, যাতে আমি হাতে-কলমে DHCP, DNS আর Active Directory অনুশীলন করতে পারি।',
        },
        {
          label: { en: 'Certificates', bn: 'সার্টিফিকেট', de: 'Zertifikate' },
          who: 'Zillur',
          de: 'Ich lerne bei der Cisco Networking Academy, damit ich Netzwerke wirklich verstehe.',
          en: 'I study at the Cisco Networking Academy so that I really understand networks.',
          bn: 'আমি Cisco Networking Academy-তে শিখছি, যাতে নেটওয়ার্ক সত্যিই বুঝতে পারি।',
        },
      ],
    },
    { kind: 'choice', question: 'Nora macht eine Weiterbildung, damit sie im Theater ___.', options: ['arbeiten kann', 'kann arbeiten', 'arbeiten können'], answer: 0, why: { en: 'After damit the conjugated verb (kann) comes last.', bn: 'damit-এর পরে রূপান্তরিত verb (kann) সবার শেষে বসে।', de: 'Nach damit steht das konjugierte Verb (kann) am Ende.' } },
    { kind: 'choice', question: 'Ich lerne jeden Tag, ___ ich die Prüfung bestehe.', options: ['damit', 'weil', 'dass'], answer: 0, why: { en: 'Passing the exam is the purpose, so: damit.', bn: 'পরীক্ষায় পাস করাই উদ্দেশ্য, তাই damit।', de: 'Die Prüfung zu bestehen ist das Ziel: damit.' } },
    { kind: 'choice', question: 'Zillur geht zum Friseur, ___ er morgen einen Termin hat.', options: ['weil', 'damit', 'um'], answer: 0, why: { en: 'The appointment is the reason, not the purpose: weil.', bn: 'অ্যাপয়েন্টমেন্ট হলো কারণ, উদ্দেশ্য নয়: weil।', de: 'Der Termin ist der Grund, nicht das Ziel: weil.' } },
    { kind: 'build', prompt: { en: 'Build: "Zillur practises at home so that he gets more confident."', bn: 'সাজান: "Zillur বাসায় অনুশীলন করে, যাতে সে আরও আত্মবিশ্বাসী হয়।"', de: 'Bauen Sie den Satz.' }, answer: ['Zillur', 'übt', 'zu', 'Hause,', 'damit', 'er', 'sicherer', 'wird.'], extra: ['werden'] },
    {
      kind: 'roleplay',
      title: { en: 'In Nora\u2019s chair', bn: 'Nora-র চেয়ারে', de: 'Auf Noras Stuhl' },
      turns: [
        { who: 'Nora', de: 'Fertig! Schau mal in den Spiegel. Gefällt es dir?', en: 'Done! Have a look in the mirror. Do you like it?', bn: 'হয়ে গেছে! আয়নায় দেখো। পছন্দ হয়েছে?' },
        { who: 'Zillur', you: true, de: 'Sehr gut, vielen Dank!', en: 'Very good, thank you very much!', bn: 'খুব ভালো, অনেক ধন্যবাদ!', extra: ['Gut'] },
        { who: 'Nora', de: 'Und warum gehst du morgen zur Beratung?', en: 'And why are you going for advice tomorrow?', bn: 'আর তুমি কাল পরামর্শ নিতে যাচ্ছ কেন?' },
        { who: 'Zillur', you: true, de: 'Ich gehe hin, damit ich mehr über Weiterbildungen erfahre.', en: 'I am going so that I learn more about further training.', bn: 'আমি যাচ্ছি, যাতে প্রশিক্ষণ সম্পর্কে আরও জানতে পারি।', extra: ['weil'] },
        { who: 'Nora', de: 'Super. Viel Glück morgen! Du schaffst das.', en: 'Great. Good luck tomorrow! You can do it.', bn: 'দারুণ। কালকের জন্য শুভকামনা! তুমি পারবে।' },
      ],
    },
    { kind: 'dictate', line: { who: 'Nora', de: 'Ich schminke sehr gern.', en: 'I really like doing make-up.', bn: 'আমি মেকআপ করতে খুব ভালোবাসি।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Ich lerne jeden Tag Deutsch, damit ich im Job sicher kommuniziere.', en: 'I learn German every day so that I communicate confidently at work.', bn: 'আমি প্রতিদিন জার্মান শিখি, যাতে কাজে আত্মবিশ্বাসের সাথে কথা বলতে পারি।' } },
    {
      kind: 'write',
      task: { en: 'Answer with damit: What do you learn German for? What is a B2 certificate for?', bn: 'damit দিয়ে উত্তর দিন: আপনি কী জন্য জার্মান শেখেন? B2 সার্টিফিকেট কী জন্য দরকার?', de: 'Antworten Sie mit damit: Wozu lernen Sie Deutsch? Wozu braucht man ein B2-Zertifikat?' },
      model: 'Ich lerne Deutsch, damit ich mit Kollegen und Kunden gut sprechen kann. Man braucht ein B2-Zertifikat, damit Arbeitgeber sehen, dass man gut Deutsch kann.',
      checklist: [
        { en: 'The verb is at the end of the damit clause.', bn: 'damit-বাক্যে verb শেষে আছে।', de: 'Das Verb steht am Ende des damit-Satzes.' },
        { en: 'There is a comma before damit.', bn: 'damit-এর আগে কমা আছে।', de: 'Vor damit steht ein Komma.' },
      ],
    },
  ],
};

export const l2e2: Episode = {
  id: 'l2-e2',
  title: 'Ich möchte wissen, ob …',
  art: 'agency',
  summary: {
    en: 'At the career information centre, Zillur asks polite questions and gets an appointment.',
    bn: 'পেশা তথ্যকেন্দ্রে Zillur ভদ্রভাবে প্রশ্ন করে এবং একটি অ্যাপয়েন্টমেন্ট পায়।',
    de: 'Im BIZ stellt Zillur höfliche Fragen und bekommt einen Beratungstermin.',
  },
  book: book2('indirect questions and the BIZ', 'পরোক্ষ প্রশ্ন ও BIZ', 'indirekten Fragen und dem BIZ'),
  steps: [
    {
      kind: 'scene',
      art: 'agency',
      text: {
        en: 'Every employment agency in Germany has a BIZ, a career information centre. Anyone can come, read about jobs, use the computers for applications and book a personal advice appointment, free of charge.',
        bn: 'জার্মানির প্রতিটি কর্মসংস্থান অফিসে একটি BIZ, অর্থাৎ পেশা তথ্যকেন্দ্র আছে। যে কেউ এসে পেশা সম্পর্কে পড়তে, আবেদনের জন্য কম্পিউটার ব্যবহার করতে এবং বিনামূল্যে ব্যক্তিগত পরামর্শের সময় নিতে পারে।',
        de: 'Jede Agentur für Arbeit hat ein BIZ, ein Berufsinformationszentrum. Dort kann man sich kostenlos über Berufe informieren, an Computern Bewerbungen schreiben und einen Beratungstermin vereinbaren.',
      },
      line: { who: 'Frau Klein', de: 'Guten Tag! Kann ich Ihnen helfen?', en: 'Hello! Can I help you?', bn: 'শুভ দিন! আমি কি আপনাকে সাহায্য করতে পারি?' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Zillur', de: 'Guten Tag. Ich möchte wissen, welche Weiterbildungen es in der IT gibt.', en: 'Hello. I would like to know what further training there is in IT.', bn: 'শুভ দিন। আমি জানতে চাই IT-তে কী কী প্রশিক্ষণ আছে।' },
        { who: 'Frau Klein', de: 'Da gibt es viele. An den Computern dort können Sie suchen und Informationsmappen lesen.', en: 'There are many. You can search on the computers over there and read the information folders.', bn: 'অনেক আছে। ওখানের কম্পিউটারে খুঁজতে পারেন আর তথ্যের ফোল্ডারগুলো পড়তে পারেন।' },
        { who: 'Zillur', de: 'Können Sie mir auch sagen, ob ich hier einen Beratungstermin vereinbaren kann?', en: 'Can you also tell me whether I can make an advice appointment here?', bn: 'আপনি কি আমাকে বলতে পারবেন, এখানে পরামর্শের জন্য অ্যাপয়েন্টমেন্ট নেওয়া যায় কি না?' },
        { who: 'Frau Klein', de: 'Natürlich. Frau Weber ist für IT-Berufe zuständig. Sie hat am Donnerstag um zehn Uhr noch Zeit.', en: 'Of course. Frau Weber is responsible for IT jobs. She still has time on Thursday at ten.', bn: 'অবশ্যই। Frau Weber IT পেশাগুলোর দায়িত্বে আছেন। বৃহস্পতিবার দশটায় তাঁর সময় আছে।' },
        { who: 'Zillur', de: 'Frau Weber? Ich kenne sie von der Jobmesse! Mich würde noch interessieren, ob die Beratung etwas kostet.', en: 'Frau Weber? I know her from the job fair! I would also like to know whether the advice costs anything.', bn: 'Frau Weber? চাকরি মেলা থেকে তাঁকে চিনি! আরও জানতে চাই, পরামর্শের জন্য কোনো খরচ আছে কি না।' },
        { who: 'Frau Klein', de: 'Nein, die Beratung ist kostenlos.', en: 'No, the advice is free.', bn: 'না, পরামর্শ বিনামূল্যে।' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Zillur', de: 'Können Sie mir sagen, ob ich einen Termin vereinbaren kann?', en: 'Can you tell me whether I can make an appointment?', bn: 'আপনি কি বলতে পারবেন, আমি অ্যাপয়েন্টমেন্ট নিতে পারব কি না?' },
      options: ['Können Sie mir sagen, ob ich einen Termin vereinbaren kann?', 'Können Sie mir sagen, wann ich einen Termin habe?', 'Kann ich bei Ihnen einen Termin vereinbaren?'],
      answer: 0,
    },
    { kind: 'words', ids: ['beratungsstelle', 'ansprechpartner', 'zustaendig'] },
    {
      kind: 'rule',
      title: { en: 'Indirect questions with W-words', bn: 'W-শব্দ দিয়ে পরোক্ষ প্রশ্ন', de: 'Indirekte Fragen mit W-Wort' },
      text: {
        en: 'Start politely ("Ich möchte wissen, …", "Können Sie mir sagen, …", "Mich interessiert, …"), keep the question word, and move the verb to the end.',
        bn: 'ভদ্রভাবে শুরু করুন ("Ich möchte wissen, …", "Können Sie mir sagen, …", "Mich interessiert, …"), প্রশ্নবোধক শব্দটি রাখুন, আর verb শেষে নিয়ে যান।',
        de: 'Höflich einleiten („Ich möchte wissen, …", „Können Sie mir sagen, …"), das Fragewort bleibt, das Verb geht ans Ende.',
      },
      examples: [
        { de: 'Wann beginnt der Kurs? → Ich möchte wissen, wann der Kurs beginnt.', en: 'When does the course start? → I would like to know when the course starts.', bn: 'কোর্স কখন শুরু? → আমি জানতে চাই কোর্স কখন শুরু হয়।' },
        { de: 'Wie lange dauert die Weiterbildung? → Können Sie mir sagen, wie lange sie dauert?', en: 'How long is the training? → Can you tell me how long it lasts?', bn: 'প্রশিক্ষণ কতদিনের? → বলতে পারবেন এটা কতদিন চলে?' },
      ],
    },
    {
      kind: 'rule',
      title: { en: 'Yes/no questions become ob', bn: 'হ্যাঁ/না প্রশ্ন হয় ob দিয়ে', de: 'Ja/Nein-Fragen werden zu ob' },
      text: {
        en: 'A question without a question word gets "ob" (whether). The verb goes to the end here too.',
        bn: 'প্রশ্নবোধক শব্দ ছাড়া প্রশ্নে "ob" (কি না) বসে। এখানেও verb শেষে যায়।',
        de: 'Fragen ohne Fragewort bekommen „ob". Auch hier steht das Verb am Ende.',
      },
      examples: [
        { de: 'Kostet die Beratung etwas? → Mich interessiert, ob die Beratung etwas kostet.', en: 'Does the advice cost anything? → I wonder whether it costs anything.', bn: 'পরামর্শে কি খরচ আছে? → জানতে চাই এতে খরচ আছে কি না।' },
        { de: 'Gibt es den Kurs online? → Wissen Sie, ob es den Kurs online gibt?', en: 'Is the course online? → Do you know whether the course is online?', bn: 'কোর্সটা কি অনলাইনে আছে? → আপনি কি জানেন কোর্সটা অনলাইনে আছে কি না?' },
      ],
    },
    {
      kind: 'match',
      prompt: { en: 'Match the direct and the polite indirect question.', bn: 'সরাসরি প্রশ্নের সাথে ভদ্র পরোক্ষ প্রশ্ন মেলান।', de: 'Ordnen Sie direkte und indirekte Fragen zu.' },
      pairs: [
        ['Wann beginnt der Kurs?', '… wann der Kurs beginnt.'],
        ['Beginnt der Kurs bald?', '… ob der Kurs bald beginnt.'],
        ['Wo findet der Kurs statt?', '… wo der Kurs stattfindet.'],
        ['Wie lange dauert er?', '… wie lange er dauert.'],
      ],
    },
    { kind: 'choice', question: 'Können Sie mir sagen, wie lange der Kurs ___?', options: ['dauert', 'dauert er', 'er dauert'], answer: 0, why: { en: 'In an indirect question the verb is at the end.', bn: 'পরোক্ষ প্রশ্নে verb শেষে থাকে।', de: 'In der indirekten Frage steht das Verb am Ende.' } },
    { kind: 'choice', question: 'Mich interessiert, ___ der Kurs auch online stattfindet.', options: ['ob', 'wenn', 'dass'], answer: 0, why: { en: 'It is a yes/no question, so: ob.', bn: 'এটা হ্যাঁ/না প্রশ্ন, তাই ob।', de: 'Ja/Nein-Frage: ob.' } },
    { kind: 'choice', question: 'Direkt: „Kostet die Beratung etwas?" – Indirekt: Ich möchte wissen, …', options: ['ob die Beratung etwas kostet.', 'ob kostet die Beratung etwas.', 'wenn die Beratung etwas kostet.'], answer: 0, why: { en: 'ob + verb at the end.', bn: 'ob + শেষে verb।', de: 'ob + Verb am Ende.' } },
    { kind: 'build', prompt: { en: 'Build: "I would like to know whether the training takes place online."', bn: 'সাজান: "আমি জানতে চাই প্রশিক্ষণটি অনলাইনে হয় কি না।"', de: 'Bauen Sie den Satz.' }, answer: ['Ich', 'möchte', 'wissen,', 'ob', 'die', 'Weiterbildung', 'online', 'stattfindet.'], extra: ['findet'] },
    {
      kind: 'tip',
      title: { en: 'Polite questions open doors', bn: 'ভদ্র প্রশ্ন দরজা খোলে', de: 'Höfliche Fragen öffnen Türen' },
      text: {
        en: 'At offices, on the phone and in interviews, indirect questions sound friendly and professional. Here are three questions for your own career advice appointment.',
        bn: 'অফিসে, ফোনে আর ইন্টারভিউতে পরোক্ষ প্রশ্ন বন্ধুত্বপূর্ণ ও পেশাদার শোনায়। আপনার নিজের পরামর্শ অ্যাপয়েন্টমেন্টের জন্য তিনটি প্রশ্ন এখানে।',
        de: 'Im Amt, am Telefon und im Vorstellungsgespräch klingen indirekte Fragen freundlich und professionell. Hier sind drei Fragen für Ihren eigenen Beratungstermin.',
      },
      memorize: [
        {
          label: { en: 'Which?', bn: 'কোনটি?', de: 'Welche?' },
          who: 'Zillur',
          de: 'Ich möchte wissen, welche Weiterbildungen es für Systemadministratoren gibt.',
          en: 'I would like to know what further training there is for system administrators.',
          bn: 'আমি জানতে চাই সিস্টেম অ্যাডমিনিস্ট্রেটরদের জন্য কী কী প্রশিক্ষণ আছে।',
        },
        {
          label: { en: 'Whether?', bn: 'কি না?', de: 'Ob?' },
          who: 'Zillur',
          de: 'Können Sie mir sagen, ob es dafür eine finanzielle Förderung gibt?',
          en: 'Can you tell me whether there is financial support for it?',
          bn: 'আপনি কি বলতে পারবেন, এর জন্য কোনো আর্থিক সহায়তা আছে কি না?',
        },
        {
          label: { en: 'How long?', bn: 'কতদিন?', de: 'Wie lange?' },
          who: 'Zillur',
          de: 'Mich interessiert, wie lange so eine Weiterbildung dauert.',
          en: 'I am interested in how long such training takes.',
          bn: 'আমি জানতে আগ্রহী, এমন একটি প্রশিক্ষণ কতদিন চলে।',
        },
      ],
    },
    {
      kind: 'roleplay',
      title: { en: 'At the BIZ counter', bn: 'BIZ-এর কাউন্টারে', de: 'Am Schalter im BIZ' },
      turns: [
        { who: 'Frau Klein', de: 'Was möchten Sie noch wissen?', en: 'What else would you like to know?', bn: 'আর কী জানতে চান?' },
        { who: 'Zillur', you: true, de: 'Können Sie mir sagen, wo Frau Weber sitzt?', en: 'Can you tell me where Frau Weber sits?', bn: 'আপনি কি বলতে পারবেন Frau Weber কোথায় বসেন?', extra: ['ist'] },
        { who: 'Frau Klein', de: 'Im zweiten Stock, Raum zweihundertvier.', en: 'On the second floor, room two hundred and four.', bn: 'তিনতলায়, ২০৪ নম্বর কক্ষে।' },
        { who: 'Zillur', you: true, de: 'Ich möchte noch wissen, ob ich meinen Lebenslauf mitbringen soll.', en: 'I would also like to know whether I should bring my CV.', bn: 'আরও জানতে চাই, আমাকে CV সাথে আনতে হবে কি না।', extra: ['muss'] },
        { who: 'Frau Klein', de: 'Ja, das ist eine gute Idee. Bis Donnerstag!', en: 'Yes, that is a good idea. See you on Thursday!', bn: 'হ্যাঁ, এটা ভালো বুদ্ধি। বৃহস্পতিবার দেখা হবে!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Frau Klein', de: 'Die Beratung im BIZ ist kostenlos.', en: 'The advice at the BIZ is free.', bn: 'BIZ-এ পরামর্শ বিনামূল্যে।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Können Sie mir sagen, ob ich einen Termin vereinbaren kann?', en: 'Can you tell me whether I can make an appointment?', bn: 'আপনি কি বলতে পারবেন, আমি অ্যাপয়েন্টমেন্ট নিতে পারব কি না?' } },
  ],
};

export const l2e3: Episode = {
  id: 'l2-e3',
  title: 'Meine Stärken',
  art: 'agency',
  summary: {
    en: 'Frau Weber asks about Zillur\u2019s strengths and weaknesses, and he compares himself with others.',
    bn: 'Frau Weber Zillur-এর শক্তি ও দুর্বলতা জানতে চান, আর সে নিজেকে অন্যদের সাথে তুলনা করে।',
    de: 'Frau Weber fragt nach Zillurs Stärken und Schwächen. Er vergleicht sich mit anderen.',
  },
  book: book2('soft skills and comparisons', 'সফট স্কিল ও তুলনা', 'Soft Skills und Vergleichen'),
  steps: [
    {
      kind: 'scene',
      art: 'agency',
      text: {
        en: 'Thursday, ten o\u2019clock, room 204. Frau Weber recognises Zillur at once and smiles. On her desk lies a short questionnaire about strengths and weaknesses.',
        bn: 'বৃহস্পতিবার, দশটা, ২০৪ নম্বর কক্ষ। Frau Weber Zillur-কে সঙ্গে সঙ্গে চিনে হাসেন। তাঁর টেবিলে শক্তি ও দুর্বলতা নিয়ে একটি ছোট প্রশ্নপত্র।',
        de: 'Donnerstag, zehn Uhr, Raum 204. Frau Weber erkennt Zillur sofort und lächelt. Auf ihrem Tisch liegt ein kurzer Fragebogen zu Stärken und Schwächen.',
      },
      line: { who: 'Frau Weber', de: 'Schön, Sie wiederzusehen, Herr Rahman!', en: 'Nice to see you again, Mr Rahman!', bn: 'আপনাকে আবার দেখে ভালো লাগলো, Herr Rahman!' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Frau Weber', de: 'Erzählen Sie mal: Was sind Ihre Stärken?', en: 'Tell me: what are your strengths?', bn: 'বলুন তো: আপনার শক্তির দিকগুলো কী?' },
        { who: 'Zillur', de: 'Ich bin lernbereit und zuverlässig. Neue Technik lerne ich schnell.', en: 'I am willing to learn and reliable. I learn new technology quickly.', bn: 'আমি শিখতে আগ্রহী ও নির্ভরযোগ্য। নতুন প্রযুক্তি আমি দ্রুত শিখি।' },
        { who: 'Frau Weber', de: 'Und Ihre Schwächen?', en: 'And your weaknesses?', bn: 'আর আপনার দুর্বলতা?' },
        { who: 'Zillur', de: 'Mein Deutsch ist noch nicht perfekt. Aber es wird jeden Monat besser.', en: 'My German is not perfect yet. But it gets better every month.', bn: 'আমার জার্মান এখনও নিখুঁত নয়। তবে প্রতি মাসে আরও ভালো হচ্ছে।' },
        { who: 'Frau Weber', de: 'Das stimmt! Ihr Deutsch ist heute viel besser als auf der Jobmesse.', en: 'That is true! Your German is much better today than at the job fair.', bn: 'সত্যি! চাকরি মেলার চেয়ে আজ আপনার জার্মান অনেক ভালো।' },
        { who: 'Zillur', de: 'Danke! Am wichtigsten ist mir, dass ich im Team gut kommuniziere.', en: 'Thank you! Most important to me is communicating well in the team.', bn: 'ধন্যবাদ! আমার কাছে সবচেয়ে জরুরি হলো টিমে ভালোভাবে যোগাযোগ করা।' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Frau Weber', de: 'Ihr Deutsch ist heute viel besser als auf der Jobmesse.', en: 'Your German is much better today than at the job fair.', bn: 'চাকরি মেলার চেয়ে আজ আপনার জার্মান অনেক ভালো।' },
      options: ['Ihr Deutsch ist heute viel besser als auf der Jobmesse.', 'Ihr Deutsch ist heute genauso gut wie auf der Jobmesse.', 'Ihr Deutsch war auf der Jobmesse am besten.'],
      answer: 0,
    },
    { kind: 'words', ids: ['staerke', 'schwaeche', 'lernbereit', 'zuverlaessig', 'teamfaehig', 'belastbar', 'eigeninitiativ', 'hilfsbereit', 'verantwortungsbewusst'] },
    {
      kind: 'match',
      prompt: { en: 'Which soft skill is it?', bn: 'কোন সফট স্কিল?', de: 'Welcher Soft Skill ist das?' },
      pairs: [
        ['teamfähig', 'arbeitet gern mit anderen zusammen'],
        ['belastbar', 'bleibt auch bei Stress ruhig'],
        ['zuverlässig', 'auf sie kann man sich verlassen'],
        ['eigeninitiativ', 'fängt Aufgaben selbst an'],
        ['hilfsbereit', 'hilft Kollegen gern'],
      ],
    },
    {
      kind: 'rule',
      title: { en: 'Comparing: wie, als, am -sten', bn: 'তুলনা: wie, als, am -sten', de: 'Vergleiche: wie, als, am -sten' },
      text: {
        en: 'Equal: genauso … wie. Different: adjective + -er + als. The most: am + adjective + -sten. Watch out: gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten. Short words often get an umlaut: groß – größer.',
        bn: 'সমান: genauso … wie। ভিন্ন: adjective + -er + als। সবচেয়ে: am + adjective + -sten। খেয়াল রাখুন: gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten। ছোট শব্দে প্রায়ই umlaut হয়: groß – größer।',
        de: 'Gleich: genauso … wie. Ungleich: -er als. Am meisten: am -sten. Unregelmäßig: gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten.',
      },
      examples: [
        { de: 'Karim ist genauso fleißig wie Zillur.', en: 'Karim is just as hard-working as Zillur.', bn: 'Karim Zillur-এর মতোই পরিশ্রমী।' },
        { de: 'Heute bin ich viel organisierter als vor drei Jahren.', en: 'Today I am much more organised than three years ago.', bn: 'তিন বছর আগের চেয়ে আজ আমি অনেক বেশি গোছানো।' },
        { de: 'Lena ist am geduldigsten in der ganzen Kita.', en: 'Lena is the most patient in the whole daycare.', bn: 'পুরো ডে-কেয়ারে Lena সবচেয়ে ধৈর্যশীল।' },
      ],
    },
    { kind: 'choice', question: 'Karim ist genauso geduldig ___ Lena.', options: ['wie', 'als', 'von'], answer: 0, why: { en: 'Equal: genauso … wie.', bn: 'সমান হলে: genauso … wie।', de: 'Gleich: genauso … wie.' } },
    { kind: 'choice', question: 'Heute bin ich organisierter ___ früher.', options: ['als', 'wie', 'denn'], answer: 0, why: { en: 'Comparative + als.', bn: 'Komparativ + als।', de: 'Komparativ + als.' } },
    { kind: 'choice', question: 'Von allen im Kurs lernt Karim am ___.', options: ['fleißigsten', 'fleißiger', 'fleißigste'], answer: 0, why: { en: 'Superlative with am: am fleißigsten.', bn: 'am দিয়ে Superlativ: am fleißigsten।', de: 'Superlativ: am fleißigsten.' } },
    { kind: 'choice', question: 'Ich arbeite ___ im Team als allein.', options: ['lieber', 'gerner', 'mehr gern'], answer: 0, why: { en: 'gern – lieber – am liebsten.', bn: 'gern – lieber – am liebsten।', de: 'gern – lieber – am liebsten.' } },
    { kind: 'build', prompt: { en: 'Build: "My German is better than a year ago."', bn: 'সাজান: "এক বছর আগের চেয়ে আমার জার্মান ভালো।"', de: 'Bauen Sie den Satz.' }, answer: ['Mein', 'Deutsch', 'ist', 'besser', 'als', 'vor', 'einem', 'Jahr.'], extra: ['wie'] },
    {
      kind: 'tip',
      title: { en: 'Strengths with proof, weaknesses with a plan', bn: 'শক্তির সাথে প্রমাণ, দুর্বলতার সাথে পরিকল্পনা', de: 'Stärken mit Beweis, Schwächen mit Plan' },
      text: {
        en: 'In interviews, name a strength and give a short example. Name a real weakness and say what you do about it. Learn these sentences for your own interviews.',
        bn: 'ইন্টারভিউতে একটি শক্তির কথা বলুন আর ছোট একটি উদাহরণ দিন। একটি সত্যিকারের দুর্বলতা বলুন আর এ নিয়ে কী করছেন তা বলুন। নিজের ইন্টারভিউয়ের জন্য এই বাক্যগুলো শিখুন।',
        de: 'Nennen Sie im Gespräch eine Stärke mit einem kurzen Beispiel und eine echte Schwäche mit Ihrem Plan dagegen. Lernen Sie diese Sätze für Ihre eigenen Gespräche.',
      },
      memorize: [
        {
          label: { en: 'Strength 1', bn: 'শক্তি ১', de: 'Stärke 1' },
          who: 'Zillur',
          de: 'Ich bin sehr lernbereit: Netzwerke lerne ich bei der Cisco Networking Academy und Windows Server in meinem eigenen Homelab.',
          en: 'I am very willing to learn: I learn networking at the Cisco Networking Academy and Windows Server in my own home lab.',
          bn: 'আমি শিখতে খুব আগ্রহী: নেটওয়ার্ক শিখি Cisco Networking Academy-তে আর Windows Server আমার নিজের হোমল্যাবে।',
        },
        {
          label: { en: 'Strength 2', bn: 'শক্তি ২', de: 'Stärke 2' },
          who: 'Zillur',
          de: 'Im 2nd-Level-Support habe ich komplexe Produktionsprobleme analysiert und gelöst.',
          en: 'In 2nd-level support I analysed and solved complex production problems.',
          bn: '2nd-level সাপোর্টে আমি জটিল প্রোডাকশন সমস্যা বিশ্লেষণ করে সমাধান করেছি।',
        },
        {
          label: { en: 'Strength 3', bn: 'শক্তি ৩', de: 'Stärke 3' },
          who: 'Zillur',
          de: 'Ich bin zuverlässig und arbeite gern im Team.',
          en: 'I am reliable and like working in a team.',
          bn: 'আমি নির্ভরযোগ্য আর টিমে কাজ করতে ভালোবাসি।',
        },
        {
          label: { en: 'Weakness', bn: 'দুর্বলতা', de: 'Schwäche' },
          who: 'Zillur',
          de: 'Mein Deutsch ist noch nicht perfekt, aber ich lerne jeden Tag und werde immer sicherer.',
          en: 'My German is not perfect yet, but I learn every day and get more and more confident.',
          bn: 'আমার জার্মান এখনও নিখুঁত নয়, তবে আমি প্রতিদিন শিখি আর ক্রমশ আরও আত্মবিশ্বাসী হচ্ছি।',
        },
      ],
    },
    {
      kind: 'roleplay',
      title: { en: 'Frau Weber asks more', bn: 'Frau Weber আরও জানতে চান', de: 'Frau Weber fragt weiter' },
      turns: [
        { who: 'Frau Weber', de: 'Wie würden Ihre Kollegen Sie beschreiben?', en: 'How would your colleagues describe you?', bn: 'আপনার সহকর্মীরা আপনাকে কীভাবে বর্ণনা করবেন?' },
        { who: 'Zillur', you: true, de: 'Sie würden sagen, dass ich hilfsbereit bin.', en: 'They would say that I am helpful.', bn: 'তাঁরা বলবেন যে আমি সাহায্য করতে প্রস্তুত থাকি।', extra: ['ist'] },
        { who: 'Frau Weber', de: 'Und was können Sie besser als viele andere?', en: 'And what can you do better than many others?', bn: 'আর কোন কাজ আপনি অনেকের চেয়ে ভালো পারেন?' },
        { who: 'Zillur', you: true, de: 'Ich finde Fehler schneller als viele andere.', en: 'I find errors faster than many others.', bn: 'আমি অনেকের চেয়ে দ্রুত ভুল খুঁজে পাই।', extra: ['wie'] },
        { who: 'Frau Weber', de: 'Das ist für einen Administrator sehr wichtig!', en: 'That is very important for an administrator!', bn: 'একজন অ্যাডমিনিস্ট্রেটরের জন্য এটা খুব জরুরি!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Lena', de: 'Ich arbeite lieber im Team.', en: 'I prefer working in a team.', bn: 'আমি টিমে কাজ করতে বেশি পছন্দ করি।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Ich bin zuverlässig und arbeite gern im Team.', en: 'I am reliable and like working in a team.', bn: 'আমি নির্ভরযোগ্য আর টিমে কাজ করতে ভালোবাসি।' } },
  ],
};

export const l2e4: Episode = {
  id: 'l2-e4',
  title: 'Lebenslanges Lernen',
  art: 'agency',
  summary: {
    en: 'Internship, further training or retraining? Frau Weber explains Zillur\u2019s options.',
    bn: 'ইন্টার্নশিপ, উচ্চতর প্রশিক্ষণ নাকি নতুন পেশার প্রশিক্ষণ? Frau Weber Zillur-কে সম্ভাবনাগুলো বোঝান।',
    de: 'Praktikum, Weiterbildung oder Umschulung? Frau Weber erklärt Zillurs Möglichkeiten.',
  },
  book: book2('lifelong learning and prepositions', 'আজীবন শিক্ষা ও প্রিপোজিশন', 'lebenslangem Lernen und Präpositionen'),
  steps: [
    {
      kind: 'scene',
      art: 'agency',
      text: {
        en: 'Frau Weber opens a folder: in Germany you never stop learning. There are internships, training, studies, further training, retraining – and Zillur needs the right path.',
        bn: 'Frau Weber একটি ফোল্ডার খোলেন: জার্মানিতে শেখা কখনও থামে না। ইন্টার্নশিপ, প্রশিক্ষণ, পড়াশোনা, উচ্চতর প্রশিক্ষণ, নতুন পেশার প্রশিক্ষণ – আর Zillur-কে সঠিক পথটি খুঁজতে হবে।',
        de: 'Frau Weber öffnet eine Mappe: In Deutschland lernt man nie aus. Es gibt Praktikum, Ausbildung, Studium, Weiterbildung, Umschulung – und Zillur braucht den richtigen Weg.',
      },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Frau Weber', de: 'Wie viel Berufserfahrung haben Sie?', en: 'How much work experience do you have?', bn: 'আপনার কত বছরের কাজের অভিজ্ঞতা আছে?' },
        { who: 'Zillur', de: 'Über drei Jahre als Software Engineer. Bei meiner letzten Firma war ich auch für den 2nd-Level-Support zuständig.', en: 'More than three years as a software engineer. At my last company I was also responsible for 2nd-level support.', bn: 'সফটওয়্যার ইঞ্জিনিয়ার হিসেবে তিন বছরের বেশি। আমার শেষ কোম্পানিতে আমি 2nd-level সাপোর্টেরও দায়িত্বে ছিলাম।' },
        { who: 'Frau Weber', de: 'Für Ihren Wunschberuf brauchen Sie keine neue Ausbildung. Aber ein Zertifikat hilft Ihnen sehr.', en: 'For your dream job you do not need new vocational training. But a certificate will help you a lot.', bn: 'আপনার পছন্দের পেশার জন্য নতুন প্রশিক্ষণ লাগবে না। তবে একটি সার্টিফিকেট আপনাকে অনেক সাহায্য করবে।' },
        { who: 'Zillur', de: 'Gibt es eine Weiterbildung ohne lange Pause vom Arbeitsmarkt?', en: 'Is there further training without a long break from the job market?', bn: 'চাকরির বাজার থেকে দীর্ঘ বিরতি ছাড়া কোনো প্রশিক্ষণ আছে কি?' },
        { who: 'Frau Weber', de: 'Ja. Durch einen Kurs bei einer IT-Akademie bekommen Sie ein anerkanntes Zertifikat. Und mit einem Praktikum sammeln Sie Praxis.', en: 'Yes. Through a course at an IT academy you get a recognised certificate. And with an internship you gain practice.', bn: 'হ্যাঁ। একটি IT একাডেমির কোর্সের মাধ্যমে আপনি স্বীকৃত সার্টিফিকেট পাবেন। আর ইন্টার্নশিপের মাধ্যমে বাস্তব অভিজ্ঞতা পাবেন।' },
        { who: 'Zillur', de: 'Ein Praktikum in einem echten Netzwerk – das klingt perfekt!', en: 'An internship in a real network – that sounds perfect!', bn: 'একটি আসল নেটওয়ার্কে ইন্টার্নশিপ – এটা দারুণ শোনাচ্ছে!' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Frau Weber', de: 'Für Ihren Wunschberuf brauchen Sie keine neue Ausbildung.', en: 'For your dream job you do not need new training.', bn: 'আপনার পছন্দের পেশার জন্য নতুন প্রশিক্ষণ লাগবে না।' },
      options: ['Für Ihren Wunschberuf brauchen Sie keine neue Ausbildung.', 'Für Ihren Wunschberuf brauchen Sie eine neue Ausbildung.', 'Für Ihren Beruf brauchen Sie kein Zertifikat.'],
      answer: 0,
    },
    { kind: 'words', ids: ['praktikum', 'fortbildung', 'umschulung', 'wunschberuf', 'zugangsvoraussetzungen', 'schichtdienst'] },
    {
      kind: 'match',
      prompt: { en: 'Which way of learning is it?', bn: 'কোন ধরনের শেখা?', de: 'Welcher Lernweg ist das?' },
      pairs: [
        ['das Praktikum', 'einen Beruf im Betrieb ausprobieren'],
        ['die Umschulung', 'einen ganz neuen Beruf lernen'],
        ['die Weiterbildung', 'im eigenen Beruf noch mehr lernen'],
        ['das Studium', 'an einer Hochschule lernen'],
        ['die duale Ausbildung', 'im Betrieb und in der Berufsschule lernen'],
      ],
    },
    {
      kind: 'rule',
      title: { en: 'Prepositions with a fixed case', bn: 'নির্দিষ্ট কারকের প্রিপোজিশন', de: 'Präpositionen mit festem Kasus' },
      text: {
        en: 'Always dative: aus, außer, bei, mit, nach, seit, von, zu. Always accusative: bis, durch, für, gegen, ohne, um. Learn them as two little songs!',
        bn: 'সবসময় Dativ: aus, außer, bei, mit, nach, seit, von, zu। সবসময় Akkusativ: bis, durch, für, gegen, ohne, um। দুটি ছোট গানের মতো মুখস্থ করুন!',
        de: 'Immer Dativ: aus, außer, bei, mit, nach, seit, von, zu. Immer Akkusativ: bis, durch, für, gegen, ohne, um.',
      },
      examples: [
        { de: 'Seit einem Jahr lerne ich mit meinem Lernpartner.', en: 'For a year I have been studying with my study partner.', bn: 'এক বছর ধরে আমি আমার পড়ার সঙ্গীর সাথে পড়ছি।' },
        { de: 'Durch das Praktikum lerne ich den Beruf kennen.', en: 'Through the internship I get to know the job.', bn: 'ইন্টার্নশিপের মাধ্যমে আমি পেশাটি চিনতে পারি।' },
        { de: 'Ohne einen Plan ist die Jobsuche schwer.', en: 'Without a plan the job search is hard.', bn: 'পরিকল্পনা ছাড়া চাকরি খোঁজা কঠিন।' },
      ],
    },
    { kind: 'choice', question: 'Ich arbeite ___ vier Jahren in der IT.', options: ['seit', 'für', 'vor'], answer: 0, why: { en: 'Something that started in the past and still goes on: seit + dative.', bn: 'অতীতে শুরু হয়ে এখনও চলছে: seit + Dativ।', de: 'Beginn in der Vergangenheit, dauert noch an: seit + Dativ.' } },
    { kind: 'choice', question: 'Ohne ___ Zertifikat ist es schwerer.', options: ['ein', 'einem', 'einen'], answer: 0, why: { en: 'ohne + accusative; das Zertifikat → ein Zertifikat.', bn: 'ohne + Akkusativ; das Zertifikat → ein Zertifikat।', de: 'ohne + Akkusativ: ein Zertifikat.' } },
    { kind: 'choice', question: 'Am Dienstag habe ich einen Termin ___ meiner Beraterin.', options: ['bei', 'zu', 'für'], answer: 0, why: { en: 'An appointment with a person: bei + dative.', bn: 'কারও সাথে অ্যাপয়েন্টমেন্ট: bei + Dativ।', de: 'Termin bei + Person (Dativ).' } },
    { kind: 'build', prompt: { en: 'Build: "Through the internship I get to know a real network."', bn: 'সাজান: "ইন্টার্নশিপের মাধ্যমে আমি একটি আসল নেটওয়ার্ক চিনতে পারি।"', de: 'Bauen Sie den Satz.' }, answer: ['Durch', 'das', 'Praktikum', 'lerne', 'ich', 'ein', 'echtes', 'Netzwerk', 'kennen.'], extra: ['dem'] },
    {
      kind: 'roleplay',
      title: { en: 'Lena calls in the evening', bn: 'সন্ধ্যায় Lena ফোন করে', de: 'Lena ruft abends an' },
      turns: [
        { who: 'Lena', de: 'Und, wie war die Beratung?', en: 'So, how was the advice appointment?', bn: 'তো, পরামর্শ কেমন হলো?' },
        { who: 'Zillur', you: true, de: 'Sehr gut! Frau Weber hat mir ein Praktikum empfohlen.', en: 'Very good! Frau Weber recommended an internship to me.', bn: 'খুব ভালো! Frau Weber আমাকে একটি ইন্টার্নশিপের পরামর্শ দিয়েছেন।', extra: ['mich'] },
        { who: 'Lena', de: 'Super! Bei welcher Firma?', en: 'Great! At which company?', bn: 'দারুণ! কোন কোম্পানিতে?' },
        { who: 'Zillur', you: true, de: 'Bei einem Systemhaus hier in Dortmund.', en: 'At an IT services company here in Dortmund.', bn: 'এখানে Dortmund-এর একটি IT সার্ভিস কোম্পানিতে।', extra: ['einen'] },
        { who: 'Lena', de: 'Und danach?', en: 'And after that?', bn: 'আর তারপর?' },
        { who: 'Zillur', you: true, de: 'Danach mache ich einen Kurs für Netzwerktechnik.', en: 'After that I will do a course in network technology.', bn: 'তারপর আমি নেটওয়ার্ক প্রযুক্তির একটি কোর্স করব।', extra: ['einem'] },
        { who: 'Lena', de: 'Klingt nach einem guten Plan!', en: 'Sounds like a good plan!', bn: 'ভালো পরিকল্পনা মনে হচ্ছে!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Zillur', de: 'Seit einem Jahr lerne ich mit Karim.', en: 'For a year I have been studying with Karim.', bn: 'এক বছর ধরে আমি Karim-এর সাথে পড়ছি।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Durch ein Praktikum sammle ich Praxis.', en: 'Through an internship I gain practical experience.', bn: 'ইন্টার্নশিপের মাধ্যমে আমি বাস্তব অভিজ্ঞতা অর্জন করি।' } },
  ],
};
