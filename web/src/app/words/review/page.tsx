'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useApp } from '@/components/AppContext';
import { PlayButton } from '@/components/lesson/kit';
import { words } from '@/content/words';
import { api } from '@/lib/api';
import { ui } from '@/lib/i18n';
import { isDue, review, type WordState } from '@/lib/review';
import { sfx } from '@/lib/sfx';
import { say } from '@/lib/speech';

export default function Review() {
  const { lang, tr, errorText } = useApp();
  const [queue, setQueue] = useState<string[] | null>(null);
  const [states, setStates] = useState<Record<string, WordState>>({});
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    api<{ words: Record<string, WordState> }>('/progress')
      .then((p) => {
        setStates(p.words);
        setQueue(words.filter((w) => isDue(p.words[w.id])).map((w) => w.id));
      })
      .catch((e) => setError(errorText(e)));
  }, [errorText]);

  const word = queue && words.find((w) => w.id === queue[0]);
  const full = word ? (word.article ? `${word.article} ${word.de}` : word.de) : '';
  useEffect(() => {
    if (full) void say(full);
  }, [full]);

  async function answer(knew: boolean) {
    const [id, ...rest] = queue!;
    const next = review(states[id], knew);
    knew ? sfx.ok() : sfx.no();
    setStates({ ...states, [id]: next });
    setQueue(knew ? rest : [...rest, id]);
    setFlipped(false);
    if (knew) setDone(done + 1);
    try {
      await api('/progress/words', 'PUT', { words: { [id]: next } });
    } catch {
      setError(tr(ui.saveFailed));
    }
  }

  const total = done + (queue?.length ?? 0);
  return (
    <main className="page">
      <div className="lesson-top">
        <Link href="/words" className="icon-btn" aria-label={tr(ui.exit)}>
          ✕
        </Link>
        <div className="lesson-progress">
          <small>🃏 {tr(ui.cards)}</small>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${total ? (done / total) * 100 : 100}%` }} />
          </div>
        </div>
        <span className="xp-chip">{queue?.length ?? '…'}</span>
      </div>
      {error && <p className="error">{error}</p>}
      {!queue ? (
        <p className="muted">{tr(ui.loading)}</p>
      ) : !word ? (
        <div className="finish">
          <div className="trophy">✨</div>
          <p>{tr(ui.nothingDue)}</p>
          <Link className="button primary" href="/practice">
            {tr(ui.practice)} →
          </Link>
        </div>
      ) : (
        <div className="stack">
          <p className="muted center-text">{tr(ui.tapFlip)}</p>
          <button type="button" className={`flash ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
            <span className="flash-inner">
              <span className="flash-front" lang="de">
                {word.article && <span className={`article ${word.article}`}>{word.article}</span>}
                <b>{word.de}</b>
                {word.plural && <small>{word.plural}</small>}
              </span>
              <span className="flash-back">
                <b>{lang === 'de' ? word.en : word[lang]}</b>
                <span lang="de">{word.example}</span>
              </span>
            </span>
          </button>
          <div className="row center">
            <PlayButton text={full} />
            <PlayButton text={word.example} />
          </div>
          <div className="row two">
            <button type="button" className="ghost no-btn" onClick={() => answer(false)}>
              ✗ {tr(ui.notYet)}
            </button>
            <button type="button" className="primary" onClick={() => answer(true)}>
              ✓ {tr(ui.knew)}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
