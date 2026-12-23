'use client';

import { heroName } from '@/lib/hero';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { wordById } from '@/content/words';
import { SCORED, type Step, type Text3 } from '@/content/types';
import { api } from '@/lib/api';
import { ui } from '@/lib/i18n';
import { sfx } from '@/lib/sfx';
import { stopSpeaking, warm } from '@/lib/speech';
import { clearResume, loadResume, saveResume } from '@/lib/resume';
import { streak, today } from '@/lib/streak';
import { useApp } from '../AppContext';
import { CtlContext, PlayButton, type Action, type Ctl, type Outcome } from './kit';
import * as S from './steps';

const XP_FIRST = 10;
const XP_RETRY = 5;
const XP_FINISH = 20;

function StepView({ step }: { step: Step }) {
  switch (step.kind) {
    case 'scene':
      return <S.SceneStep step={step} />;
    case 'story':
      return <S.StoryStep step={step} />;
    case 'words':
      return <S.WordsStep step={step} />;
    case 'tip':
      return <S.TipStep step={step} />;
    case 'rule':
      return <S.RuleStep step={step} />;
    case 'choice':
      return <S.ChoiceStep step={step} />;
    case 'listen':
      return <S.ListenStep step={step} />;
    case 'build':
      return <S.BuildStep step={step} />;
    case 'match':
      return <S.MatchStep step={step} />;
    case 'roleplay':
      return <S.RoleplayStep step={step} />;
    case 'dictate':
      return <S.DictateStep step={step} />;
    case 'speak':
      return <S.SpeakStep step={step} />;
    case 'write':
      return <S.WriteStep step={step} />;
    case 'meanings':
      return <S.MeaningsStep step={step} />;
    case 'recall':
      return <S.RecallStep step={step} />;
  }
}

/** German sentences a step will play, to load their voices early. */
function sentences(step: Step | undefined): { text: string; who?: string }[] {
  if (!step) return [];
  switch (step.kind) {
    case 'story':
      return step.lines.map((l) => ({ text: l.de, who: l.who }));
    case 'roleplay':
      return step.turns.map((l) => ({ text: l.de, who: l.you ? heroName() : l.who }));
    case 'scene':
      return step.line ? [{ text: step.line.de, who: step.line.who }] : [];
    case 'listen':
    case 'dictate':
    case 'speak':
      return [{ text: step.line.de, who: step.line.who }];
    case 'build':
      return step.listen ? [{ text: step.answer.join(' '), who: step.listen.who }] : [];
    case 'recall':
      return [{ text: wordById.get(step.id)!.example }];
    default:
      return [];
  }
}

export interface PlayerProps {
  title: string;
  steps: Step[];
  exitHref: string;
  /** Saves the result under this episode id. */
  episodeId?: string;
  nextHref?: string;
  /** The vocabulary test about this episode. */
  testHref?: string;
  book?: Text3;
}

