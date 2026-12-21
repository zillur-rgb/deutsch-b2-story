'use client';

import { useState } from 'react';
import { wordById } from '@/content/words';
import type { Line, Sentence, Step } from '@/content/types';
import { ui } from '@/lib/i18n';
import { shuffled } from '@/lib/shuffle';
import { speak } from '@/lib/speech';
import { useApp } from './AppContext';

type Of<K extends Step['kind']> = Extract<Step, { kind: K }>;
/** Reports whether a scored exercise was solved. Called once. */
type Done = (correct: boolean) => void;

export function Play({ text }: { text: string }) {
  const { tr } = useApp();
  return (
    <button className="play" aria-label={`${tr(ui.listen)}: ${text}`} onClick={() => speak([text])}>
      ▶
    </button>
  );
}

function Translated({ sentence }: { sentence: Sentence }) {
  const { lang } = useApp();
  if (lang === 'de') return null;
  return <p className="muted">{sentence[lang]}</p>;
}

function Bubble({ line }: { line: Line }) {
  const { lang, tr } = useApp();
  const [open, setOpen] = useState(false);
  return (
    <div className={line.who === 'Zillur' ? 'bubble me' : 'bubble'}>
      <small>{line.who}</small>
      <p lang="de">
        <Play text={line.de} /> {line.de}
      </p>
      {lang !== 'de' &&
        (open ? (
          <p className="muted">{line[lang]}</p>
        ) : (
          <button className="link" onClick={() => setOpen(true)}>
            {tr(ui.showTranslation)}
          </button>
        ))}
    </div>
  );
}

export function Story({ step }: { step: Of<'story'> }) {
  const { tr } = useApp();
  return (
    <>
      <button className="secondary" onClick={() => speak(step.lines.map((l) => l.de))}>
        ▶ {tr(ui.listenAll)}
      </button>
      {step.lines.map((line) => (
        <Bubble key={line.de} line={line} />
      ))}
    </>
  );
}

