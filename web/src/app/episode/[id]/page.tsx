'use client';

import { notFound, useParams } from 'next/navigation';
import { Player } from '@/components/lesson/Player';
import { episodes } from '@/content';

export default function Page() {
  const { id } = useParams<{ id: string }>();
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
