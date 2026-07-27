'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/hooks';

const LINES = [
  '> booting profile: danish_hafid_wibisono',
  '> loading modules: embedded_systems, backend, data_science ... OK',
  '> mounting projects/ (5 found)',
  '> uplink established',
];

const SESSION_KEY = 'boot-sequence-played';
const LINE_DELAY_MS = 380;
const HOLD_MS = 500;

/**
 * A signature, skippable terminal boot animation shown once per session
 * before the hero. Never gates real content — `onComplete` fires whether
 * the sequence finished, was skipped, or was never shown at all (repeat
 * visits within a session, and reduced-motion users, skip straight past).
 */
export function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [active, setActive] = useState(false);
  const [lineCount, setLineCount] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // sessionStorage can throw in locked-down/private browsing contexts —
      // the boot sequence just replays next time, which is harmless.
    }
    setActive(false);
    onComplete();
  };

  useEffect(() => {
    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      alreadyPlayed = false;
    }

    if (alreadyPlayed || prefersReducedMotion) {
      finish();
      return;
    }

    setActive(true);
    // Re-check after the media query hook resolves so reduced-motion never
    // leaves a user waiting behind terminal timers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!active) return;

    if (lineCount >= LINES.length) {
      const timeout = setTimeout(finish, HOLD_MS);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => setLineCount((n) => n + 1), LINE_DELAY_MS);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, lineCount]);

  useEffect(() => {
    if (!active) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') finish();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex flex-col justify-center bg-bg px-6"
        >
          <div className="pane mx-auto w-full max-w-2xl">
            <div className="pane-bar"><span>bios / boot.log</span><span className="text-accent-2">cold start</span></div>
            <div className="p-5 font-mono text-sm text-fg-muted md:p-8 md:text-base">
            {LINES.slice(0, lineCount).map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 0.85, y: 0 }}
                transition={{ duration: 0.25 }}
                className="py-0.5"
              >
                {line}
              </motion.p>
            ))}
              <span className="animate-blink text-accent">_</span>
            </div>
          </div>

          <button
            onClick={finish}
            className="absolute bottom-8 right-6 border border-line bg-bg-elevated px-3 py-2 font-mono text-xs uppercase tracking-widest text-fg-muted hover:border-accent hover:text-fg md:right-10"
          >
            Skip [esc]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
