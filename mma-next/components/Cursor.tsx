'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { EASE } from '@/lib/motion';

/**
 * CAD-style crosshair: full-viewport hairlines with a live X/Y readout.
 * Over links it snaps into a square "pick box"; over [data-cursor] it shows a label.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.3 });
  const readX = useTransform(sx, (v) => `X ${String(Math.max(0, Math.round(v))).padStart(4, '0')}`);
  const readY = useTransform(sy, (v) => `Y ${String(Math.max(0, Math.round(v + (typeof window !== 'undefined' ? window.scrollY : 0)))).padStart(5, '0')}`);

  useEffect(() => {
    const ok =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(ok);
    if (!ok) return;
    document.documentElement.classList.add('has-cad');

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = (e.target as Element | null)?.closest?.('[data-cursor], a, button, select, label');
      if (!target) {
        setLabel(null);
        setHovering(false);
        return;
      }
      const l = target.getAttribute('data-cursor');
      setLabel(l);
      setHovering(!l);
    };
    const leave = () => setVisible(false);
    window.addEventListener('mousemove', move, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      document.documentElement.classList.remove('has-cad');
      window.removeEventListener('mousemove', move);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const box = label ? 0 : hovering ? 44 : 24;

  return (
    <motion.div className="cad" aria-hidden="true" animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: 0.25 }}>
      <motion.span className="cad__h" style={{ y: sy }} />
      <motion.span className="cad__v" style={{ x: sx }} />
      <motion.div className="cad__pt" style={{ x: sx, y: sy }}>
        <motion.span
          className="cad__arms"
          animate={{ scale: label ? 0 : hovering ? 1.25 : 1, rotate: hovering ? 45 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
        <span className="cad__dot" />
        <motion.span
          className="cad__box"
          animate={{ width: box, height: box, rotate: hovering ? 45 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
        <motion.span
          className="cad__label"
          animate={{ opacity: label ? 1 : 0, scale: label ? 1 : 0.7 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {label}
        </motion.span>
        <span className="cad__read">
          <motion.span>{readX}</motion.span>
          <motion.span>{readY}</motion.span>
        </span>
      </motion.div>
    </motion.div>
  );
}
