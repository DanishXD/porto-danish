'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { projects } from '@/lib/data';
import { ProjectCard } from './ProjectCard';
import { usePrefersReducedMotion } from '@/lib/hooks';

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 640px)', () => {
        const section = sectionRef.current;
        const track = trackRef.current;
        if (!section || !track) return;
        const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
        return () => ScrollTrigger.getAll().forEach((trigger) => trigger.trigger === section && trigger.kill());
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-title"
      className={`relative border-b border-line bg-bg py-16 sm:py-0 ${prefersReducedMotion ? '' : 'sm:h-screen sm:overflow-hidden'}`}
    >
      <div
        ref={trackRef}
        className={`flex gap-5 px-4 sm:px-6 lg:px-10 ${prefersReducedMotion ? 'flex-col py-8 sm:mx-auto sm:max-w-5xl' : 'flex-col sm:h-full sm:w-max sm:flex-row sm:items-center'}`}
      >
        <header className="flex w-full shrink-0 flex-col justify-between border-l border-line py-3 pl-5 sm:w-[360px] sm:py-8 sm:pl-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">$ git log -- projects/</p>
            <h2 id="projects-title" className="mt-5 font-mono text-3xl font-medium text-fg sm:text-4xl">Build process archive</h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-fg-muted">
              Five systems across hardware, backend infrastructure, and machine learning. Scroll vertically to inspect the process queue.
            </p>
          </div>
          <div className="mt-10 font-mono text-[10px] uppercase tracking-wider text-fg-muted sm:mt-0">
            <p>{projects.length} records / source: https://github.com/DanishXD</p>
            {!prefersReducedMotion && <p className="mt-2 hidden text-accent sm:block">vertical input → horizontal process</p>}
          </div>
        </header>
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        {!prefersReducedMotion && (
          <div className="hidden w-40 shrink-0 items-center justify-center font-mono text-xs text-fg-muted sm:flex">[ end of log ]</div>
        )}
      </div>
    </section>
  );
}
