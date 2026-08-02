'use client';

import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { services } from '@/lib/content';

export function Services() {
  return (
    <section id="services" className="border-b border-line py-24 md:py-32">
      <Container>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          {services.eyebrow}
        </p>
        <h2 className="mt-5 max-w-xl font-display text-3xl font-bold leading-[1.1] tracking-tightest text-ink sm:text-4xl md:text-5xl">
          {services.title}
        </h2>

        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {services.groups.map((group, index) => (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="border-t border-ink pt-6"
            >
              <h3 className="font-display text-lg font-bold text-ink">{group.name}</h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-ink-soft">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
