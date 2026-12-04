'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const OPTIONS = [
  { value: 'en', short: 'EN' },
  { value: 'id', short: 'ID' },
] as const;

const FADE_MS = 180;

export function LanguageToggle() {
  const { locale, setLocale, t } = useI18n();
  const router = useRouter();
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // A navigation can be interrupted or cancelled. Never leave the page
    // dimmed: every mount starts clean.
    delete document.body.dataset.langSwitching;
    return () => {
      if (timeout.current) clearTimeout(timeout.current);
      delete document.body.dataset.langSwitching;
    };
  }, []);

  function select(next: 'en' | 'id') {
    if (next === locale) return;
    if (timeout.current) clearTimeout(timeout.current);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setLocale(next);
      router.push(next === 'id' ? '/id' : '/', { scroll: false });
      return;
    }

    // Fade the page down, swap the route at the bottom of the fade, then let
    // the incoming tree fade back up. The body attribute drives the CSS; the
    // cleanup effect also clears it if the navigation never completes.
    document.body.dataset.langSwitching = 'true';
    timeout.current = setTimeout(() => {
      setLocale(next);
      router.push(next === 'id' ? '/id' : '/', { scroll: false });
      timeout.current = setTimeout(() => {
        delete document.body.dataset.langSwitching;
      }, FADE_MS);
    }, FADE_MS);
  }

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="inline-flex border border-line font-mono text-[11px] uppercase tracking-[0.1em]"
    >
      {OPTIONS.map((option) => {
        const active = locale === option.value;
        const label =
          option.value === 'en' ? t.nav.switchToEnglish : t.nav.switchToIndonesian;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => select(option.value)}
            aria-pressed={active}
            aria-label={label}
            title={label}
            className={cn(
              'px-2.5 py-1.5 transition-colors',
              active ? 'bg-ink text-paper' : 'text-faint hover:text-ink',
            )}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
}
