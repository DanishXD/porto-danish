import type { Locale } from '@/lib/i18n/types';
import { About } from './About';
import { Achievements } from './Achievements';
import { Footer } from './Footer';
import { HomeIntro } from './HomeIntro';
import { Nav } from './Nav';
import { Projects } from './Projects';
import { TechStack } from './TechStack';

export function PortfolioSections({ locale }: { locale: Locale }) {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <HomeIntro />
        <Projects />
        <Achievements locale={locale} />
        <TechStack locale={locale} />
        <About locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
