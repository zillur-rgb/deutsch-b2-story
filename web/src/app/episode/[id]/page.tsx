import { notFound } from 'next/navigation';
import { EpisodePlayer } from '@/components/EpisodePlayer';
import { episodes } from '@/content';

export const generateStaticParams = () => episodes.map((e) => ({ id: e.id }));

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = episodes.findIndex((e) => e.id === id);
  if (index < 0) notFound();
  return <EpisodePlayer key={id} episode={episodes[index]} nextId={episodes[index + 1]?.id} />;
}
