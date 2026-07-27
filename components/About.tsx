import { about, profile, stack } from '@/lib/data';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-b border-line bg-bg px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="pane mx-auto max-w-[1100px]">
        <div className="pane-bar">
          <span className="hidden sm:inline">DANISH(1)</span>
          <span>about.txt</span>
          <span className="hidden sm:inline">DANISH(1)</span>
        </div>
        <div className="grid lg:grid-cols-[64px_1fr]">
          <aside aria-hidden="true" className="hidden border-r border-line py-10 text-center font-mono text-[10px] leading-8 text-line lg:block">
            {Array.from({ length: 18 }, (_, index) => <div key={index}>{String(index + 1).padStart(2, '0')}</div>)}
          </aside>
          <article className="min-w-0 space-y-10 p-6 sm:p-10 lg:p-12">
            <section>
              <h2 id="about-title" className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">Name</h2>
              <p className="mt-4 font-mono text-lg text-fg">danish - student engineer working across physical and software systems</p>
            </section>
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">Synopsis</h3>
              <div className="mt-4 overflow-x-auto border-l-2 border-accent-2 pl-4">
                <p className="font-mono text-sm text-fg-muted">danish [--ai] [--ml] [--cybersecurity] [--data science & analysis]</p>
              </div>
            </section>
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">Description</h3>
              <div className="mt-4 space-y-5 text-base leading-8 text-fg-muted">
                {about.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
            </section>
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">Capabilities</h3>
              <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {stack.map((group) => (
                  <div key={group.category} className="border-t border-line pt-3">
                    <dt className="font-mono text-xs text-fg">--{group.category.toLowerCase().replaceAll(' ', '-').replace('/', '')}</dt>
                    <dd className="mt-2 text-sm leading-6 text-fg-muted">{group.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">Environment</h3>
              <p className="mt-4 font-mono text-sm text-fg-muted">{profile.role} / hardware → services → data → interface</p>
            </section>
          </article>
        </div>
        <div className="pane-bar border-b-0 border-t"><span>danish 0.1</span><span>line 1-18/18 (END)</span></div>
      </div>
    </section>
  );
}
