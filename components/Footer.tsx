import { getProfile } from '@/lib/data';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/types';

const isPlaceholder = (value: string) => value.includes('example.com') || value.includes('your-handle');

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const profile = getProfile(locale);
  const year = new Date().getFullYear();
  const contacts = [
    { key: 'EMAIL', value: profile.email, href: `mailto:${profile.email}` },
    { key: 'GITHUB', value: profile.socials.github, href: profile.socials.github },
    { key: 'LINKEDIN', value: profile.socials.linkedin, href: profile.socials.linkedin },
  ];

  return (
    <footer id="contact" className="bg-bg-elevated px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-[1300px] gap-10 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{t.footer.kicker}</p>
          <h2 className="mt-5 font-mono text-3xl font-medium text-fg">{t.footer.title}</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-fg-muted">{t.footer.description}</p>
        </div>
        <div className="pane font-mono text-xs">
          <div className="pane-bar">
            <span>stdout</span>
            <span>contact.sh</span>
          </div>
          <div className="divide-y divide-line">
            {contacts.map((contact) => (
              <div
                key={contact.key}
                className="grid gap-2 px-4 py-4 sm:grid-cols-[100px_1fr_auto] sm:items-center"
              >
                <span className="text-fg-muted">{contact.key}</span>
                {isPlaceholder(contact.value) ? (
                  <span className="break-all text-fg">{contact.value}</span>
                ) : (
                  <a
                    href={contact.href}
                    target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={contact.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="break-all text-accent hover:text-fg"
                  >
                    {contact.value}
                  </a>
                )}
                <span className={isPlaceholder(contact.value) ? 'text-accent-2' : 'text-success'}>
                  {isPlaceholder(contact.value) ? t.footer.placeholder : t.footer.ready}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1300px] flex-col gap-2 border-t border-line pt-5 font-mono text-[11px] uppercase tracking-wider text-fg-muted sm:flex-row sm:justify-between">
        <p>
          {t.footer.exit} / {profile.status}
        </p>
        <p>
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
