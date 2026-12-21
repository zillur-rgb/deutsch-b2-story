'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { api } from '@/lib/api';
import { LANGS, ui } from '@/lib/i18n';
import { useApp } from './AppContext';

export function Header() {
  const { lang, setLang, tr, me, setMe } = useApp();
  const pathname = usePathname();

  const links = [
    { href: '/', label: ui.home },
    { href: '/words', label: ui.words },
    ...(me?.role === 'admin' ? [{ href: '/admin', label: ui.admin }] : []),
    { href: '/pin', label: ui.changePin },
  ];

  async function logout() {
    await api('/auth/logout', 'POST').catch(() => undefined);
    setMe(null);
  }

  return (
    <header>
      <div className="bar">
        <strong>Zillurs Deutschweg</strong>
        <div className="langs" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button key={l.id} aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      </div>
      {me && !me.mustChangePin && (
        <nav>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? 'page' : undefined}>
              {tr(l.label)}
            </Link>
          ))}
          <button className="link" onClick={logout}>
            {tr(ui.logout)}
          </button>
        </nav>
      )}
    </header>
  );
}
