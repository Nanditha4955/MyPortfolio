import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export default function Footer() {
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-slate-800/80 bg-[#03050d]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-mono text-slate-400">
            &copy; {new Date().getFullYear()} Nanditha M. Crafted with React, Tailwind CSS &amp; Framer Motion.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white hover:border-violet-500/40 transition"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white hover:border-violet-500/40 transition"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Email"
              className="p-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white hover:border-violet-500/40 transition"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 hover:text-white hover:border-violet-500/40 transition ml-1"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Animated Floating Back-to-Top Button */}
      <AnimatePresence>
        {showFloatingTop && (
          <motion.a
            href="#home"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-[0_0_24px_rgba(124,58,237,0.5)] border border-violet-400/40 transition-shadow"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
