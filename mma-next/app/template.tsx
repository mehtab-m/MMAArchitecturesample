'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { EASE, EASE_IN_OUT } from '@/lib/motion';

/** Runs on every route change: a maroon-and-ink curtain lifts off the new page. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        className="curtain curtain--maroon"
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: EASE_IN_OUT }}
      />
      <motion.div
        className="curtain"
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: EASE_IN_OUT, delay: 0.12 }}
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
      >
        {children}
      </motion.div>
    </>
  );
}
