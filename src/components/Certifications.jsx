import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeader, TiltCard, viewportConfig } from './MotionPrimitives';

function resolveAssetPath(path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const resolvedFile = selectedCert ? resolveAssetPath(selectedCert.certificateFile) : null;
  const isPdf = resolvedFile ? resolvedFile.toLowerCase().endsWith('.pdf') : false;

  return (
    <section
      id="certifications"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <SectionHeader
        eyebrow="Certifications"
        title="Technical Credentials"
        subtitle="Verified learning milestones across full-stack engineering, cloud essentials, AI, and Python."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.48, delay: idx * 0.08 }}
            className="h-full"
          >
            <TiltCard maxTilt={4.5} className="h-full">
              <div className="group h-full rounded-3xl border border-slate-800/85 bg-[#080d20]/85 backdrop-blur-xl p-6 flex flex-col justify-between hover:border-violet-500/50 hover:shadow-[0_14px_40px_rgba(124,58,237,0.18)] transition-all duration-300 shadow-lg">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-violet-500/25 text-violet-300 group-hover:scale-110 transition-transform">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#050816] border border-slate-800 text-sky-300">
                      {cert.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-white leading-snug mb-2 group-hover:text-violet-200 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">{cert.issuer}</p>

                  {cert.issuedDate && (
                    <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                      <Calendar className="w-3 h-3 text-sky-400/80" />
                      <span>{cert.issuedDate}</span>
                    </p>
                  )}
                </div>

                <div className="pt-4 mt-5 border-t border-slate-800/80">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedCert(cert)}
                    className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#050816] hover:bg-gradient-to-r hover:from-violet-600/25 hover:to-blue-600/25 border border-slate-800 hover:border-violet-500/50 text-xs font-mono text-slate-200 hover:text-white transition cursor-pointer"
                  >
                    <span>Show Credential</span>
                    <Eye className="w-3.5 h-3.5 text-violet-400" />
                  </motion.button>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Certificate Viewer Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#02040a]/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl border border-slate-800 bg-[#070b1c] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/90 bg-[#050816]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-300 shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm sm:text-base font-bold text-white truncate">
                      {selectedCert.title}
                    </h3>
                    <p className="text-xs text-slate-400 truncate">
                      {selectedCert.issuer}
                      {selectedCert.issuedDate ? ` • ${selectedCert.issuedDate}` : ''}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close Certificate Viewer"
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {resolvedFile ? (
                  <div className="rounded-2xl border border-slate-800 bg-[#050816] overflow-hidden shadow-inner">
                    {isPdf ? (
                      <iframe
                        src={resolvedFile}
                        title={`${selectedCert.title} Certificate`}
                        className="w-full h-[460px] border-none"
                      />
                    ) : (
                      <motion.img
                        initial={{ opacity: 0.4, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25 }}
                        src={resolvedFile}
                        alt={`${selectedCert.title} Certificate`}
                        className="w-full max-h-[65vh] object-contain mx-auto bg-white/5"
                      />
                    )}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-700/80 bg-gradient-to-br from-[#090f26] via-[#060a19] to-[#110c28] p-8 text-center space-y-3">
                    <div className="mx-auto w-12 h-12 rounded-2xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-300">
                      <FileText className="w-6 h-6" />
                    </div>
                    <p className="font-display text-base font-bold text-white">
                      {selectedCert.title}
                    </p>
                    <p className="text-xs text-slate-400">
                      Certificate file not attached yet.
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#050816] border border-slate-800 text-sky-300">
                    {selectedCert.tag}
                  </span>

                  <div className="flex items-center gap-2.5">
                    {resolvedFile && (
                      <a
                        href={resolvedFile}
                        download
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    )}
                    {selectedCert.certificateUrl && (
                      <a
                        href={selectedCert.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-xs font-semibold text-white transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Verify Online</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
