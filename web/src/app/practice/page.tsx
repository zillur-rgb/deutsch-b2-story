'use client';

import Link from 'next/link';
import { useApp } from '@/components/AppContext';
import { ui } from '@/lib/i18n';

const GAMES = [
  { href: '/words/review', icon: '🃏', title: ui.cards, sub: ui.cardsSub, tone: 'green' },
  { href: '/practice/blitz', icon: '⚡', title: ui.blitz, sub: ui.blitzSub, tone: 'coral' },
  { href: '/practice/listen', icon: '🎧', title: ui.listenTrain, sub: ui.listenTrainSub, tone: 'cream' },
  { href: '/practice/speak', icon: '🎙️', title: ui.speakTrain, sub: ui.speakTrainSub, tone: 'lilac' },
  { href: '/practice/dictate', icon: '✍️', title: ui.dictTrain, sub: ui.dictTrainSub, tone: 'sky' },
  { href: '/check', icon: '🔎', title: ui.sentenceCheck, sub: ui.sentenceCheckSub, tone: 'green' },
];

export default function Practice() {
  const { tr } = useApp();
  return (
    <main className="page">
      <h1>{tr(ui.practice)}</h1>
      <div className="game-list">
        {GAMES.map((g) => (
          <Link key={g.href} href={g.href} className={`game ${g.tone}`}>
            <span className="game-icon">{g.icon}</span>
            <span>
              <b>{tr(g.title)}</b>
              <small>{tr(g.sub)}</small>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
