import { getIndexProjects } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';
import { ArrowUpRight } from 'lucide-react';

export function ProjectIndex({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const projects = getIndexProjects(locale);

  return (
    <section
      id="index"
      aria-labelledby="index-title"
      className="border-b border-line bg-paper-2"
    >
      <div className="shell py-16 lg:py-20">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="index-title"
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
            >
              {t.index.title}
            </h2>
            <p className="mt-2 text-[14px] text-muted">{t.index.intro}</p>
          </div>
          <p className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            {String(projects.length).padStart(2, '0')}
          </p>
        </header>

        <ul className="mt-8 border-t border-line-strong">
          {projects.map((project) => (
            <li
              key={project.slug}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 border-b border-line py-4 sm:grid-cols-[64px_minmax(0,1fr)_minmax(0,1fr)_auto] sm:gap-x-8"
            >
              <span className="tnum font-mono text-[11px] text-faint">{project.year}</span>
              <h3 className="font-display text-lg font-medium tracking-[-0.01em] text-ink">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    {project.title}
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="text-faint transition-colors group-hover:text-accent"
                    />
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="col-span-2 text-[13px] leading-5 text-muted sm:col-span-1 sm:text-[13px]">
                {project.tagline}
              </p>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                {project.category}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
