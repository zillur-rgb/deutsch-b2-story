import { t } from '../a2/kit';
import type { Episode, Lesson, Step, Text3 } from '../types';
import { isRecallable } from '@/lib/word-forms';
import { wordById } from '../words';

interface Task {
  task: Text3;
  examples: string[];
}
const w = (en: string, bn: string, de: string, ...examples: string[]): Task => ({ task: t(en, bn, de), examples });

interface Extra {
  words: string[];
  /** The first task comes in the middle of the episode, the second after the new words. */
  tasks: [Task, Task];
}

export const EXTRA: Record<string, Extra> = {
  'l1-e1': {
    words: ['architekt', 'automechaniker', 'beschaeftigen', 'handwerklich', 'geistig', 'sozial'],
    tasks: [
      w('Which work have you done so far? Write 2–3 sentences.', 'এ পর্যন্ত কী কী কাজ করেছেন? ২–৩টি বাক্য লিখুন।', 'Was haben Sie bisher gearbeitet? Schreiben Sie 2–3 Sätze.', 'Ich habe drei Jahre in einem Büro gearbeitet.', 'Vorher habe ich in meiner Heimat in einem Geschäft geholfen.', 'Am meisten Spaß hat mir die Arbeit im Team gemacht.'),
      w('Do you prefer manual, mental or social work? Write 2–3 sentences and say why.', 'হাতের কাজ, মাথার কাজ নাকি মানুষের সাথে কাজ – কোনটা পছন্দ? ২–৩টি বাক্যে কারণসহ লিখুন।', 'Arbeiten Sie lieber handwerklich, geistig oder sozial? Schreiben Sie 2–3 Sätze mit Begründung.', 'Ich arbeite gern geistig, weil ich gern Probleme löse.', 'Ein sozialer Beruf passt gut zu mir, denn ich helfe gern anderen Menschen.', 'Handwerklich bin ich leider nicht sehr begabt.'),
    ],
  },
  'l1-e2': {
    words: ['autoproduzent', 'familienbetrieb', 'hilfsorganisation', 'internationales-unternehmen', 'lebensmittelbranche', 'malerbetrieb', 'sozialer-bereich'],
    tasks: [
      w('Which sectors and employers are important in your city? Write 2–3 sentences.', 'আপনার শহরে কোন কোন খাত ও প্রতিষ্ঠান গুরুত্বপূর্ণ? ২–৩টি বাক্য লিখুন।', 'Welche Branchen und Arbeitgeber sind in Ihrer Stadt wichtig? Schreiben Sie 2–3 Sätze.', 'In meiner Stadt gibt es viele Firmen in der Logistikbranche.', 'Der größte Arbeitgeber ist eine Klinik mit über 1000 Mitarbeitern.', 'Auch die Stadtverwaltung sucht oft neue Leute.'),
      w('Family business or international company: where would you rather work? Write 2–3 sentences.', 'পারিবারিক ব্যবসা নাকি আন্তর্জাতিক কোম্পানি – কোথায় কাজ করতে চান? ২–৩টি বাক্য লিখুন।', 'Familienbetrieb oder internationales Unternehmen: Wo möchten Sie lieber arbeiten? Schreiben Sie 2–3 Sätze.', 'Ich möchte lieber in einem Familienbetrieb arbeiten, weil die Atmosphäre persönlicher ist.', 'In einem internationalen Unternehmen kann man aber oft mehr verdienen.', 'Außerdem spricht man dort viele Sprachen, und das gefällt mir.'),
    ],
  },
  'l1-e3': {
    words: ['beratung', 'betreuung', 'produzieren', 'vorbereiten', 'organisieren', 'halbtags', 'besprechung'],
    tasks: [
      w('What do you do before work or class? Use separable verbs. Write 2–3 sentences.', 'কাজ বা ক্লাসের আগে কী করেন? বিভাজ্য verb ব্যবহার করে ২–৩টি বাক্য লিখুন।', 'Was machen Sie vor der Arbeit oder vor dem Kurs? Schreiben Sie 2–3 Sätze mit trennbaren Verben.', 'Ich stehe um halb sieben auf und bereite das Frühstück vor.', 'Danach räume ich schnell die Küche auf.', 'Um acht Uhr fängt mein Kurs an.'),
      w('Describe a working day in a job you know. Use “vorbereiten” and “organisieren”. Write 2–3 sentences.', 'আপনার চেনা কোনো পেশার একটি কর্মদিবস বর্ণনা করুন। "vorbereiten" ও "organisieren" ব্যবহার করুন। ২–৩টি বাক্য।', 'Beschreiben Sie einen Arbeitstag in einem Beruf, den Sie kennen. Benutzen Sie „vorbereiten“ und „organisieren“.', 'Am Morgen bereitet die Lehrerin den Unterricht vor.', 'Um zehn Uhr hat sie eine Besprechung mit ihren Kollegen.', 'Einmal im Jahr organisiert sie einen Ausflug für ihre Klasse.'),
    ],
  },
  'l1-e4': {
    words: ['grundschule', 'weiterfuehrende-schule', 'hauptschule', 'mittelschule', 'realschule', 'gesamtschule', 'gymnasium', 'realschulabschluss', 'mittlere-reife', 'berufsausbildung', 'bachelor', 'master', 'zertifikat'],
    tasks: [
      w('Which school did you go to, and for how long? Write 2–3 sentences.', 'কোন স্কুলে, কত দিন পড়েছেন? ২–৩টি বাক্য লিখুন।', 'Welche Schule haben Sie besucht, und wie lange? Schreiben Sie 2–3 Sätze.', 'Ich bin mit sechs Jahren in die Schule gekommen.', 'Zwölf Jahre später habe ich das Abitur gemacht.', 'Mein Lieblingsfach war Mathematik.'),
      w('Compare the school system in Germany and in your home country. Write 2–3 sentences.', 'জার্মানি ও আপনার দেশের শিক্ষাব্যবস্থা তুলনা করুন। ২–৩টি বাক্য লিখুন।', 'Vergleichen Sie das Schulsystem in Deutschland und in Ihrer Heimat. Schreiben Sie 2–3 Sätze.', 'In Deutschland dauert die Grundschule meistens vier Jahre, in meiner Heimat dauert sie fünf Jahre.', 'Danach gibt es hier verschiedene weiterführende Schulen, zum Beispiel die Realschule oder das Gymnasium.', 'Eine duale Berufsausbildung kennt man in meiner Heimat kaum.'),
    ],
  },
  'l1-e5': {
    words: ['mehr-als', 'fast-alle', 'ein-viertel', 'jeder-zehnte', 'taetigkeit', 'werdegang', 'auszubildende'],
    tasks: [
      w('What helps you to learn German? Write 2–3 sentences.', 'জার্মান শিখতে কী আপনাকে সাহায্য করে? ২–৩টি বাক্য লিখুন।', 'Was hilft Ihnen beim Deutschlernen? Schreiben Sie 2–3 Sätze.', 'Ich lerne jeden Tag zehn neue Wörter mit Karteikarten.', 'Am Abend sehe ich eine Serie auf Deutsch mit Untertiteln.', 'Mir hilft es sehr, wenn ich laut spreche.'),
      w('Write 2–3 sentences with numbers about your course, family or company (more than, almost all, a quarter …).', 'আপনার কোর্স, পরিবার বা কোম্পানি নিয়ে সংখ্যাসহ ২–৩টি বাক্য লিখুন (mehr als, fast alle, ein Viertel …)।', 'Schreiben Sie 2–3 Sätze mit Zahlen über Ihren Kurs, Ihre Familie oder Ihre Firma (mehr als, fast alle, ein Viertel …).', 'In meinem Kurs sind mehr als fünfzehn Personen.', 'Fast alle sprechen mindestens zwei Sprachen.', 'Ungefähr ein Viertel sucht im Moment eine neue Arbeit.'),
    ],
  },
  'l2-e1': {
    words: ['kreativ', 'jobben', 'beruf-ausueben', 'meisterpruefung', 'sich-qualifizieren', 'sinnvoll'],
    tasks: [
      w('Why are you learning German? Write 2–3 sentences with “damit” or “weil”.', 'কেন জার্মান শিখছেন? "damit" বা "weil" দিয়ে ২–৩টি বাক্য লিখুন।', 'Warum lernen Sie Deutsch? Schreiben Sie 2–3 Sätze mit „damit“ oder „weil“.', 'Ich lerne Deutsch, damit ich eine gute Stelle finde.', 'Ich übe jeden Tag, damit ich im Gespräch sicherer werde.', 'Außerdem brauche ich das Zertifikat, weil viele Firmen danach fragen.'),
      w('Which profession would you like to practise, and what do you have to do for it? Write 2–3 sentences.', 'কোন পেশায় কাজ করতে চান, আর তার জন্য কী করতে হবে? ২–৩টি বাক্য লিখুন।', 'Welchen Beruf möchten Sie ausüben, und was müssen Sie dafür tun? Schreiben Sie 2–3 Sätze.', 'Ich möchte einen kreativen Beruf ausüben.', 'Dafür muss ich mich noch weiter qualifizieren.', 'Ein kurzes Praktikum finde ich sinnvoll, damit ich den Beruf besser kennenlerne.'),
    ],
  },
  'l2-e2': {
    words: ['beraterin', 'finanzielle-unterstuetzung', 'pflicht', 'verwaltung-arbeiten', 'notwendig', 'erfragen'],
    tasks: [
      w('You are going to a career adviser. Write 2–3 polite indirect questions (Ich möchte wissen, ob / wann / wie …).', 'আপনি ক্যারিয়ার পরামর্শে যাচ্ছেন। ভদ্রভাবে ২–৩টি পরোক্ষ প্রশ্ন লিখুন (Ich möchte wissen, ob / wann / wie …)।', 'Sie gehen zur Berufsberatung. Schreiben Sie 2–3 höfliche indirekte Fragen (Ich möchte wissen, ob / wann / wie …).', 'Ich möchte wissen, wann der nächste Kurs beginnt.', 'Können Sie mir sagen, ob die Prüfung etwas kostet?', 'Mich interessiert auch, wie lange die Ausbildung dauert.'),
      w('What is necessary or compulsory for your dream job? Write 2–3 sentences.', 'আপনার স্বপ্নের পেশার জন্য কী প্রয়োজন বা বাধ্যতামূলক? ২–৩টি বাক্য লিখুন।', 'Was ist für Ihren Wunschberuf notwendig oder Pflicht? Schreiben Sie 2–3 Sätze.', 'Für meinen Wunschberuf sind gute Deutschkenntnisse notwendig.', 'Ein Praktikum ist nicht Pflicht, aber es hilft bei der Bewerbung.', 'Ich möchte auch erfragen, ob ich finanzielle Unterstützung bekomme.'),
    ],
  },
  'l2-e3': {
    words: ['eigenschaft', 'organisiert', 'selbstbewusst', 'tolerant', 'kontaktfreudig', 'schuechtern', 'flexibel', 'geduldig'],
    tasks: [
      w('Describe a good colleague or friend: what is he or she like? Write 2–3 sentences.', 'একজন ভালো সহকর্মী বা বন্ধুর বর্ণনা দিন: তিনি কেমন? ২–৩টি বাক্য লিখুন।', 'Beschreiben Sie eine gute Kollegin oder einen guten Freund: Wie ist sie oder er? Schreiben Sie 2–3 Sätze.', 'Meine Kollegin ist sehr hilfsbereit und immer freundlich.', 'Wenn es Stress gibt, bleibt sie ruhig und geduldig.', 'Auf sie kann ich mich immer verlassen.'),
      w('What are your strengths, and what do you still want to improve? Write 2–3 sentences.', 'আপনার শক্তি কী, আর কী আরও ভালো করতে চান? ২–৩টি বাক্য লিখুন।', 'Was sind Ihre Stärken, und was möchten Sie noch verbessern? Schreiben Sie 2–3 Sätze.', 'Meine größte Stärke ist, dass ich sehr organisiert bin.', 'Ich bin flexibel und arbeite gern mit anderen zusammen.', 'Früher war ich schüchtern, aber heute bin ich viel selbstbewusster.'),
    ],
  },
  'l2-e4': {
    words: ['berufspraktikum', 'duale-ausbildung', 'fachschule', 'staatliche-ausbildung', 'erlernen', 'theoretisch'],
    tasks: [
      w('What have you learned in the last few years? Write 2–3 sentences.', 'গত কয়েক বছরে কী শিখেছেন? ২–৩টি বাক্য লিখুন।', 'Was haben Sie in den letzten Jahren gelernt? Schreiben Sie 2–3 Sätze.', 'In den letzten zwei Jahren habe ich viel Deutsch gelernt.', 'Letztes Jahr habe ich auch den Führerschein gemacht.', 'Nächstes Jahr möchte ich eine Fortbildung besuchen.'),
      w('Explain the “duale Ausbildung” to a friend. Write 2–3 sentences.', 'এক বন্ধুকে "duale Ausbildung" বুঝিয়ে বলুন। ২–৩টি বাক্য লিখুন।', 'Erklären Sie einem Freund die duale Ausbildung. Schreiben Sie 2–3 Sätze.', 'In der dualen Ausbildung lernt man an zwei Orten: im Betrieb und in der Berufsschule.', 'Der praktische Teil findet in der Firma statt, der theoretische Teil in der Schule.', 'Man verdient schon während der Ausbildung ein bisschen Geld.'),
    ],
  },
  'l2-e5': {
    words: ['anerkennen-lassen', 'zulassung', 'einreichen', 'gleichwertig', 'offiziell', 'pruefen'],
    tasks: [
      w('Which documents do you need for an application or an authority? Write 2–3 sentences.', 'আবেদন বা সরকারি দপ্তরের জন্য কী কী কাগজ লাগে? ২–৩টি বাক্য লিখুন।', 'Welche Unterlagen braucht man für eine Bewerbung oder eine Behörde? Schreiben Sie 2–3 Sätze.', 'Für die Bewerbung brauche ich meinen Lebenslauf und meine Zeugnisse.', 'Die Zeugnisse muss ich zuerst übersetzen lassen.', 'Alle wichtigen Unterlagen habe ich in einem Ordner.'),
      w('Someone wants to have a qualification recognised in Germany. What must he or she do? Write 2–3 sentences.', 'কেউ জার্মানিতে ডিগ্রির স্বীকৃতি চায়। তাকে কী করতে হবে? ২–৩টি বাক্য লিখুন।', 'Jemand möchte seinen Abschluss in Deutschland anerkennen lassen. Was muss man tun? Schreiben Sie 2–3 Sätze.', 'Zuerst muss man einen Antrag stellen und alle Zeugnisse einreichen.', 'Dann prüft die Stelle, ob der Abschluss gleichwertig ist.', 'Nach einigen Monaten bekommt man eine offizielle Antwort.'),
    ],
  },
  'l2-e6': {
    words: ['abschliessen', 'wechseln', 'verbringen', 'erfolgreich', 'zunaechst', 'entscheidung', 'sich-erholen'],
    tasks: [
      w('What did you do in the past, and what do you do today? Write 2–3 sentences.', 'আগে কী করতেন, আর এখন কী করেন? ২–৩টি বাক্য লিখুন।', 'Was haben Sie früher gemacht, und was machen Sie heute? Schreiben Sie 2–3 Sätze.', 'Früher lebte ich in einer kleinen Stadt und kannte alle Nachbarn.', 'Damals arbeitete ich in einem Geschäft.', 'Heute wohne ich in Deutschland und besuche einen Sprachkurs.'),
      w('Tell us about an important decision in your life. Write 2–3 sentences.', 'আপনার জীবনের একটি গুরুত্বপূর্ণ সিদ্ধান্তের কথা বলুন। ২–৩টি বাক্য লিখুন।', 'Erzählen Sie von einer wichtigen Entscheidung in Ihrem Leben. Schreiben Sie 2–3 Sätze.', 'Meine wichtigste Entscheidung war der Umzug nach Deutschland.', 'Zunächst war alles schwer, weil ich niemanden kannte.', 'Heute bin ich froh, denn ich habe hier viel gelernt.'),
    ],
  },
  'l3-e1': {
    words: ['handwerker', 'mint-beruf', 'fachleute', 'abwechslungsreich', 'anspruchsvoll'],
    tasks: [
      w('Where can you look for a job? Write 2–3 sentences with tips.', 'কোথায় চাকরি খোঁজা যায়? পরামর্শসহ ২–৩টি বাক্য লিখুন।', 'Wo kann man eine Stelle suchen? Schreiben Sie 2–3 Sätze mit Tipps.', 'Man kann im Internet auf der Seite der Agentur für Arbeit suchen.', 'Frag auch deine Freunde und Bekannten, denn sie hören oft von freien Stellen.', 'Manche Firmen hängen ihre Angebote auch im Supermarkt aus.'),
      w('Describe a profession: what is it like, and who is it right for? Write 2–3 sentences.', 'একটি পেশার বর্ণনা দিন: কেমন, আর কার জন্য উপযুক্ত? ২–৩টি বাক্য লিখুন।', 'Beschreiben Sie einen Beruf: Wie ist er, und für wen passt er? Schreiben Sie 2–3 Sätze.', 'Der Beruf ist abwechslungsreich, weil man jeden Tag andere Menschen trifft.', 'Er ist aber auch anspruchsvoll, denn man trägt viel Verantwortung.', 'Handwerker und andere Fachleute sind im Moment sehr gefragt.'),
    ],
  },
  'l3-e2': {
    words: ['fachdeutsch', 'ueberzeugen', 'einhalten', 'motivation', 'besitzen', 'dringend'],
    tasks: [
      w('What kind of job are you looking for? Use adjectives (eine feste Stelle, ein nettes Team …). Write 2–3 sentences.', 'কেমন চাকরি খুঁজছেন? বিশেষণ ব্যবহার করুন (eine feste Stelle, ein nettes Team …)। ২–৩টি বাক্য লিখুন।', 'Was für eine Stelle suchen Sie? Benutzen Sie Adjektive (eine feste Stelle, ein nettes Team …). Schreiben Sie 2–3 Sätze.', 'Ich suche eine feste Stelle in einer kleinen Firma.', 'Wichtig sind mir ein nettes Team und flexible Arbeitszeiten.', 'Am liebsten arbeite ich in der Nähe meiner Wohnung.'),
      w('Convince an employer: why should they choose you? Write 2–3 sentences.', 'একজন নিয়োগকর্তাকে বোঝান: কেন আপনাকে নেবে? ২–৩টি বাক্য লিখুন।', 'Überzeugen Sie einen Arbeitgeber: Warum sind Sie die richtige Person? Schreiben Sie 2–3 Sätze.', 'Ich arbeite genau und halte alle Termine ein.', 'Meine Motivation ist groß, und ich lerne sehr schnell.', 'Außerdem besitze ich einen Führerschein und bin zeitlich flexibel.'),
    ],
  },
  'l3-e3': {
    words: ['vermittler', 'anbieter', 'sich-lohnen', 'ausprobieren', 'seminar'],
    tasks: [
      w('Which course would you like to do, and why? Write 2–3 sentences with reflexive verbs (sich interessieren, sich anmelden …).', 'কোন কোর্স করতে চান, কেন? reflexive verb দিয়ে (sich interessieren, sich anmelden …) ২–৩টি বাক্য লিখুন।', 'Welchen Kurs möchten Sie machen, und warum? Schreiben Sie 2–3 Sätze mit reflexiven Verben (sich interessieren, sich anmelden …).', 'Ich interessiere mich für einen Computerkurs am Abend.', 'Morgen erkundige ich mich nach dem Preis.', 'Wenn noch ein Platz frei ist, melde ich mich sofort an.'),
      w('Is further training worth it? Write 2–3 sentences with your opinion.', 'অতিরিক্ত প্রশিক্ষণ কি সার্থক? আপনার মতামত ২–৩টি বাক্যে লিখুন।', 'Lohnt sich eine Weiterbildung? Schreiben Sie 2–3 Sätze mit Ihrer Meinung.', 'Ich finde, dass sich eine Weiterbildung immer lohnt.', 'Man lernt etwas Neues und kann danach mehr verdienen.', 'Vorher sollte man aber die Preise von mehreren Anbietern vergleichen.'),
    ],
  },
  'l3-e4': {
    words: ['behoerde', 'bestaetigen', 'spaetestens', 'anfrage', 'inklusive', 'schriftlich'],
    tasks: [
      w('Ask for something politely on the phone (Könnten Sie …? Ich hätte gern …). Write 2–3 sentences.', 'ফোনে ভদ্রভাবে কিছু চান (Könnten Sie …? Ich hätte gern …)। ২–৩টি বাক্য লিখুন।', 'Bitten Sie am Telefon höflich um etwas (Könnten Sie …? Ich hätte gern …). Schreiben Sie 2–3 Sätze.', 'Guten Tag, ich hätte gern einen Termin am Vormittag.', 'Könnten Sie mir bitte sagen, welche Unterlagen ich brauche?', 'Es wäre nett, wenn Sie mich zurückrufen könnten.'),
      w('Write a short enquiry to a language school: price, start, confirmation. 2–3 sentences.', 'একটি ভাষা স্কুলে ছোট জিজ্ঞাসা লিখুন: দাম, শুরু, নিশ্চিতকরণ। ২–৩টি বাক্য।', 'Schreiben Sie eine kurze Anfrage an eine Sprachschule: Preis, Beginn, Bestätigung. 2–3 Sätze.', 'Ich möchte gern wissen, wie viel der Kurs inklusive der Bücher kostet.', 'Bitte teilen Sie mir auch mit, wann der Kurs spätestens beginnt.', 'Könnten Sie mir meine Anmeldung bitte schriftlich bestätigen?'),
    ],
  },
  'l3-e5': {
    words: ['berufliche-anerkennung', 'uebersetzung', 'original', 'abhaengig', 'gesetzlich', 'reglementiert'],
    tasks: [
      w('What would you do if you had more time or money? Write 2–3 sentences with “wenn … hätte / wäre / würde”.', 'বেশি সময় বা টাকা থাকলে কী করতেন? "wenn … hätte / wäre / würde" দিয়ে ২–৩টি বাক্য লিখুন।', 'Was würden Sie machen, wenn Sie mehr Zeit oder Geld hätten? Schreiben Sie 2–3 Sätze.', 'Wenn ich mehr Zeit hätte, würde ich jeden Tag Sport machen.', 'Wenn ich reich wäre, würde ich meinen Eltern ein Haus kaufen.', 'Ich würde auch eine lange Reise machen.'),
      w('A friend wants to have a certificate translated. Give advice in 2–3 sentences.', 'এক বন্ধু সনদ অনুবাদ করাতে চায়। ২–৩টি বাক্যে পরামর্শ দিন।', 'Ein Freund möchte sein Zeugnis übersetzen lassen. Geben Sie ihm Tipps in 2–3 Sätzen.', 'Du solltest die Übersetzung in einem offiziellen Büro machen lassen.', 'Der Preis ist abhängig von der Zahl der Seiten.', 'Nimm das Original und eine Kopie mit, wenn du dorthin gehst.'),
    ],
  },
  'l3-e6': {
    words: ['unternehmen-gruenden', 'gut-anlaufen', 'freiberufliche-taetigkeit', 'eroeffnung', 'steuern', 'selbststaendigkeit', 'auftrag', 'honorar'],
    tasks: [
      w('What are your plans for next year? Write 2–3 sentences with “werden”.', 'আগামী বছরের পরিকল্পনা কী? "werden" দিয়ে ২–৩টি বাক্য লিখুন।', 'Was sind Ihre Pläne für das nächste Jahr? Schreiben Sie 2–3 Sätze mit „werden“.', 'Nächstes Jahr werde ich die B2-Prüfung machen.', 'Danach werde ich mich um eine neue Stelle bewerben.', 'Vielleicht werden wir auch in eine größere Wohnung umziehen.'),
      w('Would you like to be self-employed? Give advantages and disadvantages in 2–3 sentences.', 'আপনি কি নিজের ব্যবসা করতে চান? সুবিধা-অসুবিধা ২–৩টি বাক্যে লিখুন।', 'Möchten Sie selbstständig sein? Nennen Sie Vorteile und Nachteile in 2–3 Sätzen.', 'Ein Vorteil der Selbstständigkeit ist, dass man keinen Chef hat.', 'Ein Nachteil ist, dass man nicht jeden Monat genug Aufträge bekommt.', 'Außerdem muss man sich selbst um die Steuern kümmern.'),
    ],
  },
  'l4-e1': {
    words: ['arbeitssuchende', 'mittelstaendisches-unternehmen', 'nach-stand-fragen', 'ausgeschriebene-stelle', 'befristet', 'vorhanden'],
    tasks: [
      w('What must a good job advert contain? Write 2–3 sentences.', 'একটি ভালো চাকরির বিজ্ঞাপনে কী থাকা উচিত? ২–৩টি বাক্য লিখুন।', 'Was muss in einer guten Stellenanzeige stehen? Schreiben Sie 2–3 Sätze.', 'In der Anzeige müssen die Aufgaben und die Arbeitszeiten stehen.', 'Ich möchte auch wissen, wie hoch das Gehalt ist.', 'Wichtig ist außerdem eine Person, an die ich mich wenden kann.'),
      w('You have questions about an advertised position. Write 2–3 sentences to the company.', 'একটি বিজ্ঞাপিত পদ নিয়ে আপনার প্রশ্ন আছে। কোম্পানিকে ২–৩টি বাক্য লিখুন।', 'Sie haben Fragen zu einer ausgeschriebenen Stelle. Schreiben Sie der Firma 2–3 Sätze.', 'Ich interessiere mich für die ausgeschriebene Stelle in Ihrem Unternehmen.', 'Können Sie mir sagen, ob der Vertrag befristet ist?', 'Außerdem möchte ich wissen, wann ich anfangen könnte.'),
    ],
  },
  'l4-e2': {
    words: ['schulbildung', 'besondere-kenntnisse', 'berufliche-station', 'persoenliche-daten', 'verhandlungssicher', 'bewerbungsschreiben-verfassen', 'zur-verfuegung-stehen', 'entsprechen', 'anrede'],
    tasks: [
      w('Which languages and computer programs do you know? Write 2–3 sentences for your CV.', 'কোন কোন ভাষা ও কম্পিউটার প্রোগ্রাম জানেন? CV-এর জন্য ২–৩টি বাক্য লিখুন।', 'Welche Sprachen und Computerprogramme können Sie? Schreiben Sie 2–3 Sätze.', 'Ich spreche fließend Englisch und lerne seit zwei Jahren Deutsch.', 'Mit Word und Excel arbeite ich fast jeden Tag.', 'Meine Muttersprache hilft mir im Kontakt mit internationalen Kunden.'),
      w('Write the last 2–3 sentences of an application letter.', 'একটি আবেদনপত্রের শেষ ২–৩টি বাক্য লিখুন।', 'Schreiben Sie die letzten 2–3 Sätze eines Bewerbungsschreibens.', 'Die Stelle entspricht genau meinen Interessen und Qualifikationen.', 'Für Fragen stehe ich Ihnen jederzeit gern zur Verfügung.', 'Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr.'),
    ],
  },
  'l4-e3': {
    words: ['eindruck-machen', 'situation-meistern', 'stand-der-dinge', 'sich-entscheiden', 'aufgeregt', 'einbringen'],
    tasks: [
      w('How do you prepare for an important appointment? Write 2–3 sentences.', 'গুরুত্বপূর্ণ সাক্ষাতের আগে কীভাবে প্রস্তুতি নেন? ২–৩টি বাক্য লিখুন।', 'Wie bereiten Sie sich auf einen wichtigen Termin vor? Schreiben Sie 2–3 Sätze.', 'Am Abend vorher lege ich alle Unterlagen auf den Tisch.', 'Ich informiere mich im Internet über die Firma.', 'Am nächsten Tag gehe ich früh los, damit ich pünktlich bin.'),
      w('How can you make a good impression in an interview? Write 2–3 sentences.', 'সাক্ষাৎকারে কীভাবে ভালো ধারণা দেওয়া যায়? ২–৩টি বাক্য লিখুন।', 'Wie macht man im Vorstellungsgespräch einen guten Eindruck? Schreiben Sie 2–3 Sätze.', 'Man macht einen guten Eindruck, wenn man pünktlich und freundlich ist.', 'Es ist normal, wenn man am Anfang ein bisschen aufgeregt ist.', 'Man sollte erzählen, welche Erfahrungen man im Team einbringen kann.'),
    ],
  },
  'l4-e4': {
    words: ['klappen', 'auswaehlen', 'daumen-druecken', 'enttaeuscht', 'beileid', 'besserung'],
    tasks: [
      w('A friend has got a new job. Congratulate him or her in 2–3 sentences.', 'এক বন্ধু নতুন চাকরি পেয়েছে। ২–৩টি বাক্যে অভিনন্দন জানান।', 'Eine Freundin hat eine neue Stelle bekommen. Gratulieren Sie ihr in 2–3 Sätzen.', 'Herzlichen Glückwunsch zu deiner neuen Stelle!', 'Ich freue mich sehr für dich, denn du hast lange dafür gekämpft.', 'Das müssen wir am Wochenende zusammen feiern.'),
      w('A colleague is disappointed after a rejection. Comfort him or her in 2–3 sentences.', 'প্রত্যাখ্যানের পর এক সহকর্মী হতাশ। ২–৩টি বাক্যে সান্ত্বনা দিন।', 'Ein Kollege ist nach einer Absage enttäuscht. Trösten Sie ihn in 2–3 Sätzen.', 'Ich verstehe, dass du enttäuscht bist, aber gib bitte nicht auf.', 'Beim nächsten Mal klappt es bestimmt!', 'Ich drücke dir für das Gespräch am Montag die Daumen.'),
    ],
  },
  'l4-e5': {
    words: ['arbeitsverhaeltnis', 'betriebsgeheimnis', 'lohnfortzahlung', 'verdienst', 'verguetung', 'anspruch', 'kuendigen'],
    tasks: [
      w('What is important to you in a contract of employment? Write 2–3 sentences.', 'চাকরির চুক্তিতে আপনার কাছে কী গুরুত্বপূর্ণ? ২–৩টি বাক্য লিখুন।', 'Was ist Ihnen in einem Arbeitsvertrag wichtig? Schreiben Sie 2–3 Sätze.', 'Mir ist ein sicherer Vertrag wichtiger als ein hohes Gehalt.', 'Die Arbeitszeiten müssen zu meiner Familie passen.', 'Vor der Unterschrift lese ich immer den ganzen Vertrag.'),
      w('Explain to a new colleague what happens when you are ill, and how much holiday you get. 2–3 sentences.', 'নতুন সহকর্মীকে বোঝান: অসুস্থ হলে কী হয়, আর কত ছুটি পাওয়া যায়। ২–৩টি বাক্য।', 'Erklären Sie einer neuen Kollegin, was bei Krankheit gilt und wie viel Urlaub man hat. 2–3 Sätze.', 'Wenn du krank bist, musst du dich sofort in der Firma melden.', 'Sechs Wochen lang bekommst du trotzdem dein Gehalt.', 'Du hast Anspruch auf 28 Tage Urlaub im Jahr.'),
    ],
  },
  'l4-e6': {
    words: ['attest', 'erkrankung', 'vertretung', 'sorgfaeltig', 'sich-einarbeiten', 'vereinbaren', 'duzen', 'mitarbeiter'],
    tasks: [
      w('How was your first day in a course or job? Write 2–3 sentences.', 'কোর্স বা চাকরির প্রথম দিন কেমন ছিল? ২–৩টি বাক্য লিখুন।', 'Wie war Ihr erster Tag im Kurs oder bei der Arbeit? Schreiben Sie 2–3 Sätze.', 'An meinem ersten Tag war ich sehr nervös.', 'Eine Kollegin hat mir alles gezeigt und mich den anderen vorgestellt.', 'In der Mittagspause haben wir zusammen gegessen und viel gelacht.'),
      w('You are ill. Write 2–3 sentences to your boss.', 'আপনি অসুস্থ। বসকে ২–৩টি বাক্য লিখুন।', 'Sie sind krank. Schreiben Sie Ihrer Chefin 2–3 Sätze.', 'Leider kann ich heute nicht zur Arbeit kommen, weil ich Fieber habe.', 'Ich gehe gleich zum Arzt und schicke Ihnen danach das Attest.', 'Meine Kollegin macht heute die Vertretung für mich.'),
    ],
  },
};

