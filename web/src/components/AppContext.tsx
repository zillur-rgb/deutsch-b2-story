'use client';

import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { courseFor, makePersona, type Course } from '@/content';
import { setHero } from '@/lib/hero';
import type { Lang, Text3 } from '@/content/types';
import { api, ApiError, type Me } from '@/lib/api';
import { errors, LANGS, ui } from '@/lib/i18n';

interface App {
  lang: Lang;
  setLang: (lang: Lang) => void;
  tr: (text: Text3) => string;
  errorText: (error: unknown) => string;
  me: Me | null;
  setMe: (me: Me | null) => void;
  course: Course;
}

const Context = createContext<App | null>(null);

export function useApp() {
  const app = useContext(Context);
  if (!app) throw new Error('AppProvider missing');
  return app;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  const [me, setMe] = useState<Me | null>(null);
  const [checked, setChecked] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('lang', next);
    } catch {
      /* private mode: the choice lasts for this visit */
    }
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lang');
      if (LANGS.some((l) => l.id === saved)) setLang(saved as Lang);
    } catch {
      /* ignore */
    }
    api<Me>('/auth/me')
      .then(setMe)
      .catch(() => setMe(null))
      .finally(() => setChecked(true));
  }, [setLang]);

  // Sends the visitor to the page that matches their sign-in state.
  const OPEN = ['/login', '/register'];
  const PUBLIC = '/check'; // works for everyone, signed in or not
  const target = !checked
    ? null
    : pathname === PUBLIC
      ? null
    : !me
      ? OPEN.includes(pathname)
        ? null
        : '/login'
      : me.mustChangePin
        ? '/pin'
        : !me.profile && me.role !== 'admin'
          ? '/start'
          : OPEN.includes(pathname)
            ? '/'
            : null;

  // The learner's own character, used by avatars, voices and chat bubbles.
  const profile = me?.profile ?? null;
  const course = useMemo(() => {
    if (profile && profile.track === 'own') {
      const p = makePersona(profile);
      setHero({ name: p.name, form: p.form, original: false });
    } else setHero({ name: 'Zillur', form: 'm', original: true });
    return courseFor(profile);
  }, [profile]);
  useEffect(() => {
    if (target && target !== pathname) router.replace(target);
  }, [target, pathname, router]);

  const tr = useCallback((text: Text3) => text[lang], [lang]);
  const errorText = useCallback(
    (error: unknown) => tr(errors[error instanceof ApiError ? error.code : ''] ?? errors.server_error),
    [tr],
  );
  const ready = checked && (!target || target === pathname);

  return (
    <Context.Provider value={{ lang, setLang, tr, errorText, me, setMe, course }}>
      {ready ? children : <p className="center muted">{tr(ui.loading)}</p>}
    </Context.Provider>
  );
}
