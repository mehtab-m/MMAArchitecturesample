'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { media, milestones } from '@/lib/content';
import { EASE, EASE_IN_OUT } from '@/lib/motion';
import Counter from './Counter';

/** Career at a glance: a dimension line from 1999 to today, drawn on scroll. */
export default function MilestoneBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section ref={ref} className="band section--dark" data-sheet="A-102 · Experience">
      <motion.div className="band__bg" style={{ y: bgY }} aria-hidden="true">
        <Image src={media.blueprint.src} alt="" fill sizes="100vw" />
      </motion.div>

      <div className="band__inner">
        <div className="band__head">
          <p className="eyebrow mono">A-102 — Experience</p>
          <p className="band__big">
            <strong><Counter to={40} suffix="+" /></strong>
            <span>
              years of combined
              <br />
              experience
            </span>
          </p>
          <p className="band__note">
            From a co-op student at Mississippi State to the owner of his own practice: a career spent at the
            drawing table, on the job site and with the people who build.
          </p>
        </div>

        <div className="band__line">
          <motion.span
            className="band__rule"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 2, ease: EASE_IN_OUT }}
          />
          <ol>
            {milestones.map((m, i) => (
              <motion.li
                key={m.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.4 + i * 0.15 }}
              >
                <span className="band__tick" />
                <span className="band__year">{m.year}</span>
                <span className="band__label mono">{m.label}</span>
              </motion.li>
            ))}
            <motion.li
              className="is-now"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.4 + milestones.length * 0.15 }}
            >
              <span className="band__tick" />
              <span className="band__year">Today</span>
              <span className="band__label mono">Taking on new projects</span>
            </motion.li>
          </ol>
        </div>
      </div>
    </section>
  );
}
