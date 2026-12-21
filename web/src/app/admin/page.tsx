'use client';

import { useCallback, useEffect, useState } from 'react';
import { useApp } from '@/components/AppContext';
import { api, type Me } from '@/lib/api';
import { ui } from '@/lib/i18n';

type Account = Me & { locked: boolean; episodesDone: number };

export default function Admin() {
  const { tr, errorText, me } = useApp();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [error, setError] = useState('');
  const [resetting, setResetting] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setAccounts(await api<Account[]>('/admin/users'));
    } catch (e) {
      setError(errorText(e));
    }
  }, [errorText]);

  useEffect(() => {
    void load();
  }, [load]);

  async function run(action: () => Promise<unknown>) {
    setError('');
    try {
      await action();
      await load();
      return true;
    } catch (e) {
      setError(errorText(e));
      return false;
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>, path: string) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (await run(() => api(path, 'POST', data))) {
      form.reset();
      setResetting(null);
    }
  }

  if (me?.role !== 'admin') return null;

  const pinInput = <input name="pin" inputMode="numeric" pattern="\d{6}" maxLength={6} autoComplete="off" required />;

  return (
    <main>
      <form className="card" onSubmit={(e) => submit(e, '/admin/users')}>
        <h1>{tr(ui.admin)}</h1>
        <label>
          {tr(ui.username)}
          <input name="username" autoCapitalize="none" autoComplete="off" required />
        </label>
        <label>
          {tr(ui.tempPin)}
          {pinInput}
        </label>
        <button>{tr(ui.create)}</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {accounts.map((a) => (
        <div className="card" key={a.id}>
          <b>{a.username}</b>
          <span className="muted">
            {a.role} · ✓ {a.episodesDone} {a.locked && `· 🔒 ${tr(ui.locked)}`}
          </span>
          {a.id !== me.id && (
            <div className="row">
              <button className="secondary" onClick={() => setResetting(a.id)}>
                {tr(ui.reset)}
              </button>
              <button
                className="secondary"
                onClick={() => confirm(`${tr(ui.confirmDelete)} (${a.username})`) && run(() => api(`/admin/users/${a.id}`, 'DELETE'))}
              >
                {tr(ui.delete)}
              </button>
            </div>
          )}
          {resetting === a.id && (
            <form onSubmit={(e) => submit(e, `/admin/users/${a.id}/pin`)}>
              <label>
                {tr(ui.tempPin)}
                {pinInput}
              </label>
              <button>{tr(ui.reset)}</button>
            </form>
          )}
        </div>
      ))}
    </main>
  );
}
