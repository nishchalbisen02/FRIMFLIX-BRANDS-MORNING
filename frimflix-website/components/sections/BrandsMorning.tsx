'use client';

import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { brandsMorning } from '@/lib/content';

export function BrandsMorning() {
  return (
    <section id="brands-morning" className="border-b border-line py-24 md:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {brandsMorning.eyebrow}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tightest text-ink sm:text-4xl md:text-5xl">
              {brandsMorning.subtitle.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>
          <div className="flex flex-col justify-between">
            <p className="max-w-md text-base leading-relaxed text-ink-soft">
              {brandsMorning.description}
            </p>
            <a
              href={brandsMorning.cta.href}
              className="mt-8 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink"
            >
              {brandsMorning.cta.label}
              <span aria-hidden>&rarr;</span>
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-4">
          {brandsMorning.categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group flex aspect-square flex-col justify-between bg-card p-5 transition-colors hover:bg-ink"
            >
              <span className="text-xs font-medium text-muted transition-colors group-hover:text-paper/60">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-lg font-bold text-ink transition-colors group-hover:text-paper sm:text-xl">
                {category}
              </span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
