'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { useI18n } from '@/lib/i18n';

const SESSION_KEY = 'boot-sequence-played';
// Keep the signature sequence, but cap it below the 2.5s LCP budget: four
// lines at 160ms + a 250ms hold + a 300ms fade ≈ 1.2s on a cold session.
const LINE_DELAY_MS = 160;
const HOLD_MS = 250;

/**
 * A signature, skippable terminal boot animation shown once per session
 * before the hero. Never gates real content — `onComplete` fires whether
 * the sequence finished, was skipped, or was never shown at all (repeat
 * visits within a session, and reduced-motion users, skip straight past).
 */
export function BootSequence({ onComplete }: { onComplete: () => void }) {
  const { t, content } = useI18n();
  const [active, setActive] = useState(false);
  const [lineCount, setLineCount] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const finished = useRef(false);
  const lines = t.boot.lines.map((line) => line.replace('{count}', String(content.projects.length)));
  const lineTotal = lines.length;

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // sessionStorage can throw in locked-down/private browsing contexts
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!active) return;

    if (lineCount >= lineTotal) {
      const timeout = setTimeout(finish, HOLD_MS);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => setLineCount((n) => n + 1), LINE_DELAY_MS);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, lineCount, lineTotal]);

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
          aria-label={t.boot.ariaLabel}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col justify-center bg-bg px-6"
        >
          <div className="pane mx-auto w-full max-w-2xl">
            <div className="pane-bar"><span>{t.boot.barLeft}</span><span className="text-accent-2">{t.boot.barRight}</span></div>
            <div className="p-5 font-mono text-sm text-fg-muted md:p-8 md:text-base">
            {lines.slice(0, lineCount).map((line, i) => (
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
            {t.boot.skip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
