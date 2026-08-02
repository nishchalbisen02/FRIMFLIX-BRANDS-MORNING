'use client';

import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { insights } from '@/lib/content';

export function Insights() {
  const [featured, ...rest] = insights.articles;

  return (
    <section id="insights" className="border-b border-line py-24 md:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {insights.eyebrow}
            </p>
            <h2 className="mt-5 max-w-xl font-display text-3xl font-bold leading-[1.1] tracking-tightest text-ink sm:text-4xl md:text-5xl">
              {insights.title}
            </h2>
          </div>
          <a
            href={insights.cta.href}
            className="inline-flex w-fit items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink"
          >
            {insights.cta.label}
            <span aria-hidden>&rarr;</span>
          </a>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="group block border border-ink p-8 lg:col-span-1 lg:row-span-1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
              {featured.category}
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-ink">
              {featured.headline}
            </h3>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 group-hover:decoration-ink">
              Read the briefing <span aria-hidden>&rarr;</span>
            </span>
          </motion.a>

          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
            {rest.map((article, index) => (
              <motion.a
                key={article.headline}
                href="#"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group flex flex-col justify-between bg-card p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                  {article.category}
                </p>
                <h3 className="mt-4 font-display text-base font-bold leading-snug text-ink group-hover:underline">
                  {article.headline}
                </h3>
              </motion.a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
