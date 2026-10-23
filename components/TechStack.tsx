import { stack } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';

export function TechStack({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const rows = stack.flatMap((group) =>
    group.items.map((item, itemIndex) => ({
      category: group.category,
      item,
      firstInGroup: itemIndex === 0,
    })),
  );

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="border-b border-line bg-bg-elevated/70 px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1300px]">
        <header className="grid gap-5 border-b border-line pb-7 md:grid-cols-[240px_1fr]">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{t.techStack.path}</p>
          <div>
            <h2 id="stack-title" className="font-mono text-3xl font-medium text-fg sm:text-4xl">
              {t.techStack.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-fg-muted">{t.techStack.description}</p>
          </div>
        </header>

        <div className="mt-8 overflow-x-auto border border-line font-mono text-xs">
          <table className="w-full border-collapse">
            <caption className="sr-only">{t.techStack.title}</caption>
            <thead>
              <tr className="border-b border-line bg-bg">
                <th
                  scope="col"
                  className="hidden w-14 px-4 py-3 text-left text-[11px] font-normal uppercase tracking-wider text-fg-muted sm:table-cell"
                >
                  {t.techStack.slot}
                </th>
                <th
                  scope="col"
                  className="w-[38%] px-4 py-3 text-left text-[11px] font-normal uppercase tracking-wider text-fg-muted sm:w-[180px]"
                >
                  {t.techStack.layer}
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-left text-[11px] font-normal uppercase tracking-wider text-fg-muted"
                >
                  {t.techStack.module}
                </th>
                <th
                  scope="col"
                  className="hidden w-[120px] px-4 py-3 text-left text-[11px] font-normal uppercase tracking-wider text-fg-muted sm:table-cell"
                >
                  {t.techStack.state}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={`${row.category}-${row.item}`} className="border-b border-line/70 last:border-0">
                  <td className="hidden px-4 py-3 text-fg-muted sm:table-cell">
                    {String(index + 1).padStart(2, '0')}
                  </td>
                  <th
                    scope="row"
                    className="px-4 py-3 text-left text-[11px] font-normal uppercase tracking-wider text-accent sm:w-[180px] sm:text-xs sm:normal-case sm:tracking-normal"
                  >
                    {row.firstInGroup ? (
                      row.category
                    ) : (
                      <>
                        <span className="sr-only">{row.category}</span>
                        <span aria-hidden="true" className="text-line">
                          ↳
                        </span>
                      </>
                    )}
                  </th>
                  <td className="px-4 py-3 text-fg">{row.item}</td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    <span className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-success">
                      <span className="h-1.5 w-1.5 bg-success" aria-hidden="true" />
                      {t.techStack.loaded}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-right font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          {t.techStack.footerTemplate
            .replace('{modules}', String(rows.length))
            .replace('{layers}', String(stack.length))}
        </p>
      </div>
    </section>
  );
}
