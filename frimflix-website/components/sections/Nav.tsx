'use client';

import { useState } from 'react';
import { Container } from '../ui/Container';
import { nav } from '@/lib/content';

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <a href="/" className="flex flex-col leading-none">
          <span className="font-display text-xl font-bold tracking-tightest text-ink">FRIMFLIX</span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
            Brand&rsquo;s Morning
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink-soft md:inline-flex"
        >
          {nav.cta}
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-6 bg-ink transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
          />
          <span
            className={`h-px w-6 bg-ink transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
          />
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-paper md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-base font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-ink px-6 py-3 text-center text-sm font-medium text-paper"
            >
              {nav.cta}
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
