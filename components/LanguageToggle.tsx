'use client';

import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const OPTIONS = [
  { value: 'en', short: 'EN' },
  { value: 'id', short: 'ID' },
] as const;

export function LanguageToggle() {
  const { locale, setLocale, t } = useI18n();
  const router = useRouter();

  function select(next: 'en' | 'id') {
    if (next === locale) return;
    setLocale(next);
    router.push(next === 'id' ? '/id' : '/', { scroll: false });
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
