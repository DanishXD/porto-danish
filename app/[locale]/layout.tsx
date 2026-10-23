import type { Viewport } from 'next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { EasterEgg } from '@/components/EasterEgg';
import { PersonJsonLd } from '@/components/PersonJsonLd';
import { SkipLink } from '@/components/SkipLink';
import { fontClassName } from '@/lib/fonts';
import { LanguageProvider } from '@/lib/i18n';
import { DEFAULT_LOCALE, isLocale, LOCALES, type Locale } from '@/lib/i18n/types';
import '../globals.css';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#111315',
  colorScheme: 'dark',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  return (
    <html lang={locale} className={fontClassName}>
      <body className="relative">
        <LanguageProvider initialLocale={locale}>
          <SkipLink />
          <EasterEgg />
          {children}
          <PersonJsonLd locale={locale} />
          {process.env.VERCEL ? <SpeedInsights /> : null}
        </LanguageProvider>
      </body>
    </html>
  );
}
