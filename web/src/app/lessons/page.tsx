'use client';

import Link from 'next/link';
import { Scene } from '@/components/Art';
import { levelOf } from '@/content';
import { useApp } from '@/components/AppContext';
import { ui } from '@/lib/i18n';
import { useProgress } from '@/lib/progress';
import { resumePoint } from '@/lib/resume';
import { isOpen, stateOf, testsOf } from '@/lib/vocab-test';

/** B2 lessons got more words and writing on this day; older results get a "new" badge. */
const UPDATED = '2026-12-23T22:00:00.000Z';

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
      {lessons.map((lesson, n) => {
        const open = !progress || isOpen(lessons, n, done);
        const tests = testsOf(lesson);
        const firstOpen = lesson.episodes.findIndex((e) => !done[e.id]);
        return (
          <section key={lesson.number}>
            <p className="eyebrow">
              {tr(ui.lesson)} {lesson.number}
            </p>
            <h1 lang="de">{lesson.title}</h1>
            <p className="muted">{tr(lesson.summary)}</p>
            {!open && <p className="goal">🔒 {tr(ui.lessonLocked)}</p>}
            <ol className="trail">
              {lesson.episodes.map((e, i) => {
                const r = done[e.id];
                const resume = resumePoint(me?.username, e.id, e.steps.length);
                const state = r ? 'done' : open && i === firstOpen ? 'now' : open ? '' : 'locked';
                return (
                  <li key={e.id} className={state}>
                    <span className="node">{r ? '✓' : open ? i + 1 : '🔒'}</span>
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
                            : r && lesson.vocabTest && r.at < UPDATED
                              ? `🆕 ${tr(ui.newContent)} · ${tr(ui.again)}`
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
            {tests.length > 0 && open && (
              <div className="card vocab-tests">
                <h3>📝 {tr(ui.vocabTest)}</h3>
                <p className="muted">
                  {tr(ui.vocabIntro)} {tr(ui.vocabUnlock)}
                </p>
                <ul>
                  {tests.map((x) => {
                    const s = stateOf(x, done);
                    const r = done[x.id];
                    const label = (
                      <>
                        <span>{s === 'passed' ? '✅' : s === 'open' ? '✏️' : s === 'repeat' ? '🔁' : '🔒'}</span>
                        <span lang="de">
                          {x.episode.title}
                          {x.parts > 1 ? ` (${tr(ui.part)} ${x.part})` : ''}
                        </span>
                        <small>
                          {s === 'repeat' ? tr(ui.repeatFirst) : s === 'wait' ? `${x.words.length}` : r ? `${r.score}/${r.total}` : `${x.words.length} ✎`}
                        </small>
                      </>
                    );
                    return (
                      <li key={x.id} className={s}>
                        {s === 'wait' ? <div>{label}</div> : <Link href={s === 'repeat' ? `/episode/${x.episode.id}` : `/test/${x.id}`}>{label}</Link>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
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
