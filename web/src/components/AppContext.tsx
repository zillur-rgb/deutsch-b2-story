'use client';

import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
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
  const target = !checked ? null : !me ? '/login' : me.mustChangePin ? '/pin' : pathname === '/login' ? '/' : null;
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
    <Context.Provider value={{ lang, setLang, tr, errorText, me, setMe }}>
      {ready ? children : <p className="center muted">{tr(ui.loading)}</p>}
    </Context.Provider>
  );
}
