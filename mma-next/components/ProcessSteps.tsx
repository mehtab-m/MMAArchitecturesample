'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { process } from '@/lib/content';
import { EASE } from '@/lib/motion';

export default function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="steps" ref={ref}>
      <div className="steps__rail" aria-hidden="true">
        <motion.span style={{ scaleX: fill }} />
      </div>
      <ol className="steps__list">
        {process.map((s, i) => (
          <motion.li
            key={s.title}
            className="step"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
          >
            <span className="step__dot" aria-hidden="true" />
            <span className="step__no mono">Stage {String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
