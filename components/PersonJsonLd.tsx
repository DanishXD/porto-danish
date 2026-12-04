import { getAchievements, getProfile, getProjects, stack } from '@/lib/data';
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
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'South Tangerang',
      addressCountry: 'ID',
    },
    sameAs: [profile.socials.github, profile.socials.linkedin],
    knowsAbout: stack.flatMap((group) => group.items),
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'IPB University',
    },
    award: getAchievements(locale)
      .filter((item) => item.kind === 'win' || item.kind === 'rank')
      .map((item) => `${item.title}, ${item.event}`),
    subjectOf: getProjects(locale)
      .filter((project) => project.link)
      .map((project) => ({
        '@type': 'CreativeWork',
        name: project.title,
        description: project.tagline,
        url: project.link,
      })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
