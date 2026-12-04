'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { LanguageToggle } from './LanguageToggle';

const LINKS = [
  { href: '#work', key: 'work' as const },
  { href: '#results', key: 'results' as const },
  { href: '#stack', key: 'stack' as const },
  { href: '#about', key: 'about' as const },
];

export function SiteHeader() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const focusables = () =>
      Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
        (element) => element.getClientRects().length > 0,
      );
    focusables()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled ? 'border-line bg-paper' : 'border-transparent bg-paper/80 backdrop-blur-md'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="group flex items-baseline gap-3">
          <span className="font-display text-base font-semibold tracking-tight text-ink">
            Danish Hafid
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-faint sm:block">
            Portfolio
          </span>
        </a>

        <nav aria-label={t.nav.primary} className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-muted transition-colors hover:text-ink"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageToggle />
          <a
            href="#contact"
            className="border border-ink bg-ink px-4 py-2 text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-accent hover:bg-accent"
          >
            {t.nav.contact}
          </a>
        </div>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? t.nav.close : t.nav.open}
          className="flex h-11 w-11 items-center justify-center border border-line text-ink md:hidden"
        >
          <span aria-hidden="true" className="relative block h-3 w-4">
            <span
              className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform ${
                open ? 'translate-y-[6px] rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-[6px] h-px w-4 bg-current transition-opacity ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-[12px] h-px w-4 bg-current transition-transform ${
                open ? '-translate-y-[6px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div
          ref={panelRef}
          id="site-menu"
          className="border-t border-line bg-paper md:hidden"
        >
          <nav aria-label={t.nav.primary} className="shell flex flex-col py-2">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-4 font-display text-xl text-ink"
              >
                {t.nav[link.key]}
              </a>
            ))}
            <div className="flex items-center justify-between py-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                {t.nav.language}
              </span>
              <LanguageToggle />
            </div>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mb-4 bg-ink px-4 py-3 text-center text-[12px] font-medium uppercase tracking-[0.12em] text-paper"
            >
              {t.nav.contact}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
