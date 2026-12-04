import type { MetadataRoute } from 'next';
import { getProfile } from '@/lib/data';

export default function manifest(): MetadataRoute.Manifest {
  const profile = getProfile('en');

  return {
    id: '/',
    name: `${profile.name} — Portfolio`,
    short_name: 'Danish H. W.',
    description: profile.tagline,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#111315',
    theme_color: '#111315',
    lang: 'en',
    dir: 'ltr',
    categories: ['portfolio', 'technology'],
    icons: [
      {
        src: '/favicon.ico',
        sizes: '32x32',
        type: 'image/x-icon',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
