'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { wordById } from '@/content/words';
import { api } from '@/lib/api';
import { ui } from '@/lib/i18n';
import { review } from '@/lib/review';
import { sfx } from '@/lib/sfx';
import { stopSpeaking } from '@/lib/speech';
import { today } from '@/lib/streak';
import { fullForm, gradeWord, hintOf, sentencesOf, type Grade } from '@/lib/vocab-answer';
import { needed, questionsFor, type VocabTest } from '@/lib/vocab-test';
import { useApp } from '../AppContext';
import { Umlauts } from './check';
import { PlayButton } from './kit';
import { Confetti } from './Player';

const XP = 3;

interface Saved {
  words: string[];
  marks: boolean[];
}
const keyOf = (user: string | undefined, id: string) => `vocab2:${user}:${id}`;
function load(key: string): Saved | null {
  try {
    const s = JSON.parse(localStorage.getItem(key) ?? 'null') as Saved | null;
    if (s && s.marks.length < s.words.length && s.words.every((id) => wordById.has(id))) return s;
  } catch {
    /* start fresh */
  }
  return null;
}

interface Props {
  test: VocabTest;
  /** All tests of the course, for words to revise. */
  tests: VocabTest[];
  alreadyPassed: boolean;
  nextHref?: string;
}

/** The meaning is shown, the German word is typed. */
export function VocabTestPlayer({ test, tests, alreadyPassed, nextHref }: Props) {
  const { lang, tr, me } = useApp();
  const key = keyOf(me?.username, test.id);
  const [saved, setSaved] = useState<Saved>(() => load(key) ?? { words: questionsFor(tests, tests.indexOf(test)), marks: [] });
  const [text, setText] = useState('');
  const [grade, setGrade] = useState<Grade | null>(null);
  const [hint, setHint] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const { words, marks } = saved;
  const total = words.length;
  const i = marks.length;
  const w = wordById.get(words[Math.min(i, total - 1)])!;

  useEffect(() => {
    try {
      if (i >= total) localStorage.removeItem(key);
      else if (i > 0) localStorage.setItem(key, JSON.stringify(saved));
    } catch {
      /* private mode */
    }
  }, [saved, key, i, total]);
  useEffect(() => stopSpeaking, []);

  if (i >= total) return <Result test={test} words={words} marks={marks} alreadyPassed={alreadyPassed} nextHref={nextHref} />;

  const answered = grade !== null && grade !== 'similar';
  const right = grade === 'right' || grade === 'almost';

  function submit() {
    if (answered || !text.trim()) return;
    const g = gradeWord(text, w, [...wordById.values()]);
    setGrade(g);
    if (g === 'similar') return setHint(true); // not a mistake: try once more
    if (g === 'wrong') sfx.no();
    else sfx.ok();
  }
  function next() {
    stopSpeaking();
    setSaved({ words, marks: [...marks, right] });
    setText('');
    setGrade(null);
    setHint(false);
    window.scrollTo(0, 0);
  }

  return (
    <form
      className="lesson"
      onSubmit={(e) => {
        e.preventDefault();
        if (answered) next();
        else submit();
      }}
    >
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
          {i === 0 && grade === null && <p className="goal">📝 {tr(ui.vocabIntro)}</p>}
          <div className="vocab-card">
            <b>{lang === 'bn' ? w.bn : w.en}</b>
            {lang === 'bn' && <small className="muted">{w.en}</small>}
          </div>
          <p className="muted">{tr(ui.writeGerman)}</p>
          <input
            ref={field}
            autoFocus
            lang="de"
            value={text}
            readOnly={answered}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="done"
            placeholder={tr(ui.germanWord)}
            aria-label={tr(ui.writeGerman)}
            onChange={(e) => setText(e.target.value)}
          />
          {!answered && (
            <Umlauts
              onPick={(ch) => {
                setText((v) => v + ch);
                field.current?.focus();
              }}
            />
          )}
          {grade === 'similar' && (
            <p role="status" className="check-box">
              💡 {tr(ui.wordSimilar)}
            </p>
          )}
          {!answered && hint && (
            <p lang="de" className="center word-hint">
              {hintOf(w)}
            </p>
          )}
          {answered && (
            <>
              <div role="status" className={`check-box ${right ? 'ok' : 'no'}`}>
                <p>
                  {right ? '✅' : '❌'} {tr(grade === 'right' ? ui.wordRight : right ? ui.wordAlmost : ui.wordWrong)}
                </p>
                <p className="row start">
                  <PlayButton text={fullForm(w)} />
                  <b lang="de" className="solution">
                    {fullForm(w)}
                  </b>
                </p>
                {w.plural && (
                  <p lang="de" className="muted">
                    {w.plural}
                  </p>
                )}
                {grade !== 'right' && text.trim() && (
                  <p className="muted">
                    {tr(ui.yourAnswer)} <span lang="de">{text}</span>
                  </p>
                )}
              </div>
              <div>
                {sentencesOf(w).map((x) => (
                  <div key={x} className="example" lang="de">
                    <PlayButton text={x} /> {x}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      <footer className={`lesson-foot${answered ? (right ? ' ok' : ' no') : ''}`}>
        {answered ? (
          <button type="submit" className="primary" autoFocus>
            {tr(ui.cont)} →
          </button>
        ) : (
          <>
            <button type="submit" className="primary" disabled={!text.trim()}>
              {tr(ui.submit)}
            </button>
            <div className="row foot-links">
              {!hint && (
                <button type="button" className="link" onClick={() => setHint(true)}>
                  💡 {tr(ui.hint)}
                </button>
              )}
              <button type="button" className="link" onClick={() => setGrade('wrong')}>
                {tr(ui.dontKnow)}
              </button>
            </div>
          </>
        )}
      </footer>
    </form>
  );
}

function Result({ test, words, marks, alreadyPassed, nextHref }: { test: VocabTest; words: string[]; marks: boolean[]; alreadyPassed: boolean; nextHref?: string }) {
  const { lang, tr } = useApp();
  const total = words.length;
  const score = marks.filter(Boolean).length;
  const passed = score >= needed(total);
  const missed = words.filter((_, i) => !marks[i]).map((id) => wordById.get(id)!);
  const [failed, setFailed] = useState(false);

  const store = useCallback(async () => {
    setFailed(false);
    try {
      // Practising a test again never takes a pass away.
      if (!alreadyPassed || passed)
        await api('/progress/episodes', 'PUT', { episodeId: test.id, score, total, xp: score * XP, day: today() });
      await api('/progress/words', 'PUT', {
        words: Object.fromEntries(words.map((id, i) => [id, review(marks[i] ? { box: 1, due: '' } : undefined, marks[i])])),
      });
    } catch {
      setFailed(true);
    }
  }, [alreadyPassed, passed, test, words, score, total, marks]);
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
              <b lang="de">{fullForm(w)}</b> – {lang === 'bn' ? w.bn : w.en}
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
