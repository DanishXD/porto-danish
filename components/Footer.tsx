import { profile } from '@/lib/data';

const isPlaceholder = (value: string) => value.includes('example.com') || value.includes('your-handle');

export function Footer() {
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
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">$ ./contact.sh --print</p>
          <h2 className="mt-5 font-mono text-3xl font-medium text-fg">Open a channel.</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-fg-muted">For conversations about embedded systems, backend work, or data science projects.</p>
        </div>
        <div className="pane font-mono text-xs">
          <div className="pane-bar"><span>stdout</span><span>contact.sh</span></div>
          <div className="divide-y divide-line">
            {contacts.map((contact) => (
              <div key={contact.key} className="grid gap-2 px-4 py-4 sm:grid-cols-[100px_1fr_auto] sm:items-center">
                <span className="text-fg-muted">{contact.key}</span>
                {isPlaceholder(contact.value) ? (
                  <span className="break-all text-fg">{contact.value}</span>
                ) : (
                  <a href={contact.href} target={contact.href.startsWith('mailto:') ? undefined : '_blank'} rel={contact.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'} className="break-all text-accent hover:text-fg">{contact.value}</a>
                )}
                <span className={isPlaceholder(contact.value) ? 'text-accent-2' : 'text-success'}>{isPlaceholder(contact.value) ? '[PLACEHOLDER]' : '[READY]'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1300px] flex-col gap-2 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-wider text-fg-muted sm:flex-row sm:justify-between">
        <p>process exited with code 0 / {profile.status}</p>
        <p>© {year} {profile.name}</p>
      </div>
    </footer>
  );
}
