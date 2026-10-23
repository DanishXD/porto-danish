'use client';

import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import { ProjectVisual } from './ProjectVisual';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useI18n();

  return (
    <article className="pane terminal-scrollbar flex w-full shrink-0 flex-col md:max-h-[calc(100vh-5rem)] md:w-[520px] md:overflow-y-auto lg:w-[600px]">
      <div className="pane-bar">
        <span className="min-w-0 truncate" title={`${t.projectCard.job} ${String(index + 1).padStart(2, '0')} / projects/${project.slug}.md`}>
          {t.projectCard.job} {String(index + 1).padStart(2, '0')} / projects/{project.slug}.md
        </span>
        <span className="shrink-0 text-success">{t.projectCard.indexed}</span>
      </div>
      <div className="grid flex-1 md:grid-cols-[1fr_180px]">
        <div className="flex flex-col p-5 sm:p-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-2">{t.projectCard.buildRecord} {String(index + 1).padStart(2, '0')}</p>
          <h3 className="mt-4 font-mono text-2xl font-medium leading-tight text-fg">{project.title}</h3>
          <p className="mt-3 text-sm font-medium leading-6 text-accent">{project.tagline}</p>
          <p className="mt-5 text-sm leading-6 text-fg-muted">{project.description}</p>
          <div className="mt-6 border-y border-line py-4 font-mono text-[11px]">
            <p className="mb-2 text-fg-muted">{t.projectCard.dependencies} [{project.tags.length}]</p>
            <ul className="grid gap-x-4 gap-y-1 sm:grid-cols-2" aria-label={t.projectCard.technologies}>
              {project.tags.map((tag, tagIndex) => (
                <li key={tag} className="flex gap-2 text-fg"><span className="text-line">{String(tagIndex + 1).padStart(2, '0')}</span>{tag}</li>
              ))}
            </ul>
          </div>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pt-5 font-mono text-[11px]">
            <p className="min-w-0 break-words"><span className="text-fg-muted">{t.projectCard.state}</span><br /><span className="text-success">{project.status}</span></p>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="ml-auto flex items-center gap-1 text-accent hover:text-fg">
                {t.projectCard.openRemote} <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="border-t border-line p-5 md:border-l md:border-t-0">
          <ProjectVisual variant={project.visual} />
          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 font-mono text-[11px]">
            <dt className="text-fg-muted">{t.projectCard.type}</dt><dd className="text-fg">{t.projectCard.typeValue}</dd>
            <dt className="text-fg-muted">{t.projectCard.key}</dt><dd className="truncate text-fg">{project.slug}</dd>
            <dt className="text-fg-muted">{t.projectCard.data}</dt><dd className="text-success">{t.projectCard.dataValue}</dd>
          </dl>
        </div>
      </div>
    </article>
  );
}
