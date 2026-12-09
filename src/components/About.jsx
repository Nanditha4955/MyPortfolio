import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, Layers, Sparkles } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';
import { SectionHeader, TiltCard, viewportConfig } from './MotionPrimitives';

const PILLAR_ICONS = [Cpu, Layers, Compass, Sparkles];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="About Me"
        title="Turning Ideas Into Practical Software"
        subtitle="A Computer Science and Engineering graduate driven by curiosity, clean architecture, and real-world impact."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Profile Summary Card with 3D tilt */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <TiltCard maxTilt={4}>
            <div className="rounded-3xl border border-slate-800/80 hover:border-violet-500/40 bg-[#080d20]/85 backdrop-blur-xl p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-colors">
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 right-0 w-44 h-44 bg-violet-600/20 blur-3xl rounded-full pointer-events-none"
              />

              <div className="flex items-center gap-4 mb-6">
                <motion.div
                  whileHover={{ rotate: 6, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 flex items-center justify-center font-display font-bold text-xl text-white shadow-[0_0_25px_rgba(124,58,237,0.45)]"
                >
                  NM
                </motion.div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">Nanditha M</h3>
                  <p className="text-sm text-sky-300 font-mono">B.Tech CSE Graduate</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I&apos;m a <span className="text-white font-medium">Computer Science and Engineering graduate</span>{' '}
                  who enjoys building thoughtful, reliable software across both{' '}
                  <span className="text-violet-300 font-medium">frontend and backend</span> layers.
                </p>
                <p>
                  Through my internship work on <span className="text-sky-300 font-medium">CRM applications</span>,
                  I gained firsthand experience designing user-facing modules, handling structured data flows,
                  and aligning code with business requirements.
                </p>
                <p className="text-slate-400">
                  I thrive on learning new technologies, sharpening my full-stack craft, and creating practical
                  digital solutions to real-world problems.
                </p>
              </div>

              <div className="mt-7 pt-6 border-t border-slate-800/80 grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-2xl bg-[#050816]/80 border border-slate-800/70">
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Focus</p>
                  <p className="text-sm font-semibold text-white mt-1">Full-Stack Web</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#050816]/80 border border-slate-800/70">
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Domain Exp</p>
                  <p className="text-sm font-semibold text-white mt-1">CRM Workflows</p>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Animated Engineering Timeline */}
        <div className="lg:col-span-7 relative pl-6 sm:pl-8 space-y-6">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/80 via-blue-500/50 to-transparent"
          />

          {ABOUT_HIGHLIGHTS.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.48, delay: idx * 0.09 }}
                whileHover={{ x: 4 }}
                className="relative group rounded-2xl border border-slate-800/80 bg-[#080d20]/75 hover:bg-[#0b122b]/95 hover:border-violet-500/45 p-5 sm:p-6 transition-all duration-300"
              >
                <span className="absolute -left-[1.85rem] sm:-left-[2.15rem] top-6 w-3.5 h-3.5 rounded-full bg-[#040712] border-2 border-violet-400 group-hover:scale-125 group-hover:border-sky-400 transition-transform shadow-[0_0_12px_rgba(167,139,250,0.5)]" />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300 group-hover:scale-110 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
                        {item.subtitle}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-500">{item.phase}</span>
                </div>

                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
