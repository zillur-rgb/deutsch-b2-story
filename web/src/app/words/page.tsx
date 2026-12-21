'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/components/AppContext';
import { PlayButton } from '@/components/lesson/kit';
import { words } from '@/content/words';
import { ui } from '@/lib/i18n';
import { useProgress } from '@/lib/progress';
import { isDue } from '@/lib/review';

export default function Words() {
  const { lang, tr } = useApp();
  const { progress } = useProgress();
  const [q, setQ] = useState('');
  const due = progress ? words.filter((w) => isDue(progress.words[w.id])).length : 0;
  const query = q.trim().toLowerCase();
  const list = words.filter(
    (w) => !query || [w.de, w.en, w.bn, w.article ?? ''].some((x) => x.toLowerCase().includes(query)),
  );
  return (
    <main className="page">
      <h1>{tr(ui.words)}</h1>
      <Link href="/words/review" className="game green">
        <span className="game-icon">🃏</span>
        <span>
          <b>{tr(ui.cards)}</b>
          <small>
            {due} {tr(ui.due)}
          </small>
        </span>
        <span aria-hidden="true">→</span>
      </Link>
      <input type="search" value={q} placeholder={tr(ui.search)} onChange={(e) => setQ(e.target.value)} />
      <ul className="word-list">
        {list.map((w) => {
          const full = w.article ? `${w.article} ${w.de}` : w.de;
          const box = progress?.words[w.id]?.box ?? 0;
          return (
            <li key={w.id}>
              <div>
                <p lang="de">
                  {w.article && <span className={`article ${w.article}`}>{w.article}</span>} <b>{w.de}</b>
                </p>
                <p>{lang === 'de' ? w.en : w[lang]}</p>
                <small className="muted" lang="de">
                  {w.example}
                </small>
              </div>
              <div className="word-side">
                <PlayButton text={full} />
                <span className="level" aria-label={`${box}/5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i key={n} className={n <= box ? 'on' : ''} />
                  ))}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
