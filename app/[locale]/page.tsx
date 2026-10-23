import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortfolioSections } from '@/components/PortfolioSections';
import { isLocale, LOCALES } from '@/lib/i18n/types';
import { getMetadata } from '@/lib/site';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return { title: '404 — Page not found', robots: { index: false, follow: false } };
  }
  return getMetadata(locale);
}

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <PortfolioSections locale={locale} />;
}
