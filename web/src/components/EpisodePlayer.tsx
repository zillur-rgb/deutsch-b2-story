'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Episode, Step } from '@/content/types';
import { api } from '@/lib/api';
import { ui } from '@/lib/i18n';
import { stopSpeaking } from '@/lib/speech';
import { useApp } from './AppContext';
import { Build, Choice, Match, Rule, Story, Words, Write } from './Steps';

const isScored = (step: Step) => step.kind === 'choice' || step.kind === 'build' || step.kind === 'match';

export function EpisodePlayer({ episode, nextId }: { episode: Episode; nextId?: string }) {
  const { tr } = useApp();
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [save, setSave] = useState<'idle' | 'saved' | 'failed'>('idle');

  const total = episode.steps.filter(isScored).length;
  const score = Object.values(results).filter(Boolean).length;
  const finished = index === episode.steps.length;
  const step = episode.steps[index];

  useEffect(() => stopSpeaking, [index]);
  // Braces matter: newer browsers return a promise from scrollTo, which is not a cleanup function.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [index]);

  async function store() {
    try {
      await api('/progress/episodes', 'PUT', { episodeId: episode.id, score, total });
      setSave('saved');
    } catch {
      setSave('failed');
    }
  }

  function forward() {
    setIndex(index + 1);
    if (index + 1 === episode.steps.length) void store();
  }

  if (finished) {
    return (
      <main className="card">
        <h1>{tr(ui.done)}</h1>
        <p className="big">
          {tr(ui.score)}: {score} / {total}
        </p>
        <p>📘 {tr(episode.book)}</p>
        {save === 'failed' && (
          <p className="error">
            {tr(ui.saveFailed)}{' '}
            <button className="link" onClick={store}>
              {tr(ui.retry)}
            </button>
          </p>
        )}
        <div className="row">
          <Link className="button secondary" href="/">
            {tr(ui.home)}
          </Link>
          {nextId && (
            <Link className="button" href={`/episode/${nextId}`}>
              {tr(ui.next)} →
            </Link>
          )}
        </div>
      </main>
    );
  }

  const onDone = (correct: boolean) => setResults((r) => ({ ...r, [index]: correct }));
  const waiting = isScored(step) && !(index in results);
  // Going back to an answered exercise skips it, so the first answer counts.
  const answered = isScored(step) && index in results;

  return (
    <main>
      <h1 lang="de">{episode.title}</h1>
      <progress max={episode.steps.length} value={index} />
      <section className="card" key={index}>
        {step.kind === 'story' && <Story step={step} />}
        {step.kind === 'words' && <Words step={step} />}
        {step.kind === 'rule' && <Rule step={step} />}
        {step.kind === 'choice' && <Choice step={step} onDone={(c) => !answered && onDone(c)} />}
        {step.kind === 'build' && <Build step={step} onDone={(c) => !answered && onDone(c)} />}
        {step.kind === 'match' && <Match step={step} onDone={(c) => !answered && onDone(c)} />}
        {step.kind === 'write' && <Write step={step} />}
      </section>
      <div className="row">
        <button className="secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>
          ← {tr(ui.back)}
        </button>
        <button disabled={waiting} onClick={forward}>
          {tr(ui.next)} →
        </button>
      </div>
    </main>
  );
}
