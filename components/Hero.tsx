import { getAchievements, getProfile, getProjects } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const profile = getProfile(locale);
  const projects = getProjects(locale);
  const achievements = getAchievements(locale);

  const facts = [
    { label: t.hero.based, value: profile.location },
    { label: t.hero.currently, value: profile.status },
  ];

  const stats = [
    { value: String(projects.length).padStart(2, '0'), label: locale === 'id' ? 'proyek' : 'projects' },
    {
      value: String(achievements.length).padStart(2, '0'),
      label: locale === 'id' ? 'hasil terdokumentasi' : 'documented results',
    },
    { value: '0.211', label: locale === 'id' ? 'RPS terbaik' : 'best RPS' },
    { value: '3,800', label: locale === 'id' ? 'laga dimodelkan' : 'matches modelled' },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-line"
    >
      <div className="shell relative pb-14 pt-14 sm:pt-20 lg:pb-20 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="rise rise-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-accent" />
              {profile.availability}
            </p>

            <h1
              id="hero-title"
              className="rise rise-2 mt-6 font-display text-[clamp(2.9rem,8.5vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink"
            >
              Danish Hafid
              <br />
              <span className="text-muted">Wibisono</span>
            </h1>

            <div className="rise rise-3 mt-8 max-w-prose">
              <p className="text-lg leading-7 text-ink sm:text-xl sm:leading-8">
                {profile.tagline}
              </p>
              <p className="mt-4 text-[15px] leading-7 text-muted">{profile.intro}</p>
            </div>

            <div className="rise rise-4 mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 border border-ink bg-ink px-5 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-accent hover:bg-accent"
              >
                {t.hero.primaryCta}
                <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">
                  &darr;
                </span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="link font-mono text-[12px] uppercase tracking-[0.12em] text-ink"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>

          <aside
            aria-label={t.hero.availability}
            className="rise rise-3 self-start border-t border-line-strong lg:mt-2"
          >
            <div className="border-b border-line py-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                {t.about.role}
              </p>
              <p className="mt-1.5 text-[15px] leading-6 text-ink">{profile.role}</p>
            </div>
            {facts.map((fact) => (
              <div key={fact.label} className="border-b border-line py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                  {fact.label}
                </p>
                <p className="mt-1.5 text-[15px] leading-6 text-ink">{fact.value}</p>
              </div>
            ))}
            <div className="border-b border-line py-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                {t.hero.links}
              </p>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link font-mono text-[12px] text-ink"
                >
                  GitHub
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link font-mono text-[12px] text-ink"
                >
                  LinkedIn
                </a>
                <a href={`mailto:${profile.email}`} className="link font-mono text-[12px] text-ink">
                  Email
                </a>
              </div>
            </div>
          </aside>
        </div>

        <dl className="mt-14 grid grid-cols-2 border-t border-line-strong sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-5 sm:py-6 ${
                index % 2 === 1 ? 'border-l border-line pl-5' : ''
              } ${index >= 2 ? 'border-t border-line sm:border-t-0' : ''} ${
                index === 2 ? 'sm:border-l' : ''
              } ${index === 3 ? 'sm:border-l' : ''}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                <span className="tnum font-display text-3xl font-semibold leading-none tracking-tight text-ink">
                  {stat.value}
                </span>
                <span className="font-mono text-[11px] uppercase leading-tight tracking-[0.16em] text-faint">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
