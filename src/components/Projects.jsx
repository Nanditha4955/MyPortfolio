import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, Eye, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeader, TiltCard, viewportConfig } from './MotionPrimitives';
import { ProjectPreviewModal, ProjectVisualPreview } from './ProjectPreview';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Featured Projects"
        title="Selected Works & Engineering Builds"
        subtitle="A showcase of React web applications, enterprise CRM workflows, and AI-agent interview evaluation."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.5, delay: idx * 0.09 }}
            className="h-full"
          >
            <TiltCard maxTilt={4} className="h-full">
              <div className="group h-full rounded-3xl border border-slate-800/85 bg-[#080d20]/85 backdrop-blur-xl overflow-hidden flex flex-col justify-between shadow-xl hover:border-violet-500/50 hover:shadow-[0_18px_55px_rgba(124,58,237,0.2)] transition-all duration-300">
                <div>
                  {/* Visual Preview Thumbnail */}
                  <div className="relative h-48 border-b border-slate-800/80 overflow-hidden">
                    <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                      <ProjectVisualPreview type={project.previewType} />
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#040712]/80 backdrop-blur-md border border-slate-700/80 text-[11px] font-mono text-slate-200 hover:text-white hover:border-violet-400 transition cursor-pointer"
                    >
                      <Eye className="w-3 h-3 text-violet-400" />
                      <span>Preview</span>
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400 font-semibold">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/25">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-2.5 group-hover:text-violet-200 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-400 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 mb-5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-xs text-slate-300 flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-6 pb-6 pt-4 border-t border-slate-800/70 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-[#050816] border border-slate-800 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#050816] hover:bg-slate-900 border border-slate-700/80 text-xs font-medium text-slate-200 hover:text-white transition"
                      >
                        <Github className="w-3.5 h-3.5 text-violet-400" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#050816] hover:bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white transition cursor-pointer"
                      >
                        {project.previewType === 'ai-interview' ? (
                          <>
                            <Bot className="w-3.5 h-3.5 text-violet-400" />
                            <span>AI Simulation</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5 text-sky-400" />
                            <span>Module Preview</span>
                          </>
                        )}
                      </button>
                    )}

                    {project.id === 'expense-tracker' && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-xs font-semibold text-white ml-auto shadow-[0_0_16px_rgba(124,58,237,0.3)] transition cursor-pointer"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </div>

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
