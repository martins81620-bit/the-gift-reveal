'use client';

import confetti from 'canvas-confetti';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { WelcomeSection } from './WelcomeSection';

export function GiftReveal({ children }: { children: ReactNode }) {
  const reducedMotion = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<'closed' | 'opening' | 'revealed'>('closed');
  const timer = useRef<number | null>(null);
  const showcase = useRef<HTMLElement>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (phase === 'revealed') navigateToShowcase();
    function navigateToShowcase() {
      showcase.current?.focus({ preventScroll: true });
      showcase.current?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' });
    }
  }, [phase, reducedMotion]);

  function reveal() {
    if (phase === 'opening' || timer.current !== null) return;
    if (phase === 'revealed') {
      showcase.current?.focus();
      return;
    }
    if (reducedMotion) {
      setPhase('revealed');
      return;
    }
    setPhase('opening');
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setPhase('revealed');
      void confetti({ particleCount: 95, spread: 80, origin: { y: 0.58 }, colors: ['#d4af37', '#f8f5ec', '#b91c1c'], disableForReducedMotion: true });
    }, 480);
  }

  return (
    <>
      <WelcomeSection onReveal={reveal} opening={phase === 'opening'} revealed={phase === 'revealed'} reducedMotion={reducedMotion} />
      <motion.section
        id="prize-showcase"
        ref={showcase}
        className="showcase shell"
        aria-labelledby="showcase-title"
        tabIndex={-1}
        hidden={phase !== 'revealed'}
        initial={false}
        animate={phase === 'revealed' ? { opacity: 1 } : { opacity: 0, transition: { duration: 0 } }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <h2 id="showcase-title" className="sr-only">Proposed gifts and delivery details</h2>
        {phase === 'revealed' && children}
      </motion.section>
    </>
  );
}