/** More for the final test of each lesson: fixed word partners and one more writing task. */
const TESTS: Record<string, { pairs: [string, string][]; task: Task }> = {
  'l1-test': {
    pairs: [['eine Ausbildung', 'machen'], ['in Teilzeit', 'arbeiten'], ['das Abitur', 'bestehen'], ['ein Fahrrad', 'reparieren'], ['eine Besprechung', 'vorbereiten']],
    task: w('Introduce a person you know: school, training, job today. Write 3–4 sentences.', 'পরিচিত কারো কথা লিখুন: স্কুল, প্রশিক্ষণ, এখনকার কাজ। ৩–৪টি বাক্য।', 'Stellen Sie eine Person vor: Schule, Ausbildung, Beruf heute. Schreiben Sie 3–4 Sätze.', 'Meine Nachbarin hat die Realschule besucht und danach eine Berufsausbildung gemacht.', 'Heute arbeitet sie halbtags in einem kleinen Familienbetrieb.', 'Ihre Tätigkeit ist abwechslungsreich, und sie ist sehr zufrieden.'),
  },
  'l2-test': {
    pairs: [['einen Antrag', 'stellen'], ['eine Prüfung', 'bestehen'], ['einen Beruf', 'ausüben'], ['Unterlagen', 'einreichen'], ['Verantwortung', 'übernehmen']],
    task: w('Write to the career advice service: who you are, what you want, two questions. 3–4 sentences.', 'ক্যারিয়ার পরামর্শ কেন্দ্রে লিখুন: আপনি কে, কী চান, দুটি প্রশ্ন। ৩–৪টি বাক্য।', 'Schreiben Sie an die Berufsberatung: Wer sind Sie, was möchten Sie, zwei Fragen. 3–4 Sätze.', 'Ich möchte meinen Berufsabschluss in Deutschland anerkennen lassen.', 'Können Sie mir sagen, welche Unterlagen ich einreichen muss?', 'Außerdem möchte ich wissen, ob ich finanzielle Unterstützung beantragen kann.'),
  },
  'l3-test': {
    pairs: [['ein Unternehmen', 'gründen'], ['Termine', 'einhalten'], ['eine Anmeldung', 'bestätigen'], ['Fortbildungen', 'besuchen'], ['einen Auftrag', 'bekommen']],
    task: w('You are looking for a job. Write a small ad about yourself in 3–4 sentences.', 'আপনি চাকরি খুঁজছেন। নিজের সম্পর্কে ৩–৪ বাক্যের ছোট বিজ্ঞাপন লিখুন।', 'Sie suchen eine Stelle. Schreiben Sie in 3–4 Sätzen eine kleine Anzeige über sich.', 'Ich suche dringend eine abwechslungsreiche Stelle in Vollzeit.', 'Ich besitze einen Führerschein und habe viel Erfahrung im Umgang mit Kunden.', 'Meine Motivation ist groß, und ich halte alle Termine ein.'),
  },
  'l4-test': {
    pairs: [['eine Stelle', 'antreten'], ['einen guten Eindruck', 'machen'], ['einen Termin', 'vereinbaren'], ['die Daumen', 'drücken'], ['zur Verfügung', 'stehen']],
    task: w('You applied two weeks ago and have heard nothing. Write 3–4 sentences to the company.', 'দুই সপ্তাহ আগে আবেদন করেছেন, কোনো উত্তর নেই। কোম্পানিকে ৩–৪টি বাক্য লিখুন।', 'Sie haben sich vor zwei Wochen beworben und nichts gehört. Schreiben Sie der Firma 3–4 Sätze.', 'Vor zwei Wochen habe ich mich um die ausgeschriebene Stelle beworben.', 'Ich möchte mich gern nach dem Stand der Dinge erkundigen.', 'Für ein Gespräch stehe ich Ihnen jederzeit zur Verfügung.'),
  },
};

