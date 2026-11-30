'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { EASE } from '@/lib/motion';

/**
 * The whole site sits on a drawing sheet: a hairline border with corner
 * registration marks, scale rulers along the top and left edges, a scroll
 * marker on the left ruler, and the current sheet number bottom-left.
 */
export default function SheetFrame() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const markerY = useTransform(smooth, (p) => `calc(${(p * 100).toFixed(2)}vh - ${(p * 28).toFixed(1)}px)`);
  const [sheet, setSheet] = useState('A-001 · Cover sheet');

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-sheet]'));
    if (!els.length) return;
    setSheet(els[0].dataset.sheet ?? '');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setSheet((e.target as HTMLElement).dataset.sheet ?? '');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div className="sheet" aria-hidden="true">
      <span className="sheet__ruler sheet__ruler--top" />
      <span className="sheet__ruler sheet__ruler--left" />
      <motion.span className="sheet__marker" style={{ top: markerY }} />
      <i className="sheet__corner sheet__corner--tl" />
      <i className="sheet__corner sheet__corner--tr" />
      <i className="sheet__corner sheet__corner--bl" />
      <i className="sheet__corner sheet__corner--br" />
      <div className="sheet__label mono">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={sheet}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {sheet}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
