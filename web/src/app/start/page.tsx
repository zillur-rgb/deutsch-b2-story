'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/components/AppContext';
import { LEVELS, PACKS, type Level, type Profile } from '@/content';
import { api, type Me } from '@/lib/api';
import { ui } from '@/lib/i18n';

/** Who the learner is in their story. Only name, form of address and profession are needed. */
export default function Start() {
  const { tr, errorText, me, setMe } = useApp();
  const old = me?.profile;
  const [form, setForm] = useState<Profile['form']>(old?.form ?? 'm');
  const [job, setJob] = useState(old?.job ?? '');
  const [level, setLevel] = useState<Level>(old?.level ?? 'B2');
  const [error, setError] = useState('');
  const everyday = level === 'A1' || level === 'A2';
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function send(profile: Profile) {
    setBusy(true);
    setError('');
    try {
      setMe(await api<Me>('/auth/profile', 'POST', profile));
      router.replace('/');
    } catch (e) {
      setError(errorText(e));
      setBusy(false);
    }
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const d = new FormData(event.currentTarget);
    const text = (k: string) => String(d.get(k) ?? '').trim() || undefined;
    const years = text('years');
    void send({
      track: 'own',
      level,
      first: text('first') ?? '',
      last: text('last') ?? '',
      form,
      job: job || 'it-admin',
      city: text('city'),
      years: years === undefined ? undefined : Number(years),
      employer: text('employer'),
      education: text('education') as Profile['education'],
      subject: text('subject'),
      country: text('country'),
    });
  }

  const forms: [Profile['form'], string][] = [
    ['m', tr(ui.formM)],
    ['f', tr(ui.formF)],
    ['d', tr(ui.formD)],
  ];

  return (
    <main>
      <form className="card stack" onSubmit={submit}>
        <h1>✨ {tr(ui.startTitle)}</h1>
        <p className="muted">{tr(ui.startIntro)}</p>
        <div className="row two">
          <label>
            {tr(ui.firstName)}
            <input name="first" defaultValue={old?.first} maxLength={30} autoComplete="given-name" required />
          </label>
          <label>
            {tr(ui.lastName)}
            <input name="last" defaultValue={old?.last} maxLength={40} autoComplete="family-name" required />
          </label>
        </div>

        <fieldset className="pick">
          <legend>{tr(ui.levelQ)}</legend>
          <div className="level-grid">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`job level${level === l.id ? ' on' : ''}`}
                aria-pressed={level === l.id}
                disabled={!l.ready}
                onClick={() => setLevel(l.id)}
              >
                <b>{l.id}</b>
                <small>{l.ready ? tr(l.about) : `${tr(l.about)} · ${tr(ui.comingSoon)}`}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="pick">
          <legend>{tr(ui.address)}</legend>
          <div className="row start">
            {forms.map(([id, label]) => (
              <button key={id} type="button" className={`chip${form === id ? ' on' : ''}`} aria-pressed={form === id} onClick={() => setForm(id)}>
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        {everyday ? (
          <>
            <p className="muted">{tr(ui.everydayHelp)}</p>
            <div className="row two">
              <label>
                {tr(ui.city)}
                <input name="city" defaultValue={old?.city} maxLength={40} placeholder="Dortmund" />
              </label>
              <label>
                {tr(ui.homeCountry)}
                <input name="country" defaultValue={old?.country} maxLength={40} placeholder="Bangladesch" />
              </label>
            </div>
          </>
        ) : (
        <>
        <fieldset className="pick">
          <legend>{tr(ui.profession)}</legend>
          <div className="job-grid">
            {PACKS.map((p) => (
              <button key={p.id} type="button" className={`job${job === p.id ? ' on' : ''}`} aria-pressed={job === p.id} onClick={() => setJob(p.id)}>
                <span aria-hidden="true">{p.icon}</span> {tr(p.label)}
              </button>
            ))}
          </div>
        </fieldset>

        <details open={Boolean(old?.city || old?.years !== undefined || old?.education)}>
          <summary>{tr(ui.optional)}</summary>
          <p className="muted">{tr(ui.optionalHelp)}</p>
          <label>
            {tr(ui.city)}
            <input name="city" defaultValue={old?.city} maxLength={40} placeholder="Dortmund" />
          </label>
          <div className="row two">
            <label>
              {tr(ui.years)}
              <input name="years" type="number" min={0} max={45} defaultValue={old?.years} inputMode="numeric" />
            </label>
            <label>
              {tr(ui.employer)}
              <input name="employer" defaultValue={old?.employer} maxLength={60} />
            </label>
          </div>
          <div className="row two">
            <label>
              {tr(ui.education)}
              <select name="education" defaultValue={old?.education ?? ''}>
                <option value="">{tr(ui.eduNone)}</option>
                <option value="schule">{tr(ui.eduSchool)}</option>
                <option value="ausbildung">{tr(ui.eduTraining)}</option>
                <option value="studium">{tr(ui.eduUni)}</option>
              </select>
            </label>
            <label>
              {tr(ui.subject)}
              <input name="subject" defaultValue={old?.subject} maxLength={60} placeholder="Informatik" />
            </label>
          </div>
          <label>
            {tr(ui.country)}
            <input name="country" defaultValue={old?.country} maxLength={40} />
          </label>
        </details>
        </>
        )}

        {error && <p className="error" role="alert">{error}</p>}
        <button className="primary" disabled={busy || (!job && !everyday)}>
          {tr(ui.startStory)} →
        </button>
        <button
          type="button"
          className="ghost"
          disabled={busy}
          onClick={(e) => {
            const f = e.currentTarget.form!;
            const d = new FormData(f);
            void send({
              track: 'zillur',
              level: 'B2',
              first: String(d.get('first') || 'Zillur'),
              last: String(d.get('last') || 'Rahman'),
              form,
              job: job || 'it-admin',
            });
          }}
        >
          {tr(ui.zillurTrack)}
        </button>
      </form>
    </main>
  );
}
