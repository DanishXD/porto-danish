import { getFeaturedProjects } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';
import { ArrowUpRight } from 'lucide-react';

export function Work({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const projects = getFeaturedProjects(locale);

  return (
    <section id="work" aria-labelledby="work-title" className="border-b border-line bg-paper">
      <div className="shell py-20 lg:py-28">
        <header className="max-w-3xl">
          <h2
            id="work-title"
            className="font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink"
          >
            {t.work.title}
          </h2>
          <p className="mt-5 max-w-prose text-[15px] leading-7 text-muted">{t.work.intro}</p>
        </header>

        <ol className="mt-14 border-t border-line-strong">
          {projects.map((project, index) => (
            <li key={project.slug} className="border-b border-line">
              <article className="grid gap-6 py-10 lg:grid-cols-[88px_minmax(0,1fr)_240px] lg:gap-10 lg:py-14">
                <div className="flex items-baseline gap-4 lg:flex-col lg:items-start lg:gap-2">
                  <span className="tnum font-mono text-[13px] text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint lg:mt-1">
                    {project.year}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[15px] font-medium leading-6 text-ink">
                    {project.tagline}
                  </p>
                  <p className="mt-4 max-w-prose text-[15px] leading-7 text-muted">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:text-accent"
                    >
                      {t.work.viewRepo}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  {project.metric && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                        {t.work.metricLabel}
                      </p>
                      <p className="tnum mt-2 font-display text-[2.6rem] font-semibold leading-none tracking-[-0.03em] text-ink">
                        {project.metric.value}
                      </p>
                      <p className="mt-2 text-[13px] leading-5 text-muted">
                        {project.metric.label}
                      </p>
                    </div>
                  )}
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                    {t.work.shipped}
                  </p>
                  <p className="mt-1 text-[13px] leading-5 text-muted">{project.status}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
