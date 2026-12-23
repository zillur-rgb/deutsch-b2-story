import type { Episode, Lesson, Sentence } from '../types';
import { fillDeep, type Persona } from '../own/persona';
import { s } from './kit';
import * as a from './lektion1-4';
import * as b from './lektion5-7';
import * as c from './lektion8-11';
import * as d from './lektion12-14';

const lesson = (number: number, title: string, summary: Sentence, ...episodes: Episode[]): Lesson => ({ number, title, summary, episodes });

/** A2 (Pluspunkt Deutsch A2): the second and third year in Germany, one lesson per Lektion of the book. */
export const a2Lessons = (p: Persona): Lesson[] =>
  fillDeep(
    [
      lesson(1, 'Meine Geschichte', s('{name} erzählt vom Anfang in Deutschland und sammelt Lerntipps.', '{name} talks about starting out in Germany and collects learning tips.', '{name} জার্মানিতে শুরুর গল্প বলে আর শেখার পরামর্শ জড়ো করে।'), a.l1a, a.l1b),
      lesson(2, 'Medien', s('Ein kaputtes Handy und ein Fernsehabend mit vielen Meinungen.', 'A broken phone and a TV evening with many opinions.', 'নষ্ট ফোন আর নানা মতের টিভির সন্ধ্যা।'), a.l2a, a.l2b),
      lesson(3, 'Endlich Wochenende', s('Gewitter am See und ein Abend im Restaurant.', 'A thunderstorm at the lake and an evening at the restaurant.', 'হ্রদে বজ্রঝড় আর রেস্তোরাঁয় এক সন্ধ্যা।'), a.l3a, a.l3b),
      lesson(4, 'Schule', s('Elternabend mit Herrn Yilmaz und alte Schulfotos von Frau Wagner.', 'Parents’ evening with Herr Yilmaz and Frau Wagner’s old school photos.', 'Herr Yilmaz-এর সাথে অভিভাবক সভা আর Frau Wagner-এর স্কুলের পুরনো ছবি।'), a.l4a, a.l4b, a.station1),
      lesson(5, 'Am Arbeitsplatz', s('Drei Monate im Büro – mit Nora und einem Kopierer.', 'Three months in the office – with Nora and a copier.', 'অফিসে তিন মাস – Nora আর একটা কপি মেশিনের সাথে।'), b.l5a, b.l5b),
      lesson(6, 'Wohnen nach Wunsch', s('Eine größere Wohnung, ein schweres Sofa und ein neuer Nachbar.', 'A bigger flat, a heavy sofa and a new neighbour.', 'বড় ফ্ল্যাট, ভারী সোফা আর নতুন প্রতিবেশী।'), b.l6a, b.l6b),
      lesson(7, 'Feste feiern', s('Lena und Karim heiraten!', 'Lena and Karim get married!', 'Lena আর Karim বিয়ে করছে!'), b.l7a, b.l7b, b.station2),
      lesson(8, 'Neue Chancen', s('Beratung bei Frau Weber und ein Kurs an der Volkshochschule.', 'Advice from Frau Weber and a course at the adult education centre.', 'Frau Weber-এর পরামর্শ আর Volkshochschule-এ একটি কোর্স।'), c.l8a, c.l8b),
      lesson(9, 'Gesund leben', s('Beim Arzt, in der Apotheke und viele gute Tipps.', 'At the doctor’s, in the pharmacy and lots of good tips.', 'ডাক্তারের কাছে, ফার্মেসিতে আর অনেক ভালো পরামর্শ।'), c.l9a, c.l9b),
      lesson(10, 'Arbeitssuche', s('Vom Anruf bis zum Bewerbungsgespräch.', 'From the phone call to the job interview.', 'ফোনকল থেকে সাক্ষাৎকার পর্যন্ত।'), c.l10a, c.l10b),
      lesson(11, 'Von Ort zu Ort', s('Urlaub am Bodensee – mit Koffer und Panne.', 'Holiday at Lake Constance – with a suitcase and a breakdown.', 'Bodensee-তে ছুটি – স্যুটকেস আর বিকল গাড়িসহ।'), c.l11a, c.l11b, c.station3),
      lesson(12, 'Treffpunkte', s('Die Nachbarn gründen einen Verein und planen ein Straßenfest.', 'The neighbours found an association and plan a street party.', 'প্রতিবেশীরা সমিতি গড়ে আর রাস্তার উৎসবের পরিকল্পনা করে।'), d.l12a, d.l12b),
      lesson(13, 'Banken und Einkaufen', s('Ein Konto für den Verein und eine Waschmaschine, die tanzt.', 'An account for the association and a washing machine that dances.', 'সমিতির অ্যাকাউন্ট আর একটা নাচুনে ওয়াশিং মেশিন।'), d.l13a, d.l13b),
      lesson(14, 'Freunde und Bekannte', s('Ein alter Freund, ein großes Fest und eine offene Tür.', 'An old friend, a big party and an open door.', 'পুরনো বন্ধু, বড় উৎসব আর একটা খোলা দরজা।'), d.l14a, d.l14b, d.station4),
    ],
    p,
  );
