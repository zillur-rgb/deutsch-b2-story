'use client';

import { notFound, useParams } from 'next/navigation';
import { useApp } from '@/components/AppContext';
import { Player } from '@/components/lesson/Player';

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const { episodes } = useApp().course;
  const index = episodes.findIndex((e) => e.id === id);
  if (index < 0) notFound();
  const episode = episodes[index];
  const next = episodes[index + 1];
  return (
    <Player
      key={id}
      title={episode.title}
      steps={episode.steps}
      episodeId={episode.id}
      exitHref="/lessons"
      nextHref={next ? `/episode/${next.id}` : undefined}
      book={episode.book}
    />
  );
}
