import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeader, TiltCard, viewportConfig } from './MotionPrimitives';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Experience"
        title="Internships & Industry Track"
        subtitle="Hands-on experience across enterprise CRM development, AI-assisted UI/UX design, and Python automation."
      />

      <div className="relative pl-6 sm:pl-10">
        {/* Animated Vertical Timeline Line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={viewportConfig}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ originY: 0 }}
          className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-violet-500 via-sky-500/60 to-transparent rounded-full"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Animated Pulsing Timeline Indicator */}
              <span className="absolute -left-[1.95rem] sm:-left-[2.65rem] top-8 flex h-5 w-5 items-center justify-center rounded-full bg-[#040712] border-2 border-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.6)] z-10">
                <motion.span
                  animate={{ scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.4 }}
                  className="w-2 h-2 rounded-full bg-sky-400"
                />
              </span>

              <TiltCard maxTilt={2.5}>
                <div className="rounded-3xl border border-slate-800/85 bg-[#080d20]/85 backdrop-blur-xl p-6 sm:p-8 shadow-2xl hover:border-violet-500/45 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: -6, scale: 1.06 }}
                        className="p-3 rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-violet-500/30 text-violet-300 shrink-0"
                      >
                        <Briefcase className="w-6 h-6" />
                      </motion.div>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sky-300 font-medium text-sm sm:text-base mt-0.5">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
                      {exp.period && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-[#050816] text-slate-300 border border-slate-800">
                          <Calendar className="w-3.5 h-3.5 text-sky-400" />
                          <span>{exp.period}</span>
                        </span>
                      )}
                      <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono bg-violet-500/10 text-violet-300 border border-violet-500/30">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 my-5">
                    {exp.stack.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.06, y: -2 }}
                        className="px-3 py-1 rounded-lg bg-[#050816] border border-slate-800 hover:border-violet-400/50 text-xs font-mono text-slate-200 transition-colors"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Contributions */}
                  <ul className="space-y-3">
                    {exp.points.map((point, pointIdx) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={viewportConfig}
                        transition={{ duration: 0.38, delay: 0.08 + pointIdx * 0.055 }}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
