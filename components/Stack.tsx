import { stack } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';

export function Stack({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const total = stack.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <section id="stack" aria-labelledby="stack-title" className="border-b border-line bg-paper-2">
      <div className="shell py-20 lg:py-28">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              id="stack-title"
              className="font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink"
            >
              {t.stack.title}
            </h2>
            <p className="mt-4 max-w-prose text-[15px] leading-7 text-muted">{t.stack.intro}</p>
          </div>
          <p className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            {t.stack.count.replace('{count}', String(total)).replace('{layers}', String(stack.length))}
          </p>
        </header>

        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((group) => (
            <div key={group.category} className="border-t border-line-strong pt-4">
              <h3 className="font-display text-lg font-medium tracking-[-0.01em] text-ink">
                {group.category}
              </h3>
              <p className="mt-1.5 text-[13px] leading-5 text-muted">{group.blurb[locale]}</p>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="font-mono text-[12px] text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
