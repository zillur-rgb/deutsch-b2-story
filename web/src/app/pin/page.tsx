'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/components/AppContext';
import { api, type Me } from '@/lib/api';
import { ui } from '@/lib/i18n';

export default function ChangePin() {
  const { tr, errorText, me, setMe } = useApp();
  const [error, setError] = useState('');
  const router = useRouter();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      setMe(await api<Me>('/auth/pin', 'POST', Object.fromEntries(new FormData(event.currentTarget))));
      router.replace('/');
    } catch (e) {
      setError(errorText(e));
    }
  }

  const field = (name: string, label: string, autoComplete: string) => (
    <label>
      {label}
      <input name={name} type="password" inputMode="numeric" pattern="\d{6}" maxLength={6} autoComplete={autoComplete} required />
    </label>
  );

  return (
    <main>
      <form className="card" onSubmit={submit}>
        <h1>{tr(ui.changePin)}</h1>
        {me?.mustChangePin && <p>{tr(ui.mustChange)}</p>}
        {field('currentPin', tr(ui.currentPin), 'current-password')}
        {field('newPin', tr(ui.newPin), 'new-password')}
        {error && <p className="error" role="alert">{error}</p>}
        <button>{tr(ui.changePin)}</button>
      </form>
    </main>
  );
}
