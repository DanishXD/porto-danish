'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, File, FolderOpen, Menu, X } from 'lucide-react';

const LINKS = [
  { href: '#projects', label: 'projects/', icon: FolderOpen },
  { href: '#stack', label: 'stack.lock', icon: File },
  { href: '#about', label: 'about.txt', icon: File },
  { href: '#contact', label: 'contact.sh', icon: File },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('main');

  useEffect(() => {
    const sections = ['main', 'projects', 'stack', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    
    const handleScroll = () => {
      // Check if user is at the very bottom of the page
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;
      
      if (isAtBottom) {
        setActive('contact');
        return;
      }

      // Otherwise find the section closest to the top
      let closestSection = 'main';
      let closestDistance = Infinity;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top);
        
        // Section is in view and closer than previous
        if (rect.top <= 100 && rect.bottom > 100 && distance < closestDistance) {
          closestDistance = distance;
          closestSection = section.id;
        }
      });

      setActive(closestSection);
    };

    handleScroll(); // Initial check
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/95 font-mono">
      <nav className="mx-auto flex h-12 max-w-[1600px] items-stretch" aria-label="Primary">
        <a href="#main" className="flex min-w-48 items-center border-r border-line px-4 text-xs text-fg">
          <span className="mr-2 text-accent">~/</span>danish-workspace
        </a>
        <div className="hidden flex-1 items-stretch md:flex">
          <a
            href="#main"
            className={`flex items-center gap-2 border-r border-line px-4 text-[11px] ${active === 'main' ? 'bg-bg-elevated text-fg' : 'text-fg-muted hover:text-fg'}`}
          >
            <File size={13} aria-hidden="true" /> README.md
          </a>
          {LINKS.map(({ href, label, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className={`flex items-center gap-2 border-r border-line px-4 text-[11px] ${active === href.slice(1) ? 'bg-bg-elevated text-fg' : 'text-fg-muted hover:text-fg'}`}
            >
              <Icon size={13} aria-hidden="true" /> {label}
            </a>
          ))}
        </div>
        <div className="ml-auto hidden items-center gap-2 px-4 text-[10px] uppercase tracking-wider text-fg-muted lg:flex">
          <span className="h-1.5 w-1.5 bg-success" /> session active
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="ml-auto flex w-12 items-center justify-center border-l border-line text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-tree"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-tree"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-line bg-bg md:hidden"
          >
            <p className="flex items-center gap-2 border-b border-line px-4 py-3 text-[11px] text-fg-muted">
              <ChevronDown size={13} /> danish-workspace
            </p>
            {[{ href: '#main', label: 'README.md', icon: File }, ...LINKS].map(({ href, label, icon: Icon }) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="flex items-center gap-2 border-b border-line/60 px-8 py-3 text-xs text-fg-muted hover:bg-bg-elevated hover:text-fg">
                <Icon size={13} /> {label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
