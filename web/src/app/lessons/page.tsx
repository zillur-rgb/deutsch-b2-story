'use client';

import Link from 'next/link';
import { Scene } from '@/components/Art';
import { levelOf } from '@/content';
import { useApp } from '@/components/AppContext';
import { ui } from '@/lib/i18n';
import { useProgress } from '@/lib/progress';
import { resumePoint } from '@/lib/resume';

export default function Lessons() {
  const { tr, errorText, me, course } = useApp();
  const { lessons, upcoming } = course;
  const { progress, error } = useProgress();
  const done = progress?.episodes ?? {};
  return (
    <main className="page">
      {error ? <p className="error">{errorText(error)}</p> : null}
      <div className="row">
        <span className="level-chip">{levelOf(me?.profile)}</span>
        <Link href="/start" className="muted">
          {tr(ui.editStory)}
        </Link>
      </div>
      {lessons.map((lesson) => {
        const firstOpen = lesson.episodes.findIndex((e) => !done[e.id]);
        return (
          <section key={lesson.number}>
            <p className="eyebrow">
              {tr(ui.lesson)} {lesson.number}
            </p>
            <h1 lang="de">{lesson.title}</h1>
            <p className="muted">{tr(lesson.summary)}</p>
            <ol className="trail">
              {lesson.episodes.map((e, i) => {
                const r = done[e.id];
                const resume = resumePoint(me?.username, e.id, e.steps.length);
                const state = r ? 'done' : i === firstOpen ? 'now' : '';
                return (
                  <li key={e.id} className={state}>
                    <span className="node">{r ? '✓' : i + 1}</span>
                    <Link className="ep-card" href={`/episode/${e.id}`}>
                      <div className="ep-art">
                        <Scene id={e.art ?? 'fair'} />
                      </div>
                      <div>
                        <b lang="de">{e.title}</b>
                        <p className="muted">{tr(e.summary)}</p>
                        <small className="accent">
                          {resume
                            ? `${tr(ui.continueAt)} ${resume.step}/${resume.of} →`
                            : r
                              ? `✓ ${r.score}/${r.total} · ${tr(ui.again)}`
                              : `${tr(ui.start)} →`}
                        </small>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
      {upcoming.length > 0 && (
        <>
          <h2 className="section">{tr(ui.soon)}</h2>
          <ul className="soon" lang="de">
            {upcoming.map((title, i) => (
              <li key={title}>
                <span>🔒</span> Lektion {i + lessons.length + 1}: {title}
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
