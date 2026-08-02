'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Container } from '../ui/Container';
import { TornPanel } from '../ui/TornPanel';
import { MagneticButton } from '../ui/MagneticButton';
import { hero } from '@/lib/content';

export function Hero() {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-word', {
        yPercent: prefersReducedMotion ? 0 : 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.06,
      })
        .from(
          '.hero-sub',
          { y: prefersReducedMotion ? 0 : 24, opacity: 0, duration: 0.7 },
          '-=0.4',
        )
        .from(
          '.hero-cta',
          { y: prefersReducedMotion ? 0 : 16, opacity: 0, duration: 0.6, stagger: 0.1 },
          '-=0.35',
        );
    }, scopeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={scopeRef} className="pt-14 md:pt-20">
      <Container>
        <TornPanel className="overflow-hidden px-8 py-20 md:px-16 md:py-28">
          <h1 className="max-w-5xl font-display font-bold leading-[0.95] tracking-tightest text-[clamp(2.75rem,9vw,7.5rem)]">
            {hero.headlineLines.map((line) => (
              <span key={line} className="block overflow-hidden">
                <span className="hero-word block">{line}</span>
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-10 max-w-2xl text-base leading-relaxed text-paper/80 md:text-xl">
            {hero.subheadline}
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-5">
            <MagneticButton
              href={hero.primaryCta.href}
              className="hero-cta inline-flex items-center justify-center bg-paper px-8 py-4 text-sm font-medium text-ink hover:bg-white md:text-base"
            >
              {hero.primaryCta.label}
            </MagneticButton>
            <MagneticButton
              href={hero.secondaryCta.href}
              className="hero-cta inline-flex items-center justify-center border border-paper/40 px-8 py-4 text-sm font-medium text-paper hover:border-paper md:text-base"
            >
              {hero.secondaryCta.label}
            </MagneticButton>
          </div>
        </TornPanel>
      </Container>
    </section>
  );
}
