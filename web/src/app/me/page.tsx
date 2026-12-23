'use client';

import { heroName } from '@/lib/hero';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Avatar } from '@/components/Art';
import { OfflineVoiceCard } from '@/components/OfflineVoice';
import { piperOn } from '@/lib/piper';
import { useApp } from '@/components/AppContext';
import { api } from '@/lib/api';
import { LANGS, ui } from '@/lib/i18n';
import { useProgress } from '@/lib/progress';
import { setSettings, useSettings } from '@/lib/settings';
import { hasNaturalVoices, say } from '@/lib/speech';
import { streak } from '@/lib/streak';

export default function MePage() {
  const { tr, lang, setLang, me, setMe, course } = useApp();
  const { episodes } = course;
  const settings = useSettings();
  const { progress } = useProgress();
  const [natural, setNatural] = useState<boolean | null>(null);
  useEffect(() => {
    void hasNaturalVoices().then(setNatural);
  }, []);
  const done = episodes.filter((e) => progress?.episodes[e.id]).length;

  async function logout() {
    await api('/auth/logout', 'POST').catch(() => undefined);
    setMe(null);
  }

  return (
    <main className="page">
      <div className="profile">
        <Avatar who={heroName()} size={64} />
        <div>
          <h1 className="cap">{me?.username}</h1>
          <p className="muted">
            ⚡ {progress?.xp ?? 0} {tr(ui.xp)} · 🔥 {progress ? streak(progress.days) : 0} · 📗 {done}/{episodes.length}
          </p>
        </div>
      </div>

      <h2 className="section">{tr(ui.settings)}</h2>
      <div className="card settings">
        <div>
          <b>{tr(ui.language)}</b>
          <div className="seg" role="group">
            {LANGS.map((l) => (
              <button key={l.id} type="button" aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <label className="switch">
          <span>{tr(ui.sounds)}</span>
          <input type="checkbox" checked={settings.sounds} onChange={(e) => setSettings({ sounds: e.target.checked })} />
        </label>
        <label className="switch">
          <span>{tr(ui.slowSpeech)}</span>
          <input type="checkbox" checked={settings.slow} onChange={(e) => setSettings({ slow: e.target.checked })} />
        </label>
        <label className="switch">
          <span>{tr(ui.listenFirst)}</span>
          <input
            type="checkbox"
            checked={settings.listenFirst}
            onChange={(e) => setSettings({ listenFirst: e.target.checked })}
          />
        </label>
        <div className="voice-note">
          <p className="muted">{natural === null ? '…' : natural ? `✅ ${tr(ui.voiceNatural)}` : piperOn() ? `✅ ${tr(ui.offlineReady)}` : `ℹ️ ${tr(ui.voiceDevice)}`}</p>
          <div className="row start">
            {[heroName(), 'Lena', 'Frau Weber', 'Karim'].map((who) => (
              <button key={who} type="button" className="chip-btn" onClick={() => say(`Hallo, ich bin ${who === 'Frau Weber' ? 'Frau Weber' : who}.`, who)}>
                ▶ {who}
              </button>
            ))}
          </div>
        </div>
      </div>

      <OfflineVoiceCard />

      <h2 className="section">{tr(ui.account)}</h2>
      <div className="card links">
        <Link href="/start">✨ {tr(ui.editStory)}</Link>
        <Link href="/pin">🔑 {tr(ui.changePin)}</Link>
        {me?.role === 'admin' && <Link href="/admin">👥 {tr(ui.admin)}</Link>}
        <button type="button" className="link" onClick={logout}>
          ↩ {tr(ui.logout)}
        </button>
      </div>
    </main>
  );
}
