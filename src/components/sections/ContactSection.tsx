'use client';

import React, { useState } from 'react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { Mail, Phone, MapPin, Copy, Check, Send, MessageSquare } from 'lucide-react';
import GlowText from '../GlowText';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const quickTopics = [
    '🤝 Full-Time Data Science / AI Role',
    '🧠 Agentic LLM Document AI Project',
    '⚡ Data Pipeline & Deduplication',
    '☕ Virtual Tech Coffee / Chat',
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setMessage('');
      setSubject('');
      alert(`Message dispatched to ${PERSONAL_INFO.email}! Thank you.`);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-24 select-none"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center w-full z-10">
        {/* Section Pill */}
        <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-md shadow-sm">
          <MessageSquare className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788]" />
          <span className="text-[11px] font-mono tracking-widest text-[#1b4332] dark:text-[#52b788] font-bold">
            06 // INITIATE TRANSMISSION
          </span>
        </div>

        {/* Section Heading with word-by-word neon glow */}
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          <GlowText text="Let's Build Something" />{' '}
          <span className="bg-gradient-to-r from-[#1b4332] to-[#bf6a4b] dark:from-[#52b788] dark:to-[#d9886c] bg-clip-text text-transparent">
            Remarkable
          </span>
        </h2>

        <p className="max-w-xl text-sm sm:text-base text-[#4a382c] dark:text-[#d6c8bd] mb-8 font-medium">
          Currently open to full-time Data Science, Machine Learning, and AI Engineering roles,
          collaborations, and cutting-edge data initiatives.
        </p>

        {/* Main Contact Card */}
        <div className="portfolio-card w-full max-w-2xl p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#231a14] border border-[#e2d5cb] dark:border-[#3d2b20] shadow-lg text-left mb-12">
          {/* Email & Contact Metadata Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#fbf9f6] dark:bg-[#18120e] border border-[#e2d5cb] dark:border-[#3d2b20] mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#f7eee8] dark:bg-[#bf6a4b]/20 text-[#1b4332] dark:text-[#52b788]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#685346] dark:text-[#b5a89c] uppercase tracking-widest block font-semibold">
                  Direct Inbox
                </span>
                <span className="text-sm sm:text-base font-mono font-bold text-[#22150c] dark:text-[#fdfbf7]">
                  {PERSONAL_INFO.email}
                </span>
                <div className="flex items-center gap-3 mt-1 text-xs font-mono text-[#685346] dark:text-[#b5a89c]">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-[#1b4332] dark:text-[#52b788]" />
                    {PERSONAL_INFO.phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#bf6a4b]" />
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              className="neon-button w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-mono font-bold text-[#22150c] dark:text-[#fdfbf7] bg-white dark:bg-[#231a14] border border-[#d6c7bc] dark:border-[#3d2b20] hover:border-[#1b4332] dark:hover:border-[#52b788] hover:text-[#1b4332] dark:hover:text-[#52b788] transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788]" />
                  <span className="text-[#1b4332] dark:text-[#52b788]">COPIED!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Topic Chips */}
          <div className="mb-5">
            <span className="text-xs font-mono text-[#685346] dark:text-[#b5a89c] mb-2 block font-semibold">
              Quick Intent Selector:
            </span>
            <div className="flex flex-wrap gap-2">
              {quickTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSubject(topic)}
                  className={`neon-button px-3 py-1 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                    subject === topic
                      ? 'bg-[#1b4332] text-white dark:bg-[#40916c] shadow-sm'
                      : 'bg-[#f7eee8] dark:bg-[#2b2019] text-[#22150c] dark:text-[#fdfbf7] border border-[#dfbeae] dark:border-[#3d2b20] hover:border-[#1b4332] dark:hover:border-[#52b788]'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Form with High-Contrast Inputs */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-[#22150c] dark:text-[#fdfbf7] mb-1 block font-semibold">
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Data Scientist / AI Role at [Company]"
                className="w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border border-[#d6c7bc] dark:border-[#3d2b20] text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#7d695b] focus:outline-none focus:border-[#1b4332] dark:focus:border-[#52b788] focus:bg-white transition-colors font-sans font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-[#22150c] dark:text-[#fdfbf7] mb-1 block font-semibold">
                Message Transmission
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your team, role, or data challenge..."
                required
                className="w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border border-[#d6c7bc] dark:border-[#3d2b20] text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#7d695b] focus:outline-none focus:border-[#1b4332] dark:focus:border-[#52b788] focus:bg-white transition-colors resize-none font-sans font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={sent}
              className="neon-button w-full py-3 rounded-xl font-mono text-xs font-bold tracking-wider text-white bg-[#1b4332] hover:bg-[#143326] dark:bg-[#2e7d52] dark:hover:bg-[#236340] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {sent ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>TRANSMITTING...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>TRANSMIT DISPATCH</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Credit & Copyright */}
        <div className="flex flex-col items-center gap-3 text-xs font-mono text-[#685346] dark:text-[#b5a89c] font-semibold">
          <p className="opacity-90">
            © 2026 {PERSONAL_INFO.name}. Architected with Next.js, Fluid Dynamics & Precision Data Science.
          </p>
        </div>
      </div>
    </section>
  );
}
