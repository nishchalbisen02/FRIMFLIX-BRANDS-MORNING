'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '../ui/Container';
import { stats } from '@/lib/content';

gsap.registerPlugin(ScrollTrigger);

export function Stats() {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const numberEls = gsap.utils.toArray<HTMLElement>('.stat-number');

      numberEls.forEach((el) => {
        const target = parseFloat(el.dataset.value || '0');
        const suffix = el.dataset.suffix || '';

        if (prefersReducedMotion) {
          el.textContent = `${target}${suffix}`;
          return;
        }

        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${suffix}`;
          },
        });
      });
    }, scopeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={scopeRef} className="border-b border-line py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((stat) => {
            const match = stat.value.match(/^(\d+)(\+?)$/);
            const numeric = match ? match[1] : stat.value.replace(/\D/g, '');
            const suffix = match ? match[2] : '';
            return (
              <div key={stat.label}>
                <p
                  className="stat-number font-display text-5xl font-bold tracking-tightest text-ink md:text-7xl"
                  data-value={numeric}
                  data-suffix={suffix}
                >
                  0{suffix}
                </p>
                <p className="mt-3 text-sm text-ink-soft md:text-base">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
