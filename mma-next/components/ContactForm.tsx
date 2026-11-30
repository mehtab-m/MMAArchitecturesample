'use client';

import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { site } from '@/lib/content';
import Magnetic from './Magnetic';

const types = ['Commercial', 'Retail / storefront', 'Institutional', 'Residential', 'Planning study', 'Something else'];

/** No server mail is set up yet, so the form opens a pre-filled email to MMA. */
export default function ContactForm() {
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const type = String(data.get('type') ?? '');
    const location = String(data.get('location') ?? '').trim();
    if (!name || !message) {
      setError(true);
      return;
    }
    setError(false);
    const subject = `New project enquiry: ${type}${location ? ` in ${location}` : ''}`;
    const body = `Hi Mitchel,\n\n${message}\n\nProject type: ${type}\nLocation: ${location || 'n/a'}\n\nThanks,\n${name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <p className="form__intro">
        Tell us a little about the project. This opens an email to MMA with your details filled in.
      </p>
      <label className="field">
        <span className="mono">Your name</span>
        <input type="text" name="name" autoComplete="name" required />
      </label>
      <label className="field">
        <span className="mono">Project type</span>
        <select name="type" defaultValue={types[0]}>
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="field field--full">
        <span className="mono">Location</span>
        <input type="text" name="location" placeholder="City, state" />
      </label>
      <label className="field field--full">
        <span className="mono">About the project</span>
        <textarea name="message" rows={4} required />
      </label>
      <div className="form__foot">
        <Magnetic>
          <button className="btn btn--light" type="submit">
            Send to MMA <span className="btn__arrow">→</span>
          </button>
        </Magnetic>
        <AnimatePresence mode="wait">
          {error && (
            <motion.p key="err" className="form__msg is-error mono" role="alert" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              Please add your name and a few words about the project.
            </motion.p>
          )}
          {sent && !error && (
            <motion.p key="ok" className="form__msg mono" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              Your email app should open now. If it doesn&apos;t, write to {site.email}.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
