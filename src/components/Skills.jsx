import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Database, Layout, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader, TiltCard, staggerContainer, staggerItem, viewportConfig } from './MotionPrimitives';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Code2,
  database: Database,
  tools: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills & Technologies"
          subtitle="Core languages, frameworks, databases, and developer tooling I use to build complete applications."
        />

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6 md:mb-14">
          {[{ id: 'all', title: 'All' }, ...SKILL_CATEGORIES].map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition cursor-pointer ${
                  active ? 'text-white' : 'bg-[#080d20] text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillsFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 shadow-[0_0_18px_rgba(124,58,237,0.4)] -z-10"
                  />
                )}
                {cat.title}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
              >
                <TiltCard maxTilt={4} className="h-full">
                  <div
                    className={`group relative h-full rounded-3xl border border-slate-800/80 ${category.border} bg-[#080d20]/85 backdrop-blur-xl p-6 sm:p-7 transition-all duration-300 overflow-hidden shadow-xl`}
                  >
                    <div
                      className={`absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${category.accent} blur-3xl opacity-50 group-hover:opacity-95 transition-opacity pointer-events-none`}
                    />

                    <div className="relative flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3.5">
                        <motion.div
                          whileHover={{ rotate: 8, scale: 1.08 }}
                          className={`p-3 rounded-2xl bg-[#050816] border border-slate-800 ${category.iconColor}`}
                        >
                          <Icon className="w-5 h-5" />
                        </motion.div>
                        <div>
                          <h3 className="font-display text-xl font-bold text-white">{category.title}</h3>
                          <p className="text-xs font-mono text-slate-400">
                            {category.skills.length} technologies
                          </p>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="visible"
                      viewport={viewportConfig}
                      className="relative flex flex-wrap gap-2.5"
                    >
                      {category.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          variants={staggerItem}
                          whileHover={{ scale: 1.07, y: -3 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#050816]/90 border border-slate-800/90 hover:border-violet-400/60 text-xs sm:text-sm font-mono text-slate-200 hover:text-white shadow-sm cursor-default transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet-400 to-sky-400" />
                          <span>{skill}</span>
                        </motion.span>
                      ))}
                    </motion.div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
