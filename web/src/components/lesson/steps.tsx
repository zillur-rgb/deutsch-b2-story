'use client';

import { heroName } from '@/lib/hero';
import { useEffect, useMemo, useRef, useState } from 'react';
import { wordById } from '@/content/words';
import type { Line, Step } from '@/content/types';
import { ui } from '@/lib/i18n';
import { optionOrder, shuffled } from '@/lib/shuffle';
import { sfx } from '@/lib/sfx';
import { say, sayAll, stopSpeaking } from '@/lib/speech';
import { closeEnough } from '@/lib/streak';
import { gapOf } from '@/lib/word-forms';
import { TextCheck, Umlauts } from './check';
import { Scene } from '../Art';
import { useApp } from '../AppContext';
import { Bubble, PlayButton, Tiles, revealAbove, useAutoPlay, useCtl } from './kit';

type Of<K extends Step['kind']> = Extract<Step, { kind: K }>;

export function SceneStep({ step }: { step: Of<'scene'> }) {
  const { tr } = useApp();
  useAutoPlay(step.line?.de, step.line?.who);
  return (
    <div className="stack">
      <div className="scene-card">
        <Scene id={step.art} />
      </div>
      <p className="narration">{tr(step.text)}</p>
      {step.line && <Bubble line={step.line} fresh />}
    </div>
  );
}

