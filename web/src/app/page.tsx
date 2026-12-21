'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useApp } from '@/components/AppContext';
import { lessons, upcoming } from '@/content';
import { api } from '@/lib/api';
import { ui } from '@/lib/i18n';

type Episodes = Record<string, { score: number; total: number }>;

export default function Home() {
  const { tr, errorText } = useApp();
  const [done, setDone] = useState<Episodes>({});
  const [error, setError] = useState('');

  useEffect(() => {
    api<{ episodes: Episodes }>('/progress')
      .then((p) => setDone(p.episodes))
      .catch((e) => setError(errorText(e)));
  }, [errorText]);

  return (
    <main>
      {error && <p className="error">{error}</p>}
      {lessons.map((lesson) => (
        <section key={lesson.number}>
          <h1>
            {tr(ui.lesson)} {lesson.number}: <span lang="de">{lesson.title}</span>
          </h1>
          <p className="muted">{tr(lesson.summary)}</p>
          <ol className="path">
            {lesson.episodes.map((e) => (
              <li key={e.id} className={done[e.id] ? 'done' : ''}>
                <Link className="card" href={`/episode/${e.id}`}>
                  <b lang="de">{e.title}</b>
                  <span>{tr(e.summary)}</span>
                  <small>
                    {done[e.id] ? `✓ ${done[e.id].score}/${done[e.id].total} · ${tr(ui.again)}` : `${tr(ui.start)} →`}
                  </small>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <h2>{tr(ui.soon)}</h2>
      <ul className="soon" lang="de">
        {upcoming.map((title, i) => (
          <li key={title}>
            Lektion {i + 2}: {title}
          </li>
        ))}
      </ul>
    </main>
  );
}
