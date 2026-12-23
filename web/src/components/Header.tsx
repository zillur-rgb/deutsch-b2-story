'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LANGS, ui } from '@/lib/i18n';
import { useApp } from './AppContext';

/** Pages that take the whole screen, without the navigation bars. */
export const isFocusPage = (path: string) =>
  path.startsWith('/episode/') || (path.startsWith('/practice/') && path !== '/practice/') || path === '/words/review' || path.startsWith('/test/');

export function Header() {
  const { lang, setLang, me } = useApp();
  const pathname = usePathname();
  if (isFocusPage(pathname)) return null;
  return (
    <header className="top">
      <Link href="/" className="brand">
        <span className="logo" aria-hidden="true">
          Z
        </span>
        Deutschweg
      </Link>
      <div className="langs" role="group" aria-label="Language">
        {LANGS.map((l) => (
          <button key={l.id} type="button" aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
            {l.id === 'bn' ? 'বাং' : l.id.toUpperCase()}
          </button>
        ))}
      </div>
      {!me && <span />}
    </header>
  );
}

const TABS = [
  { href: '/', icon: '⌂', label: ui.today },
  { href: '/lessons', icon: '📖', label: ui.lessons },
  { href: '/practice', icon: '🎯', label: ui.practice },
  { href: '/words', icon: 'Aa', label: ui.words },
  { href: '/me', icon: '☺', label: ui.me },
];

export function TabBar() {
  const { tr, me } = useApp();
  const pathname = usePathname();
  if (!me || me.mustChangePin || (!me.profile && pathname === '/start') || isFocusPage(pathname)) return null;
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map((t) => {
        const active = t.href === '/' ? pathname === '/' : pathname.startsWith(t.href);
        return (
          <Link key={t.href} href={t.href} aria-current={active ? 'page' : undefined}>
            <span aria-hidden="true">{t.icon}</span>
            {tr(t.label)}
          </Link>
        );
      })}
    </nav>
  );
}
