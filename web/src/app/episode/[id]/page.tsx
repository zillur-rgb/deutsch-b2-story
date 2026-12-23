'use client';

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { useApp } from '@/components/AppContext';
import { Player } from '@/components/lesson/Player';
import { ui } from '@/lib/i18n';
import { useProgress } from '@/lib/progress';
import { isOpen, stateOf, testsOf } from '@/lib/vocab-test';

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const { tr, course } = useApp();
  const { episodes, lessons } = course;
  const { progress, error } = useProgress();
  const index = episodes.findIndex((e) => e.id === id);
  if (index < 0) notFound();
  const at = lessons.findIndex((l) => l.episodes.some((e) => e.id === id));
  // Without an answer from the server nothing is locked: learning goes on offline.
  if (!progress && !error) return <p className="center muted">{tr(ui.loading)}</p>;
  if (progress && !isOpen(lessons, at, progress.episodes))
    return (
      <main className="page">
        <h1>🔒 {lessons[at].title}</h1>
        <p>{tr(ui.lessonLocked)}</p>
        <Link className="button primary" href="/lessons">
          {tr(ui.toLessons)} →
        </Link>
      </main>
    );
  const episode = episodes[index];
  const next = episodes[index + 1];
  const nextLesson = lessons.findIndex((l) => l.episodes.includes(next));
  const nextOpen = next && (nextLesson === at || !lessons[at].vocabTest || (progress && isOpen(lessons, nextLesson, progress.episodes)));
  const tests = testsOf(lessons[at]);
  const test =
    tests.find((x) => x.episode.id === id && (!progress || stateOf(x, progress.episodes) !== 'passed')) ??
    // After the final test: the first part that is still missing.
    (nextLesson !== at && progress ? tests.find((x) => ['open', 'repeat'].includes(stateOf(x, progress.episodes))) : undefined);
  return (
    <Player
      key={id}
      title={episode.title}
      steps={episode.steps}
      episodeId={episode.id}
      exitHref="/lessons"
      nextHref={nextOpen ? `/episode/${next.id}` : undefined}
      testHref={test ? `/test/${test.id}` : undefined}
      book={episode.book}
    />
  );
}
