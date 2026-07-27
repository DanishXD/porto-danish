'use client';

import { useState } from 'react';
import { BootSequence } from '@/components/BootSequence';
import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { TechStack } from '@/components/TechStack';
import { About } from '@/components/About';
import { Footer } from '@/components/Footer';

// This page is a client component (rather than the Next.js default server
// component) because almost every section below is scroll- or load-driven
// animation, and the boot → hero handoff needs a bit of shared state. The
// per-section metadata / SEO concerns still live in the server-rendered
// app/layout.tsx, so nothing is lost by that.
export default function Home() {
  const [heroReady, setHeroReady] = useState(false);

  return (
    <>
      <BootSequence onComplete={() => setHeroReady(true)} />
      <Nav />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero ready={heroReady} />
        <Projects />
        <TechStack />
        <About />
      </main>
      <Footer />
    </>
  );
}
