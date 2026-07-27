'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// This module is imported by both client components. Next.js still evaluates
// client component modules once on the server for the initial render, and
// GSAP touches `window`/`document` as soon as its plugins register — so we
// guard registration to the browser to avoid an SSR crash. Every component
// that animates should import gsap/ScrollTrigger/useGSAP from HERE, not
// directly from 'gsap', so registration always happens exactly once.
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };
