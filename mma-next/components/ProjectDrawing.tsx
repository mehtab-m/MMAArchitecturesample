'use client';

import { motion, type Variants } from 'motion/react';
import { EASE_IN_OUT } from '@/lib/motion';
import type { Drawing } from '@/lib/content';

type Stroke = { d: string; kind?: 'thin' | 'dim' };

const drawings: Record<Drawing, Stroke[]> = {
  facility: [
    { d: 'M20 250 H500' },
    { d: 'M50 250 V110 H470 V250' },
    { d: 'M50 110 L80 80 H440 L470 110' },
    { d: 'M80 140 H440 M80 175 H440 M80 210 H440', kind: 'thin' },
    { d: 'M120 140 V210 M180 140 V210 M240 140 V210 M300 140 V210 M360 140 V210 M420 140 V210', kind: 'thin' },
    { d: 'M215 250 V215 H305 V250 M195 215 H325' },
    { d: 'M50 280 H470 M50 272 V288 M470 272 V288', kind: 'dim' },
  ],
  gable: [
    { d: 'M20 250 H500' },
    { d: 'M110 250 V140 L260 60 L410 140 V250' },
    { d: 'M90 150 L260 50 L430 150' },
    { d: 'M225 250 V180 H295 V250' },
    { d: 'M260 105 l14 8 v16 l-14 8 l-14 -8 v-16 z', kind: 'thin' },
    { d: 'M140 175 H195 V215 H140 Z M325 175 H380 V215 H325 Z', kind: 'thin' },
    { d: 'M110 280 H410 M110 272 V288 M410 272 V288', kind: 'dim' },
  ],
};

const stroke: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.6, ease: EASE_IN_OUT, delay: 0.2 + i * 0.16 },
      opacity: { duration: 0.01, delay: 0.2 + i * 0.16 },
    },
  }),
};

/** Elevation line drawing that inks itself in, for projects without photography yet. */
export default function ProjectDrawing({
  kind,
  label,
  className,
}: {
  kind: Drawing;
  label?: string;
  className?: string;
}) {
  return (
    <div className={`drawing${className ? ` ${className}` : ''}`}>
      <motion.svg
        viewBox="0 0 520 300"
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        {drawings[kind].map((s, i) => (
          <motion.path key={i} d={s.d} custom={i} variants={stroke} className={s.kind ? `is-${s.kind}` : undefined} />
        ))}
      </motion.svg>
      {label && <span className="drawing__label mono">{label}</span>}
    </div>
  );
}
