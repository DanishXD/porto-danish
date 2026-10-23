'use client';

import { useState } from 'react';
import { BootSequence } from './BootSequence';
import { Hero } from './Hero';

/**
 * The only piece of the page that needs shared client state: the boot overlay
 * hands off to the hero when it finishes (or is skipped). Everything below
 * this component is server-rendered.
 */
export function HomeIntro() {
  const [heroReady, setHeroReady] = useState(false);

  return (
    <>
      <BootSequence onComplete={() => setHeroReady(true)} />
      <Hero ready={heroReady} />
    </>
  );
}
