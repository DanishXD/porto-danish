'use client';

import { Globe } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const OPTIONS = [
  { value: 'en', short: 'EN' },
  { value: 'id', short: 'ID' },
] as const;

export function LanguageToggle({ withIcon = false }: { withIcon?: boolean }) {
  const { locale, setLocale, t } = useI18n();
  const router = useRouter();

  function select(next: 'en' | 'id') {
    if (next === locale) return;
    setLocale(next);
    router.push(next === 'id' ? '/id' : '/', { scroll: false });
  }

  return (
    <div className="flex items-center gap-2">
      {withIcon && <Globe size={12} className="text-fg-muted" aria-hidden="true" />}
      <div
        role="group"
        aria-label={t.nav.language}
        className="inline-flex border border-line font-mono text-[11px] uppercase tracking-wider"
      >
        {OPTIONS.map((option) => {
          const active = locale === option.value;
          const label = option.value === 'en' ? t.nav.switchToEnglish : t.nav.switchToIndonesian;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => select(option.value)}
              aria-pressed={active}
              aria-label={label}
              title={label}
              className={cn(
                'px-2 py-1 transition-colors',
                active
                  ? 'bg-accent/15 text-accent'
                  : 'text-fg-muted hover:bg-bg-elevated hover:text-fg',
              )}
            >
              {option.short}
            </button>
          );
        })}
      </div>
    </div>
  );
}
