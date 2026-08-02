'use client';

import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { expertise } from '@/lib/content';

export function Expertise() {
  return (
    <section id="about" className="border-b border-line py-24 md:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {expertise.eyebrow}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tightest text-ink sm:text-4xl md:text-5xl">
              {expertise.title}
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            {expertise.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-5 text-base leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}

            <div className="mt-8 flex flex-wrap gap-2">
              {expertise.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-line px-3.5 py-1.5 text-xs font-medium text-ink-soft"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
