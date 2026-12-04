import type { Locale } from '@/lib/i18n/types';
import { About } from './About';
import { Hero } from './Hero';
import { ProjectIndex } from './ProjectIndex';
import { Results } from './Results';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { Stack } from './Stack';
import { Work } from './Work';

export function PortfolioSections({ locale }: { locale: Locale }) {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero locale={locale} />
        <Work locale={locale} />
        <ProjectIndex locale={locale} />
        <Results locale={locale} />
        <Stack locale={locale} />
        <About locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
