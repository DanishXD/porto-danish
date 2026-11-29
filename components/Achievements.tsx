import { getAchievements } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';

export function Achievements({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const records = getAchievements(locale);
  const wins = records.filter((record) => record.kind === 'win').length;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="border-b border-line bg-bg px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1300px]">
        <header className="grid gap-5 border-b border-line pb-7 md:grid-cols-[240px_1fr]">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            {t.achievements.kicker}
          </p>
          <div>
            <h2 id="achievements-title" className="font-mono text-3xl font-medium text-fg sm:text-4xl">
              {t.achievements.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-fg-muted">
              {t.achievements.description}
            </p>
          </div>
        </header>

        <div className="mt-8 overflow-x-auto border border-line font-mono text-xs">
          <table className="w-full border-collapse">
            <caption className="sr-only">{t.achievements.title}</caption>
            <thead>
              <tr className="border-b border-line bg-bg-elevated">
                <th
                  scope="col"
                  className="hidden w-14 px-4 py-3 text-left text-[11px] font-normal uppercase tracking-wider text-fg-muted sm:table-cell"
                >
                  #
                </th>
                <th
                  scope="col"
                  className="hidden w-[80px] px-4 py-3 text-left text-[11px] font-normal uppercase tracking-wider text-fg-muted sm:table-cell"
                >
                  {t.achievements.year}
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-left text-[11px] font-normal uppercase tracking-wider text-fg-muted"
                >
                  {t.achievements.event}
                </th>
                <th
                  scope="col"
                  className="hidden w-[150px] px-4 py-3 text-left text-[11px] font-normal uppercase tracking-wider text-fg-muted sm:table-cell"
                >
                  {t.achievements.result}
                </th>
              </tr>
            </thead>
            <tbody>
              {records.map((record, index) => (
                <tr key={record.id} className="border-b border-line/70 last:border-0">
                  <td className="hidden px-4 py-4 align-top text-fg-muted sm:table-cell">
                    {String(index + 1).padStart(2, '0')}
                  </td>
                  <td className="hidden px-4 py-4 align-top text-fg-muted sm:table-cell">
                    {record.year}
                  </td>
                  <th scope="row" className="px-4 py-4 text-left font-normal">
                    <span
                      className={`inline-block border px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] ${
                        record.kind === 'win'
                          ? 'border-accent-2/60 text-accent-2'
                          : 'border-line text-fg-muted'
                      }`}
                    >
                      {t.achievements[record.kind]}
                    </span>
                    <span className="mt-2 block text-sm font-medium leading-6 text-fg">
                      {record.title}
                    </span>
                    <span className="mt-1 block max-w-[70ch] leading-6 text-fg-muted">
                      {record.detail}
                    </span>
                    <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-fg-muted">
                      <span className="text-accent">{record.event}</span>
                      {record.team && (
                        <span>
                          {t.achievements.team}: <span className="text-fg">{record.team}</span>
                        </span>
                      )}
                      {record.credential && (
                        <span>
                          {t.achievements.credential}:{' '}
                          <span className="text-fg">{record.credential}</span>
                        </span>
                      )}
                    </span>
                  </th>
                  <td className="hidden px-4 py-4 align-top sm:table-cell">
                    <span
                      className={`flex items-center gap-2 text-[11px] uppercase tracking-wider ${
                        record.kind === 'win' ? 'text-accent-2' : 'text-success'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 ${record.kind === 'win' ? 'bg-accent-2' : 'bg-success'}`}
                      />
                      {record.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-right font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          {t.achievements.footerTemplate
            .replace('{count}', String(records.length))
            .replace('{wins}', String(wins))}
        </p>
      </div>
    </section>
  );
}
