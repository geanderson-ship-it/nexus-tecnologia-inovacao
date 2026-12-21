'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { dictionaries, Locale, SiteDictionary } from '@/lib/i18n';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dict: SiteDictionary;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'pt-BR',
  setLocale: () => {},
  dict: dictionaries['pt-BR'],
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt-BR');

  useEffect(() => {
    const saved = localStorage.getItem('nexus_tech_locale') as Locale | null;
    if (saved && dictionaries[saved]) {
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === 'ar-AE' ? 'rtl' : 'ltr';
    }
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nexus_tech_locale', next);
    }
  };

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale,
        dict: dictionaries[locale] || dictionaries['pt-BR'],
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
