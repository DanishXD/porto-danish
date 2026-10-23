import { getAbout, getProfile, stack } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';

export function About({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const content = {
    about: getAbout(locale),
    profile: getProfile(locale),
    stack,
  };

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-b border-line bg-bg px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="pane mx-auto max-w-[1100px]">
        <div className="pane-bar">
          <span className="hidden sm:inline">DANISH(1)</span>
          <span>about.txt</span>
          <span className="hidden sm:inline">DANISH(1)</span>
        </div>
        <div className="grid lg:grid-cols-[64px_1fr]">
          <aside
            aria-hidden="true"
            className="hidden border-r border-line py-10 text-center font-mono text-[11px] leading-8 text-line lg:block"
          >
            {Array.from({ length: 18 }, (_, index) => (
              <div key={index}>{String(index + 1).padStart(2, '0')}</div>
            ))}
          </aside>
          <article className="min-w-0 space-y-10 p-6 sm:p-10 lg:p-12">
            <section>
              <h2
                id="about-title"
                className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent"
              >
                {t.about.title}
              </h2>
              <div className="mt-5 border-t border-line pt-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {t.about.nameLabel}
                </h3>
                <p className="mt-4 font-mono text-lg text-fg">{t.about.nameLine}</p>
              </div>
            </section>
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {t.about.synopsisLabel}
              </h3>
              <div className="mt-4 overflow-x-auto border-l-2 border-accent-2 pl-4">
                <p className="font-mono text-sm text-fg-muted">
                  danish [--ai] [--ml] [--cybersecurity] [--data science &amp; analysis]
                </p>
              </div>
            </section>
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {t.about.descriptionLabel}
              </h3>
              <div className="mt-4 max-w-[70ch] space-y-5 text-base leading-8 text-fg-muted">
                {content.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {t.about.capabilitiesLabel}
              </h3>
              <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {content.stack.map((group) => (
                  <div key={group.category} className="border-t border-line pt-3">
                    <dt className="font-mono text-xs text-fg">
                      --{group.category.toLowerCase().replaceAll(' ', '-').replace('/', '')}
                    </dt>
                    <dd className="mt-2 text-sm leading-6 text-fg-muted">{group.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {t.about.environmentLabel}
              </h3>
              <p className="mt-4 font-mono text-sm text-fg-muted">
                {content.profile.role} {t.about.environmentSuffix}
              </p>
            </section>
          </article>
        </div>
        <div className="pane-bar border-b-0 border-t">
          <span>{t.about.footerPage}</span>
          <span>{t.about.footerLines}</span>
        </div>
      </div>
    </section>
  );
}
