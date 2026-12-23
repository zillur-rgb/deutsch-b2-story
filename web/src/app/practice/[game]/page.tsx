'use client';

import { notFound, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Blitz } from '@/components/Blitz';
import { useApp } from '@/components/AppContext';
import { Player } from '@/components/lesson/Player';
import type { Step } from '@/content/types';
import { ui } from '@/lib/i18n';
import { makeSession, type Game } from '@/lib/practice';

const TITLES = { listen: ui.listenTrain, dictate: ui.dictTrain, speak: ui.speakTrain };

export default function PracticeGame() {
  const { game } = useParams<{ game: string }>();
  const { tr, course } = useApp();
  const [steps, setSteps] = useState<Step[] | null>(null);
  const known = game === 'blitz' || game in TITLES;
  useEffect(() => {
    if (game in TITLES) setSteps(makeSession(game as Game, course.episodes));
  }, [game]);
  if (!known) notFound();
  if (game === 'blitz') return <Blitz />;
  if (!steps) return <p className="center muted">{tr(ui.loading)}</p>;
  return (
    <Player title={tr(TITLES[game as Game])} steps={steps} exitHref="/practice" episodeId={`practice-${game}`} />
  );
}
