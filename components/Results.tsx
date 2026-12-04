import { getAchievements } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';

export function Results({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const records = getAchievements(locale);

  return (
    <section id="results" aria-labelledby="results-title" className="border-b border-line bg-paper">
      <div className="shell py-20 lg:py-28">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              id="results-title"
              className="font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink"
            >
              {t.achievements.title}
            </h2>
            <p className="mt-4 max-w-prose text-[15px] leading-7 text-muted">
              {t.achievements.intro}
            </p>
          </div>
          <p className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            {t.achievements.summary.replace('{count}', String(records.length))}
          </p>
        </header>

        <ul className="mt-12 border-t border-line-strong">
          {records.map((record, index) => {
            const highlight = record.kind === 'win';
            return (
              <li key={record.id} className="border-b border-line">
                <div className="grid gap-4 py-6 sm:grid-cols-[64px_minmax(0,1fr)_auto] sm:gap-8 sm:py-7">
                  <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1">
                    <span className="tnum font-mono text-[11px] text-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[11px] text-muted">{record.year}</span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                          highlight ? 'text-accent' : 'text-faint'
                        }`}
                      >
                        {t.achievements[record.kind]}
                      </span>
                      <span aria-hidden="true" className="h-px w-6 bg-line" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                        {record.event}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-medium leading-snug tracking-[-0.01em] text-ink">
                      {record.title}
                    </h3>
                    <p className="mt-2 max-w-prose text-[14px] leading-6 text-muted">
                      {record.detail}
                    </p>
                    {(record.team || record.credential) && (
                      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
                        {record.team && (
                          <span>
                            {t.achievements.team}: {record.team}
                          </span>
                        )}
                        {record.credential && <span>{record.credential}</span>}
                      </p>
                    )}
                  </div>

                  <div className="sm:text-right">
                    <span
                      className={`tnum inline-block font-display text-xl font-semibold tracking-tight ${
                        highlight ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      {record.result}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
