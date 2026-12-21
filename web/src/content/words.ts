import type { Word } from './types';

type Row = [string, Word['article'] | '', string, string, string, string, string];

const rows: Row[] = [
  ['beruf', 'der', 'Beruf', 'die Berufe', 'profession', 'পেশা', 'Was sind Sie von Beruf?'],
  ['stelle', 'die', 'Stelle', 'die Stellen', 'job, position', 'চাকরি, পদ', 'Ich suche eine Stelle in der IT.'],
  ['systemadministrator', 'der', 'Systemadministrator', 'die Systemadministratoren', 'system administrator', 'সিস্টেম অ্যাডমিনিস্ট্রেটর', 'Ich möchte als Systemadministrator arbeiten.'],
  ['erzieherin', 'die', 'Erzieherin', 'die Erzieherinnen', 'childcare worker (female)', 'শিশু-শিক্ষিকা', 'Lena ist Erzieherin in einer Kita.'],
  ['berufserfahrung', 'die', 'Berufserfahrung', '', 'work experience', 'কাজের অভিজ্ঞতা', 'Ich habe Berufserfahrung als Entwickler.'],
  ['arbeitgeber', 'der', 'Arbeitgeber', 'die Arbeitgeber', 'employer', 'নিয়োগকর্তা', 'Wer ist Ihr Arbeitgeber?'],
  ['firma', 'die', 'Firma', 'die Firmen', 'company', 'কোম্পানি', 'Die Firma hat 50 Mitarbeiter.'],
  ['betrieb', 'der', 'Betrieb', 'die Betriebe', 'business, workshop', 'ব্যবসা প্রতিষ্ঠান', 'Er macht seine Ausbildung in einem kleinen Betrieb.'],
  ['branche', 'die', 'Branche', 'die Branchen', 'industry sector', 'শিল্প খাত', 'In welcher Branche arbeiten Sie?'],
  ['klinik', 'die', 'Klinik', 'die Kliniken', 'clinic', 'ক্লিনিক', 'Die Klinik sucht einen IT-Administrator.'],
  ['praxis', 'die', 'Praxis', 'die Praxen', 'medical practice', 'ডাক্তারের চেম্বার', 'Die Praxis hat fünf Computer.'],
  ['handwerk', 'das', 'Handwerk', '', 'skilled trades', 'কারিগরি পেশা', 'Maler arbeiten im Handwerk.'],
  ['handel', 'der', 'Handel', '', 'trade, retail', 'ব্যবসা-বাণিজ্য', 'Sie arbeitet im Handel.'],
  ['verwaltung', 'die', 'Verwaltung', 'die Verwaltungen', 'administration', 'প্রশাসন', 'Er arbeitet in der Verwaltung.'],
  ['pflege', 'die', 'Pflege', '', 'nursing care', 'নার্সিং সেবা', 'In der Pflege gibt es viele Stellen.'],
  ['anrufen', '', 'anrufen', 'ruft an, hat angerufen', 'to phone', 'ফোন করা', 'Ich rufe die Chefin an.'],
  ['anfangen', '', 'anfangen', 'fängt an, hat angefangen', 'to begin', 'শুরু করা', 'Wann fängt die Arbeit an?'],
  ['aufraeumen', '', 'aufräumen', 'räumt auf, hat aufgeräumt', 'to tidy up', 'গোছানো', 'Die Kinder räumen auf.'],
  ['einrichten', '', 'einrichten', 'richtet ein, hat eingerichtet', 'to set up', 'সেট আপ করা', 'Zillur richtet den Drucker ein.'],
  ['abholen', '', 'abholen', 'holt ab, hat abgeholt', 'to pick up', 'নিয়ে যাওয়া', 'Um 16 Uhr holen die Eltern die Kinder ab.'],
  ['schule', 'die', 'Schule', 'die Schulen', 'school', 'স্কুল', 'Mit sechs Jahren kommt man in die Schule.'],
  ['abitur', 'das', 'Abitur', '', 'university entrance diploma', 'উচ্চ মাধ্যমিক সমমানের সনদ', 'Nach dem Abitur kann man studieren.'],
  ['ausbildung', 'die', 'Ausbildung', 'die Ausbildungen', 'vocational training', 'পেশাগত প্রশিক্ষণ', 'Die Ausbildung dauert drei Jahre.'],
  ['studium', 'das', 'Studium', '', 'university studies', 'বিশ্ববিদ্যালয়ের পড়াশোনা', 'Das Studium beginnt im Oktober.'],
  ['haelfte', 'die', 'Hälfte', 'die Hälften', 'half', 'অর্ধেক', 'Die Hälfte der Leute arbeitet schon.'],
  ['drittel', 'das', 'Drittel', 'die Drittel', 'third', 'এক-তৃতীয়াংশ', 'Ein Drittel sucht eine Stelle.'],
  ['lernpartner', 'der', 'Lernpartner', 'die Lernpartner', 'study partner', 'পড়ার সঙ্গী', 'Karim ist mein Lernpartner.'],
  ['ueben', '', 'üben', 'übt, hat geübt', 'to practise', 'অনুশীলন করা', 'Wir üben jeden Freitag.'],
  ['wiederholen', '', 'wiederholen', 'wiederholt, hat wiederholt', 'to repeat, revise', 'পুনরাবৃত্তি করা', 'Ich wiederhole die neuen Wörter.'],
];

export const words: Word[] = rows.map(([id, article, de, plural, en, bn, example]) => ({
  id,
  article: article || undefined,
  de,
  plural: plural || undefined,
  en,
  bn,
  example,
}));

export const wordById = new Map(words.map((w) => [w.id, w]));
