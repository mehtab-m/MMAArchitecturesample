'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { services } from '@/lib/content';
import { EASE, EASE_IN_OUT } from '@/lib/motion';

const CYCLE_MS = 6000;

/**
 * Services as an interactive drawing board: four numbered tabs on the left,
 * a large sheet on the right that wipes in a new photo, re-draws the service
 * icon and lists what you get. It advances on its own while in view and stops
 * as soon as the visitor picks a tab.
 */
export default function ServicesBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const s = services[active];

  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % services.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, auto, inView, reduce]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <div ref={ref} className="sboard">
      <div className="sboard__tabs" role="tablist" aria-label="Services">
        {services.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.no}
              type="button"
              role="tab"
              id={`svc-tab-${i}`}
              aria-selected={on}
              aria-controls="svc-panel"
              className={`sboard__tab${on ? ' is-on' : ''}`}
              onClick={() => pick(i)}
              onMouseEnter={() => pick(i)}
            >
              <span className="sboard__no mono">{item.no}</span>
              <span className="sboard__title">{item.title}</span>
              <span className="sboard__arrow" aria-hidden="true">→</span>
              <span className="sboard__bar" aria-hidden="true">
                {on && (
                  <motion.span
                    key={`${active}-${auto}`}
                    initial={{ scaleX: auto && !reduce ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: auto && !reduce && inView ? CYCLE_MS / 1000 : 0, ease: 'linear' }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="sboard__panel" id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${active}`}>
        <AnimatePresence initial={false}>
          <motion.div
            key={s.no}
            className="sboard__img"
            initial={{ clipPath: 'inset(0% 0% 0% 100%)', scale: 1.12 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.5 } }}
            transition={{ duration: 1.1, ease: EASE_IN_OUT }}
          >
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1100px) 60vw, 100vw" />
          </motion.div>
        </AnimatePresence>
        <span className="sboard__shade" aria-hidden="true" />
        <span className="sboard__grid" aria-hidden="true" />

        <svg key={`icon-${s.no}`} className="sboard__icon" viewBox="0 0 64 64" aria-hidden="true">
          <motion.path
            d={s.icon}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease: EASE_IN_OUT, delay: 0.3 }}
          />
        </svg>
        <span className="sboard__big" aria-hidden="true">{s.no}</span>

        <AnimatePresence mode="wait">
          <motion.div
            key={s.no}
            className="sboard__copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <p className="mono sboard__kicker">Service {s.no} / 0{services.length}</p>
            <h3>{s.title}</h3>
            <p className="sboard__body">{s.body}</p>
            <ul className="sboard__chips mono">
              {s.deliverables.map((d, i) => (
                <motion.li
                  key={d}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.25 + i * 0.08 }}
                >
                  {d}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
