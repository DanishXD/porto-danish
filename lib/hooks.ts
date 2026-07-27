'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks the user's OS-level `prefers-reduced-motion` setting.
 *
 * Every scroll-driven / kinetic animation in this project (GSAP timelines,
 * ScrollTrigger pins, the boot sequence, the cursor trail) checks this and
 * either skips itself or jumps straight to its end state. Purely-CSS effects
 * (scanlines, glitch-on-hover) are instead gated in globals.css directly via
 * the `@media (prefers-reduced-motion: reduce)` query — no JS needed there.
 */
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(query.matches);

    const handleChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
}

/**
 * True once the page has been scrolled past `threshold` px. Used by the nav
 * to switch from "transparent over the hero" to "solid + blurred" chrome.
 */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrolled;
}