const chunk = <T>(items: T[], size: number): T[][] => {
  const parts = Math.ceil(items.length / size);
  return Array.from({ length: parts }, (_, i) => items.slice(Math.round((i * items.length) / parts), Math.round(((i + 1) * items.length) / parts)));
};
const writeStep = ({ task, examples }: Task): Step => ({ kind: 'write', task, model: examples.join(' '), examples, checklist: [] });
const recall = (ids: string[], count: number): Step[] => {
  const usable = ids.filter((id) => isRecallable(wordById.get(id)!));
  const gap = Math.max(1, usable.length / count);
  return Array.from({ length: Math.min(count, usable.length) }, (_, i) => ({ kind: 'recall', id: usable[Math.floor(i * gap)] }));
};

/** The words an episode teaches, in order. */
export const wordsOf = (e: Episode): string[] => [...new Set(e.steps.flatMap((s) => (s.kind === 'words' ? s.ids : [])))];

function enrichEpisode(e: Episode): Episode {
  const extra = EXTRA[e.id];
  if (!extra) return e;
  // The first task goes to the middle, but never between a story and the questions about it.
  let middle = Math.ceil(e.steps.length / 2);
  while (middle < e.steps.length && ['story', 'scene', 'words', 'rule'].includes(e.steps[middle - 1].kind)) middle++;
  const known = new Set(wordsOf(e));
  const fresh = extra.words.filter((id) => !known.has(id));
  const block = chunk(fresh, 7).flatMap((ids): Step[] => [{ kind: 'words', ids }, { kind: 'meanings', ids: ids.slice(0, 5) }, ...recall(ids, 3)]);
  return { ...e, steps: [...e.steps.slice(0, middle), writeStep(extra.tasks[0]), ...e.steps.slice(middle), ...block, writeStep(extra.tasks[1])] };
}

/** Adds the book's vocabulary, more writing and a longer final test to a B2 lesson. */
export function enrich(lesson: Lesson): Lesson {
  const episodes = lesson.episodes.map(enrichEpisode);
  const all = [...new Set(episodes.flatMap(wordsOf))];
  return {
    ...lesson,
    vocabTest: true,
    episodes: episodes.map((e) => {
      const more = TESTS[e.id];
      if (!more) return e;
      return {
        ...e,
        steps: [
          ...e.steps,
          { kind: 'match', prompt: t('Which verb belongs to it?', 'কোন verb মেলে?', 'Welches Verb passt?'), pairs: more.pairs },
          ...recall(all, 10),
          writeStep(more.task),
        ],
      };
    }),
  };
}
