'use client';

import type { ReactNode } from 'react';
import { MotionConfig, MotionGlobalConfig } from 'motion/react';
import { LoadProvider } from './LoadProvider';
import SmoothScroll from './SmoothScroll';
import Cursor from './Cursor';
import SheetFrame from './SheetFrame';
import ScrollProgress from './ScrollProgress';

// Visitors who ask for reduced motion get every motion animation completed
// instantly, not just transforms. Set at module load so it applies before the
// first component animates.
if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  MotionGlobalConfig.skipAnimations = true;
}

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <LoadProvider>{children}</LoadProvider>
      <SheetFrame />
      <ScrollProgress />
      <Cursor />
    </MotionConfig>
  );
}
