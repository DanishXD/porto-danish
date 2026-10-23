import type { Metadata } from 'next';
import { getProfile } from './data';
import { getDictionary } from './i18n/dictionaries';
import type { Locale } from './i18n/types';

function normalizeSiteUrl(value: string): string {
  const withProtocol = /^https?:\/\//.test(value) ? value : `https://${value}`;
  return withProtocol.replace(/\/+$/, '');
}

const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL ??
  'http://localhost:3000';

export const siteUrl = normalizeSiteUrl(configuredUrl);

export const localePath = (locale: Locale): string => (locale === 'id' ? '/id' : '/');

export function getMetadata(locale: Locale): Metadata {
  const profile = getProfile(locale);
  const t = getDictionary(locale);
  const path = localePath(locale);
  const title = `${profile.name} — ${profile.role}`;
  const description = profile.tagline;
  const keywords = t.meta.keywords;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: `${profile.name} — Portfolio`,
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    publisher: profile.name,
    category: 'technology',
    keywords,
    alternates: {
      canonical: path,
      languages: {
        en: '/',
        id: '/id',
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'profile',
      url: path,
      siteName: `${profile.name} — Portfolio`,
      title,
      description,
      locale: locale === 'id' ? 'id_ID' : 'en_US',
      alternateLocale: locale === 'id' ? ['en_US'] : ['id_ID'],
      images: [
        {
          url: '/og.png',
          width: 1200,
          height: 630,
          alt: `${profile.name} — ${profile.role}`,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: '/og.png', alt: `${profile.name} — ${profile.role}` }],
    },
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/manifest.webmanifest',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}
