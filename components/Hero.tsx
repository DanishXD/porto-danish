'use client';

import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { useI18n } from '@/lib/i18n';
import { Terminal } from './Terminal';

export function Hero({ ready }: { ready: boolean }) {
  const { t, content } = useI18n();
  const { profile, projects, stack } = content;
  const prefersReducedMotion = usePrefersReducedMotion();
  const show = ready || prefersReducedMotion;

  return (
    <section aria-labelledby="hero-title" className="workstation-grid min-h-[100svh] border-b border-line px-4 pb-12 pt-20 sm:px-6 lg:px-10 lg:pb-16">
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
        animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
        className="mx-auto grid max-w-[1500px] gap-3 lg:grid-cols-[280px_minmax(0,1fr)]"
      >
        <aside className="pane flex flex-col" aria-label={t.hero.asideLabel}>
          <div className="pane-bar"><span>explorer</span><span>01</span></div>
          <div className="border-b border-line p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{t.hero.operator}</p>
            <h1 id="hero-title" className="mt-3 font-mono text-2xl font-medium leading-tight text-fg">{profile.name}</h1>
            <p className="mt-3 text-sm leading-6 text-fg-muted">{profile.role}</p>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 border-b border-line p-5 font-mono text-[11px]">
            <dt className="text-fg-muted">{t.hero.focusLabel}</dt><dd className="text-accent">{t.hero.focusValue}</dd>
            <dt className="text-fg-muted">{t.hero.statusLabel}</dt><dd className="text-success">{t.hero.statusValue}</dd>
            <dt className="text-fg-muted">{t.hero.buildsLabel}</dt><dd className="text-fg">{String(projects.length).padStart(2, '0')} {t.hero.buildsSuffix}</dd>
            <dt className="text-fg-muted">{t.hero.stackLabel}</dt><dd className="text-fg">{String(stack.length).padStart(2, '0')} {t.hero.stackSuffix}</dd>
          </dl>
          <div className="flex-1 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-muted">{t.hero.missionLog}</p>
            <p className="mt-3 text-sm leading-6 text-fg">{profile.tagline}</p>
            <p className="mt-5 border-l-2 border-accent-2 pl-3 font-mono text-[11px] leading-5 text-fg-muted">
              {t.hero.statusPrefix} {profile.status}
            </p>
          </div>
        </aside>
        <Terminal />
      </motion.div>
      <div className="mx-auto mt-3 flex max-w-[1500px] flex-wrap justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>{t.hero.workspace}</span>
        <a href="#projects" className="text-accent hover:text-fg">{t.hero.openProjects}</a>
      </div>
    </section>
  );
}
