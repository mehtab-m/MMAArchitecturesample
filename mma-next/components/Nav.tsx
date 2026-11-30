'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { site } from '@/lib/content';
import { EASE, EASE_IN_OUT } from '@/lib/motion';
import { useLoaded } from './LoadProvider';
import { lockScroll } from './SmoothScroll';
import Magnetic from './Magnetic';
import Badge from './Badge';

const links = [
  { href: '#expertise', label: 'Expertise' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const pathname = usePathname();
  const loaded = useLoaded();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 30);
    setHidden(!open && v > prev && v > 220);
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className={`nav${scrolled ? ' is-scrolled' : pathname === '/' ? ' on-dark' : ''}`}
        initial={{ y: '-100%' }}
        animate={{ y: !loaded || hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.7, ease: EASE, delay: loaded && !scrolled ? 0.9 : 0 }}
      >
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <Badge />
          <span className="brand__name">
            Mitchel Marshall
            <small>Architect PLLC</small>
          </span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <Magnetic className="nav__cta">
          <a href="#contact" className="btn btn--small">
            Start a project
          </a>
        </Magnetic>

        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 46px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 46px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 46px) 40px)' }}
            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
          >
            <nav aria-label="Mobile">
              {[{ href: '#top', label: 'Home' }, ...links].map((l, i) => (
                <motion.div
                  key={l.href}
                  className="menu__item"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.07 }}
                >
                  <a href={l.href} onClick={() => setOpen(false)}>
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                  </a>
                </motion.div>
              ))}
            </nav>
            <a className="menu__mail mono" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
