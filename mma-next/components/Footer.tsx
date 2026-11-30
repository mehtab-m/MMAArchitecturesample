'use client';

import { motion } from 'motion/react';
import { site } from '@/lib/content';
import { EASE_IN_OUT } from '@/lib/motion';

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer__cols">
        <div>
          <p className="mono footer__label">Studio</p>
          <p>{site.name}</p>
          <p>{site.location}</p>
          <p>Licensed in AL · GA · MS</p>
        </div>
        <div>
          <p className="mono footer__label">Contact</p>
          <a className="footer__link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <div>
          <p className="mono footer__label">Explore</p>
          <a className="footer__link" href="#work">Work</a>
          <a className="footer__link" href="#about">About</a>
          <a className="footer__link" href="#services">Services</a>
          <a className="footer__link" href="#contact">Contact</a>
        </div>
        <div>
          <p className="mono footer__label">Follow</p>
          <a className="footer__link" href={site.socials.facebook} target="_blank" rel="noopener noreferrer">Facebook ↗</a>
          <a className="footer__link" href={site.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          <a className="footer__link" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      <motion.div
        className="footer__word"
        aria-hidden="true"
        initial={{ backgroundSize: '0% 100%' }}
        whileInView={{ backgroundSize: '100% 100%' }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, ease: EASE_IN_OUT }}
      >
        MMA
      </motion.div>

      <div className="footer__row mono">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span className="footer__demo">Demo build · not the complete web app</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
