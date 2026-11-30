'use client';

import type { ReactNode } from 'react';
import { motion, type Variants } from 'motion/react';
import { EASE, EASE_IN_OUT } from '@/lib/motion';

export type Rv = 'up' | 'left' | 'right' | 'zoom' | 'fade';

const variants: Record<Rv, Variants> = {
  up: { hidden: { opacity: 0, y: 48 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -56 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 56 }, show: { opacity: 1, x: 0 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  zoom: {
    hidden: { clipPath: 'inset(16% 12% 16% 12%)', scale: 1.04 },
    show: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  },
};

/** Scroll reveal. Keeps the project's data-rv convention so styles can target the variant. */
export default function Reveal({
  rv = 'up',
  delay = 0,
  className,
  children,
  amount = 0.2,
}: {
  rv?: Rv;
  delay?: number;
  className?: string;
  children: ReactNode;
  amount?: number;
}) {
  return (
    <motion.div
      data-rv={rv}
      className={className}
      variants={variants[rv]}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={{ duration: rv === 'zoom' ? 1.4 : 1.1, ease: rv === 'zoom' ? EASE_IN_OUT : EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
