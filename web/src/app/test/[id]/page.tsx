'use client';

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { useApp } from '@/components/AppContext';
import { VocabTestPlayer } from '@/components/lesson/VocabTestPlayer';
import { ui } from '@/lib/i18n';
import { useProgress } from '@/lib/progress';
import { stateOf, testsOf } from '@/lib/vocab-test';

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const { tr, course, errorText } = useApp();
  const { progress, error } = useProgress();
  const all = course.lessons.flatMap(testsOf);
  const index = all.findIndex((x) => x.id === id);
  if (index < 0) notFound();
  if (error) return <p className="error">{errorText(error)}</p>;
  if (!progress) return <p className="center muted">{tr(ui.loading)}</p>;
  const test = all[index];
  const state = stateOf(test, progress.episodes);
  if (state === 'wait' || state === 'repeat')
    return (
      <main className="page">
        <h1>🔒 {tr(ui.vocabTest)}</h1>
        <p>{tr(state === 'wait' ? ui.episodeFirst : ui.repeatFirst)}:</p>
        <Link className="button primary" href={`/episode/${test.episode.id}`}>
          {test.episode.title} →
        </Link>
      </main>
    );
  const following = all[index + 1];
  return (
    <VocabTestPlayer
      key={id}
      test={test}
      tests={all}
      alreadyPassed={state === 'passed'}
      nextHref={following && following.lesson === test.lesson && progress.episodes[following.episode.id] ? `/test/${following.id}` : undefined}
    />
  );
}
