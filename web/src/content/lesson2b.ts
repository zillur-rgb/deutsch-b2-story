import { book2 } from './lesson2a';
import type { Episode } from './types';

export const l2e5: Episode = {
  id: 'l2-e5',
  title: 'Karims Anerkennung',
  art: 'cafe',
  summary: {
    en: 'Karim wants his engineering degree recognised in Germany, and Zillur helps him with the papers.',
    bn: 'Karim জার্মানিতে তার ইঞ্জিনিয়ারিং ডিগ্রির স্বীকৃতি চায়, আর Zillur কাগজপত্রে তাকে সাহায্য করে।',
    de: 'Karim möchte seinen Ingenieursabschluss anerkennen lassen. Zillur hilft ihm mit den Unterlagen.',
  },
  book: book2('professional recognition and verbs with dative and accusative', 'পেশাগত স্বীকৃতি ও Dativ-Akkusativ verb', 'beruflicher Anerkennung und Verben mit Dativ und Akkusativ'),
  steps: [
    {
      kind: 'scene',
      art: 'cafe',
      text: {
        en: 'In his home country Karim was an electrical engineer. In Germany his degree first has to be checked: is it equal to a German degree? That official process is called "berufliche Anerkennung".',
        bn: 'নিজের দেশে Karim একজন ইলেকট্রিক্যাল ইঞ্জিনিয়ার ছিল। জার্মানিতে আগে তার ডিগ্রি যাচাই করতে হবে: এটা কি জার্মান ডিগ্রির সমান? এই সরকারি প্রক্রিয়াকে বলে "berufliche Anerkennung"।',
        de: 'In seinem Heimatland war Karim Elektroingenieur. In Deutschland wird zuerst geprüft, ob sein Abschluss gleichwertig ist. Dieses offizielle Verfahren heißt berufliche Anerkennung.',
      },
      line: { who: 'Karim', de: 'Zillur, ich habe gute Nachrichten!', en: 'Zillur, I have good news!', bn: 'Zillur, ভালো খবর আছে!' },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Karim', de: 'Ich war heute bei der Beratungsstelle für Anerkennung.', en: 'Today I was at the advice centre for recognition.', bn: 'আজ আমি স্বীকৃতির পরামর্শ কেন্দ্রে গিয়েছিলাম।' },
        { who: 'Zillur', de: 'Toll! Was hat man dir dort erklärt?', en: 'Great! What did they explain to you there?', bn: 'দারুণ! ওখানে তোমাকে কী বুঝিয়ে বলল?' },
        { who: 'Karim', de: 'Die Beraterin hat mir das Verfahren erklärt und mir meinen Ansprechpartner genannt.', en: 'The adviser explained the procedure to me and gave me the name of my contact person.', bn: 'পরামর্শদাতা আমাকে প্রক্রিয়াটি বুঝিয়েছেন আর আমার যোগাযোগের ব্যক্তির নাম বলেছেন।' },
        { who: 'Zillur', de: 'Und was musst du jetzt machen?', en: 'And what do you have to do now?', bn: 'আর এখন তোমাকে কী করতে হবে?' },
        { who: 'Karim', de: 'Ich muss meine Zeugnisse übersetzen lassen und einen Antrag stellen. Das dauert ein paar Monate.', en: 'I have to get my certificates translated and submit an application. It takes a few months.', bn: 'আমার সনদগুলো অনুবাদ করাতে হবে আর একটি আবেদন জমা দিতে হবে। এতে কয়েক মাস লাগে।' },
        { who: 'Zillur', de: 'Ich helfe dir gern. Ich empfehle dir einen Ordner für alle Unterlagen!', en: 'I am happy to help you. I recommend a folder for all your documents!', bn: 'আমি খুশি মনে সাহায্য করব। সব কাগজপত্রের জন্য একটি ফোল্ডার রাখার পরামর্শ দিচ্ছি!' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Karim', de: 'Ich muss meine Zeugnisse übersetzen lassen.', en: 'I have to get my certificates translated.', bn: 'আমার সনদগুলো অনুবাদ করাতে হবে।' },
      options: ['Ich muss meine Zeugnisse übersetzen lassen.', 'Ich muss meine Zeugnisse selbst übersetzen.', 'Ich muss meinen Lebenslauf schreiben lassen.'],
      answer: 0,
    },
    { kind: 'words', ids: ['anerkennung', 'berufsabschluss', 'antrag', 'beantragen', 'unterlagen', 'zeugnis', 'lebenslauf'] },
    {
      kind: 'rule',
      title: { en: 'Verbs with dative, accusative or both', bn: 'Dativ, Akkusativ বা দুটোই নেয় এমন verb', de: 'Verben mit Dativ, Akkusativ oder beidem' },
      text: {
        en: 'Most verbs take an accusative object (brauchen, beantragen, besuchen). A few take the dative (helfen, gefallen, antworten, danken). Some take both: the person in the dative, the thing in the accusative (erklären, empfehlen, zeigen, geben).',
        bn: 'বেশিরভাগ verb Akkusativ নেয় (brauchen, beantragen, besuchen)। কিছু verb Dativ নেয় (helfen, gefallen, antworten, danken)। কিছু দুটোই নেয়: ব্যক্তি Dativ-এ, বস্তু Akkusativ-এ (erklären, empfehlen, zeigen, geben)।',
        de: 'Die meisten Verben haben ein Akkusativobjekt. Wenige brauchen den Dativ (helfen, gefallen, antworten). Bei erklären, empfehlen, zeigen steht die Person im Dativ, die Sache im Akkusativ.',
      },
      examples: [
        { de: 'Ich helfe dir.', en: 'I help you.', bn: 'আমি তোমাকে সাহায্য করি।' },
        { de: 'Karim beantragt die Anerkennung.', en: 'Karim applies for recognition.', bn: 'Karim স্বীকৃতির জন্য আবেদন করে।' },
        { de: 'Die Beraterin erklärt ihm das Verfahren.', en: 'The adviser explains the procedure to him.', bn: 'পরামর্শদাতা তাকে প্রক্রিয়াটি বুঝিয়ে বলেন।' },
      ],
    },
    {
      kind: 'match',
      prompt: { en: 'Which document is it?', bn: 'কোন কাগজ?', de: 'Welches Dokument ist das?' },
      pairs: [
        ['das Zeugnis', 'zeigt Noten oder die Arbeit'],
        ['der Lebenslauf', 'zeigt den beruflichen Weg'],
        ['der Antrag', 'ein offizielles Formular'],
        ['die Übersetzung', 'der Text in einer anderen Sprache'],
      ],
    },
    { kind: 'choice', question: 'Kannst du ___ bitte helfen?', options: ['mir', 'mich', 'ich'], answer: 0, why: { en: 'helfen takes the dative: mir.', bn: 'helfen Dativ নেয়: mir।', de: 'helfen + Dativ: mir.' } },
    { kind: 'choice', question: 'Die Beraterin erklärt ___ das Verfahren.', options: ['ihm', 'ihn', 'er'], answer: 0, why: { en: 'The person gets the dative: ihm.', bn: 'ব্যক্তি Dativ-এ: ihm।', de: 'Person im Dativ: ihm.' } },
    { kind: 'choice', question: 'Karim braucht ___ Übersetzer.', options: ['einen', 'einem', 'ein'], answer: 0, why: { en: 'brauchen + accusative; der Übersetzer → einen.', bn: 'brauchen + Akkusativ; der Übersetzer → einen।', de: 'brauchen + Akkusativ: einen Übersetzer.' } },
    { kind: 'build', prompt: { en: 'Build: "I recommend an advice centre to you."', bn: 'সাজান: "আমি তোমাকে একটি পরামর্শ কেন্দ্রের কথা বলছি।"', de: 'Bauen Sie den Satz.' }, answer: ['Ich', 'empfehle', 'dir', 'eine', 'Beratungsstelle.'], extra: ['dich'] },
    {
      kind: 'roleplay',
      title: { en: 'Sorting Karim\u2019s papers', bn: 'Karim-এর কাগজপত্র গোছানো', de: 'Karims Unterlagen sortieren' },
      turns: [
        { who: 'Karim', de: 'Welche Unterlagen brauche ich denn?', en: 'So which documents do I need?', bn: 'তাহলে আমার কোন কোন কাগজ লাগবে?' },
        { who: 'Zillur', you: true, de: 'Du brauchst dein Zeugnis und deinen Lebenslauf.', en: 'You need your certificate and your CV.', bn: 'তোমার সনদ আর CV লাগবে।', extra: ['deinem'] },
        { who: 'Karim', de: 'Und wer übersetzt mir das?', en: 'And who will translate it for me?', bn: 'আর কে আমার জন্য এগুলো অনুবাদ করবে?' },
        { who: 'Zillur', you: true, de: 'Die Beratungsstelle nennt dir einen Übersetzer.', en: 'The advice centre will give you the name of a translator.', bn: 'পরামর্শ কেন্দ্র তোমাকে একজন অনুবাদকের নাম বলবে।', extra: ['dich'] },
        { who: 'Karim', de: 'Danke, Zillur. Du bist ein echter Freund!', en: 'Thanks, Zillur. You are a true friend!', bn: 'ধন্যবাদ, Zillur। তুমি সত্যিকারের বন্ধু!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Karim', de: 'Ich beantrage die Anerkennung.', en: 'I am applying for recognition.', bn: 'আমি স্বীকৃতির জন্য আবেদন করছি।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Kannst du mir bitte die Unterlagen zeigen?', en: 'Can you please show me the documents?', bn: 'তুমি কি আমাকে কাগজপত্রগুলো দেখাতে পারবে?' } },
  ],
};

export const l2e6: Episode = {
  id: 'l2-e6',
  title: 'Mein beruflicher Weg',
  art: 'home',
  summary: {
    en: 'Zillur writes about the advice meeting and his own career path, in the past tense.',
    bn: 'Zillur পরামর্শ সভা আর নিজের পেশাগত পথ নিয়ে অতীত কালে লেখে।',
    de: 'Zillur schreibt über die Beratung und seinen beruflichen Weg – in der Vergangenheit.',
  },
  book: book2('Perfekt, Präteritum and the detailed CV', 'Perfekt, Präteritum ও বিস্তারিত CV', 'Perfekt, Präteritum und dem ausführlichen Lebenslauf'),
  steps: [
    {
      kind: 'scene',
      art: 'home',
      text: {
        en: 'In the evening Zillur sits at his laptop. He writes an email to Lena about the meeting, and Frau Weber asked him for a detailed CV: a short text about his path, not just a table.',
        bn: 'সন্ধ্যায় Zillur ল্যাপটপে বসে। সে Lena-কে পরামর্শ সভা নিয়ে ইমেইল লেখে, আর Frau Weber তার কাছে একটি বিস্তারিত CV চেয়েছেন: শুধু টেবিল নয়, তার পথ নিয়ে একটি ছোট লেখা।',
        de: 'Am Abend sitzt Zillur am Laptop. Er schreibt Lena eine E-Mail über die Beratung. Außerdem möchte Frau Weber einen ausführlichen Lebenslauf: einen kurzen Text über seinen Weg, nicht nur eine Tabelle.',
      },
    },
    {
      kind: 'story',
      lines: [
        { who: 'Zillur', de: 'Liebe Lena, gestern war ich bei der Berufsberatung.', en: 'Dear Lena, yesterday I went to the career advice centre.', bn: 'প্রিয় Lena, গতকাল আমি ক্যারিয়ার পরামর্শ কেন্দ্রে গিয়েছিলাম।' },
        { who: 'Zillur', de: 'Frau Weber nahm sich viel Zeit und stellte mir viele Fragen.', en: 'Frau Weber took a lot of time and asked me many questions.', bn: 'Frau Weber অনেক সময় দিলেন আর আমাকে অনেক প্রশ্ন করলেন।' },
        { who: 'Zillur', de: 'Sie empfahl mir ein Praktikum und einen Kurs mit Zertifikat.', en: 'She recommended an internship and a course with a certificate.', bn: 'তিনি আমাকে একটি ইন্টার্নশিপ আর সার্টিফিকেটসহ একটি কোর্সের পরামর্শ দিলেন।' },
        { who: 'Zillur', de: 'Vorher wusste ich nicht, wo ich anfangen sollte. Jetzt habe ich einen Plan!', en: 'Before, I did not know where to start. Now I have a plan!', bn: 'আগে জানতাম না কোথা থেকে শুরু করব। এখন আমার একটি পরিকল্পনা আছে!' },
        { who: 'Zillur', de: 'Viele Grüße und bis bald, Zillur', en: 'Best wishes and see you soon, Zillur', bn: 'শুভেচ্ছা, শিগগিরই দেখা হবে, Zillur' },
      ],
    },
    {
      kind: 'listen',
      line: { who: 'Zillur', de: 'Sie empfahl mir ein Praktikum.', en: 'She recommended an internship to me.', bn: 'তিনি আমাকে একটি ইন্টার্নশিপের পরামর্শ দিলেন।' },
      options: ['Sie empfahl mir ein Praktikum.', 'Sie empfiehlt mir ein Praktikum.', 'Sie hat mir ein Studium empfohlen.'],
      answer: 0,
    },
    {
      kind: 'rule',
      title: { en: 'Perfekt or Präteritum?', bn: 'Perfekt নাকি Präteritum?', de: 'Perfekt oder Präteritum?' },
      text: {
        en: 'Speaking (and personal emails): Perfekt – "Ich habe gestern gearbeitet." Formal writing, reports, a detailed CV, newspapers: Präteritum – "Ich arbeitete von früh bis spät." With sein, haben and modal verbs, people use the Präteritum in speech too: war, hatte, musste, wollte.',
        bn: 'কথায় (আর ব্যক্তিগত ইমেইলে): Perfekt – "Ich habe gestern gearbeitet." আনুষ্ঠানিক লেখা, রিপোর্ট, বিস্তারিত CV, সংবাদপত্রে: Präteritum – "Ich arbeitete von früh bis spät." sein, haben আর modal verb-এর ক্ষেত্রে কথাতেও Präteritum চলে: war, hatte, musste, wollte।',
        de: 'Gesprochen: meist Perfekt. Geschrieben (Bericht, ausführlicher Lebenslauf, Zeitung): Präteritum. Bei sein, haben und Modalverben auch mündlich: war, hatte, musste.',
      },
      examples: [
        { de: 'Ich habe gestern lange gearbeitet.', en: 'I worked long hours yesterday.', bn: 'গতকাল আমি অনেকক্ষণ কাজ করেছি।' },
        { de: 'Nach der Schule lernte sie den Beruf der Erzieherin.', en: 'After school she trained as a childcare worker.', bn: 'স্কুলের পর সে শিশু-শিক্ষিকার পেশা শিখল।' },
        { de: 'Ich war bei der Beratung und hatte viele Fragen.', en: 'I was at the advice centre and had many questions.', bn: 'আমি পরামর্শ কেন্দ্রে ছিলাম আর আমার অনেক প্রশ্ন ছিল।' },
      ],
    },
    {
      kind: 'match',
      prompt: { en: 'Infinitive and Präteritum: match.', bn: 'Infinitiv আর Präteritum মেলান।', de: 'Infinitiv und Präteritum: Ordnen Sie zu.' },
      pairs: [
        ['gehen', 'ging'],
        ['kommen', 'kam'],
        ['nehmen', 'nahm'],
        ['finden', 'fand'],
        ['empfehlen', 'empfahl'],
        ['wissen', 'wusste'],
      ],
    },
    { kind: 'choice', question: 'Gestern ___ ich bei der Berufsberatung.', options: ['war', 'bin', 'wurde'], answer: 0, why: { en: 'Past of sein: war.', bn: 'sein-এর অতীত: war।', de: 'Präteritum von sein: war.' } },
    { kind: 'choice', question: 'Im Gespräch sagt man: „Ich ___ gestern lange ___."', options: ['habe … gearbeitet', 'hatte … arbeitet', 'bin … gearbeitet'], answer: 0, why: { en: 'Speaking: Perfekt with haben + Partizip II.', bn: 'কথায়: haben + Partizip II দিয়ে Perfekt।', de: 'Mündlich: Perfekt mit haben + Partizip II.' } },
    { kind: 'choice', question: 'Präteritum von „übernehmen": Dort ___ ich oft den Nachtdienst.', options: ['übernahm', 'übernehmte', 'übernommen'], answer: 0, why: { en: 'nehmen → nahm, so übernehmen → übernahm.', bn: 'nehmen → nahm, তাই übernehmen → übernahm।', de: 'nehmen → nahm, also übernahm.' } },
    { kind: 'build', prompt: { en: 'Build the sentence in the Präteritum: "Before, I did not know where to start."', bn: 'Präteritum-এ সাজান: "আগে জানতাম না কোথা থেকে শুরু করব।"', de: 'Bauen Sie den Satz im Präteritum.' }, answer: ['Vorher', 'wusste', 'ich', 'nicht,', 'wo', 'ich', 'anfangen', 'sollte.'], extra: ['weiß'] },
    {
      kind: 'tip',
      title: { en: 'Your detailed CV', bn: 'আপনার বিস্তারিত CV', de: 'Ihr ausführlicher Lebenslauf' },
      text: {
        en: 'Some employers ask for a detailed CV as running text. Write it in the Präteritum. Here are six sentences about your path to learn by heart.',
        bn: 'কিছু নিয়োগকর্তা লেখার আকারে বিস্তারিত CV চান। এটি Präteritum-এ লিখুন। মুখস্থ করার জন্য আপনার পথ নিয়ে ছয়টি বাক্য এখানে।',
        de: 'Manche Arbeitgeber möchten einen ausführlichen Lebenslauf als Fließtext. Schreiben Sie ihn im Präteritum. Hier sind sechs Sätze über Ihren Weg zum Auswendiglernen.',
      },
      memorize: [
        {
          label: { en: 'Degree', bn: 'ডিগ্রি', de: 'Studium' },
          who: 'Zillur',
          de: 'Von 2015 bis 2019 studierte ich Computer Science and Engineering in Bangladesch und machte meinen Bachelor.',
          en: 'From 2015 to 2019 I studied Computer Science and Engineering in Bangladesh and earned my bachelor\u2019s degree.',
          bn: '২০১৫ থেকে ২০১৯ পর্যন্ত আমি বাংলাদেশে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং পড়েছি এবং ব্যাচেলর ডিগ্রি নিয়েছি।',
        },
        {
          label: { en: 'First job', bn: 'প্রথম চাকরি', de: 'Erste Stelle' },
          who: 'Zillur',
          de: 'Danach arbeitete ich als Frontend-Entwickler für Desseinlab in London.',
          en: 'After that I worked as a frontend developer for Desseinlab in London.',
          bn: 'এরপর আমি লন্ডনের Desseinlab-এ ফ্রন্টএন্ড ডেভেলপার হিসেবে কাজ করেছি।',
        },
        {
          label: { en: 'Soest', bn: 'Soest', de: 'Soest' },
          who: 'Zillur',
          de: 'Ab 2021 studierte ich Wirtschaftsinformatik in Soest, aber 2022 bekam ich eine Stelle als Softwareentwickler.',
          en: 'From 2021 I studied business informatics in Soest, but in 2022 I got a job as a software developer.',
          bn: '২০২১ থেকে আমি Soest-এ বিজনেস ইনফরমেটিক্স পড়েছি, কিন্তু ২০২২ সালে সফটওয়্যার ডেভেলপার হিসেবে চাকরি পেয়েছি।',
        },
        {
          label: { en: 'Experience', bn: 'অভিজ্ঞতা', de: 'Erfahrung' },
          who: 'Zillur',
          de: 'Von 2022 bis 2026 arbeitete ich als Software Engineer für drei Firmen, zuletzt bei der lingoking GmbH.',
          en: 'From 2022 to 2026 I worked as a software engineer for three companies, most recently at lingoking GmbH.',
          bn: '২০২২ থেকে ২০২৬ পর্যন্ত আমি তিনটি কোম্পানিতে সফটওয়্যার ইঞ্জিনিয়ার হিসেবে কাজ করেছি, সর্বশেষ lingoking GmbH-এ।',
        },
        {
          label: { en: 'Support', bn: 'সাপোর্ট', de: 'Support' },
          who: 'Zillur',
          de: 'Dort war ich auch für den 2nd-Level-Support verantwortlich und löste Probleme im Live-System.',
          en: 'There I was also responsible for 2nd-level support and solved problems in the live system.',
          bn: 'সেখানে আমি 2nd-level সাপোর্টেরও দায়িত্বে ছিলাম এবং লাইভ সিস্টেমের সমস্যা সমাধান করতাম।',
        },
        {
          label: { en: 'New path', bn: 'নতুন পথ', de: 'Neuer Weg' },
          who: 'Zillur',
          de: 'Ende 2026 begann ich mit der Cisco Networking Academy und baute ein Homelab mit Windows Server 2025 auf.',
          en: 'At the end of 2026 I started the Cisco Networking Academy and built a home lab with Windows Server 2025.',
          bn: '২০২৬ সালের শেষে আমি Cisco Networking Academy শুরু করি এবং Windows Server 2025 দিয়ে একটি হোমল্যাব তৈরি করি।',
        },
      ],
    },
    {
      kind: 'roleplay',
      title: { en: 'Karim is curious (speaking: Perfekt)', bn: 'Karim জানতে চায় (কথায়: Perfekt)', de: 'Karim ist neugierig (mündlich: Perfekt)' },
      turns: [
        { who: 'Karim', de: 'Was hast du eigentlich studiert?', en: 'What did you actually study?', bn: 'তুমি আসলে কী পড়েছিলে?' },
        { who: 'Zillur', you: true, de: 'Ich habe in Bangladesch Informatik studiert.', en: 'I studied computer science in Bangladesh.', bn: 'আমি বাংলাদেশে কম্পিউটার সায়েন্স পড়েছি।', extra: ['studierte'] },
        { who: 'Karim', de: 'Und in Soest hast du doch noch einmal studiert. Warum hast du dort aufgehört?', en: 'And you studied again in Soest. Why did you stop there?', bn: 'আর Soest-এ তো আবার পড়েছিলে। ওখানে কেন ছেড়ে দিলে?' },
        { who: 'Zillur', you: true, de: 'Ich habe eine Stelle als Entwickler bekommen.', en: 'I got a job as a developer.', bn: 'আমি ডেভেলপার হিসেবে একটি চাকরি পেয়েছিলাম।', extra: ['bekam'] },
        { who: 'Karim', de: 'Das war bestimmt die richtige Entscheidung!', en: 'That was surely the right decision!', bn: 'নিশ্চয়ই এটা সঠিক সিদ্ধান্ত ছিল!' },
      ],
    },
    { kind: 'dictate', line: { who: 'Zillur', de: 'Frau Weber empfahl mir ein Praktikum.', en: 'Frau Weber recommended an internship to me.', bn: 'Frau Weber আমাকে একটি ইন্টার্নশিপের পরামর্শ দিলেন।' } },
    { kind: 'speak', line: { who: 'Zillur', de: 'Dort war ich auch für den 2nd-Level-Support verantwortlich.', en: 'There I was also responsible for 2nd-level support.', bn: 'সেখানে আমি 2nd-level সাপোর্টেরও দায়িত্বে ছিলাম।' } },
    {
      kind: 'write',
      task: { en: 'Write a short detailed CV about yourself (4–6 sentences, Präteritum).', bn: 'নিজের সম্পর্কে একটি ছোট বিস্তারিত CV লিখুন (৪–৬ বাক্য, Präteritum)।', de: 'Schreiben Sie einen kurzen ausführlichen Lebenslauf über sich (4–6 Sätze, Präteritum).' },
      model: 'Von 2015 bis 2019 studierte ich Computer Science and Engineering in Bangladesch. Danach arbeitete ich als Frontend-Entwickler für Desseinlab in London. Ab 2021 studierte ich Wirtschaftsinformatik in Soest, aber 2022 bekam ich eine Stelle als Softwareentwickler. Bis 2026 arbeitete ich für drei Firmen, zuletzt bei der lingoking GmbH. Dort modernisierten wir eine große Plattform, und ich war auch für den 2nd-Level-Support verantwortlich. Ende 2026 begann ich mit der Cisco Networking Academy und baute ein Homelab mit Windows Server 2025 auf.',
      checklist: [
        { en: 'Dates or years for each step.', bn: 'প্রতিটি ধাপে তারিখ বা বছর।', de: 'Jahreszahlen für jeden Schritt.' },
        { en: 'Verbs in the Präteritum (studierte, arbeitete, bekam).', bn: 'Präteritum-এ verb (studierte, arbeitete, bekam)।', de: 'Verben im Präteritum.' },
      ],
    },
  ],
};

export const l2test: Episode = {
  id: 'l2-test',
  title: 'Test: Lektion 2',
  art: 'office',
  summary: {
    en: 'Check what you remember: a training offer, a phone message and an email to an academy.',
    bn: 'যা শিখলেন তা যাচাই করুন: একটি প্রশিক্ষণের অফার, একটি ফোন বার্তা আর একটি একাডেমিকে ইমেইল।',
    de: 'Lernzielkontrolle: ein Weiterbildungsangebot, eine Telefonnachricht und eine E-Mail an eine Akademie.',
  },
  book: {
    en: 'Now do the Lernzielkontrolle 2 in your Arbeitsbuch (after page 233).',
    bn: 'এবার Arbeitsbuch-এ Lernzielkontrolle 2 করুন (২৩৩ পৃষ্ঠার পরে)।',
    de: 'Machen Sie jetzt die Lernzielkontrolle 2 im Arbeitsbuch (nach Seite 233).',
  },
  steps: [
    {
      kind: 'story',
      lines: [
        {
          who: 'Erzähler',
          de: 'IT-Akademie Ruhr – Weiterbildung „Netzwerkadministration". Sie möchten sich beruflich weiterentwickeln? In sechs Monaten lernen Sie Netzwerke, Server und IT-Sicherheit. Der Kurs findet von Montag bis Freitag von 8:30 bis 15:30 Uhr statt, auch online. Sie brauchen Erfahrung in der IT und Deutsch auf B2-Niveau. Am Ende machen Sie eine Prüfung und bekommen ein Zertifikat. Die Weiterbildung kann von der Agentur für Arbeit gefördert werden.',
          en: 'IT Academy Ruhr – further training "Network administration". Want to develop your career? In six months you learn networks, servers and IT security. The course runs Monday to Friday, 8:30 to 15:30, also online. You need IT experience and German at B2 level. At the end you take an exam and get a certificate. The training can be funded by the employment agency.',
          bn: 'IT-Akademie Ruhr – প্রশিক্ষণ "নেটওয়ার্ক অ্যাডমিনিস্ট্রেশন"। পেশায় এগোতে চান? ছয় মাসে আপনি নেটওয়ার্ক, সার্ভার ও IT নিরাপত্তা শিখবেন। কোর্স সোমবার থেকে শুক্রবার, ৮:৩০ থেকে ১৫:৩০, অনলাইনেও। IT-তে অভিজ্ঞতা আর B2 স্তরের জার্মান লাগবে। শেষে পরীক্ষা দিয়ে সার্টিফিকেট পাবেন। কর্মসংস্থান অফিস এই প্রশিক্ষণের খরচ বহন করতে পারে।',
        },
      ],
    },
    { kind: 'choice', question: 'Die Weiterbildung dauert ein Jahr.', options: ['richtig', 'falsch'], answer: 1, why: { en: 'It takes six months.', bn: 'এটা ছয় মাসের।', de: 'Sie dauert sechs Monate.' } },
    { kind: 'choice', question: 'Man kann den Kurs auch online machen.', options: ['richtig', 'falsch'], answer: 0, why: { en: 'The text says "auch online".', bn: 'লেখায় "auch online" আছে।', de: 'Im Text steht: auch online.' } },
    { kind: 'choice', question: 'Für den Kurs braucht man kein Vorwissen.', options: ['richtig', 'falsch'], answer: 1, why: { en: 'You need IT experience and B2 German.', bn: 'IT অভিজ্ঞতা আর B2 জার্মান লাগবে।', de: 'Man braucht IT-Erfahrung und B2.' } },
    { kind: 'choice', question: 'Die Teilnehmer müssen den Kurs immer selbst bezahlen.', options: ['richtig', 'falsch'], answer: 1, why: { en: 'The employment agency can fund it.', bn: 'কর্মসংস্থান অফিস খরচ দিতে পারে।', de: 'Die Agentur für Arbeit kann ihn fördern.' } },
    {
      kind: 'listen',
      line: { who: 'Frau Weber', de: 'Herr Rahman, hier ist Weber. Die Akademie hat noch einen Platz im Kurs ab März. Bitte schicken Sie mir bis Freitag Ihren Lebenslauf.', en: 'Mr Rahman, this is Weber. The academy still has a place in the course from March. Please send me your CV by Friday.', bn: 'Herr Rahman, আমি Weber বলছি। একাডেমিতে মার্চ থেকে শুরু কোর্সে এখনও একটি জায়গা আছে। অনুগ্রহ করে শুক্রবারের মধ্যে আপনার CV পাঠান।' },
      question: { en: 'Listen to the voicemail. What is right?', bn: 'ভয়েসমেইলটি শুনুন। কোনটি ঠিক?', de: 'Hören Sie die Nachricht. Was ist richtig?' },
      options: ['Der Kurs beginnt im März. Zillur soll bis Freitag seinen Lebenslauf schicken.', 'Der Kurs beginnt im Mai. Zillur soll am Freitag anrufen.', 'Der Kurs ist voll. Zillur soll einen neuen Termin vereinbaren.'],
      answer: 0,
      why: { en: 'A place from March; CV by Friday.', bn: 'মার্চ থেকে জায়গা; শুক্রবারের মধ্যে CV।', de: 'Platz ab März; Lebenslauf bis Freitag.' },
    },
    { kind: 'dictate', line: { who: 'Frau Weber', de: 'Bitte schicken Sie mir Ihren Lebenslauf.', en: 'Please send me your CV.', bn: 'অনুগ্রহ করে আমাকে আপনার CV পাঠান।' } },
    { kind: 'build', prompt: { en: 'Build a polite question for the academy.', bn: 'একাডেমির জন্য একটি ভদ্র প্রশ্ন সাজান।', de: 'Bauen Sie eine höfliche Frage an die Akademie.' }, answer: ['Können', 'Sie', 'mir', 'sagen,', 'wann', 'die', 'Prüfung', 'stattfindet?'], extra: ['findet'] },
    {
      kind: 'write',
      task: {
        en: 'Write an email to the IT academy: say who you are, that you are interested in the course, what you have done so far, and ask for an advice appointment.',
        bn: 'IT একাডেমিকে একটি ইমেইল লিখুন: আপনি কে, কোর্সে আগ্রহী, এখন পর্যন্ত কী করেছেন, আর একটি পরামর্শের অ্যাপয়েন্টমেন্ট চান।',
        de: 'Schreiben Sie der IT-Akademie eine E-Mail: Wer sind Sie, Sie interessieren sich für den Kurs, was haben Sie bisher gemacht? Bitten Sie um einen Beratungstermin.',
      },
      model: 'Sehr geehrte Damen und Herren, mein Name ist Zillur Rahman und ich interessiere mich für Ihre Weiterbildung „Netzwerkadministration". Ich habe über drei Jahre als Software Engineer gearbeitet und war auch für den 2nd-Level-Support zuständig. Zurzeit lerne ich bei der Cisco Networking Academy und übe in meinem Homelab mit Windows Server 2025. Ich möchte gern wissen, ob im Kurs ab März noch ein Platz frei ist. Könnten Sie mir bitte einen Beratungstermin anbieten? Mit freundlichen Grüßen Zillur Rahman',
      checklist: [
        { en: 'Formal greeting and closing.', bn: 'আনুষ্ঠানিক সম্ভাষণ ও সমাপ্তি।', de: 'Formelle Anrede und Gruß.' },
        { en: 'At least one indirect question.', bn: 'অন্তত একটি পরোক্ষ প্রশ্ন।', de: 'Mindestens eine indirekte Frage.' },
        { en: 'A clear request for an appointment.', bn: 'অ্যাপয়েন্টমেন্টের স্পষ্ট অনুরোধ।', de: 'Eine klare Bitte um einen Termin.' },
      ],
    },
  ],
};
