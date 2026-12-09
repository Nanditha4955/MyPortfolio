import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  X,
} from 'lucide-react';
import { MagneticButton, SectionHeader, TiltCard, viewportConfig } from './MotionPrimitives';

export default function Resume() {
  const [modalOpen, setModalOpen] = useState(false);
  const resumeUrl = `${import.meta.env.BASE_URL}Nanditha_M_Resume.pdf`;

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const highlights = [
    'B.Tech CSE (2022–2026) • CGPA 7.53/10',
    'Minor in Robotics & Automation',
    '3 Internships & Verified Certifications',
  ];

  return (
    <section id="resume" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Curriculum Vitae"
        title="Resume & Download"
        subtitle="Preview or download my latest resume covering full-stack development, internships, academic projects, and certifications."
      />

      {/* Summary Action Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
        transition={{ duration: 0.5 }}
      >
        <TiltCard maxTilt={2}>
          <div className="relative rounded-3xl border border-slate-800/85 bg-[#080d20]/85 backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br from-violet-600/20 to-sky-500/15 blur-3xl pointer-events-none" />

            <div className="relative space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#050816] border border-slate-800 text-xs font-mono text-sky-300">
                <FileText className="w-3.5 h-3.5 text-violet-400" />
                <span>Nanditha_M_Resume.pdf</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Nanditha M — Software Developer Resume
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Includes hands-on experience in React, Node.js, .NET, Python, PHP, and MySQL,
                along with enterprise CRM internship contributions and AWS/NPTEL/Infosys
                credentials.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#050816]/90 border border-slate-800 text-xs font-mono text-slate-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="relative flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
              <MagneticButton
                as="a"
                href={resumeUrl}
                download="Nanditha_M_Resume.pdf"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-sm font-semibold text-white shadow-[0_0_26px_rgba(124,58,237,0.4)] transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-slate-700/80 bg-[#050816]/90 hover:border-violet-400/60 hover:bg-[#0d1430] text-sm font-semibold text-slate-100 transition cursor-pointer"
              >
                <Eye className="w-4 h-4 text-sky-400" />
                <span>Preview Fullscreen</span>
              </MagneticButton>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-mono text-slate-400 hover:text-white transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in New Tab</span>
              </a>
            </div>
          </div>
        </TiltCard>
      </motion.div>

      {/* Embedded Live Resume Document Viewer */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-8 rounded-3xl border border-slate-800/85 bg-[#070b1c]/90 backdrop-blur-xl overflow-hidden shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-[#050816] border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
            <span className="text-sm font-semibold text-white font-mono">
              Nanditha_M_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-mono border border-slate-800 transition cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-sky-400" />
              <span>Fullscreen</span>
            </button>
            <a
              href={resumeUrl}
              download="Nanditha_M_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white text-xs font-semibold transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>

        <div className="w-full h-[620px] bg-[#040712]">
          <object
            data={`${resumeUrl}#toolbar=1&navpanes=0`}
            type="application/pdf"
            className="w-full h-full border-none"
          >
            <iframe
              src={resumeUrl}
              className="w-full h-full border-none"
              title="Nanditha M Resume Preview"
            />
          </object>
        </div>
      </motion.div>

      {/* Fullscreen Resume Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#02040a]/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[90vh] rounded-3xl border border-slate-800 bg-[#070b1c] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#050816]">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-violet-400" />
                  <span className="font-display text-sm sm:text-base font-bold text-white">
                    Nanditha M — Resume
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={resumeUrl}
                    download="Nanditha_M_Resume.pdf"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-semibold transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open Resume in New Tab"
                    className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    aria-label="Close Resume Preview"
                    className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-[#040712]">
                <object
                  data={`${resumeUrl}#toolbar=1&navpanes=0`}
                  type="application/pdf"
                  className="w-full h-full border-none"
                >
                  <iframe
                    src={resumeUrl}
                    className="w-full h-full border-none"
                    title="Nanditha M Fullscreen Resume"
                  />
                </object>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
