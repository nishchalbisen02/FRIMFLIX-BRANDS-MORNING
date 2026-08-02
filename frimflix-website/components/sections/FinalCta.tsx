'use client';

import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { TornPanel } from '../ui/TornPanel';
import { MagneticButton } from '../ui/MagneticButton';
import { finalCta, contact } from '@/lib/content';

export function FinalCta() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <Container>
        <TornPanel
          variant="alt"
          className="flex flex-col justify-between gap-8 px-8 py-16 sm:flex-row sm:items-center md:px-16 md:py-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tightest sm:text-4xl md:text-5xl">
              {finalCta.headline}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-paper/75">
              {finalCta.support}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex shrink-0 flex-col items-start gap-3 sm:items-end"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <MagneticButton
                href={finalCta.primaryCta.href}
                className="inline-flex items-center justify-center bg-paper px-7 py-3.5 text-sm font-medium text-ink hover:bg-white"
              >
                {finalCta.primaryCta.label}
              </MagneticButton>
              <MagneticButton
                href={finalCta.secondaryCta.href}
                className="inline-flex items-center justify-center border border-paper/40 px-7 py-3.5 text-sm font-medium text-paper hover:border-paper"
              >
                {finalCta.secondaryCta.label}
              </MagneticButton>
            </div>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-paper/70 underline decoration-paper/30 underline-offset-4 hover:text-paper hover:decoration-paper"
            >
              {finalCta.whatsappLabel}
            </a>
          </motion.div>
        </TornPanel>
      </Container>
    </section>
  );
}
