'use client';

import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { wrap } from '@/lib/motion';

const words = ['Architecture', '3D Design', 'Project Management', 'Strategic Planning', 'Programming', 'Master Planning'];

/** Endless ribbon that speeds up, reverses and leans with scroll velocity. */
export default function Marquee({ baseVelocity = -2.4 }: { baseVelocity?: number }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const skew = useTransform(smooth, [-2500, 2500], [7, -7]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const row = (
    <>
      {words.map((w, i) => (
        <span key={w} className={i % 2 ? 'marquee__outline' : undefined}>
          {w}
          <b>✦</b>
        </span>
      ))}
    </>
  );

  return (
    <div className="marquee" aria-hidden="true">
      <motion.div className="marquee__track" style={{ x, skewX: reduce ? 0 : skew }}>
        {row}
        {row}
      </motion.div>
    </div>
  );
}
