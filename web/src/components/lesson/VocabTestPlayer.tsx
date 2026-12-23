'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { wordById } from '@/content/words';
import { api } from '@/lib/api';
import { addName, checkText } from '@/lib/check';
import { heroName } from '@/lib/hero';
import { ui } from '@/lib/i18n';
import { review } from '@/lib/review';
import type { Issue } from '@/lib/sentence';
import { sfx } from '@/lib/sfx';
import { stopSpeaking } from '@/lib/speech';
import { today } from '@/lib/streak';
import { needed, type VocabTest } from '@/lib/vocab-test';
import { useApp } from '../AppContext';
import { CheckCredit, IssueList, Umlauts } from './check';
import { PlayButton } from './kit';
import { Confetti } from './Player';

const TRIES = 2;
const XP = 5;

interface Saved {
  marks: boolean[];
  sentences: string[];
}
const keyOf = (user: string | undefined, id: string) => `vocab:${user}:${id}`;
function load(key: string, total: number): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(key) ?? 'null') as Saved | null;
    if (s && s.marks.length < total) return s;
  } catch {
    /* start fresh */
  }
  return { marks: [], sentences: [] };
}

/** One own sentence for every word of an episode. */
export function VocabTestPlayer({ test, alreadyPassed, nextHref }: { test: VocabTest; alreadyPassed: boolean; nextHref?: string }) {
  const { lang, tr, me } = useApp();
  const key = keyOf(me?.username, test.id);
  const total = test.words.length;
  const [saved, setSaved] = useState<Saved>(() => load(key, total));
  const [text, setText] = useState('');
  const [tries, setTries] = useState(0);
  const [busy, setBusy] = useState(false);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [offline, setOffline] = useState(false);
  const [verdict, setVerdict] = useState<boolean | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const i = saved.marks.length;
  const w = wordById.get(test.words[Math.min(i, total - 1)])!;
  const full = w.article ? `${w.article} ${w.de}` : w.de;

  useEffect(() => {
    try {
      if (i >= total) localStorage.removeItem(key);
      else if (i > 0) localStorage.setItem(key, JSON.stringify(saved));
    } catch {
      /* private mode */
    }
  }, [saved, key, i, total]);
  useEffect(() => stopSpeaking, []);

  async function check(free = false) {
    setBusy(true);
    setOffline(false);
    const { issues: found, reached } = await checkText(text.trim(), { word: w, minWords: 5, seen: saved.sentences }, [heroName()]);
    setBusy(false);
    const wrong = found.some((x) => !x.hint);
    setIssues(found);
    if (!reached && !wrong) return setOffline(true); // cannot say that it is right
    if (!wrong) {
      sfx.ok();
      return setVerdict(true);
    }
    sfx.no();
    const used = free ? tries : tries + 1;
    setTries(used);
    if (used >= TRIES) setVerdict(false);
  }

  function next() {
    stopSpeaking();
    setSaved({ marks: [...saved.marks, verdict === true], sentences: [...saved.sentences, text.trim()] });
    setText('');
    setTries(0);
    setIssues([]);
    setOffline(false);
    setVerdict(null);
    window.scrollTo(0, 0);
  }

  if (i >= total) return <Result test={test} marks={saved.marks} alreadyPassed={alreadyPassed} nextHref={nextHref} />;

  const answered = verdict !== null;
  return (
    <div className="lesson">
      <div className="lesson-top">
        <Link href="/lessons" className="icon-btn" aria-label={tr(ui.exit)}>
          ✕
        </Link>
        <div className="lesson-progress">
          <small>
            {tr(ui.vocabTest)} · {test.episode.title}
          </small>
          <div className="bar-track" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={i}>
            <div className="bar-fill" style={{ width: `${(i / total) * 100}%` }} />
          </div>
        </div>
        <span className="xp-chip">
          {i + 1}/{total}
        </span>
      </div>
      <section className="lesson-body" key={i}>
        <div className="stack">
          {i === 0 && !answered && tries === 0 && <p className="goal">📝 {tr(ui.vocabIntro)}</p>}
          <p className="muted">{tr(ui.writeWith)}</p>
          <div className="vocab-card">
            <b lang="de">{full}</b>
            {w.plural && (
              <small lang="de" className="muted">
                {w.plural}
              </small>
            )}
            <span>{lang === 'bn' ? w.bn : w.en}</span>
            <PlayButton text={full} />
          </div>
          <textarea
            ref={field}
            lang="de"
            rows={3}
            value={text}
            disabled={answered || busy}
            spellCheck={false}
            autoComplete="off"
            placeholder={tr(ui.yourText)}
            aria-label={tr(ui.writeWith)}
            onChange={(e) => {
              setText(e.target.value);
              setIssues([]);
              setOffline(false);
            }}
          />
          {!answered && (
            <Umlauts
              disabled={busy}
              onPick={(ch) => {
                setText((v) => v + ch);
                field.current?.focus();
              }}
            />
          )}
          {offline && (
            <p role="status" className="error">
              {tr(ui.serviceRetry)}
            </p>
          )}
          {issues.length > 0 && (
            <div role="status" className={`check-box ${issues.some((x) => !x.hint) ? 'no' : 'ok'}`}>
              {!answered && issues.some((x) => !x.hint) && <p>✏️ {tr(ui.improve)}</p>}
              <IssueList
                issues={issues}
                onName={
                  verdict === true
                    ? undefined
                    : (name) => {
                        // Not a mistake: give the try back and look again.
                        addName(name);
                        setVerdict(null);
                        setTries((n) => Math.max(0, n - 1));
                        void check(true);
                      }
                }
              />
            </div>
          )}
          {answered && (
            <div className="example" lang="de">
              <PlayButton text={w.example} /> {w.example}
            </div>
          )}
          <CheckCredit />
        </div>
      </section>
      <footer className={`lesson-foot${verdict === true ? ' ok' : verdict === false ? ' no' : ''}`}>
        {answered && (
          <div className="verdict" role="status">
            <b>{verdict ? `🎉 ${tr(ui.goodSentence)}` : `💡 ${tr(ui.practiseWord)}`}</b>
          </div>
        )}
        {answered ? (
          <button type="button" className="primary" onClick={next}>
            {tr(ui.cont)} →
          </button>
        ) : (
          <>
            <button type="button" className="primary" disabled={busy || !text.trim()} onClick={() => check()}>
              {tr(busy ? ui.checking : ui.check)}
            </button>
            <button type="button" className="link" disabled={busy} onClick={() => setVerdict(false)}>
              {tr(ui.dontKnow)}
            </button>
          </>
        )}
      </footer>
    </div>
  );
}

