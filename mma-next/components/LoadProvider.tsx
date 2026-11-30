'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE, EASE_IN_OUT } from '@/lib/motion';
import { lockScroll } from './SmoothScroll';

const LoadedContext = createContext(false);
export const useLoaded = () => useContext(LoadedContext);

const letter = {
  hidden: { y: '110%' },
  show: (i: number) => ({ y: '0%', transition: { duration: 0.9, ease: EASE, delay: 0.35 + i * 0.12 } }),
};

function Loader() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let id = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1600);
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <motion.div
      className="loader"
      aria-hidden="true"
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 1, ease: EASE_IN_OUT }}
    >
      <div className="loader__badge">
        <svg viewBox="0 0 120 120" className="loader__ring">
          <motion.circle
            cx="60"
            cy="60"
            r="56"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, ease: EASE_IN_OUT, delay: 0.15 }}
          />
        </svg>
        <span className="loader__letters">
          {['M', 'M', 'A'].map((l, i) => (
            <span key={i} className="loader__mask">
              <motion.span custom={i} variants={letter} initial="hidden" animate="show">
                {l}
              </motion.span>
            </span>
          ))}
        </span>
      </div>
      <motion.p
        className="loader__caption mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        Mitchel Marshall Architect PLLC
      </motion.p>
      <span className="loader__pct mono">{String(pct).padStart(3, '0')}</span>
    </motion.div>
  );
}

export function LoadProvider({ children }: { children: ReactNode }) {
  const [showLoader, setShowLoader] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('mma-intro') === '1';
    const wait = reduce ? 0 : seen ? 250 : 2100;
    lockScroll(true);
    const t = setTimeout(() => {
      sessionStorage.setItem('mma-intro', '1');
      setShowLoader(false);
      setLoaded(true);
      lockScroll(false);
    }, wait);
    return () => clearTimeout(t);
  }, []);

  return (
    <LoadedContext.Provider value={loaded}>
      {children}
      <AnimatePresence>{showLoader && <Loader key="loader" />}</AnimatePresence>
    </LoadedContext.Provider>
  );
}
