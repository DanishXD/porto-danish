'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { useI18n } from '@/lib/i18n';

const TRIGGER = 'barca';

/**
 * The site's one easter egg (per the brief: pick a single hidden
 * interaction rather than a visible Barça-themed section). Type "barca"
 * anywhere on the site and a small terminal-style toast confirms it.
 *
 * Colors here are intentionally the ONLY place blaugrana (#004D98 / #A50044)
 * appears in the whole codebase — kept local to this component so it never
 * leaks into the main terminal-green/cyan palette.
 */
export function EasterEgg() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const buffer = useRef('');
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      // Don't hijack typing inside a real input/textarea (e.g. a future
      // contact form) — only listen while the page itself has focus.
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;

      buffer.current = (buffer.current + event.key.toLowerCase()).slice(-TRIGGER.length);
      if (buffer.current === TRIGGER) {
        setVisible(true);
        buffer.current = '';
      }
    }

    window.addEventListener('keydown', handleKeydown);
    const handleCommand = () => setVisible(true);
    window.addEventListener('portfolio:barca', handleCommand);
    return () => {
      window.removeEventListener('keydown', handleKeydown);
      window.removeEventListener('portfolio:barca', handleCommand);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timeout = setTimeout(() => setVisible(false), 3400);
    return () => clearTimeout(timeout);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
          className="fixed bottom-6 left-1/2 z-[60] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 border px-4 py-2 font-mono text-xs"
          style={{
            borderColor: 'rgb(165 0 68 / 0.5)',
            backgroundColor: 'rgb(17 19 21 / 0.96)',
            color: 'rgb(226 221 207)',
          }}
        >
          <span style={{ color: 'rgb(0 217 255)' }}>$</span>
          <span>loyalty --check</span>
          <span style={{ color: 'rgb(165 0 68)' }}>→</span>
          <span style={{ color: 'rgb(0 77 152)' }}>FC Barcelona</span>
          <span>{t.easterEgg.confirmed}</span>
          <span style={{ color: 'rgb(57 255 20)' }}>✓</span>
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              className="ml-1 inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'rgb(165 0 68)' }}
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
