import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Layers,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { TYPING_ROLES } from '../data/portfolioData';
import { MagneticButton, TiltCard } from './MotionPrimitives';

const CODE_SNIPPETS = {
  'Developer.jsx': [
    { line: '01', code: 'const developer = {', color: 'text-violet-300' },
    { line: '02', code: '  name: "Nanditha M",', color: 'text-sky-300' },
    { line: '03', code: '  role: "Full-Stack Developer",', color: 'text-slate-200' },
    { line: '04', code: '  stack: ["React", "Node.js", "Java", "Python", "MySQL"],', color: 'text-indigo-300' },
    { line: '05', code: '  focus: "Reliable & user-friendly software",', color: 'text-slate-300' },
    { line: '06', code: '};', color: 'text-violet-300' },
  ],
  'CRMService.js': [
    { line: '01', code: '// INDBIN CRM RBAC & Module Config', color: 'text-slate-500' },
    { line: '02', code: 'async function configureCRMModules(role, modules) {', color: 'text-sky-300' },
    { line: '03', code: '  const access = await verifyRoleAccess(role);', color: 'text-slate-200' },
    { line: '04', code: '  const sync = await mysqlPool.query(modules, access);', color: 'text-violet-300' },
    { line: '05', code: '  return { configured: true, status: sync.state };', color: 'text-indigo-300' },
    { line: '06', code: '}', color: 'text-sky-300' },
  ],
  'AIAgent.py': [
    { line: '01', code: '# Mock Interview AI Evaluation', color: 'text-slate-500' },
    { line: '02', code: 'def evaluate_response(transcript: str) -> dict:', color: 'text-sky-300' },
    { line: '03', code: '    clarity = analyze_articulation(transcript)', color: 'text-slate-200' },
    { line: '04', code: '    relevance = score_keywords(transcript)', color: 'text-violet-300' },
    { line: '05', code: '    return {"clarity": clarity, "relevance": relevance}', color: 'text-indigo-300' },
  ],
};