export function Player({ title, steps, exitHref, episodeId, nextHref, testHref, book }: PlayerProps) {
  const { tr, me } = useApp();
  const user = me?.username;
  const [queue, setQueue] = useState(() => steps.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [first, setFirst] = useState<Record<number, boolean>>({});
  // Both belong to one step: stored with its position so a new step starts clean.
  const [verdictAt, setVerdictAt] = useState<{ pos: number; outcome: Outcome } | null>(null);
  const [actionAt, setActionAt] = useState<{ pos: number; action: Action | null } | null>(null);
  const verdict = verdictAt?.pos === pos ? verdictAt.outcome : null;
  const action = actionAt?.pos === pos ? actionAt.action : null;
  const [xp, setXp] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bump, setBump] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [resumedAt, setResumedAt] = useState<number | null>(null);
  const total = steps.filter((s) => SCORED.includes(s.kind)).length;
  const index = queue[pos];
  const step = steps[index] as Step | undefined;
  const finished = pos >= queue.length;
  const reviewing = pos >= steps.length;

  // Continue where the learner left this episode last time.
  useEffect(() => {
    const saved = user && episodeId ? loadResume(user, episodeId, steps.length) : null;
    if (saved) {
      setQueue(saved.queue);
      setPos(saved.pos);
      setFirst(saved.first);
      setXp(saved.xp);
      setCombo(saved.combo);
      setResumedAt(saved.pos);
    }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!loaded || !user || !episodeId) return;
    if (pos >= queue.length) clearResume(user, episodeId);
    else if (pos > 0) saveResume(user, episodeId, { queue, pos, first, xp, combo, steps: steps.length });
  }, [loaded, user, episodeId, queue, pos, first, xp, combo, steps.length]);

  function restart() {
    if (user && episodeId) clearResume(user, episodeId);
    setQueue(steps.map((_, i) => i));
    setFirst({});
    setXp(0);
    setCombo(0);
    setResumedAt(null);
    setPos(0);
  }

  useEffect(() => {
    stopSpeaking();
    window.scrollTo(0, 0);
    void warm([...sentences(steps[queue[pos]]), ...sentences(steps[queue[pos + 1]])]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos]);
  useEffect(() => stopSpeaking, []);

  const complete = useCallback(
    (outcome: Outcome) => {
      setVerdictAt({ pos, outcome });
      const isFirst = !(index in first);
      if (isFirst) setFirst((f) => ({ ...f, [index]: outcome.correct }));
      if (outcome.correct) {
        sfx.ok();
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        setXp((x) => x + (isFirst ? XP_FIRST + (nextCombo >= 3 ? 5 : 0) : XP_RETRY));
        setBump((b) => b + 1);
      } else {
        sfx.no();
        setCombo(0);
        if (isFirst) setQueue((q) => [...q, index]); // comes back at the end
      }
    },
    [index, first, combo, pos],
  );
  const ctl: Ctl = useMemo(
    () => ({ setAction: (action: Action | null) => setActionAt({ pos, action }), complete }),
    [complete, pos],
  );

  const scored = step ? SCORED.includes(step.kind) : false;
  const next = () => setPos((p) => p + 1);
  const cont: Action = { label: `${tr(ui.cont)} →`, onClick: next };
  const main: Action = verdict
    ? cont
    : (action ?? (scored ? { label: tr(ui.check), disabled: true, onClick: () => undefined } : cont));

  // Enter presses the main button.
  const mainRef = useRef(main);
  mainRef.current = main;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || (e.target as HTMLElement).tagName === 'TEXTAREA') return;
      if ((e.target as HTMLElement).tagName === 'BUTTON') return;
      if (!mainRef.current.disabled) {
        e.preventDefault();
        mainRef.current.onClick();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!loaded) return <p className="center muted">{tr(ui.loading)}</p>;

  if (finished || !step) {
    const score = Object.values(first).filter(Boolean).length;
    return (
      <Finish
        title={title}
        score={score}
        total={total}
        xp={xp + XP_FINISH}
        episodeId={episodeId}
        nextHref={nextHref}
        testHref={testHref}
        exitHref={exitHref}
        book={book}
      />
    );
  }

  return (
    <div className="lesson">
      <div className="lesson-top">
        <Link href={exitHref} className="icon-btn" aria-label={tr(ui.exit)} onClick={stopSpeaking}>
          ✕
        </Link>
        <div className="lesson-progress">
          <small lang="de">{title}</small>
          <div className="bar-track" role="progressbar" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={pos}>
            <div className="bar-fill" style={{ width: `${(pos / queue.length) * 100}%` }} />
          </div>
        </div>
        <span key={bump} className="xp-chip pop">
          ⚡ {xp}
        </span>
      </div>
      {resumedAt !== null && pos === resumedAt && (
        <div className="resume" role="status">
          <span>
            👋 {tr(ui.resumed)} {pos + 1}/{queue.length}
          </span>
          <button type="button" className="ghost" onClick={restart}>
            ↺ {tr(ui.restart)}
          </button>
        </div>
      )}
      {reviewing && <p className="review-banner">🔁 {tr(ui.review)}</p>}
      {combo >= 3 && !verdict && (
        <p className="combo">
          🔥 {combo} {tr(ui.inARow)}
        </p>
      )}
      <CtlContext.Provider value={ctl}>
        <section className="lesson-body" key={`${pos}-${index}`}>
          <StepView step={step} />
        </section>
      </CtlContext.Provider>
      <footer className={`lesson-foot${verdict ? (verdict.correct ? ' ok' : ' no') : ''}`}>
        {verdict && (
          <div className="verdict" role="status">
            <b>{verdict.correct ? `🎉 ${tr(ui.right)}` : `💡 ${tr(ui.wrong)}`}</b>
            {verdict.solution && (
              <p lang="de">
                <PlayButton text={verdict.solution.text} who={verdict.solution.who} /> {verdict.solution.text}
              </p>
            )}
            {verdict.note && <p>{verdict.note}</p>}
          </div>
        )}
        <button type="button" className="primary" disabled={main.disabled} onClick={main.onClick}>
          {main.label}
        </button>
      </footer>
    </div>
  );
}

