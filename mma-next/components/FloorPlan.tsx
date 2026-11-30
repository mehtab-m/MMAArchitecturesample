'use client';

import { motion, type Variants } from 'motion/react';
import { EASE_IN_OUT } from '@/lib/motion';

type Line = { d: string; kind?: 'wall' | 'thin' | 'dim' | 'swing' };

/* A small studio floor plan: walls, door swings, windows, stair, dimensions. */
const lines: Line[] = [
  // exterior walls (door gap on the south wall)
  { d: 'M40 40 H560 V380 H330 M270 380 H40 Z', kind: 'wall' },
  // interior walls
  { d: 'M220 40 V170 M220 220 V380', kind: 'wall' },
  { d: 'M220 250 H400 M450 250 H560', kind: 'wall' },
  { d: 'M400 40 V140 M400 190 V250', kind: 'wall' },
  // windows on the north wall
  { d: 'M80 34 H180 M80 46 H180 M260 34 H360 M260 46 H360 M440 34 H520 M440 46 H520', kind: 'thin' },
  // door swings
  { d: 'M270 380 A60 60 0 0 1 330 320 M330 380 V320', kind: 'swing' },
  { d: 'M220 170 A50 50 0 0 1 270 220 M220 220 H270', kind: 'swing' },
  { d: 'M400 140 A50 50 0 0 0 450 190 M400 190 H450', kind: 'swing' },
  { d: 'M400 250 A50 50 0 0 0 450 300 M450 250 V300', kind: 'swing' },
  // stair
  { d: 'M470 290 H540 V370 H470 Z M470 300 H540 M470 310 H540 M470 320 H540 M470 330 H540 M470 340 H540 M470 350 H540 M470 360 H540 M505 365 V295 l-6 10 M505 295 l6 10', kind: 'thin' },
  // drafting table + chairs in the studio
  { d: 'M80 100 H180 V160 H80 Z M95 260 H175 V330 H95 Z', kind: 'thin' },
  // dimension strings
  { d: 'M40 410 H560 M40 402 V418 M220 402 V418 M560 402 V418', kind: 'dim' },
  { d: 'M590 40 V380 M582 40 H598 M582 250 H598 M582 380 H598', kind: 'dim' },
];

const labels = [
  { x: 130, y: 210, t: 'STUDIO' },
  { x: 310, y: 110, t: 'MEETING' },
  { x: 480, y: 110, t: 'PRINT' },
  { x: 310, y: 320, t: 'LOBBY' },
  { x: 130, y: 432, t: "24'-0\"" },
  { x: 390, y: 432, t: "46'-0\"" },
];

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.8, ease: EASE_IN_OUT, delay: 0.5 + i * 0.13 },
      opacity: { duration: 0.01, delay: 0.5 + i * 0.13 },
    },
  }),
};

export default function FloorPlan({ play = true, className }: { play?: boolean; className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 620 450"
      className={`plan${className ? ` ${className}` : ''}`}
      aria-hidden="true"
      initial="hidden"
      animate={play ? 'show' : 'hidden'}
    >
      {lines.map((l, i) => (
        <motion.path key={i} d={l.d} custom={i} variants={draw} className={l.kind ? `plan__${l.kind}` : undefined} />
      ))}
      {/* north arrow */}
      <motion.g
        variants={{ hidden: { opacity: 0, rotate: -90 }, show: { opacity: 1, rotate: 0, transition: { duration: 1.2, delay: 2.2 } } }}
        style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
      >
        <circle cx="600" cy="10" r="9" className="plan__thin" />
        <path d="M600 2 L604 14 L600 11 L596 14 Z" className="plan__fill" />
      </motion.g>
      {labels.map((l, i) => (
        <motion.text
          key={l.t}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          className="plan__label"
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.8, delay: 2 + i * 0.1 } } }}
        >
          {l.t}
        </motion.text>
      ))}
    </motion.svg>
  );
}
