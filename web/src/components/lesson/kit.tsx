'use client';

import { heroName } from '@/lib/hero';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Line } from '@/content/types';
import { ui } from '@/lib/i18n';
import { useSettings } from '@/lib/settings';
import { say } from '@/lib/speech';
import { Avatar } from '../Art';
import { useApp } from '../AppContext';

export interface Action {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export interface Outcome {
  correct: boolean;
  note?: ReactNode;
  /** The right German answer, shown with a play button. */
  solution?: { text: string; who?: string };
}

/** What a step can ask of the lesson player. */
export interface Ctl {
  /** Replaces the main button at the bottom; null brings back "Continue". */
  setAction: (action: Action | null) => void;
  /** Ends a scored step and shows the verdict. */
  complete: (outcome: Outcome) => void;
}

export const CtlContext = createContext<Ctl | null>(null);
export function useCtl() {
  const ctl = useContext(CtlContext);
  if (!ctl) throw new Error('outside the lesson player');
  return ctl;
}

/** A play button that shows when its sentence is playing. */
export function PlayButton({
  text,
  who,
  big,
  slow,
  label,
  onPlayed,
}: {
  text: string;
  who?: string;
  big?: boolean;
  slow?: boolean;
  label?: string;
  onPlayed?: () => void;
}) {
  const { tr } = useApp();
  const [playing, setPlaying] = useState(false);
  async function play() {
    setPlaying(true);
    onPlayed?.();
    await say(text, who, slow ? { slow: true } : {});
    setPlaying(false);
  }
  const name = slow ? tr(ui.slow) : tr(ui.listen);
  return (
    <button
      type="button"
      className={`play${big ? ' big' : ''}${slow ? ' slow' : ''}${playing ? ' playing' : ''}`}
      aria-label={label ?? `${name}: ${text}`}
      onClick={play}
    >
      {slow ? '🐢' : playing ? <Bars /> : '▶'}
      {big && <span>{name}</span>}
    </button>
  );
}

function Bars() {
  return (
    <span className="bars" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

/** Plays a sentence once when the step opens. */
/**
 * Scrolls so that everything above `el` is visible: the newest line sits just
 * above the sticky footer instead of hiding behind it. Runs again after the
 * bubble's entry animation and after fonts or wrapping change its height.
 */
export function revealAbove(el: HTMLElement | null) {
  if (!el || typeof window === 'undefined') return;
  const go = () => {
    const foot = document.querySelector('.lesson-foot');
    const limit = (foot ? foot.getBoundingClientRect().top : window.innerHeight) - 16;
    const bottom = el.getBoundingClientRect().top;
    if (bottom > limit) window.scrollBy({ top: bottom - limit, behavior: 'smooth' });
  };
  requestAnimationFrame(go);
  setTimeout(go, 350);
}

export function useAutoPlay(text: string | undefined, who?: string, then?: () => void) {
  useEffect(() => {
    if (!text) return;
    let live = true;
    const timer = setTimeout(() => {
      void say(text, who).then(() => live && then?.());
    }, 350);
    return () => {
      live = false;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, who]);
}

/** One line of dialogue as a chat bubble with avatar, voice and translation. */
export function Bubble({ line, fresh, mark }: { line: Line; fresh?: boolean; mark?: 'ok' | 'no' }) {
  const { lang, tr } = useApp();
  const { listenFirst } = useSettings();
  const [heard, setHeard] = useState(!listenFirst);
  const [open, setOpen] = useState(false);
  const me = line.who === heroName();
  const narrator = line.who === 'Erzähler';
  useEffect(() => {
    if (fresh) setHeard(true);
  }, [fresh]);
  return (
    <div className={`bubble-row${me ? ' me' : ''}${narrator ? ' narrator' : ''}${mark ? ` ${mark}` : ''}`}>
      {!narrator && <Avatar who={line.who} />}
      <div className="bubble">
        {!narrator && <small>{line.who}</small>}
        <p lang="de" className={heard ? '' : 'hidden-text'} onClick={() => setHeard(true)}>
          {line.de}
        </p>
        <div className="bubble-tools">
          <PlayButton text={line.de} who={line.who} onPlayed={() => setHeard(true)} />
          <PlayButton text={line.de} who={line.who} slow />
          {lang !== 'de' && (
            <button type="button" className="chip-btn" aria-pressed={open} onClick={() => setOpen(!open)}>
              {tr(ui.translation)}
            </button>
          )}
        </div>
        {open && lang !== 'de' && <p className="muted">{line[lang]}</p>}
      </div>
    </div>
  );
}

/** Word tiles to tap into an answer line. */
export function Tiles({
  tiles,
  picked,
  setPicked,
  locked,
}: {
  tiles: { id: number; text: string }[];
  picked: number[];
  setPicked: (p: number[]) => void;
  locked?: boolean;
}) {
  const byId = new Map(tiles.map((t) => [t.id, t.text]));
  return (
    <>
      <div className="answer-line" lang="de">
        {picked.map((id) => (
          <button key={id} type="button" className="tile" disabled={locked} onClick={() => setPicked(picked.filter((p) => p !== id))}>
            {byId.get(id)}
          </button>
        ))}
      </div>
      <div className="tile-bank" lang="de">
        {tiles.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tile${picked.includes(t.id) ? ' used' : ''}`}
            disabled={locked || picked.includes(t.id)}
            onClick={() => setPicked([...picked, t.id])}
          >
            {t.text}
          </button>
        ))}
      </div>
    </>
  );
}
