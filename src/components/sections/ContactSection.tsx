'use client';

import React, { useState } from 'react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { Mail, MapPin, Copy, Check, Send, MessageSquare, ExternalLink, Sparkles, RefreshCw } from 'lucide-react';
import GlowText from '../GlowText';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [dispatchCopySuccess, setDispatchCopySuccess] = useState(false);

  const quickTopics = [
    '🤝 Full-Time Data Science / AI Role',
    '💼 Freelance Opportunities Discussion',
    '🧠 Agentic LLM Document AI Project',
    '☕ Virtual Tech Coffee / Chat',
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getFormattedBody = () => {
    return `Hi Mitesh,\n\n${message}\n\n---\nSender: ${name || 'Prospective Collaborator'}\nEmail: ${senderEmail || 'Not specified'}`;
  };

  const getGmailUrl = () => {
    const finalSubject = subject || 'Discussion / Collaboration with Mitesh';
    const body = getFormattedBody();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PERSONAL_INFO.email)}&su=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(body)}`;
  };

  const getMailtoUrl = () => {
    const finalSubject = subject || 'Discussion / Collaboration with Mitesh';
    const body = getFormattedBody();
    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDispatch = () => {
    const fullText = `To: ${PERSONAL_INFO.email}\nSubject: ${subject || 'Discussion with Mitesh'}\n\n${getFormattedBody()}`;
    navigator.clipboard.writeText(fullText);
    setDispatchCopySuccess(true);
    setTimeout(() => setDispatchCopySuccess(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message || !senderEmail) return;

    setSubmitting(true);

    try {
      // 1. Post to our API route for server logging/processing
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email: senderEmail,
          subject: subject || 'General Inquiry',
          message,
        }),
      });
    } catch (err) {
      console.warn('API route call completed with fallback:', err);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      // Auto-open client email handler for immediate dispatch
      window.open(getGmailUrl(), '_blank');
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setMessage('');
    setName('');
    setSenderEmail('');
    setSubject('');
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
          Currently open to full-time Data Science and AI Engineering roles, freelance opportunities,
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
                <div className="flex items-center gap-1.5 mt-1 text-xs font-mono text-[#685346] dark:text-[#b5a89c]">
                  <MapPin className="w-3.5 h-3.5 text-[#bf6a4b]" />
                  <span>{PERSONAL_INFO.location}</span>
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

          {!submitted ? (
            <>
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-[#22150c] dark:text-[#fdfbf7] mb-1 block font-semibold">
                      Your Name / Organization
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Morgan / TechCorp"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border border-[#d6c7bc] dark:border-[#3d2b20] text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#7d695b] focus:outline-none focus:border-[#1b4332] dark:focus:border-[#52b788] focus:bg-white transition-colors font-sans font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-[#22150c] dark:text-[#fdfbf7] mb-1 block font-semibold">
                      Your Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="e.g. alex@company.com"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border border-[#d6c7bc] dark:border-[#3d2b20] text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#7d695b] focus:outline-none focus:border-[#1b4332] dark:focus:border-[#52b788] focus:bg-white transition-colors font-sans font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-[#22150c] dark:text-[#fdfbf7] mb-1 block font-semibold">
                    Subject / Project
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Data Science / AI Role at [Company]"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border border-[#d6c7bc] dark:border-[#3d2b20] text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#7d695b] focus:outline-none focus:border-[#1b4332] dark:focus:border-[#52b788] focus:bg-white transition-colors font-sans font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#22150c] dark:text-[#fdfbf7] mb-1 block font-semibold">
                    Message Transmission <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your role, team, freelance project, or data challenge..."
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border border-[#d6c7bc] dark:border-[#3d2b20] text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#7d695b] focus:outline-none focus:border-[#1b4332] dark:focus:border-[#52b788] focus:bg-white transition-colors resize-none font-sans font-medium"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="neon-button w-full py-3.5 rounded-xl font-mono text-xs font-bold tracking-wider text-white bg-[#1b4332] hover:bg-[#143326] dark:bg-[#2e7d52] dark:hover:bg-[#236340] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin text-emerald-400" />
                      <span>DISPATCHING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>TRANSMIT DISPATCH TO MITESH</span>
                    </>
                  )}
                </button>
              </form>
            </>
          ) : (
            /* Post-Submission Interactive Delivery Hub */
            <div className="py-4 space-y-6 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-[#f7eee8] dark:bg-[#1b4332]/20 border border-[#dfbeae] dark:border-[#52b788]/30 flex items-start gap-3">
                <Check className="w-6 h-6 text-[#1b4332] dark:text-[#52b788] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-base font-bold text-[#22150c] dark:text-[#fdfbf7]">
                    Dispatch Formatted & Ready for Delivery!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4a382c] dark:text-[#d6c8bd] mt-1 leading-relaxed">
                    A direct Gmail compose window was launched in a new tab. You can also send using your preferred email client below:
                  </p>
                </div>
              </div>

              {/* Delivery Action Triggers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={getGmailUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neon-button p-3.5 rounded-xl bg-[#1b4332] hover:bg-[#143326] dark:bg-[#2e7d52] dark:hover:bg-[#236340] text-white flex items-center justify-between font-mono text-xs font-bold shadow-md"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>LAUNCH GMAIL WEB</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <a
                  href={getMailtoUrl()}
                  className="neon-button p-3.5 rounded-xl bg-white dark:bg-[#231a14] border border-[#d6c7bc] dark:border-[#3d2b20] hover:border-[#1b4332] dark:hover:border-[#52b788] text-[#22150c] dark:text-[#fdfbf7] flex items-center justify-between font-mono text-xs font-bold shadow-sm"
                >
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4 text-[#1b4332] dark:text-[#52b788]" />
                    <span>DEFAULT MAIL APP</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>

              {/* Copy Full Formatted Dispatch */}
              <div className="flex items-center justify-between pt-4 border-t border-[#e2d5cb] dark:border-[#3d2b20]">
                <button
                  type="button"
                  onClick={handleCopyDispatch}
                  className="neon-button inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold text-[#22150c] dark:text-[#fdfbf7] bg-[#f7eee8] dark:bg-[#2b2019] border border-[#dfbeae] dark:border-[#3d2b20] hover:border-[#1b4332] transition-colors cursor-pointer"
                >
                  {dispatchCopySuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788]" />
                      <span className="text-[#1b4332] dark:text-[#52b788]">DISPATCH COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY DISPATCH BODY</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#685346] dark:text-[#b5a89c] hover:text-[#1b4332] dark:hover:text-[#52b788] transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Send Another</span>
                </button>
              </div>
            </div>
          )}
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
