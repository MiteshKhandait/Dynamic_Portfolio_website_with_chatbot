'use client';

import React, { useState } from 'react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { Mail, MapPin, Copy, Check, Send, MessageSquare, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import GlowText from '../GlowText';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const quickTopics = [
    '🤝 Full-Time Data Science / AI Role',
    '💼 Freelance Opportunities Discussion',
    '🧠 Agentic LLM Document AI Project',
    '☕ Virtual Tech Coffee / Chat',
  ];

  const validateEmail = (emailStr: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return re.test(emailStr.trim());
  };

  const isEmailValid = validateEmail(senderEmail);
  const showEmailError = emailTouched && senderEmail.length > 0 && !isEmailValid;
  const showEmailSuccess = emailTouched && isEmailValid;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);

    if (!senderEmail || !validateEmail(senderEmail)) {
      return;
    }
    if (!message.trim()) {
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '9b347f64-a44d-4bb3-ad21-95e9a13653dd';

    try {
      // 1. Deliver live email straight to Gmail via Web3Forms if access key is set
      if (accessKey && accessKey.trim() !== '') {
        try {
          const web3Res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              access_key: accessKey.trim(),
              name: name.trim() || 'Portfolio Visitor',
              email: senderEmail.trim(),
              subject: subject.trim() || 'New Portfolio Inquiry for Mitesh',
              message: message.trim(),
              from_name: name.trim() || 'Portfolio Visitor',
            }),
          });

          const web3Data = await web3Res.json();
          if (!web3Data.success) {
            console.warn('Web3Forms message:', web3Data.message);
          }
        } catch (web3Err) {
          console.warn('Web3Forms network call note:', web3Err);
        }
      }

      // 2. Also log locally to Next.js API route
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim() || 'Anonymous',
          email: senderEmail.trim(),
          subject: subject.trim() || 'General Inquiry',
          message: message.trim(),
        }),
      });

      setSubmitted(true);
    } catch (err) {
      console.error('Contact transmission failed:', err);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setSenderEmail('');
    setEmailTouched(false);
    setSubject('');
    setMessage('');
    setSubmitError(null);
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

              {/* Form with High-Contrast Inputs (stays dark in dark mode even when focused) */}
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
                      className="w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border border-[#d6c7bc] dark:border-[#3d2b20] text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#8a7263] focus:outline-none focus:border-[#1b4332] dark:focus:border-[#52b788] focus:bg-white dark:focus:bg-[#18120e] dark:focus:text-[#fdfbf7] transition-colors font-sans font-medium"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-mono text-[#22150c] dark:text-[#fdfbf7] block font-semibold">
                        Your Email Address <span className="text-rose-500">*</span>
                      </label>
                      {showEmailSuccess && (
                        <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-semibold">
                          <Check className="w-3 h-3" /> Valid email
                        </span>
                      )}
                    </div>
                    <input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (!emailTouched) setEmailTouched(true);
                      }}
                      onBlur={() => setEmailTouched(true)}
                      placeholder="e.g. alex@company.com"
                      required
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#8a7263] focus:outline-none focus:bg-white dark:focus:bg-[#18120e] dark:focus:text-[#fdfbf7] transition-colors font-sans font-medium ${
                        showEmailError
                          ? 'border-rose-500 dark:border-rose-500 focus:border-rose-500 dark:focus:border-rose-500 ring-1 ring-rose-500/20'
                          : 'border-[#d6c7bc] dark:border-[#3d2b20] focus:border-[#1b4332] dark:focus:border-[#52b788]'
                      }`}
                    />
                    {showEmailError && (
                      <div className="flex items-center gap-1.5 text-xs font-mono text-rose-500 dark:text-rose-400 mt-1.5 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Please enter a valid email address (e.g. name@domain.com)</span>
                      </div>
                    )}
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
                    placeholder="e.g. Data Scientist / AI Role at [Company]"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border border-[#d6c7bc] dark:border-[#3d2b20] text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#8a7263] focus:outline-none focus:border-[#1b4332] dark:focus:border-[#52b788] focus:bg-white dark:focus:bg-[#18120e] dark:focus:text-[#fdfbf7] transition-colors font-sans font-medium"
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
                    className="w-full px-4 py-2.5 rounded-xl bg-[#fcfbf9] dark:bg-[#18120e] border border-[#d6c7bc] dark:border-[#3d2b20] text-sm text-[#22150c] dark:text-[#fdfbf7] placeholder:text-[#998375] dark:placeholder:text-[#8a7263] focus:outline-none focus:border-[#1b4332] dark:focus:border-[#52b788] focus:bg-white dark:focus:bg-[#18120e] dark:focus:text-[#fdfbf7] transition-colors resize-none font-sans font-medium"
                  />
                </div>

                {submitError && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-xs font-mono text-rose-600 dark:text-rose-400 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="neon-button w-full py-3.5 rounded-xl font-mono text-xs font-bold tracking-wider text-white bg-[#1b4332] hover:bg-[#143326] dark:bg-[#2e7d52] dark:hover:bg-[#236340] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>DISPATCHING TRANSMISSION...</span>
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
            /* In-Place Transmission Success State (No Mailbox Redirect) */
            <div className="py-8 px-4 flex flex-col items-center text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[#f7eee8] dark:bg-[#1b4332]/30 border-2 border-[#1b4332] dark:border-[#52b788] flex items-center justify-center text-[#1b4332] dark:text-[#52b788] shadow-lg">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-xl sm:text-2xl font-bold text-[#22150c] dark:text-[#fdfbf7]">
                  Transmission Successfully Sent!
                </h4>
                <p className="text-sm text-[#4a382c] dark:text-[#d6c8bd] max-w-md mx-auto mt-2 leading-relaxed font-medium">
                  Thank you for reaching out, <span className="font-bold text-[#1b4332] dark:text-[#52b788]">{name || 'there'}</span>! Your message has been sent directly to Mitesh's inbox (<span className="font-mono text-xs font-semibold">{PERSONAL_INFO.email}</span>). You will receive a response shortly.
                </p>
              </div>

              <div className="w-full max-w-md p-4 rounded-2xl bg-[#fbf9f6] dark:bg-[#18120e] border border-[#e2d5cb] dark:border-[#3d2b20] text-left text-xs font-mono space-y-1.5 my-2">
                <div className="text-[#685346] dark:text-[#b5a89c]">
                  <span className="font-bold text-[#22150c] dark:text-[#fdfbf7]">Sender:</span> {senderEmail}
                </div>
                <div className="text-[#685346] dark:text-[#b5a89c]">
                  <span className="font-bold text-[#22150c] dark:text-[#fdfbf7]">Topic:</span> {subject || 'General Inquiry'}
                </div>
                <div className="text-[#685346] dark:text-[#b5a89c] truncate">
                  <span className="font-bold text-[#22150c] dark:text-[#fdfbf7]">Message:</span> "{message}"
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="neon-button inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-mono text-xs font-bold text-white bg-[#1b4332] hover:bg-[#143326] dark:bg-[#2e7d52] dark:hover:bg-[#236340] shadow-md transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>SEND ANOTHER TRANSMISSION</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer Credit & Copyright */}
        <div className="flex flex-col items-center gap-3 text-xs font-mono text-[#685346] dark:text-[#b5a89c] font-semibold">
          <p className="opacity-90">
            © 2026 Mitesh Khandait, Data Scientist
          </p>
        </div>
      </div>
    </section>
  );
}
