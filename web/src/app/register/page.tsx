'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/components/AppContext';
import { api, type Me } from '@/lib/api';
import { ui } from '@/lib/i18n';

/** Sign-up with the invite code the admin has shared. */
export default function Register() {
  const { tr, errorText, setMe } = useApp();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      setMe(await api<Me>('/auth/register', 'POST', Object.fromEntries(new FormData(event.currentTarget))));
    } catch (e) {
      setError(errorText(e));
      setBusy(false);
    }
  }

  return (
    <main>
      <form className="card" onSubmit={submit}>
        <h1>{tr(ui.signUp)}</h1>
        <label>
          {tr(ui.invite)}
          <input name="invite" autoComplete="off" autoCapitalize="none" required />
        </label>
        <label>
          {tr(ui.username)}
          <input name="username" autoComplete="username" autoCapitalize="none" pattern="[a-zA-Z0-9._\-]{3,30}" required />
        </label>
        <label>
          {tr(ui.password)}
          <input name="password" type="password" minLength={8} maxLength={72} autoComplete="new-password" required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={busy}>{tr(ui.signUp)}</button>
        <Link href="/login" className="center-text">
          {tr(ui.haveAccount)}
        </Link>
      </form>
    </main>
  );
}
