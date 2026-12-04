import { getAbout, getProfile } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';

export function About({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const profile = getProfile(locale);
  const about = getAbout(locale);

  return (
    <section id="about" aria-labelledby="about-title" className="border-b border-line bg-paper">
      <div className="shell py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2
              id="about-title"
              className="font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-none tracking-[-0.03em] text-ink"
            >
              {t.about.title}
            </h2>
            <dl className="mt-8 space-y-4">
              {[
                { label: t.about.name, value: profile.name },
                { label: t.about.role, value: profile.role },
                { label: t.about.based, value: profile.location },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[14px] leading-6 text-ink">{item.value}</dd>
                </div>
              ))}
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                  {t.about.email}
                </dt>
                <dd className="mt-1">
                  <a href={`mailto:${profile.email}`} className="link text-[14px] text-ink">
                    {profile.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0">
            <div className="max-w-prose space-y-6 text-[16px] leading-8 text-ink">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'text-[17px] leading-8' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="mt-10 max-w-2xl border-l-2 border-accent pl-6">
              <p className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                {about.pullquote}
              </p>
            </blockquote>

            <div className="mt-10 max-w-prose border-t border-line pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                {t.about.focus}
              </p>
              <p className="mt-2 text-[14px] leading-6 text-muted">{t.about.focusValue}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
