import { getProfile } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';
import { ArrowUpRight } from 'lucide-react';

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const profile = getProfile(locale);
  const year = new Date().getFullYear();

  const contacts = [
    { label: t.footer.emailLabel, value: profile.email, href: `mailto:${profile.email}` },
    { label: t.footer.githubLabel, value: 'DanishXD', href: profile.socials.github },
    { label: t.footer.linkedinLabel, value: 'danishafid', href: profile.socials.linkedin },
  ];

  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="shell py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-paper">
              {t.footer.title}
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-7 text-paper/75">
              {t.footer.description}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-8 inline-flex items-center gap-2 border border-paper/30 px-5 py-3 font-mono text-[12px] uppercase tracking-[0.12em] text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              {profile.email}
              <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="border-t border-paper/15 lg:border-t-0">
            <dl>
              {contacts.map((contact) => (
                <div
                  key={contact.label}
                  className="grid grid-cols-[100px_minmax(0,1fr)] items-baseline gap-4 border-b border-paper/15 py-4"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/65">
                    {contact.label}
                  </dt>
                  <dd>
                    <a
                      href={contact.href}
                      target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={contact.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="break-all text-[15px] text-paper transition-colors hover:text-accent"
                    >
                      {contact.value}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="grid grid-cols-[100px_minmax(0,1fr)] items-baseline gap-4 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/65">
                  {t.footer.availabilityLabel}
                </dt>
                <dd className="text-[15px] text-paper">{profile.availability}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-paper/15 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {profile.name}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <span>{t.footer.builtWith}</span>
            <a href="#top" className="link text-paper/70">
              {t.footer.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