function Finish({
  title,
  score,
  total,
  xp,
  episodeId,
  nextHref,
  testHref,
  exitHref,
  book,
}: {
  title: string;
  score: number;
  total: number;
  xp: number;
  episodeId?: string;
  nextHref?: string;
  testHref?: string;
  exitHref: string;
  book?: Text3;
}) {
  const { tr } = useApp();
  const [days, setDays] = useState<number | null>(null);
  const [save, setSave] = useState<'busy' | 'saved' | 'failed'>('busy');
  const accuracy = total ? Math.round((score / total) * 100) : 100;

  const store = useCallback(async () => {
    setSave('busy');
    try {
      if (episodeId) await api('/progress/episodes', 'PUT', { episodeId, score, total, xp, day: today() });
      const p = await api<{ days: string[] }>('/progress');
      setDays(streak(p.days ?? []));
      setSave('saved');
    } catch {
      setSave('failed');
    }
  }, [episodeId, score, total, xp]);

  useEffect(() => {
    sfx.done();
    void store();
  }, [store]);

  return (
    <main className="finish">
      <Confetti />
      <div className="trophy">{accuracy >= 80 ? '🏆' : '🌱'}</div>
      <h1>{tr(ui.lessonDone)}</h1>
      <p className="muted" lang="de">
        {title}
      </p>
      <div className="stats">
        <div>
          <b>⚡ {xp}</b>
          <small>{tr(ui.xp)}</small>
        </div>
        <div>
          <b>🎯 {accuracy}%</b>
          <small>{tr(ui.accuracy)}</small>
        </div>
        <div>
          <b>🔥 {days ?? '…'}</b>
          <small>{tr(ui.streak)}</small>
        </div>
      </div>
      {book && <p className="book-hint">📘 {tr(book)}</p>}
      {save === 'failed' && (
        <p className="error">
          {tr(ui.saveFailed)}{' '}
          <button type="button" className="link" onClick={store}>
            {tr(ui.retry)}
          </button>
        </p>
      )}
      <div className="stack">
        {testHref && (
          <Link className="button primary" href={testHref}>
            📝 {tr(ui.vocabTest)} →
          </Link>
        )}
        {nextHref && (
          <Link className={`button ${testHref ? 'ghost' : 'primary'}`} href={nextHref}>
            {tr(ui.next)} →
          </Link>
        )}
        <Link className="button ghost" href={exitHref}>
          {tr(ui.home)}
        </Link>
      </div>
    </main>
  );
}

export function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: (i * 37) % 100,
        delay: (i % 9) * 0.12,
        color: ['#f2b134', '#1f5b4a', '#e0674f', '#6b4fa0', '#c6e06b'][i % 5],
        turn: (i * 47) % 360,
      })),
    [],
  );
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <i
          key={i}
          style={{ left: `${b.left}%`, animationDelay: `${b.delay}s`, background: b.color, rotate: `${b.turn}deg` }}
        />
      ))}
    </div>
  );
}
