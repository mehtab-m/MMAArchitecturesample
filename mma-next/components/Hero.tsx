'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { media, site } from '@/lib/content';
import { EASE, EASE_IN_OUT } from '@/lib/motion';
import { useLoaded } from './LoadProvider';
import SplitText from './SplitText';
import Magnetic from './Magnetic';
import FloorPlan from './FloorPlan';

const titleBlock = [
  { k: 'Project', v: 'Your next building' },
  { k: 'Architect', v: 'Mitchel Marshall, AIA' },
  { k: 'Licensed', v: 'AL · GA · MS' },
  { k: 'Experience', v: '40+ years' },
  { k: 'Scale', v: '1/8" = 1\'-0"' },
  { k: 'Sheet', v: 'A-001' },
];

export default function Hero() {
  const loaded = useLoaded();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], ['0%', '18%']);
  const copyY = useTransform(scrollY, [0, 700], [0, -110]);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section className="hero" id="top" data-sheet="A-001 · Cover sheet">
      {/* full-bleed HD photograph */}
      <motion.div
        className="hero__bg"
        style={reduce ? undefined : { y: bgY }}
        initial={{ scale: 1.18 }}
        animate={{ scale: loaded ? 1 : 1.18 }}
        transition={{ duration: 2.6, ease: EASE }}
      >
        <Image src={media.hero.src} alt={media.hero.alt} fill priority sizes="100vw" />
      </motion.div>
      <div className="hero__shade" aria-hidden="true" />

      {/* blueprint grid */}
      <svg className="hero__grid" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1440 900">
        {[180, 450, 720].map((y, i) => (
          <motion.line key={`h${y}`} x1="0" x2="1440" y1={y} y2={y} initial={{ pathLength: 0 }} animate={{ pathLength: loaded ? 1 : 0 }} transition={{ duration: 2.2, ease: EASE_IN_OUT, delay: 0.1 + i * 0.12 }} />
        ))}
        {[120, 600, 1080, 1320].map((x, i) => (
          <motion.line key={`v${x}`} y1="0" y2="900" x1={x} x2={x} initial={{ pathLength: 0 }} animate={{ pathLength: loaded ? 1 : 0 }} transition={{ duration: 2.2, ease: EASE_IN_OUT, delay: 0.3 + i * 0.12 }} />
        ))}
      </svg>

      <FloorPlan play={loaded} className="hero__plan" />

      <motion.div className="hero__copy" style={reduce ? undefined : { y: copyY }}>
        <motion.p className="eyebrow mono" {...fade(0.2)}>
          <span className="dot" />
          Architecture · Planning · Birmingham, Alabama
        </motion.p>
        <SplitText as="h1" className="hero__title" text="Bringing *vision* to each project." play={loaded} delay={0.3} stagger={0.09} />
        <motion.p className="hero__lede" {...fade(0.85)}>
          A licensed architecture practice in Alabama, Georgia and Mississippi. More than 40 years of
          combined experience, from collegiate housing and athletics to commercial and retail, carried through
          every stage from programming to the day the doors open.
        </motion.p>
        <motion.div className="hero__ctas" {...fade(1)}>
          <Magnetic>
            <a href="#contact" className="btn btn--light">
              Discuss your project <span className="btn__arrow">→</span>
            </a>
          </Magnetic>
          <a href="#work" className="link-line">
            See the work
          </a>
        </motion.div>
        <motion.p className="demo-note mono hero__demo" {...fade(1.15)}>
          <b>Demo</b> Concept preview, not the finished website
        </motion.p>
      </motion.div>

      {/* architect's title block */}
      <motion.aside
        className="titleblock mono"
        aria-label="Practice details"
        initial={{ opacity: 0, y: 30 }}
        animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 1, ease: EASE, delay: 1.4 }}
      >
        <div className="titleblock__head">
          <span className="badge" aria-hidden="true"><i>M</i><i>M</i><i>A</i></span>
          <span>
            {site.name}
            <small>Architecture · Planning · Design</small>
          </span>
        </div>
        <dl>
          {titleBlock.map((r) => (
            <div key={r.k}>
              <dt>{r.k}</dt>
              <dd>{r.v}</dd>
            </div>
          ))}
        </dl>
      </motion.aside>

      <motion.div className="hero__meta mono" {...fade(1.3)}>
        <span>{site.coords}</span>
        <a href="#practice" className="hero__scroll">
          <i />
          Scroll
        </a>
      </motion.div>
    </section>
  );
}