function useTypewriter(words, typingSpeed = 70, deletingSpeed = 40, pauseMs = 1400) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    let timeout;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentWord.slice(0, prev.length - 1)
              : currentWord.slice(0, prev.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const typedRole = useTypewriter(TYPING_ROLES);
  const [activeTab, setActiveTab] = useState('Developer.jsx');

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
        {/* Left Column: Staggered Headline & CTAs */}
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-6"
        >
          <motion.div
            variants={heroItem}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-[#0b1128]/80 backdrop-blur-md text-xs font-mono text-slate-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-400" />
            </span>
            <span>Computer Science Engineering Graduate</span>
          </motion.div>

          <motion.div variants={heroItem} className="space-y-3">
            <p className="text-lg sm:text-xl font-medium text-sky-300 tracking-tight">
              Hi, I&apos;m{' '}
              <span className="text-white font-semibold">Nanditha M</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Building{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-400">
                Digital Experiences
              </span>{' '}
              That Make a Difference.
            </h1>
          </motion.div>

          {/* Animated Typing Role */}
          <motion.div
            variants={heroItem}
            className="flex items-center gap-3 text-lg sm:text-2xl font-mono text-slate-200 min-h-[2.25rem]"
          >
            <span className="text-violet-400">&gt;</span>
            <span className="font-semibold bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
              {typedRole}
            </span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.85, repeat: Infinity }}
              className="inline-block w-0.5 h-6 bg-sky-400"
            />
          </motion.div>

          <motion.p
            variants={heroItem}
            className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl"
          >
            I&apos;m passionate about programming, analytical problem-solving, and crafting useful,
            scalable web applications that bridge clean frontend interfaces with dependable
            backend systems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={heroItem} className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton
              as="a"
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 shadow-[0_0_28px_rgba(124,58,237,0.45)] transition cursor-pointer"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-100 border border-slate-700/80 bg-[#090f24]/80 hover:border-violet-400/60 hover:bg-[#0e1635] backdrop-blur-md transition cursor-pointer"
            >
              <Mail className="w-4 h-4 text-sky-400" />
              <span>Contact Me</span>
            </MagneticButton>
          </motion.div>

          {/* Animated Quick Highlights Strip */}
          <motion.div
            variants={heroItem}
            className="grid grid-cols-3 gap-3 sm:gap-5 pt-4 max-w-lg"
          >
            {[
              { value: '3', label: 'Internships' },
              { value: '3+', label: 'Featured Builds' },
              { value: '4', label: 'Certifications' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 340, damping: 20 }}
                className="rounded-2xl border border-slate-800/80 bg-[#080d20]/70 backdrop-blur-md px-3.5 py-3 hover:border-violet-500/40 transition-colors"
              >
                <p className="font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-white to-sky-300 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-[11px] font-mono text-slate-400 mt-0.5">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D-Tilt Developer Coding Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          {/* Ambient glow behind IDE */}
          <motion.div
            animate={{ opacity: [0.45, 0.8, 0.45], scale: [0.98, 1.04, 0.98] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-violet-600/20 via-indigo-500/15 to-sky-500/20 blur-2xl pointer-events-none"
          />

          {/* Floating decorative badges */}
          <motion.div
            animate={{ y: [-7, 7, -7] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border border-violet-500/35 bg-[#0b1026]/90 backdrop-blur-md shadow-xl absolute -top-5 -left-4 z-20"
          >
            <Layers className="w-4 h-4 text-violet-400" />
            <span className="text-xs font-mono text-slate-200">React + Tailwind</span>
          </motion.div>

          <motion.div
            animate={{ y: [5, -5, 5], x: [0, 3, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-500/35 bg-[#0b1026]/90 backdrop-blur-md shadow-xl absolute top-1/2 -right-5 z-20"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span className="text-[11px] font-mono text-slate-200">MERN Stack</span>
          </motion.div>

          <motion.div
            animate={{ y: [7, -7, 7] }}
            transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border border-sky-500/35 bg-[#0b1026]/90 backdrop-blur-md shadow-xl absolute -bottom-5 -right-3 z-20"
          >
            <Database className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-mono text-slate-200">Node.js · MySQL · MongoDB</span>
          </motion.div>

          <TiltCard maxTilt={6}>
            <div className="relative rounded-2xl border border-slate-800/90 bg-[#070b1c]/95 backdrop-blur-xl shadow-[0_24px_80px_rgba(15,23,42,0.8)] overflow-hidden">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/80 to-sky-400/80" />

              {/* Window chrome */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-[#050816]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-violet-400" />
                  <span>workspace/portfolio</span>
                </div>
              </div>

              {/* Interactive Tab Switcher */}
              <div className="flex items-center gap-1 px-3 pt-2.5 border-b border-slate-800/70 bg-[#060a19] overflow-x-auto">
                {Object.keys(CODE_SNIPPETS).map((tab) => {
                  const active = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`relative px-3 py-1.5 text-xs font-mono rounded-t-lg transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'text-white bg-[#0a1026]'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tab}
                      {active && (
                        <motion.span
                          layoutId="heroCodeTab"
                          className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-violet-400 to-sky-400"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Code Body */}
              <div className="p-5 font-mono text-xs sm:text-[13px] leading-6 bg-[#070c1f]/90 min-h-[210px]">
                {CODE_SNIPPETS[activeTab].map((row, idx) => (
                  <motion.div
                    key={`${activeTab}-${row.line}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: idx * 0.045 }}
                    className="flex gap-4"
                  >
                    <span className="text-slate-600 select-none w-5 text-right">{row.line}</span>
                    <span className={`${row.color} break-all`}>{row.code}</span>
                  </motion.div>
                ))}
              </div>

              {/* Architecture Status Footer */}
              <div className="px-4 py-3 border-t border-slate-800/80 bg-[#050816] flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <Code2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Full-Stack Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-violet-400" />
                  <span>UI · API · DB</span>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.6 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden sm:inline-flex items-center gap-1.5 mx-auto mt-12 text-xs font-mono text-slate-400 hover:text-violet-300 transition-colors"
      >
        <span>Scroll to explore</span>
        <ChevronDown className="w-4 h-4" />
      </motion.a>
    </section>
  );
}
