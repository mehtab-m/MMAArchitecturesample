'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { timeline } from '@/lib/content';
import { EASE } from '@/lib/motion';

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="timeline" ref={ref}>
      <div className="timeline__rail" aria-hidden="true">
        <motion.span style={{ scaleY: fill }} />
      </div>
      <ol>
        {timeline.map((t, i) => (
          <motion.li
            key={t.title}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: EASE }}
            className={i === 0 ? 'is-current' : undefined}
          >
            <span className="timeline__dot" aria-hidden="true" />
            <span className="timeline__year mono">{t.years}</span>
            <h3>{t.title}</h3>
            <p className="timeline__role mono">{t.role}</p>
            <p>{t.body}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