export function StoryStep({ step }: { step: Of<'story'> }) {
  const { tr } = useApp();
  const ctl = useCtl();
  const [shown, setShown] = useState(1);
  const end = useRef<HTMLDivElement>(null);
  useAutoPlay(step.lines[0].de, step.lines[0].who);

  useEffect(() => {
    if (shown < step.lines.length) {
      ctl.setAction({
        label: `${tr(ui.nextLine)} ▸`,
        onClick: () => {
          const line = step.lines[shown];
          setShown(shown + 1);
          void say(line.de, line.who);
        },
      });
    } else ctl.setAction(null);
    revealAbove(end.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, tr]);

  return (
    <div className="stack">
      <div className="chat">
        {step.lines.slice(0, shown).map((line, i) => (
          <Bubble key={i} line={line} fresh={i === shown - 1} />
        ))}
        <div ref={end} />
      </div>
      <button
        type="button"
        className="ghost"
        onClick={() => {
          setShown(step.lines.length);
          void sayAll(step.lines.map((l) => ({ text: l.de, who: l.who })));
        }}
      >
        ▶ {tr(ui.listenAll)}
      </button>
    </div>
  );
}

export function WordsStep({ step }: { step: Of<'words'> }) {
  const { lang, tr } = useApp();
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const w = wordById.get(step.ids[i])!;
  const full = w.article ? `${w.article} ${w.de}` : w.de;
  useAutoPlay(full);
  function go(next: number) {
    setI(next);
    setFlipped(false);
  }
  return (
    <div className="stack">
      <p className="muted center-text">{tr(ui.tapFlip)}</p>
      <button type="button" className={`flash ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
        <span className="flash-inner">
          <span className="flash-front" lang="de">
            {w.article && <span className={`article ${w.article}`}>{w.article}</span>}
            <b>{w.de}</b>
            {w.plural && <small>{w.plural}</small>}
          </span>
          <span className="flash-back">
            <b>{lang === 'de' ? w.en : w[lang]}</b>
            <span lang="de">{w.example}</span>
          </span>
        </span>
      </button>
      <div className="row center">
        <PlayButton text={full} />
        <PlayButton text={w.example} label={`${tr(ui.listen)}: ${w.example}`} />
      </div>
      <div className="row">
        <button type="button" className="ghost" disabled={i === 0} onClick={() => go(i - 1)}>
          ←
        </button>
        <span className="dots" aria-label={`${i + 1} / ${step.ids.length} ${tr(ui.cardsSeen)}`}>
          {step.ids.map((id, n) => (
            <i key={id} className={n === i ? 'on' : n < i ? 'seen' : ''} />
          ))}
        </span>
        <button type="button" className="ghost" disabled={i === step.ids.length - 1} onClick={() => go(i + 1)}>
          →
        </button>
      </div>
    </div>
  );
}

export function TipStep({ step }: { step: Of<'tip'> }) {
  const { lang, tr } = useApp();
  const [quiz, setQuiz] = useState(false);
  const [shown, setShown] = useState<number[]>([]);
  return (
    <div className="stack">
      <div className="tip">
        <small>💡 {tr(ui.tip)}</small>
        <h2>{tr(step.title)}</h2>
        <p>{tr(step.text)}</p>
      </div>
      {step.memorize && (
        <div className="memo">
          <h2>⭐ {tr(ui.mySentences)}</h2>
          <div className="row">
            <button
              type="button"
              className="ghost"
              onClick={() => void sayAll(step.memorize!.map((l) => ({ text: l.de, who: l.who })))}
            >
              ▶ {tr(ui.listenAll)}
            </button>
            <label className="switch">
              <span>{tr(ui.quizMe)}</span>
              <input
                type="checkbox"
                checked={quiz}
                onChange={(e) => {
                  setQuiz(e.target.checked);
                  setShown([]);
                }}
              />
            </label>
          </div>
          {quiz && <p className="muted">{tr(ui.tapReveal)}</p>}
          <ol className="memo-list">
            {step.memorize.map((line, i) => {
              const hidden = quiz && !shown.includes(i);
              return (
                <li key={line.de}>
                  <span className="memo-label">
                    {i + 1}. {tr(line.label)}
                  </span>
                  {lang !== 'de' && quiz && <p className="hint">“{line[lang]}”</p>}
                  <p
                    lang="de"
                    className={hidden ? 'hidden-text' : ''}
                    onClick={() => hidden && setShown([...shown, i])}
                  >
                    {line.de}
                  </p>
                  <div className="bubble-tools">
                    <PlayButton text={line.de} who={line.who} />
                    <PlayButton text={line.de} who={line.who} slow />
                  </div>
                  {lang !== 'de' && !quiz && <p className="muted">{line[lang]}</p>}
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}

export function RuleStep({ step }: { step: Of<'rule'> }) {
  const { lang, tr } = useApp();
  return (
    <div className="rule">
      <h2>{tr(step.title)}</h2>
      <p>{tr(step.text)}</p>
      {step.examples.map((ex) => (
        <div key={ex.de} className="example">
          <p lang="de">
            <PlayButton text={ex.de} /> {ex.de}
          </p>
          {lang !== 'de' && <p className="muted">{ex[lang]}</p>}
        </div>
      ))}
    </div>
  );
}

/** Shared by choice and listening steps: pick one, then check. */
function Options({
  options,
  answer,
  onChecked,
}: {
  options: string[];
  answer: number;
  onChecked: (correct: boolean) => void;
}) {
  const { tr } = useApp();
  const ctl = useCtl();
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  // A new order each time, so the right answer is never in a fixed place.
  const [order] = useState(() => optionOrder(options));
  useEffect(() => {
    ctl.setAction(
      checked
        ? null
        : {
            label: tr(ui.check),
            disabled: picked === null,
            onClick: () => {
              setChecked(true);
              onChecked(picked === answer);
            },
          },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked, checked, tr]);
  return (
    <div className="options">
      {order.map((i, place) => {
        const option = options[i];
        const state = !checked ? (picked === i ? 'picked' : '') : i === answer ? 'ok' : i === picked ? 'no' : 'dim';
        return (
          <button
            key={option}
            type="button"
            lang="de"
            className={`option ${state}`}
            aria-pressed={picked === i}
            disabled={checked}
            onClick={() => {
              sfx.tap();
              setPicked(i);
            }}
          >
            <span className="letter">{checked && i === answer ? '✓' : checked && i === picked ? '✗' : 'ABCD'[place]}</span>
            {option}
          </button>
        );
      })}
    </div>
  );
}

export function ChoiceStep({ step }: { step: Of<'choice'> }) {
  const { tr } = useApp();
  const ctl = useCtl();
  useAutoPlay(step.audio ? step.question : undefined);
  return (
    <div className="stack">
      {step.audio && (
        <div className="row center">
          <PlayButton text={step.question} big />
          <PlayButton text={step.question} slow />
        </div>
      )}
      <h2 lang="de" className="question">
        {step.question.split('___').map((part, i, all) => (
          <span key={i}>
            {part}
            {i < all.length - 1 && <span className="gap">＿＿</span>}
          </span>
        ))}
      </h2>
      <Options
        options={step.options}
        answer={step.answer}
        onChecked={(correct) =>
          ctl.complete({
            correct,
            note: tr(step.why),
            solution: step.question.includes('___')
              ? { text: step.question.replace('___', step.options[step.answer]) }
              : undefined,
          })
        }
      />
    </div>
  );
}

export function ListenStep({ step }: { step: Of<'listen'> }) {
  const { tr } = useApp();
  const ctl = useCtl();
  useAutoPlay(step.line.de, step.line.who);
  return (
    <div className="stack">
      <h2>{step.question ? tr(step.question) : tr(ui.whatHeard)}</h2>
      <div className="listen-box">
        <PlayButton text={step.line.de} who={step.line.who} big />
        <PlayButton text={step.line.de} who={step.line.who} slow />
      </div>
      <Options
        options={step.options}
        answer={step.answer}
        onChecked={(correct) =>
          ctl.complete({
            correct,
            note: step.why ? tr(step.why) : tr(step.line),
            solution: { text: step.line.de, who: step.line.who },
          })
        }
      />
    </div>
  );
}

export function BuildStep({ step }: { step: Of<'build'> }) {
  const { tr } = useApp();
  const ctl = useCtl();
  const solution = step.answer.join(' ');
  const tiles = useMemo(
    () => shuffled([...step.answer, ...(step.extra ?? [])].map((text, id) => ({ id, text })), solution),
    [step, solution],
  );
  const [picked, setPicked] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  useAutoPlay(step.listen ? solution : undefined, step.listen?.who);

  useEffect(() => {
    ctl.setAction(
      locked
        ? null
        : {
            label: tr(ui.check),
            disabled: picked.length !== step.answer.length,
            onClick: () => {
              setLocked(true);
              const attempt = picked.map((id) => tiles.find((t) => t.id === id)!.text).join(' ');
              ctl.complete({ correct: attempt === solution, solution: { text: solution, who: step.listen?.who } });
            },
          },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked, locked, tr]);

  return (
    <div className="stack">
      <h2>{step.listen || !step.prompt ? tr(ui.heardBuild) : tr(step.prompt)}</h2>
      {step.listen && (
        <div className="listen-box">
          <PlayButton text={solution} who={step.listen.who} big />
          <PlayButton text={solution} who={step.listen.who} slow />
        </div>
      )}
      <Tiles
        tiles={tiles}
        picked={picked}
        setPicked={(p) => {
          sfx.tap();
          setPicked(p);
        }}
        locked={locked}
      />
    </div>
  );
}

export function MatchStep({ step }: { step: Of<'match'> }) {
  const { tr } = useApp();
  const ctl = useCtl();
  const rights = useMemo(() => shuffled(step.pairs.map((p) => p[1]), step.pairs[0][0]), [step]);
  const [left, setLeft] = useState<string | null>(null);
  const [solved, setSolved] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    ctl.setAction({ label: tr(ui.check), disabled: true, onClick: () => undefined });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pick(right: string) {
    if (!left) return;
    if (step.pairs.some(([l, r]) => l === left && r === right)) {
      const next = [...solved, left];
      setSolved(next);
      sfx.pair();
      if (next.length === step.pairs.length) ctl.complete({ correct: mistakes === 0 });
    } else {
      setMistakes(mistakes + 1);
      setWrong(right);
      sfx.no();
      setTimeout(() => setWrong(null), 450);
    }
    setLeft(null);
  }

  const doneRight = (r: string) => step.pairs.some(([l, rr]) => rr === r && solved.includes(l));
  return (
    <div className="stack">
      <h2>{tr(step.prompt)}</h2>
      <div className="match">
        <div>
          {step.pairs.map(([l]) => (
            <button
              key={l}
              type="button"
              lang="de"
              className={`tile wide${solved.includes(l) ? ' done' : ''}`}
              disabled={solved.includes(l)}
              aria-pressed={left === l}
              onClick={() => {
                sfx.tap();
                setLeft(l);
                void say(l);
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <div>
          {rights.map((r) => (
            <button
              key={r}
              type="button"
              className={`tile wide${doneRight(r) ? ' done' : ''}${wrong === r ? ' shake' : ''}`}
              disabled={doneRight(r)}
              onClick={() => pick(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <p className="muted">
        {solved.length} / {step.pairs.length}
      </p>
    </div>
  );
}

const words = (de: string) => de.split(/\s+/).filter(Boolean);

export function RoleplayStep({ step }: { step: Of<'roleplay'> }) {
  const { lang, tr } = useApp();
  const ctl = useCtl();
  const [t, setT] = useState(0);
  const [marks, setMarks] = useState<Record<number, 'ok' | 'no'>>({});
  const [picked, setPicked] = useState<number[]>([]);
  const turn = step.turns[t] as (typeof step.turns)[number] | undefined;
  const answering = turn?.you && !(t in marks);
  const tiles = useMemo(
    () => (turn?.you ? shuffled([...words(turn.de), ...(turn.extra ?? [])].map((text, id) => ({ id, text })), turn.de) : []),
    [turn],
  );
  const end = useRef<HTMLDivElement>(null);

  // Partner lines play by themselves, then the dialogue moves on.
  useEffect(() => {
    revealAbove(end.current);
    if (!turn) {
      const allRight = Object.values(marks).every((m) => m === 'ok');
      ctl.complete({ correct: allRight });
      return;
    }
    if (turn.you) return;
    let live = true;
    const timer = setTimeout(() => {
      void say(turn.de, turn.who).then(() => live && setTimeout(() => live && setT((x) => (x === t ? x + 1 : x)), 500));
    }, 300);
    ctl.setAction({ label: `${tr(ui.nextLine)} ▸`, onClick: () => setT(t + 1) });
    return () => {
      live = false;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  useEffect(() => {
    if (!turn?.you) return;
    if (answering) {
      ctl.setAction({
        label: tr(ui.check),
        disabled: picked.length !== words(turn.de).length,
        onClick: () => {
          const attempt = picked.map((id) => tiles.find((x) => x.id === id)!.text).join(' ');
          const ok = attempt === words(turn.de).join(' ');
          ok ? sfx.ok() : sfx.no();
          setMarks({ ...marks, [t]: ok ? 'ok' : 'no' });
          void say(turn.de, heroName());
        },
      });
    } else {
      ctl.setAction({
        label: `${tr(ui.cont)} ▸`,
        onClick: () => {
          setPicked([]);
          setT(t + 1);
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, picked, answering, tr]);

  const hint = (line: Line) => (lang === 'de' ? line.en : line[lang]);
  return (
    <div className="stack">
      <h2>🎭 {tr(step.title)}</h2>
      <div className="chat">
        {step.turns.slice(0, t + 1).map((line, i) =>
          line.you && i === t && answering ? null : <Bubble key={i} line={line} fresh={i === t} mark={marks[i]} />,
        )}
        {turn?.you && answering && (
          <div className="your-turn">
            <small>
              {tr(ui.yourTurn)} · {tr(ui.youAre).replace('Zillur', heroName())}
            </small>
            <p className="hint">“{hint(turn)}”</p>
            <Tiles
              tiles={tiles}
              picked={picked}
              setPicked={(p) => {
                sfx.tap();
                setPicked(p);
              }}
            />
          </div>
        )}
        <div ref={end} />
      </div>
    </div>
  );
}

export function DictateStep({ step }: { step: Of<'dictate'> }) {
  const { tr } = useApp();
  const ctl = useCtl();
  const [text, setText] = useState('');
  const [locked, setLocked] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useAutoPlay(step.line.de, step.line.who);
  useEffect(() => {
    ctl.setAction(
      locked
        ? null
        : {
            label: tr(ui.check),
            disabled: !text.trim(),
            onClick: () => {
              setLocked(true);
              const verdict = closeEnough(text, step.line.de);
              ctl.complete({
                correct: verdict !== 'wrong',
                note: verdict === 'close' ? tr(ui.almost) : tr(step.line),
                solution: { text: step.line.de, who: step.line.who },
              });
            },
          },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, locked, tr]);
  function add(ch: string) {
    setText((t) => t + ch);
    input.current?.focus();
  }
  return (
    <div className="stack">
      <h2>✍️ {tr(ui.typeHeard)}</h2>
      <div className="listen-box">
        <PlayButton text={step.line.de} who={step.line.who} big />
        <PlayButton text={step.line.de} who={step.line.who} slow />
      </div>
      <input
        ref={input}
        lang="de"
        value={text}
        disabled={locked}
        autoComplete="off"
        autoCapitalize="sentences"
        spellCheck={false}
        placeholder={tr(ui.yourText)}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="row start">
        {['ä', 'ö', 'ü', 'ß'].map((ch) => (
          <button key={ch} type="button" className="tile" disabled={locked} onClick={() => add(ch)}>
            {ch}
          </button>
        ))}
      </div>
    </div>
  );
}

interface Recognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onerror: (e: { error?: string }) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

/** iPhone and iPad, including iPads that call themselves a Mac. */
const isApple = () =>
  typeof navigator !== 'undefined' &&
  (/iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1));

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[.,!?;:„“"'()–-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

export function SpeakStep({ step }: { step: Of<'speak'> }) {
  const { lang, tr } = useApp();
  const [heard, setHeard] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [done, setDone] = useState(false);
  const [live, setLive] = useState('');
  const [problem, setProblem] = useState<'nothing' | 'denied' | 'busy' | 'broken' | null>(null);
  const error = useRef('');
  const started = useRef(0);
  const rec = useRef<Recognition | null>(null);
  const text = useRef('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const Ctor =
    typeof window === 'undefined'
      ? undefined
      : ((window as unknown as Record<string, unknown>).SpeechRecognition ??
          (window as unknown as Record<string, unknown>).webkitSpeechRecognition);

  const target = norm(step.line.de);
  const said = new Set(norm(heard ?? ''));
  const hits = target.filter((w) => said.has(w)).length;
  const good = heard !== null && hits / target.length >= 0.7;

  useEffect(() => {
    if (heard === null) return;
    if (good) {
      sfx.ok();
      setDone(true);
    } else sfx.no();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [heard]);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      const r = rec.current;
      rec.current = null;
      r?.stop();
    },
    [],
  );

  function finish() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    rec.current = null;
    setListening(false);
    setLive('');
    const said = text.current.trim();
    if (said) return setHeard(said);
    const e = error.current;
    const quick = Date.now() - started.current < 1500;
    setProblem((p) =>
      p ??
      (e === 'not-allowed' || e === 'service-not-allowed'
        ? 'denied'
        : e === 'audio-capture'
          ? 'busy'
          : e === 'no-speech' || (!e && !quick)
            ? 'nothing'
            : 'broken'),
    );
  }

  function stop() {
    const r = rec.current;
    if (!r) return finish();
    r.stop();
    // Some phones never fire "end" after stop(): close it ourselves.
    timer.current = setTimeout(finish, 1200);
  }

  function listen() {
    if (!Ctor) return;
    stopSpeaking(); // a voice that is still playing blocks the microphone on iPhones
    const r = new (Ctor as new () => Recognition)();
    r.lang = 'de-DE';
    r.interimResults = true;
    // iPhones handle one sentence at a time much better than an open-ended session.
    r.continuous = !isApple();
    text.current = '';
    error.current = '';
    started.current = Date.now();
    r.onresult = (e) => {
      const said = Array.from(e.results, (res) => res[0].transcript).join(' ').trim();
      if (said) text.current = said;
      setLive(text.current);
    };
    r.onerror = (e) => {
      error.current = e.error ?? 'unknown';
    };
    r.onend = () => {
      if (rec.current === r) finish();
    };
    rec.current = r;
    setHeard(null);
    setProblem(null);
    setLive('');
    setListening(true);
    // Stop by itself after 12 seconds, in case nobody taps.
    timer.current = setTimeout(stop, 12000);
    try {
      r.start();
    } catch {
      finish();
    }
  }

  return (
    <div className="stack">
      <h2>🎙️ {tr(ui.speakNow)}</h2>
      <div className="say-card">
        <p lang="de" className="say-text">
          {heard === null
            ? step.line.de
            : step.line.de.split(/\s+/).map((w, i) => (
                <span key={i} className={said.has(norm(w)[0] ?? '') ? 'hit' : 'miss'}>
                  {w}{' '}
                </span>
              ))}
        </p>
        {lang !== 'de' && <p className="muted">{step.line[lang]}</p>}
        <div className="row center">
          <PlayButton text={step.line.de} who={step.line.who} />
          <PlayButton text={step.line.de} who={step.line.who} slow />
        </div>
      </div>
      {Ctor ? (
        <>
          <button type="button" className={`mic${listening ? ' on' : ''}`} onClick={listening ? stop : listen}>
            {listening ? '⏹' : '🎤'}{' '}
            <span>{listening ? tr(ui.tapWhenDone) : heard === null ? tr(ui.tapToSpeak) : tr(ui.tryAgain)}</span>
          </button>
          {listening && (
            <p className="muted center-text" lang="de" aria-live="polite">
              {live ? `„${live}“` : tr(ui.listening)}
            </p>
          )}
          {!listening && problem && (
            <p role="status" className="no-text">
              {tr(
                problem === 'denied'
                  ? ui.micDenied
                  : problem === 'busy'
                    ? ui.micBusy
                    : problem === 'broken'
                      ? ui.micBroken
                      : ui.heardNothing,
              )}
            </p>
          )}
        </>
      ) : (
        <>
          <p className="muted">{tr(ui.noMic)}</p>
          <button
            type="button"
            className="ghost"
            disabled={done}
            onClick={() => {
              sfx.ok();
              setDone(true);
            }}
          >
            ✓ {tr(ui.saidIt)}
          </button>
        </>
      )}
      {heard !== null && (
        <p role="status" className={good ? 'ok-text' : 'no-text'}>
          {good ? `🎉 ${tr(ui.wellSaid)}` : `${tr(ui.heardYou)} „${heard}“`}
        </p>
      )}
    </div>
  );
}

/** New words and their meanings, in the learner's language. */
export function MeaningsStep({ step }: { step: Of<'meanings'> }) {
  const { lang } = useApp();
  const match = useMemo(
    (): Of<'match'> => ({
      kind: 'match',
      prompt: ui.meaningsTitle,
      pairs: step.ids.map((id) => {
        const w = wordById.get(id)!;
        return [w.article ? `${w.article} ${w.de}` : w.de, lang === 'bn' ? w.bn : w.en];
      }),
    }),
    [step, lang],
  );
  return <MatchStep step={match} />;
}

/** Type the missing word of an example sentence. */
export function RecallStep({ step }: { step: Of<'recall'> }) {
  const { lang, tr } = useApp();
  const ctl = useCtl();
  const w = wordById.get(step.id)!;
  const gap = useMemo(() => gapOf(w)!, [w]);
  const [text, setText] = useState('');
  const [locked, setLocked] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    ctl.setAction(
      locked
        ? null
        : {
            label: tr(ui.check),
            disabled: !text.trim(),
            onClick: () => {
              setLocked(true);
              const verdict = closeEnough(text, gap.answer);
              ctl.complete({
                correct: verdict !== 'wrong',
                note: `${verdict === 'close' ? `${tr(ui.almost)} ` : ''}${gap.answer} = ${lang === 'bn' ? w.bn : w.en}`,
                solution: { text: w.example },
              });
            },
          },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, locked, tr]);
  return (
    <div className="stack">
      <p className="muted">✏️ {tr(ui.recallTitle)}</p>
      <h2 lang="de" className="question">
        {gap.before}
        <span className="gap">
          {gap.answer[0]}
          {'＿'.repeat(Math.min(6, Math.max(2, Math.round(gap.answer.length / 2))))}
        </span>
        {gap.after}
      </h2>
      <p>💬 {lang === 'bn' ? w.bn : w.en}</p>
      <input
        ref={input}
        lang="de"
        value={text}
        disabled={locked}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        placeholder={`${gap.answer[0]}…`}
        aria-label={tr(ui.recallTitle)}
        onChange={(e) => setText(e.target.value)}
      />
      <Umlauts
        disabled={locked}
        onPick={(ch) => {
          setText((v) => v + ch);
          input.current?.focus();
        }}
      />
    </div>
  );
}

export function WriteStep({ step }: { step: Of<'write'> }) {
  const { tr } = useApp();
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  return (
    <div className="stack">
      <h2>✍️ {tr(step.task)}</h2>
      <textarea lang="de" rows={5} value={text} placeholder={tr(ui.yourText)} onChange={(e) => setText(e.target.value)} />
      <TextCheck text={text} />
      <ul className="checklist">
        {step.checklist.map((item) => (
          <li key={item.en}>
            <label>
              <input type="checkbox" /> {tr(item)}
            </label>
          </li>
        ))}
      </ul>
      {open && step.examples ? (
        <div>
          <p className="muted">{tr(ui.compare)}</p>
          {step.examples.map((x) => (
            <div key={x} className="example" lang="de">
              <PlayButton text={x} who={heroName()} /> {x}
            </div>
          ))}
        </div>
      ) : open ? (
        <div className="example" lang="de">
          <PlayButton text={step.model} who={heroName()} /> {step.model}
        </div>
      ) : (
        <button type="button" className="ghost" onClick={() => setOpen(true)}>
          {tr(step.examples ? ui.showExamples : ui.model)}
        </button>
      )}
    </div>
  );
}
