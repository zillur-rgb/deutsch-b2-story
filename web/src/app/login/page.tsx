'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useApp } from '@/components/AppContext';
import { api, type Me } from '@/lib/api';
import { ui } from '@/lib/i18n';

export default function Login() {
  const { tr, errorText, setMe } = useApp();
  const [setup, setSetup] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<{ needsSetup: boolean }>('/auth/status')
      .then((s) => setSetup(s.needsSetup))
      .catch((e) => setError(errorText(e)));
  }, [errorText]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError('');
    try {
      setMe(await api<Me>(setup ? '/auth/setup' : '/auth/login', 'POST', data));
    } catch (e) {
      setError(errorText(e));
      setBusy(false);
    }
  }

  return (
    <main>
      <form className="card" onSubmit={submit}>
        <h1>{tr(setup ? ui.setupTitle : ui.login)}</h1>
        {setup && (
          <label>
            {tr(ui.setupCode)}
            <input name="setupCode" type="password" autoComplete="off" required />
          </label>
        )}
        <label>
          {tr(ui.username)}
          <input name="username" autoComplete="username" autoCapitalize="none" required />
        </label>
        <label>
          {tr(ui.pin)}
          <input name="pin" type="password" maxLength={72} autoComplete={setup ? 'new-password' : 'current-password'} required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={busy}>{tr(setup ? ui.create : ui.login)}</button>
        {!setup && (
          <Link href="/register" className="center-text">
            {tr(ui.haveInvite)}
          </Link>
        )}
      </form>
    </main>
  );
}
