'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react';
import { EASE_IN_OUT } from '@/lib/motion';

/** Image that wipes in from below, then drifts against the scroll. */
export default function ParallaxImage({
  src,
  alt,
  className,
  sizes = '(min-width: 900px) 50vw, 100vw',
  strength = 0.1,
  priority = false,
  play,
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  strength?: number;
  priority?: boolean;
  play?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const pct = strength * 100;
  const y = useTransform(scrollYProgress, [0, 1], [`-${pct}%`, `${pct}%`]);
  const controlled = play !== undefined;

  const wipe: Variants = {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
    show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.5, ease: EASE_IN_OUT, delay } },
  };

  // The outer box carries the in-view trigger (never clipped); the inner box wipes.
  return (
    <motion.div
      ref={ref}
      className={`pimg${className ? ` ${className}` : ''}`}
      initial="hidden"
      {...(controlled ? { animate: play ? 'show' : 'hidden' } : { whileInView: 'show', viewport: { once: true, amount: 0.15 } })}
    >
      <motion.div className="pimg__clip" variants={wipe}>
        <motion.div className="pimg__inner" style={{ y: reduce ? 0 : y, scale: 1 + strength * 2.2 }}>
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
