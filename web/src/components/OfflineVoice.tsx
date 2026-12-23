'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useApp } from '@/components/AppContext';
import { ui } from '@/lib/i18n';
import { installPiper, PIPER_MB, piperOn, removePiper } from '@/lib/piper';
import { hasNaturalVoices, say } from '@/lib/speech';

type State = 'off' | 'loading' | 'on' | 'error';

/** Download, try and remove the free offline voices (Me page). */
export function OfflineVoiceCard() {
  const { tr } = useApp();
  const [state, setState] = useState<State>('off');
  const [share, setShare] = useState(0);
  useEffect(() => setState(piperOn() ? 'on' : 'off'), []);

  async function install() {
    setState('loading');
    setShare(0);
    try {
      await installPiper(setShare);
      setState('on');
      void say('Hallo! Jetzt kannst du mich hören.', 'Lena');
    } catch {
      setState('error');
    }
  }

  async function remove() {
    await removePiper();
    setState('off');
  }

  return (
    <div className="card settings" id="voice">
      <b>🔊 {tr(ui.offlineTitle)}</b>
      <p className="muted">{tr(ui.offlineText)}</p>
      {state === 'off' && (
        <button type="button" onClick={install}>
          ⬇️ {tr(ui.offlineDownload)} (~{PIPER_MB} MB)
        </button>
      )}
      {state === 'loading' && (
        <div>
          <progress max={1} value={share} style={{ width: '100%' }} />
          <p className="muted">
            {Math.round(share * 100)} % · {tr(ui.offlineWait)}
          </p>
        </div>
      )}
      {state === 'error' && (
        <>
          <p className="error">{tr(ui.offlineError)}</p>
          <button type="button" onClick={install}>
            {tr(ui.tryAgain)}
          </button>
        </>
      )}
      {state === 'on' && (
        <>
          <p>✅ {tr(ui.offlineReady)}</p>
          <div className="row start">
            <button type="button" className="chip-btn" onClick={() => say('Guten Tag! Wie geht es Ihnen?', 'Karim')}>
              ▶ Thorsten
            </button>
            <button type="button" className="chip-btn" onClick={() => say('Guten Tag! Wie geht es Ihnen?', 'Lena')}>
              ▶ Kerstin
            </button>
            <button type="button" className="ghost" onClick={remove}>
              🗑 {tr(ui.offlineRemove)}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/** A short hint for learners who still hear only the phone's own voice (or nothing). */
export function VoiceHint() {
  const { tr } = useApp();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let hidden = false;
    try {
      hidden = localStorage.getItem('voiceHint') === 'no';
    } catch {
      /* ignore */
    }
    if (hidden || piperOn()) return;
    void hasNaturalVoices().then((natural) => setShow(!natural));
  }, []);
  if (!show) return null;
  function hide() {
    try {
      localStorage.setItem('voiceHint', 'no');
    } catch {
      /* ignore */
    }
    setShow(false);
  }
  return (
    <div className="card hint">
      <p>
        🔇 {tr(ui.voiceHint)} <Link href="/me#voice">{tr(ui.offlineDownload)}</Link>
      </p>
      <button type="button" className="ghost" onClick={hide} aria-label="✕">
        ✕
      </button>
    </div>
  );
}
