'use client';

import { heroName } from '@/lib/hero';
import Link from 'next/link';
import { Avatar, Scene } from '@/components/Art';
import { useApp } from '@/components/AppContext';
import { ui } from '@/lib/i18n';
import { useProgress } from '@/lib/progress';
import { isDue } from '@/lib/review';
import { words } from '@/content/words';
import { resumePoint } from '@/lib/resume';
import { streak, today } from '@/lib/streak';
import { nextUp } from '@/lib/vocab-test';

export default function Today() {
  const { tr, me, errorText, course } = useApp();
  const { episodes, lessons } = course;
  const { progress, error } = useProgress();
  const hour = new Date().getHours();
  const hello = hour < 11 ? ui.morning : hour < 18 ? ui.day : ui.evening;
  const done = progress?.episodes ?? {};
  const { episode: current, test } = nextUp(lessons, done);
  const finished = episodes.filter((e) => done[e.id]).length;
  const days = progress ? streak(progress.days) : 0;
  const goal = progress?.days.includes(today()) ?? false;
  const due = progress ? words.filter((w) => isDue(progress.words[w.id])).length : 0;
  const lesson = lessons.find((l) => l.episodes.some((e) => e.id === current?.id)) ?? lessons[0];
  const stepNo = current ? lesson.episodes.indexOf(current) + 1 : 0;
  const resume = current ? resumePoint(me?.username, current.id, current.steps.length) : null;

  return (
    <main className="page">
      <p className="date">{new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h1 className="hello">
        {tr(hello)}, <span className="cap">{me?.username}</span>!
      </h1>
      {error ? <p className="error">{errorText(error)}</p> : null}

      <div className="stat-row">
        <div className="stat">
          <b>🔥 {days}</b>
          <small>{tr(ui.streak)}</small>
        </div>
        <div className="stat">
          <b>⚡ {progress?.xp ?? 0}</b>
          <small>{tr(ui.xp)}</small>
        </div>
        <div className="stat">
          <b>
            📗 {finished}/{episodes.length}
          </b>
          <small>{tr(ui.episodesDone)}</small>
        </div>
      </div>

      <p className={`goal ${goal ? 'met' : ''}`}>{goal ? `✅ ${tr(ui.goalDone)}` : `🎯 ${tr(ui.goal)}`}</p>

      {!progress && !error ? (
        <p className="center muted">{tr(ui.loading)}</p>
      ) : current ? (
        <Link href={`/episode/${current.id}`} className="hero">
          <div className="hero-art">
            <Scene id={current.art ?? 'fair'} />
          </div>
          <div className="hero-text">
            <small>
              {tr(ui.lesson)} {lesson.number} · {tr(ui.nowPlaying)} {stepNo}/{lesson.episodes.length}
            </small>
            <h2 lang="de">{current.title}</h2>
            <p>{tr(current.summary)}</p>
            {resume && (
              <div className="bar-track light" aria-hidden="true">
                <div className="bar-fill" style={{ width: `${(resume.step / resume.of) * 100}%` }} />
              </div>
            )}
            <span className="button primary">
              {resume ? `${tr(ui.continueAt)} ${resume.step}/${resume.of}` : tr(ui.continueStory)} →
            </span>
          </div>
        </Link>
      ) : test ? (
        <Link href={`/test/${test.id}`} className="hero">
          <div className="hero-art">
            <Scene id="classroom" />
          </div>
          <div className="hero-text">
            <small>
              {tr(ui.lesson)} {test.lesson} · {tr(ui.vocabTest)}
            </small>
            <h2 lang="de">{test.episode.title}</h2>
            <p>{tr(ui.vocabIntro)}</p>
            <span className="button primary">
              📝 {tr(ui.vocabTest)} ({test.words.length}) →
            </span>
          </div>
        </Link>
      ) : (
        <p className="card">{tr(ui.allDone)}</p>
      )}

      <h2 className="section">{tr(ui.practice)}</h2>
      <div className="tiles">
        <Link href="/words/review" className="tile-card green">
          <b>{due}</b>
          <span>{tr(ui.cards)}</span>
        </Link>
        <Link href="/practice/listen" className="tile-card cream">
          <b>🎧</b>
          <span>{tr(ui.listenTrain)}</span>
        </Link>
        <Link href="/practice/blitz" className="tile-card coral">
          <b>⚡</b>
          <span>{tr(ui.blitz)}</span>
        </Link>
        <Link href="/practice/speak" className="tile-card lilac">
          <b>🎙️</b>
          <span>{tr(ui.speakTrain)}</span>
        </Link>
      </div>

      <div className="cast">
        {[heroName(), 'Lena', 'Frau Weber', 'Karim'].map((who) => (
          <figure key={who}>
            <Avatar who={who} size={52} />
            <figcaption>{who}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
