import { getAchievements, getProfile, stack } from '@/lib/data';
import { localePath, siteUrl } from '@/lib/site';
import type { Locale } from '@/lib/i18n/types';

export function PersonJsonLd({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const path = localePath(locale);
  const url = `${siteUrl}${path === '/' ? '' : path}`;

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url,
    image: `${siteUrl}/og.png`,
    jobTitle: profile.role,
    description: profile.tagline,
    email: `mailto:${profile.email}`,
    sameAs: [profile.socials.github, profile.socials.linkedin],
    knowsAbout: stack.flatMap((group) => group.items),
    award: getAchievements(locale)
      .filter((achievement) => achievement.kind === 'win' || achievement.kind === 'rank')
      .map((achievement) => `${achievement.title} — ${achievement.event}`),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
