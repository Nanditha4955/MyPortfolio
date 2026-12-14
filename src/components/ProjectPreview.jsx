import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  ExternalLink,
  Eye,
  Github,
  MapPin,
  Mic,
  Plus,
  Sparkles,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';

const WAVE_BARS = [14, 24, 18, 30, 22, 28, 16, 26, 20, 14];

const INTERVIEW_SAMPLES = [
  {
    prompt: 'Explain how you structure a full-stack React + API flow.',
    feedback: 'Clear modular separation, strong mention of state & REST layers.',
    scores: [
      { label: 'Articulation', value: 'High' },
      { label: 'Keywords', value: 'Matched' },
      { label: 'Structure', value: 'Cohesive' },
    ],
  },
  {
    prompt: 'How do you handle relational data in MySQL for CRM modules?',
    feedback: 'Concise explanation of normalized tables and indexed joins.',
    scores: [
      { label: 'Articulation', value: 'Clear' },
      { label: 'Keywords', value: 'Matched' },
      { label: 'Structure', value: 'Focused' },
    ],
  },
];

/**
 * Custom bespoke UI preview mockups for each project card & modal.
 */
export function ProjectVisualPreview({ type, interactive = false }) {
  const [demoItems, setDemoItems] = useState([
    { id: 1, title: 'Freelance UI Project', amount: 1200, kind: 'income' },
    { id: 2, title: 'Cloud Hosting', amount: 180, kind: 'expense' },
    { id: 3, title: 'Design Assets', amount: 95, kind: 'expense' },
  ]);
  const [entryTitle, setEntryTitle] = useState('');
  const [entryAmount, setEntryAmount] = useState('');
  const [entryKind, setEntryKind] = useState('expense');
  const [sampleIdx, setSampleIdx] = useState(0);

  if (type === 'expense') {
    const income = demoItems
      .filter((i) => i.kind === 'income')
      .reduce((sum, i) => sum + i.amount, 0);
    const expense = demoItems
      .filter((i) => i.kind === 'expense')
      .reduce((sum, i) => sum + i.amount, 0);
    const balance = income - expense;

    const handleAdd = (e) => {
      e.preventDefault();
      const num = parseFloat(entryAmount);
      if (!entryTitle.trim() || Number.isNaN(num) || num <= 0) return;
      setDemoItems((prev) => [
        { id: Date.now(), title: entryTitle.trim(), amount: num, kind: entryKind },
        ...prev,
      ]);
      setEntryTitle('');
      setEntryAmount('');
    };

    const handleDelete = (id) => {
      setDemoItems((prev) => prev.filter((item) => item.id !== id));
    };

    return (
      <div className="w-full h-full bg-gradient-to-br from-[#090f26] via-[#070b1c] to-[#110c28] p-4 flex flex-col justify-between text-left">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-violet-500/20 text-violet-300">
              <Wallet className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-white">Expense Tracker</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
            React UI
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="p-2 rounded-xl bg-[#050816]/90 border border-slate-800">
            <p className="text-[10px] text-slate-400">Balance</p>
            <p className="text-xs sm:text-sm font-bold text-white font-mono">
              ${balance.toFixed(0)}
            </p>
          </div>
          <div className="p-2 rounded-xl bg-[#050816]/90 border border-slate-800">
            <p className="text-[10px] text-emerald-400">Income</p>
            <p className="text-xs sm:text-sm font-bold text-emerald-300 font-mono">
              +${income.toFixed(0)}
            </p>
          </div>
          <div className="p-2 rounded-xl bg-[#050816]/90 border border-slate-800">
            <p className="text-[10px] text-rose-400">Expenses</p>
            <p className="text-xs sm:text-sm font-bold text-rose-300 font-mono">
              -${expense.toFixed(0)}
            </p>
          </div>
        </div>

        {interactive && (
          <form onSubmit={handleAdd} className="grid grid-cols-12 gap-2 mb-3">
            <input
              type="text"
              value={entryTitle}
              onChange={(e) => setEntryTitle(e.target.value)}
              placeholder="Item name"
              className="col-span-5 px-2.5 py-1.5 rounded-lg bg-[#050816] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-400"
            />
            <input
              type="number"
              min="1"
              step="any"
              value={entryAmount}
              onChange={(e) => setEntryAmount(e.target.value)}
              placeholder="Amount"
              className="col-span-3 px-2.5 py-1.5 rounded-lg bg-[#050816] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-400"
            />
            <select
              value={entryKind}
              onChange={(e) => setEntryKind(e.target.value)}
              className="col-span-2 px-1.5 py-1.5 rounded-lg bg-[#050816] border border-slate-700 text-xs text-slate-200 focus:outline-none"
            >
              <option value="expense">Exp</option>
              <option value="income">Inc</option>
            </select>
            <button
              type="submit"
              className="col-span-2 inline-flex items-center justify-center rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition"
              title="Add entry"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        <div className="space-y-1.5 overflow-hidden">
          {demoItems.slice(0, interactive ? 5 : 3).map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#050816]/80 border border-slate-800/80 text-[11px]"
            >
              <span className="text-slate-200 truncate pr-2">{item.title}</span>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`font-mono font-semibold ${
                    item.kind === 'income' ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {item.kind === 'income' ? '+' : '-'}${item.amount}
                </span>
                {interactive && (
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="text-slate-500 hover:text-rose-400 transition"
                    aria-label={`Delete ${item.title}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'bus-tracking') {
    const stops = [
      { label: 'Route A • Main Gate', status: 'Departed', color: 'text-emerald-300 bg-emerald-500/15' },
      { label: 'Junction Stop #2', status: 'On Time', color: 'text-sky-300 bg-sky-500/15' },
      { label: 'Campus Arrival', status: 'Live GPS', color: 'text-violet-300 bg-violet-500/15' },
    ];

    return (
      <div className="w-full h-full bg-gradient-to-br from-[#071026] via-[#060a1c] to-[#120b29] p-4 flex flex-col justify-between text-left">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-sky-500/20 text-sky-300">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-white">Bus Tracker</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30">
            GPS · Live
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="p-2.5 rounded-xl bg-[#050816]/90 border border-slate-800">
            <p className="text-[10px] text-slate-400">Telemetry</p>
            <p className="text-xs font-semibold text-white mt-0.5">Real-Time Updates</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#050816]/90 border border-slate-800">
            <p className="text-[10px] text-slate-400">Architecture</p>
            <p className="text-xs font-semibold text-sky-300 mt-0.5">Java · Firebase</p>
          </div>
        </div>

        <div className="space-y-1.5">
          {stops.map((stop) => (
            <div
              key={stop.label}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#050816]/85 border border-slate-800/80 text-[11px]"
            >
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />
                <span>{stop.label}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${stop.color}`}>
                {stop.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const activeSample = INTERVIEW_SAMPLES[sampleIdx];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0e0b29] via-[#070b1e] to-[#08152c] p-4 flex flex-col justify-between text-left">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-violet-500/20 text-violet-300">
            <Bot className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold text-white">AI Mock Interview</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
          <Sparkles className="w-2.5 h-2.5" />
          <span>NLP + Speech</span>
        </span>
      </div>

      {/* Live Speech Waveform Simulation */}
      <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-[#050816]/90 border border-slate-800 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="p-1.5 rounded-lg bg-violet-600/25 text-violet-300 shrink-0">
            <Mic className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] text-slate-200 truncate">{activeSample.prompt}</span>
        </div>
        <div className="flex items-end gap-0.5 h-6 shrink-0">
          {WAVE_BARS.map((height, idx) => (
            <motion.span
              key={idx}
              animate={{ height: [6, height * 0.7, 8] }}
              transition={{
                duration: 0.9 + (idx % 3) * 0.25,
                repeat: Infinity,
                delay: idx * 0.08,
                ease: 'easeInOut',
              }}
              className="w-1 rounded-full bg-gradient-to-t from-violet-500 to-sky-400"
            />
          ))}
        </div>
      </div>

      {interactive && (
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-[11px] text-slate-300 italic">{activeSample.feedback}</p>
          <button
            type="button"
            onClick={() => setSampleIdx((prev) => (prev + 1) % INTERVIEW_SAMPLES.length)}
            className="px-2.5 py-1 rounded-lg bg-violet-600/25 hover:bg-violet-600/40 border border-violet-500/30 text-[10px] font-mono text-violet-200 shrink-0 transition cursor-pointer"
          >
            Next Prompt
          </button>
        </div>
      )}

      {/* Evaluation Pills */}
      <div className="grid grid-cols-3 gap-2">
        {activeSample.scores.map((item) => (
          <div
            key={item.label}
            className="px-2.5 py-1.5 rounded-lg bg-[#050816]/85 border border-slate-800/80"
          >
            <p className="text-[10px] text-slate-400">{item.label}</p>
            <p className="text-[11px] font-mono font-semibold text-sky-300 mt-0.5">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectPreviewModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#02040a]/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-[#070b1c] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/90 bg-[#050816]">
              <div className="flex items-center gap-2.5">
                <Eye className="w-4 h-4 text-violet-400" />
                <h3 className="font-display text-base sm:text-lg font-bold text-white">
                  {project.title} — Interactive Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Preview"
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="rounded-2xl border border-slate-800 overflow-hidden min-h-[250px]">
                <ProjectVisualPreview type={project.previewType} interactive />
              </div>

              <div className="space-y-3">
                <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-[#050816] border border-slate-800 text-xs font-mono text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
                <span className="text-xs font-mono text-slate-400">
                  {project.previewType === 'expense'
                    ? 'Interactive UI demo above — live deployment link placeholder'
                    : project.previewType === 'ai-interview'
                    ? 'Interactive AI agent speech-evaluation simulation'
                    : 'Real-time Java & Firebase GPS tracking preview'}
                </span>

                <div className="flex items-center gap-2.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white transition"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-xs font-semibold text-white transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
