'use client';

import { Fragment, type ReactNode } from 'react';
import { motion, type Variants } from 'motion/react';
import { EASE } from '@/lib/motion';

type Tag = 'h1' | 'h2' | 'p';

/**
 * Masked word-by-word reveal. Wrap words in *asterisks* to set them in the
 * light condensed accent style, e.g. "Bringing *vision* to each project."
 * Pass `play` to drive it from state (hero); otherwise it plays on scroll.
 */
export default function SplitText({
  text,
  as = 'h2',
  className,
  play,
  delay = 0,
  stagger = 0.07,
}: {
  text: string;
  as?: Tag;
  className?: string;
  play?: boolean;
  delay?: number;
  stagger?: number;
}) {
  let index = 0;
  const word: Variants = {
    hidden: { y: '115%', rotate: 4 },
    show: (i: number) => ({
      y: '0%',
      rotate: 0,
      transition: { duration: 1.1, ease: EASE, delay: delay + i * stagger },
    }),
  };

  const renderWords = (chunk: string): ReactNode[] =>
    chunk.split(/(\s+)/).map((part, k) => {
      if (!part) return null;
      if (/^\s+$/.test(part)) return <Fragment key={`s${k}`}> </Fragment>;
      const i = index++;
      return (
        <span className="w" key={`w${k}`}>
          <motion.span className="w__in" custom={i} variants={word}>
            {part}
          </motion.span>
        </span>
      );
    });

  const content = text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((seg, k) =>
      seg.startsWith('*') ? <em key={k}>{renderWords(seg.slice(1, -1))}</em> : <Fragment key={k}>{renderWords(seg)}</Fragment>,
    );

  const controlled = play !== undefined;
  const props = {
    className,
    initial: 'hidden' as const,
    ...(controlled
      ? { animate: play ? 'show' : 'hidden' }
      : { whileInView: 'show', viewport: { once: true, amount: 0.4 } }),
  };

  if (as === 'h1') return <motion.h1 {...props}>{content}</motion.h1>;
  if (as === 'p') return <motion.p {...props}>{content}</motion.p>;
  return <motion.h2 {...props}>{content}</motion.h2>;
}