function Result({ test, marks, alreadyPassed, nextHref }: { test: VocabTest; marks: boolean[]; alreadyPassed: boolean; nextHref?: string }) {
  const { lang, tr } = useApp();
  const total = test.words.length;
  const score = marks.filter(Boolean).length;
  const passed = score >= needed(total);
  const missed = test.words.filter((_, i) => !marks[i]).map((id) => wordById.get(id)!);
  const [failed, setFailed] = useState(false);

  const store = useCallback(async () => {
    setFailed(false);
    try {
      // Practising a test again never takes a pass away.
      if (!alreadyPassed || passed)
        await api('/progress/episodes', 'PUT', { episodeId: test.id, score, total, xp: score * XP, day: today() });
      await api('/progress/words', 'PUT', {
        words: Object.fromEntries(test.words.map((id, i) => [id, review(marks[i] ? { box: 1, due: '' } : undefined, marks[i])])),
      });
    } catch {
      setFailed(true);
    }
  }, [alreadyPassed, passed, test, score, total, marks]);
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    if (passed) sfx.done();
    void store();
  }, [store, passed]);

  return (
    <main className="finish">
      {passed && <Confetti />}
      <div className="trophy">{passed ? '🏆' : '🌱'}</div>
      <h1>{tr(passed ? ui.passed : ui.notPassed)}</h1>
      <p className="muted" lang="de">
        {tr(ui.vocabTest)} · {test.episode.title}
      </p>
      <div className="stats">
        <div>
          <b>
            📝 {score}/{total}
          </b>
          <small>
            {Math.round((score / total) * 100)} % (≥ 80 %)
          </small>
        </div>
      </div>
      {failed && (
        <p className="error">
          {tr(ui.saveFailed)}{' '}
          <button type="button" className="link" onClick={store}>
            {tr(ui.retry)}
          </button>
        </p>
      )}
      {missed.length > 0 && (
        <div className="missed">
          <p>{tr(ui.practiseThese)}</p>
          {missed.map((w) => (
            <div key={w.id} className="example">
              <b lang="de">{w.article ? `${w.article} ${w.de}` : w.de}</b> – {lang === 'bn' ? w.bn : w.en}
              <p lang="de">
                <PlayButton text={w.example} /> {w.example}
              </p>
            </div>
          ))}
        </div>
      )}
      <div className="stack">
        {passed || alreadyPassed ? (
          nextHref && (
            <Link className="button primary" href={nextHref}>
              {tr(ui.next)} →
            </Link>
          )
        ) : (
          <Link className="button primary" href={`/episode/${test.episode.id}`}>
            🔁 {tr(ui.repeatFirst)} →
          </Link>
        )}
        <Link className="button ghost" href="/lessons">
          {tr(ui.toLessons)}
        </Link>
      </div>
    </main>
  );
}
