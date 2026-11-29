'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronDown, File, FolderOpen, Globe, Menu, X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { LanguageToggle } from './LanguageToggle';

const LINKS = [
  { href: '#projects', label: 'projects/', icon: FolderOpen },
  { href: '#achievements', label: 'achievements.log', icon: Award },
  { href: '#stack', label: 'stack.lock', icon: File },
  { href: '#about', label: 'about.txt', icon: File },
  { href: '#contact', label: 'contact.sh', icon: File },
];

const SECTION_IDS = ['main', 'projects', 'achievements', 'stack', 'about'];

export function Nav() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('main');
  const [contactVisible, setContactVisible] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );
    if (!sections.length) return;

    const ratios = new Map<string, number>();
    const pickActive = () => {
      let best = 'main';
      let bestRatio = 0;
      for (const id of SECTION_IDS) {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > bestRatio) {
          best = id;
          bestRatio = ratio;
        }
      }
      if (bestRatio > 0) setActive(best);
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        pickActive();
      },
      {
        rootMargin: '-64px 0px -58% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );
    sections.forEach((section) => sectionObserver.observe(section));

    const contact = document.getElementById('contact');
    const contactObserver = new IntersectionObserver(
      ([entry]) => setContactVisible(entry.isIntersecting),
      { rootMargin: '0px 0px -35% 0px', threshold: 0 },
    );
    if (contact) contactObserver.observe(contact);

    return () => {
      sectionObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    if (!menu) return;

    const focusable = () =>
      Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
        (element) => element.getClientRects().length > 0,
      );
    const first =
      focusable()[0] ??
      menu.querySelector<HTMLElement>('a[href], button:not([disabled])');
    first?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;

      const items = focusable();
      if (!items.length) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  const activeSection = contactVisible ? 'contact' : active;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/95 font-mono">
      <nav className="mx-auto flex h-12 max-w-[1600px] items-stretch" aria-label={t.nav.primary}>
        <a href="#main" className="flex min-w-48 items-center border-r border-line px-4 text-xs text-fg">
          <span className="mr-2 text-accent">~/</span>danish-workspace
        </a>
        <div className="hidden flex-1 items-stretch lg:flex">
          <a
            href="#main"
            aria-current={activeSection === 'main' ? 'location' : undefined}
            className={`flex items-center gap-2 border-r border-line px-4 text-[11px] ${activeSection === 'main' ? 'bg-bg-elevated text-fg' : 'text-fg-muted hover:text-fg'}`}
          >
            <File size={13} aria-hidden="true" /> README.md
          </a>
          {LINKS.map(({ href, label, icon: Icon }) => {
            const id = href.slice(1);
            return (
              <a
                key={href}
                href={href}
                aria-current={activeSection === id ? 'location' : undefined}
                className={`flex items-center gap-2 border-r border-line px-4 text-[11px] ${activeSection === id ? 'bg-bg-elevated text-fg' : 'text-fg-muted hover:text-fg'}`}
              >
                <Icon size={13} aria-hidden="true" /> {label}
              </a>
            );
          })}
        </div>
        <div className="ml-auto hidden items-center gap-4 px-4 text-[11px] uppercase tracking-wider text-fg-muted lg:flex">
          <LanguageToggle withIcon />
          <span className="hidden items-center gap-2 lg:flex">
            <span className="h-1.5 w-1.5 bg-success" /> {t.nav.sessionActive}
          </span>
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="ml-auto flex w-12 items-center justify-center border-l border-line text-fg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-tree"
          aria-label={open ? t.nav.close : t.nav.open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.nav
            ref={menuRef}
            id="mobile-tree"
            aria-label={t.nav.primary}
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
          >
            <p className="flex items-center gap-2 border-b border-line px-4 py-3 text-[11px] text-fg-muted">
              <ChevronDown size={13} aria-hidden="true" /> danish-workspace
            </p>
            <div className="flex items-center justify-between border-b border-line/60 px-8 py-3 text-xs text-fg-muted">
              <span className="flex items-center gap-2">
                <Globe size={13} aria-hidden="true" /> {t.nav.language}
              </span>
              <LanguageToggle />
            </div>
            {[{ href: '#main', label: 'README.md', icon: File }, ...LINKS].map(
              ({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 border-b border-line/60 px-8 py-3 text-xs text-fg-muted hover:bg-bg-elevated hover:text-fg"
                >
                  <Icon size={13} aria-hidden="true" /> {label}
                </a>
              ),
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
