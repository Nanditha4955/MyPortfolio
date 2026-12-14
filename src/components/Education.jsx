import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader, TiltCard, viewportConfig } from './MotionPrimitives';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Education"
        title="Academic Background"
        subtitle="Strong engineering fundamentals built through Computer Science coursework and project development."
      />

      <div className="grid grid-cols-1 gap-6">
        {EDUCATION.map((edu) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.5 }}
          >
            <TiltCard maxTilt={2.5}>
              <div className="relative rounded-3xl border border-slate-800/85 hover:border-violet-500/40 bg-[#080d20]/85 backdrop-blur-xl p-6 sm:p-8 lg:p-10 overflow-hidden shadow-2xl transition-colors">
                <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-gradient-to-tr from-violet-600/15 to-sky-500/15 blur-3xl pointer-events-none" />

                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 6, scale: 1.06 }}
                      className="p-3.5 rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-violet-500/30 text-violet-300 shrink-0"
                    >
                      <GraduationCap className="w-7 h-7" />
                    </motion.div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
                        Undergraduate Degree
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                        {edu.degree}
                      </h3>
                      <p className="text-slate-300 text-sm sm:text-base mt-1 font-medium">
                        {edu.institution}
                        {edu.period ? ` • ${edu.period}` : ''}
                      </p>
                      {edu.cgpa && (
                        <p className="text-xs font-mono text-slate-400 mt-1.5">
                          {edu.cgpa}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
                    {edu.focus.map((topic) => (
                      <motion.span
                        key={topic}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#050816] border border-slate-800 hover:border-violet-400/50 text-xs font-mono text-slate-300 transition-colors"
                      >
                        <BookOpen className="w-3 h-3 text-violet-400" />
                        <span>{topic}</span>
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
