'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { sectors } from '@/lib/content';
import { EASE } from '@/lib/motion';

type Sector = (typeof sectors)[number];

/** Building types: light drawing-sheet cards that pin and stack as you scroll. */
export default function Sectors() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <div ref={ref} className="stack">
      {sectors.map((s, i) => (
        <Card key={s.code} s={s} i={i} total={sectors.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

function Card({ s, i, total, progress }: { s: Sector; i: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const { scrollYProgress: own } = useScroll({ target: cardRef, offset: ['start end', 'start start'] });

  // Cards underneath shrink and dim slightly as the next one slides over them.
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i - 1) * 0.045]);
  const dim = useTransform(progress, [start, 1], [0, (total - i - 1) * 0.06]);
  const imgScale = useTransform(own, [0, 1], [1.25, 1]);

  return (
    <motion.article
        ref={cardRef}
        className="scard"
        style={reduce ? { top: `calc(var(--nav-h) + ${i * 26}px)` } : { scale, top: `calc(var(--nav-h) + ${i * 26}px)` }}
      >
        <div className="scard__media">
          <motion.div className="scard__img" style={reduce ? undefined : { scale: imgScale }}>
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 900px) 58vw, 100vw" />
          </motion.div>
          <span className="scard__code mono">{s.code}</span>
        </div>

        <div className="scard__body">
          <div className="scard__top mono">
            <span>Building type</span>
            <span>
              {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <h3>{s.title}</h3>
            <p className="scard__lead">{s.lead}</p>
            <p className="scard__text">{s.body}</p>
          </motion.div>
          <ul className="scard__tags mono">
            {s.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <motion.span className="scard__dim" style={{ opacity: dim }} aria-hidden="true" />
      </motion.article>
  );
}
