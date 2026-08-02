'use client';

import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { featuredWork } from '@/lib/content';

// Deterministic grayscale placeholder tones per card — stand-ins for real
// project photography (see README: replace with actual case study imagery).
const tones = [
  'from-[#2b2a27] to-[#57544c]',
  'from-[#3a3833] to-[#6d6a5f]',
  'from-[#1c1b19] to-[#48453e]',
  'from-[#4a483f] to-[#7d7a6c]',
  'from-[#252420] to-[#514e46]',
  'from-[#37352f] to-[#656256]',
];

export function FeaturedWork() {
  return (
    <section id="work" className="border-b border-line py-24 md:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {featuredWork.eyebrow}
            </p>
            <h2 className="mt-5 max-w-xl font-display text-3xl font-bold leading-[1.1] tracking-tightest text-ink sm:text-4xl md:text-5xl">
              {featuredWork.title}
            </h2>
          </div>
          <a
            href={featuredWork.cta.href}
            className="inline-flex w-fit items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink"
          >
            {featuredWork.cta.label}
            <span aria-hidden>&rarr;</span>
          </a>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {featuredWork.projects.map((project, index) => (
            <motion.a
              key={project.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className="group block"
            >
              <div
                className={`aspect-[4/5] w-full bg-gradient-to-br ${tones[index % tones.length]} transition-transform duration-300 group-hover:scale-[0.98]`}
              />
              <div className="mt-5">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.description}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 group-hover:decoration-ink">
                  View Case Study <span aria-hidden>&rarr;</span>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
