'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { EASE } from '@/lib/motion';

const TRAIL_MS = 420;

/**
 * Drafting-pencil cursor. The graphite tip sits exactly on the pointer and
 * leaves a faint pencil line that fades as you move. Over links the pencil
 * lifts and a maroon mark appears under the tip; over [data-cursor] it shows
 * a label. Pressing the mouse presses the pencil down.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 1200, damping: 70, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 1200, damping: 70, mass: 0.25 });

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
      setHovering(true);
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      document.documentElement.classList.remove('has-cad');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, [x, y]);

  // Fading graphite line drawn behind the pencil tip.
  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const points: { x: number; y: number; t: number }[] = [];
    const unX = sx.on('change', () => points.push({ x: sx.get(), y: sy.get(), t: performance.now() }));

    let id = 0;
    const draw = () => {
      const now = performance.now();
      while (points.length && now - points[0].t > TRAIL_MS) points.shift();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const life = 1 - (now - b.t) / TRAIL_MS;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.55 * life})`;
        ctx.lineWidth = 0.6 + life * 0.9;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(id);
      unX();
      window.removeEventListener('resize', resize);
    };
  }, [enabled, sx, sy]);

  if (!enabled) return null;

  // Resting angle like a hand holding a pencil; it lifts over links and dips when pressed.
  const rotate = pressed ? -38 : hovering ? -58 : -45;
  const lift = pressed ? 0 : hovering ? 6 : 0;

  return (
    <motion.div className="cad" aria-hidden="true" animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: 0.25 }}>
      <canvas ref={canvasRef} className="cad__trail" />
      <motion.div className="cad__pt" style={{ x: sx, y: sy }}>
        <motion.span
          className="cad__mark"
          animate={{ scale: hovering && !label ? 1 : 0, opacity: hovering && !label ? 1 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        />
        <motion.div
          className="pencil"
          animate={{ rotate, x: lift, y: -lift, scale: pressed ? 0.94 : 1 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <svg viewBox="0 0 64 12" width="84" height="16">
            {/* sharpened wood cone */}
            <polygon points="0,6 16,0.6 16,11.4" fill="#e7cba2" />
            <polygon points="0,6 16,0.6 16,3.2" fill="#f3dfbf" />
            {/* graphite lead */}
            <polygon points="0,6 5,4.3 5,7.7" fill="#2b2a28" />
            {/* hexagonal barrel with facets */}
            <rect x="16" y="0.6" width="36" height="10.8" fill="#6e1e2c" />
            <rect x="16" y="0.6" width="36" height="3.4" fill="#8d2a3c" />
            <rect x="16" y="8" width="36" height="3.4" fill="#561622" />
            <text x="22" y="7.6" fontSize="3.4" fontFamily="monospace" fill="#f3dfbf" letterSpacing="0.4">MMA · 2H</text>
            {/* metal ferrule */}
            <rect x="52" y="0.2" width="6" height="11.6" fill="#c9c2b8" />
            <path d="M54 0.2 V11.8 M56 0.2 V11.8" stroke="#8f887f" strokeWidth="0.6" />
            {/* eraser */}
            <rect x="58" y="0.8" width="5.6" height="10.4" rx="1.8" fill="#e58a9b" />
          </svg>
        </motion.div>
        <motion.span
          className="cad__label"
          animate={{ opacity: label ? 1 : 0, scale: label ? 1 : 0.7 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
