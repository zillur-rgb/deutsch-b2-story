'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/components/AppContext';
import { Play } from '@/components/Steps';
import { words } from '@/content/words';
import { api } from '@/lib/api';
import { ui } from '@/lib/i18n';
import { isDue, review, type WordState } from '@/lib/review';

export default function WordTrainer() {
  const { lang, tr, errorText } = useApp();
  const [queue, setQueue] = useState<string[] | null>(null);
  const [states, setStates] = useState<Record<string, WordState>>({});
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api<{ words: Record<string, WordState> }>('/progress')
      .then((p) => {
        setStates(p.words);
        setQueue(words.filter((w) => isDue(p.words[w.id])).map((w) => w.id));
      })
      .catch((e) => setError(errorText(e)));
  }, [errorText]);

  async function answer(knew: boolean) {
    const [id, ...rest] = queue!;
    const next = review(states[id], knew);
    setStates({ ...states, [id]: next });
    setQueue(knew ? rest : [...rest, id]); // unknown words come back in this session
    setOpen(false);
    setError('');
    try {
      await api('/progress/words', 'PUT', { words: { [id]: next } });
    } catch {
      setError(tr(ui.saveFailed));
    }
  }

  if (!queue) return <main>{error ? <p className="error">{error}</p> : <p className="muted">{tr(ui.loading)}</p>}</main>;

  const word = words.find((w) => w.id === queue[0]);
  const full = word?.article ? `${word.article} ${word.de}` : word?.de;

  return (
    <main>
      <p className="muted">
        {queue.length} {tr(ui.due)}
      </p>
      {error && <p className="error">{error}</p>}
      {!word || !full ? (
        <p className="card">{tr(ui.nothingDue)}</p>
      ) : (
        <div className="card flashcard">
          <p className="big" lang="de">
            <Play text={full} /> <span className={word.article}>{full}</span>
          </p>
          {open ? (
            <>
              {lang !== 'de' && <p>{word[lang]}</p>}
              {word.plural && <p className="muted" lang="de">{word.plural}</p>}
              <p lang="de">{word.example}</p>
              <div className="row">
                <button className="secondary" onClick={() => answer(false)}>
                  {tr(ui.notYet)}
                </button>
                <button onClick={() => answer(true)}>{tr(ui.knew)}</button>
              </div>
            </>
          ) : (
            <button onClick={() => setOpen(true)}>{tr(ui.flip)}</button>
          )}
        </div>
      )}
    </main>
  );
}
