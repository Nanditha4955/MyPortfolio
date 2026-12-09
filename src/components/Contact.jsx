import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { MagneticButton, SectionHeader, viewportConfig } from './MotionPrimitives';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = formState.subject.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusMessage('Please fill in your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(trimmedSubject || `Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );

    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setStatusMessage('Opening your default email client to send the message.');
  };

  const contactCards = [
    {
      label: 'Email',
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
      icon: Mail,
      accent: 'text-violet-400',
      external: false,
    },
    {
      label: 'LinkedIn',
      value: CONTACT_INFO.linkedinLabel,
      href: CONTACT_INFO.linkedin,
      icon: Linkedin,
      accent: 'text-sky-400',
      external: true,
    },
    {
      label: 'GitHub',
      value: CONTACT_INFO.githubLabel,
      href: CONTACT_INFO.github,
      icon: Github,
      accent: 'text-indigo-400',
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Contact"
        title="Let's Build Together"
        subtitle="Have an opportunity or an interesting project in mind? Let's connect!"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Direct Contact Links */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-4"
        >
          {contactCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="flex items-center justify-between gap-4 p-5 rounded-2xl border border-slate-800/85 bg-[#080d20]/85 backdrop-blur-xl hover:border-violet-500/40 transition-colors"
              >
                <a
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noreferrer' : undefined}
                  className="flex items-center gap-4 min-w-0 flex-1 group"
                >
                  <div className={`p-3 rounded-xl bg-[#050816] border border-slate-800 ${card.accent} shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {card.label}
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white group-hover:text-violet-300 transition-colors truncate">
                      {card.value}
                    </p>
                  </div>
                </a>

                {card.label === 'Email' && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2.5 rounded-xl bg-[#050816] border border-slate-800 text-slate-300 hover:text-white hover:border-violet-500/40 transition shrink-0 cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                )}
              </div>
            );
          })}
        </motion.div>

        {/* Right: Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-3xl border border-slate-800/85 bg-[#080d20]/85 backdrop-blur-xl p-6 sm:p-8 shadow-2xl space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-[#050816] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#050816] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={formState.subject}
              onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
              placeholder="Project collaboration or job opportunity"
              className="w-full px-4 py-3 rounded-xl bg-[#050816] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Tell me about your role, project, or idea..."
              className="w-full px-4 py-3 rounded-xl bg-[#050816] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition resize-y"
            />
          </div>

          {statusMessage && (
            <p className="text-xs font-mono text-sky-300" role="status">
              {statusMessage}
            </p>
          )}

          <MagneticButton
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.35)] transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send Message</span>
          </MagneticButton>
        </motion.form>
      </div>
    </section>
  );
}
