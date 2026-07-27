import { stack } from '@/lib/data';

export function TechStack() {
  let moduleIndex = 0;

  return (
    <section id="stack" aria-labelledby="stack-title" className="border-b border-line bg-bg-elevated/70 px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1300px]">
        <header className="grid gap-5 border-b border-line pb-7 md:grid-cols-[240px_1fr]">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">/etc/danish/stack.lock</p>
          <div>
            <h2 id="stack-title" className="font-mono text-3xl font-medium text-fg sm:text-4xl">Loaded modules</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-fg-muted">A capability manifest grouped by where each tool operates in the system, from device firmware to deployed services.</p>
          </div>
        </header>

        <div className="mt-8 border border-line font-mono text-xs">
          <div className="hidden grid-cols-[56px_180px_1fr_120px] border-b border-line bg-bg px-4 py-3 text-[10px] uppercase tracking-wider text-fg-muted sm:grid">
            <span>slot</span><span>layer</span><span>module</span><span>state</span>
          </div>
          {stack.flatMap((group) => group.items.map((item, itemIndex) => {
            moduleIndex += 1;
            return (
              <div key={`${group.category}-${item}`} className="grid gap-2 border-b border-line/70 px-4 py-4 last:border-0 sm:grid-cols-[56px_180px_1fr_120px] sm:items-center sm:gap-0 sm:py-3">
                <span className="hidden text-fg-muted sm:block">{String(moduleIndex).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-wider text-accent sm:text-xs sm:normal-case sm:tracking-normal">{itemIndex === 0 ? group.category : <span className="text-line">↳</span>}</span>
                <span className="text-fg">{item}</span>
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-success"><span className="h-1.5 w-1.5 bg-success" /> loaded</span>
              </div>
            );
          }))}
        </div>
        <p className="mt-3 text-right font-mono text-[10px] uppercase tracking-wider text-fg-muted">{moduleIndex} modules / {stack.length} system layers / source: lib/data.ts</p>
      </div>
    </section>
  );
}
