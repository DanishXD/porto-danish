'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  getAbout,
  getAchievements,
  getProfile,
  getProjects,
  stack,
  type Achievement,
  type Profile,
  type Project,
  type StackCategory,
} from '@/lib/data';
import { getDictionary } from './dictionaries';
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, type Locale } from './types';
import type { Dictionary } from './en';

export type PortfolioContent = {
  profile: Profile;
  projects: Project[];
  about: ReturnType<typeof getAbout>;
  stack: StackCategory[];
  achievements: Achievement[];
};

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  content: PortfolioContent;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Owns the active locale for the current route.
 *
 * The server layout passes the route locale as `initialLocale`, so `/id` is
 * rendered with Indonesian copy in the HTML and `/` (rewritten to `/en`) with
 * English copy. The provider only handles interactive switching and persistence
 * from that point on; it never overrides the route with a stored preference.
 */
export function LanguageProvider({
  children,
  initialLocale = DEFAULT_LOCALE,
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  // Keep the provider in sync if Next.js reuses the layout across locales.
  useEffect(() => {
    setLocaleState(initialLocale);
  }, [initialLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // ignore storage failures; the in-memory locale still switches
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: getDictionary(locale),
      content: {
        profile: getProfile(locale),
        projects: getProjects(locale),
        about: getAbout(locale),
        stack,
        achievements: getAchievements(locale),
      },
    }),
    [locale, setLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useI18n must be used inside <LanguageProvider>');
  }
  return context;
}

export { LOCALES, type Locale } from './types';
export type { Dictionary } from './en';