export function Words({ step }: { step: Of<'words'> }) {
  const { lang } = useApp();
  return (
    <ul className="words">
      {step.ids.map((id) => {
        const w = wordById.get(id)!;
        const full = w.article ? `${w.article} ${w.de}` : w.de;
        return (
          <li key={id}>
            <p lang="de">
              <Play text={`${full}. ${w.example}`} /> <b className={w.article}>{full}</b>
              {w.plural && <span className="muted"> · {w.plural}</span>}
            </p>
            {lang !== 'de' && <p>{w[lang]}</p>}
            <p className="muted" lang="de">
              {w.example}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

export function Rule({ step }: { step: Of<'rule'> }) {
  const { tr } = useApp();
  return (
    <div className="rule">
      <h2>{tr(step.title)}</h2>
      <p>{tr(step.text)}</p>
      {step.examples.map((ex) => (
        <div key={ex.de} className="example">
          <p lang="de">
            <Play text={ex.de} /> {ex.de}
          </p>
          <Translated sentence={ex} />
        </div>
      ))}
    </div>
  );
}

function Verdict({ correct, children }: { correct: boolean; children?: React.ReactNode }) {
  const { tr } = useApp();
  return (
    <div role="status" className={correct ? 'verdict ok' : 'verdict no'}>
      <b>{tr(correct ? ui.right : ui.wrong)}</b>
      {children}
    </div>
  );
}

export function Choice({ step, onDone }: { step: Of<'choice'>; onDone: Done }) {
  const { tr } = useApp();
  const [picked, setPicked] = useState<number | null>(null);

  function pick(i: number) {
    setPicked(i);
    onDone(i === step.answer);
  }

  return (
    <>
      <h2 lang="de">{step.question}</h2>
      <div className="options">
        {step.options.map((option, i) => (
          <button
            key={option}
            lang="de"
            disabled={picked !== null}
            className={picked === null ? '' : i === step.answer ? 'ok' : i === picked ? 'no' : ''}
            onClick={() => pick(i)}
          >
            {option}
          </button>
        ))}
      </div>
      {picked !== null && (
        <Verdict correct={picked === step.answer}>
          <p>{tr(step.why)}</p>
        </Verdict>
      )}
    </>
  );
}

export function Build({ step, onDone }: { step: Of<'build'>; onDone: Done }) {
  const { tr } = useApp();
  const [chips] = useState(() => shuffled(step.answer.map((text, id) => ({ id, text })), step.answer.join(' ')));
  const [picked, setPicked] = useState<number[]>([]);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const solution = step.answer.join(' ');
  const attempt = picked.map((id) => step.answer[id]).join(' ');

  function check() {
    setCorrect(attempt === solution);
    onDone(attempt === solution);
  }

  return (
    <>
      <h2>{tr(step.prompt)}</h2>
      <div className="answer" lang="de">
        {picked.map((id) => (
          <button key={id} disabled={correct !== null} onClick={() => setPicked(picked.filter((p) => p !== id))}>
            {step.answer[id]}
          </button>
        ))}
      </div>
      <div className="chips" lang="de">
        {chips
          .filter((c) => !picked.includes(c.id))
          .map((c) => (
            <button key={c.id} disabled={correct !== null} onClick={() => setPicked([...picked, c.id])}>
              {c.text}
            </button>
          ))}
      </div>
      {correct === null ? (
        <div className="row">
          <button className="secondary" onClick={() => setPicked([])}>
            {tr(ui.clear)}
          </button>
          <button disabled={picked.length !== step.answer.length} onClick={check}>
            {tr(ui.check)}
          </button>
        </div>
      ) : (
        <Verdict correct={correct}>
          <p lang="de">
            {tr(ui.solution)}: {solution} <Play text={solution} />
          </p>
        </Verdict>
      )}
    </>
  );
}

export function Match({ step, onDone }: { step: Of<'match'>; onDone: Done }) {
  const { tr } = useApp();
  const [rights] = useState(() => shuffled(step.pairs.map((p) => p[1]), step.pairs[0][0]));
  const [left, setLeft] = useState<string | null>(null);
  const [solved, setSolved] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);

  function pick(right: string) {
    if (!left) return;
    if (step.pairs.some(([l, r]) => l === left && r === right)) {
      const next = [...solved, left];
      setSolved(next);
      if (next.length === step.pairs.length) onDone(mistakes === 0);
    } else {
      setMistakes(mistakes + 1);
    }
    setLeft(null);
  }

  const isSolvedRight = (right: string) => step.pairs.some(([l, r]) => r === right && solved.includes(l));

  return (
    <>
      <h2>{tr(step.prompt)}</h2>
      <div className="match" lang="de">
        <div>
          {step.pairs.map(([l]) => (
            <button key={l} disabled={solved.includes(l)} aria-pressed={left === l} onClick={() => setLeft(l)}>
              {l}
            </button>
          ))}
        </div>
        <div>
          {rights.map((r) => (
            <button key={r} disabled={isSolvedRight(r)} onClick={() => pick(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>
      {solved.length === step.pairs.length && <Verdict correct={mistakes === 0} />}
    </>
  );
}

export function Write({ step }: { step: Of<'write'> }) {
  const { tr } = useApp();
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  return (
    <>
      <h2>{tr(step.task)}</h2>
      <textarea lang="de" rows={6} value={text} placeholder={tr(ui.yourText)} onChange={(e) => setText(e.target.value)} />
      <ul className="checklist">
        {step.checklist.map((item) => (
          <li key={item.en}>
            <label>
              <input type="checkbox" /> {tr(item)}
            </label>
          </li>
        ))}
      </ul>
      {open ? (
        <p className="example" lang="de">
          <Play text={step.model} /> {step.model}
        </p>
      ) : (
        <button className="secondary" onClick={() => setOpen(true)}>
          {tr(ui.model)}
        </button>
      )}
    </>
  );
}
