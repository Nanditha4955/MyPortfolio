import React, { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

const PARTICLES = [
  { id: 1, left: '6%', top: '16%', size: 3, duration: 8.5, delay: 0 },
  { id: 2, left: '15%', top: '62%', size: 2, duration: 10.5, delay: 1.1 },
  { id: 3, left: '25%', top: '28%', size: 4, duration: 12, delay: 0.4 },
  { id: 4, left: '34%', top: '80%', size: 2, duration: 9.5, delay: 1.7 },
  { id: 5, left: '42%', top: '14%', size: 3, duration: 10, delay: 2.0 },
  { id: 6, left: '52%', top: '70%', size: 3, duration: 11.5, delay: 0.8 },
  { id: 7, left: '61%', top: '22%', size: 2, duration: 9, delay: 1.4 },
  { id: 8, left: '70%', top: '52%', size: 3, duration: 13, delay: 0.3 },
  { id: 9, left: '78%', top: '18%', size: 4, duration: 11, delay: 1.9 },
  { id: 10, left: '87%', top: '42%', size: 2, duration: 10, delay: 0.6 },
  { id: 11, left: '92%', top: '76%', size: 3, duration: 10.5, delay: 0.7 },
  { id: 12, left: '12%', top: '88%', size: 3, duration: 12, delay: 2.3 },
  { id: 13, left: '48%', top: '46%', size: 2, duration: 13.5, delay: 1.1 },
  { id: 14, left: '66%', top: '85%', size: 3, duration: 9.5, delay: 0.2 },
  { id: 15, left: '83%', top: '90%', size: 2, duration: 11.5, delay: 1.5 },
  { id: 16, left: '21%', top: '44%', size: 2, duration: 12.5, delay: 0.9 },
];

export default function BackgroundEffects() {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.5 });

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.3 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.3 });

  const cursorGlow = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(139, 92, 246, 0.14), rgba(56, 189, 248, 0.06) 42%, transparent 74%)`;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return undefined;

    const handlePointerMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Base deep navy-black gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#040712] via-[#060b1e] to-[#03050d]" />

      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-75" />

      {/* Rotating subtle orbital ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-48 right-[-12rem] w-[42rem] h-[42rem] rounded-full border border-violet-500/10 border-dashed opacity-60"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[42%] -left-56 w-[38rem] h-[38rem] rounded-full border border-sky-500/10 border-dashed opacity-50"
      />

      {/* Animated ambient gradient orbs */}
      <motion.div
        animate={{
          x: [0, 45, -25, 0],
          y: [0, -30, 22, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-24 w-[35rem] h-[35rem] rounded-full bg-violet-700/20 blur-[130px]"
      />
      <motion.div
        animate={{
          x: [0, -45, 30, 0],
          y: [0, 35, -25, 0],
          scale: [1, 0.94, 1.09, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-32 w-[33rem] h-[33rem] rounded-full bg-blue-600/16 blur-[130px]"
      />
      <motion.div
        animate={{
          x: [0, 30, -35, 0],
          y: [0, -24, 18, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-40 left-1/3 w-[32rem] h-[32rem] rounded-full bg-indigo-700/18 blur-[130px]"
      />

      {/* Lightweight floating particles */}
      {PARTICLES.map((particle) => (
        <motion.span
          key={particle.id}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -28, 0],
            x: [0, particle.id % 2 === 0 ? 8 : -8, 0],
            opacity: [0.16, 0.72, 0.16],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-gradient-to-tr from-violet-400 to-sky-300 shadow-[0_0_10px_rgba(167,139,250,0.5)]"
        />
      ))}

      {/* Subtle desktop cursor spotlight & trailing ring */}
      <motion.div
        style={{ background: cursorGlow }}
        className="hidden md:block absolute inset-0"
      />
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="hidden md:block fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 rounded-full border border-violet-400/35 bg-violet-400/5"
      />
    </div>
  );
}
