'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { words } from '@/content/words';
import { api } from '@/lib/api';
import { ui } from '@/lib/i18n';
import { sample } from '@/lib/practice';
import { sfx } from '@/lib/sfx';
import { say } from '@/lib/speech';
import { today } from '@/lib/streak';
import { useApp } from './AppContext';

const ROUND = 60;
const BOARD = 5;

/** Match German words to their meaning against the clock. */
export function Blitz() {
  const { lang, tr } = useApp();
  const meaning = (id: string) => {
    const w = words.find((x) => x.id === id)!;
    return lang === 'de' ? w.en : w[lang];
  };
  const [round, setRound] = useState(0);
  const [board, setBoard] = useState<string[]>([]);
  const [rights, setRights] = useState<string[]>([]);
  const [left, setLeft] = useState<string | null>(null);
  const [cleared, setCleared] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [points, setPoints] = useState(0);
  const [time, setTime] = useState(ROUND);
  const [started, setStarted] = useState(false);
  const best = useMemo(() => {
    try {
      return Number(localStorage.getItem('blitz-best') ?? 0);
    } catch {
      return 0;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, started]);

  function deal() {
    const ids = sample(
      words.map((w) => w.id),
      BOARD,
    );
    setBoard(ids);
    setRights(sample(ids, BOARD));
    setCleared([]);
  }

  function start() {
    deal();
    setPoints(0);
    setTime(ROUND);
    setStarted(true);
    setRound((r) => r + 1);
  }

  useEffect(() => {
    if (!started) return;
    if (time <= 0) {
      sfx.done();
      try {
        if (points > best) localStorage.setItem('blitz-best', String(points));
      } catch {
        /* ignore */
      }
      void api('/progress/episodes', 'PUT', { episodeId: 'practice-blitz', score: 0, total: 0, xp: points, day: today() }).catch(() => undefined);
      return;
    }
    const t = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [time, started]);

  function pick(id: string) {
    if (!left || time <= 0) return;
    if (id === left) {
      sfx.pair();
      const next = [...cleared, id];
      setCleared(next);
      setPoints((p) => p + 1);
      if (next.length === BOARD) setTimeout(deal, 250);
    } else {
      sfx.no();
      setWrong(id);
      setTimeout(() => setWrong(null), 400);
    }
    setLeft(null);
  }

  const over = started && time <= 0;
  return (
    <main className="page blitz">
      <div className="lesson-top">
        <Link href="/practice" className="icon-btn" aria-label={tr(ui.exit)}>
          ✕
        </Link>
        <div className="lesson-progress">
          <small>⚡ {tr(ui.blitz)}</small>
          <div className="bar-track">
            <div className="bar-fill hot" style={{ width: `${(time / ROUND) * 100}%` }} />
          </div>
        </div>
        <span className="xp-chip">{points}</span>
      </div>
      {!started || over ? (
        <div className="finish">
          <div className="trophy">{over ? '🏁' : '⚡'}</div>
          <h1>{tr(ui.blitz)}</h1>
          <p>{tr(ui.blitzSub)}</p>
          {over && (
            <div className="stats">
              <div>
                <b>{points}</b>
                <small>{tr(ui.points)}</small>
              </div>
              <div>
                <b>{Math.max(best, points)}</b>
                <small>{tr(ui.best)}</small>
              </div>
            </div>
          )}
          <button type="button" className="primary" onClick={start}>
            {over ? tr(ui.playAgain) : tr(ui.start)} →
          </button>
        </div>
      ) : (
        <div className="match">
          <div>
            {board.map((id) => {
              const w = words.find((x) => x.id === id)!;
              const full = w.article ? `${w.article} ${w.de}` : w.de;
              return (
                <button
                  key={id}
                  type="button"
                  lang="de"
                  className={`tile wide${cleared.includes(id) ? ' done' : ''}`}
                  disabled={cleared.includes(id)}
                  aria-pressed={left === id}
                  onClick={() => {
                    setLeft(id);
                    void say(full);
                  }}
                >
                  <span className={w.article}>{full}</span>
                </button>
              );
            })}
          </div>
          <div>
            {rights.map((id) => (
              <button
                key={id}
                type="button"
                className={`tile wide${cleared.includes(id) ? ' done' : ''}${wrong === id ? ' shake' : ''}`}
                disabled={cleared.includes(id)}
                onClick={() => pick(id)}
              >
                {meaning(id)}
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
