'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Send,
  X,
  RotateCcw,
  ExternalLink,
  Copy,
  Check,
  Volume2
} from 'lucide-react';
import { STARTER_QUESTIONS, ActionLink } from '@/data/recruiterKnowledge';
import { useTheme } from '@/context/ThemeContext';

const Robot3DAvatar = dynamic(() => import('./Robot3DAvatar'), {
  ssr: false,
  loading: () => <div className="w-28 h-32 sm:w-32 sm:h-36" />,
});

/** Crisp vector icon matching the 3D hovering robot mascot for compact chat badges */
function MiniRobotIcon({ className = 'w-5 h-5' }: { className?: string }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const bodyFill = isLight ? '#F9A1B0' : '#F4F7FC';
  const torsoFill = isLight ? '#F9A1B0' : '#EDF1F8';
  const accentFill = isLight ? '#E37D8F' : '#DCE3EE';
  const strokeColor = isLight ? '#C86D7E' : '#CFD7E5';

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Top cap */}
      <rect x="24" y="6" width="16" height="6" rx="3" fill={accentFill} />
      {/* Ear cups */}
      <rect x="6" y="21" width="7" height="14" rx="3.5" fill={accentFill} />
      <rect x="51" y="21" width="7" height="14" rx="3.5" fill={accentFill} />
      {/* Helmet shell */}
      <rect x="10" y="10" width="44" height="32" rx="13" fill={bodyFill} stroke={strokeColor} strokeWidth="1.5" />
      {/* Visor */}
      <rect x="15" y="15" width="34" height="22" rx="8" fill="#071929" />
      {/* Glowing happy cyan crescent eyes */}
      <path d="M21 26.5C21 23 27 23 27 26.5C25 25.5 23 25.5 21 26.5Z" fill="#54F4FF" />
      <path d="M37 26.5C37 23 43 23 43 26.5C41 25.5 39 25.5 37 26.5Z" fill="#54F4FF" />
      {/* Glowing cyan smile */}
      <path d="M28.5 30.5H35.5C35.5 33 33.8 34.5 32 34.5C30.2 34.5 28.5 33 28.5 30.5Z" fill="#54F4FF" />
      {/* Torso */}
      <path d="M20 44C20 42 44 42 44 44C44 52 38 59 32 59C26 59 20 52 20 44Z" fill={torsoFill} stroke={strokeColor} strokeWidth="1.2" />
    </svg>
  );
}

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  actions?: ActionLink[];
  timestamp: string;
  model?: string;
}

const INITIAL_MESSAGE: Message = {
  id: 'init-1',
  sender: 'assistant',
  text: `Hello! I am **Mitesh's AI Recruiter Copilot**.\n\nI can answer questions regarding his **Agentic LLM & Tool-Calling system**, the **319K Udyam Deduplication pipeline** at MITRA (State Data Authority), his **Customer Churn ML model**, or his **academic background & availability**.\n\nFeel free to tap any topic below or ask your own question!`,
  timestamp: 'Just now',
  actions: [
    { label: 'Explore Featured Projects', url: '#projects', type: 'internal' },
    { label: 'Connect on LinkedIn', url: 'https://www.linkedin.com/in/mitesh-khandait-42ba02191/', type: 'external' }
  ]
};

// Simple Markdown Renderer for clean headings, bold text, bullets, and links
function FormattedText({ content }: { content: string }) {
  const lines = content.split('\n');

  return (
    <div className="space-y-2 text-[13.5px] leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={idx} className="h-1.5" />;
        }

        // Heading 3: ### Heading
        if (trimmed.startsWith('### ')) {
          return (
            <h4 key={idx} className="font-bold text-[#bf6a4b] text-[14.5px] tracking-tight mt-1 mb-1">
              {trimmed.replace('### ', '')}
            </h4>
          );
        }

        // Bullet point: * or -
        if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
          const bulletContent = trimmed.slice(2);
          return (
            <div key={idx} className="flex items-start gap-2 pl-1 my-0.5">
              <span className="text-[#bf6a4b] font-bold mt-0.5">•</span>
              <span className="flex-1" dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(bulletContent) }} />
            </div>
          );
        }

        // Numbered list: 1. 2.
        const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1 my-0.5">
              <span className="text-[#bf6a4b] font-semibold text-xs mt-0.5">{numMatch[1]}.</span>
              <span className="flex-1" dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(numMatch[2]) }} />
            </div>
          );
        }

        return (
          <p key={idx} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(trimmed) }} />
        );
      })}
    </div>
  );
}

function parseInlineMarkdown(text: string): string {
  // Bold: **text**
  let parsed = text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-stone-900 dark:text-stone-100">$1</strong>');
  // Inline code: `code`
  parsed = parsed.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 bg-stone-200 dark:bg-stone-800 text-[#bf6a4b] rounded text-xs font-mono">$1</code>');
  // Links: [label](url)
  parsed = parsed.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[#bf6a4b] underline font-medium hover:opacity-80">$1</a>');
  return parsed;
}

// Gentle Web Audio API synthesizer for the arrival chime / notification pop
function playBlimpSound() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const now = ctx.currentTime;

    // Friendly bright chime tone 1 (D5 -> A5)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(587.33, now);
    osc1.frequency.exponentialRampToValueAtTime(880, now + 0.1);
    gain1.gain.setValueAtTime(0.001, now);
    gain1.gain.linearRampToValueAtTime(0.24, now + 0.03);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.35);

    // Tone 2 (A5 -> D6 shimmer pop)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(880, now + 0.08);
    osc2.frequency.exponentialRampToValueAtTime(1174.66, now + 0.18);
    gain2.gain.setValueAtTime(0.001, now + 0.08);
    gain2.gain.linearRampToValueAtTime(0.2, now + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.08);
    osc2.stop(now + 0.45);
  } catch {
    // Autoplay restrictions or audio device busy
  }
}

export default function RecruiterCopilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [limitReached, setLimitReached] = useState(false);
  const [remainingCount, setRemainingCount] = useState<number | null>(null);
  const [hasPoppedIn, setHasPoppedIn] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Trigger arrival chime and welcoming robot bounce
  useEffect(() => {
    let played = false;

    const triggerWelcome = () => {
      if (played) return;
      played = true;
      setHasPoppedIn(true);
      playBlimpSound();
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', triggerWelcome);
      window.removeEventListener('scroll', triggerWelcome);
      window.removeEventListener('keydown', triggerWelcome);
    };

    // Try playing automatically after 1.5s
    const timer = setTimeout(() => {
      triggerWelcome();
    }, 1500);

    // Register user gesture listeners to guarantee sound plays on first interaction
    window.addEventListener('pointerdown', triggerWelcome, { once: true });
    window.addEventListener('scroll', triggerWelcome, { once: true });
    window.addEventListener('keydown', triggerWelcome, { once: true });

    return () => {
      clearTimeout(timer);
      cleanup();
    };
  }, []);

  // Listen to external custom events (e.g. from Navbar "Ask AI" button)
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setTimeout(() => inputRef.current?.focus(), 250);
    };

    window.addEventListener('open-recruiter-copilot', handleOpen);
    return () => window.removeEventListener('open-recruiter-copilot', handleOpen);
  }, []);

  // Auto-scroll on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // Prevent Lenis smooth-scroll from capturing wheel events when the chat modal is open
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lenis) {
      if (isOpen) {
        (window as any).lenis.stop();
      } else {
        (window as any).lenis.start();
      }
    }
    return () => {
      if (typeof window !== 'undefined' && (window as any).lenis) {
        (window as any).lenis.start();
      }
    };
  }, [isOpen]);

  const handleSend = async (questionText?: string) => {
    const query = (questionText || input).trim();
    if (!query || isLoading) return;

    setHasInteracted(true);
    setInput('');

    const userMessage: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query })
      });

      const data = await res.json();

      if (data.limitReached) {
        setLimitReached(true);
      }
      if (typeof data.remaining === 'number') {
        setRemainingCount(data.remaining);
      }

      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: data.answer || "I couldn't retrieve an answer right now. Please feel free to email Mitesh directly at miteshkhandait1601@gmail.com.",
        actions: data.actions || [],
        model: data.model || 'Knowledge Engine',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'assistant',
          text: "I encountered a brief connection issue. You can reach Mitesh directly via the contact form or at **miteshkhandait1601@gmail.com**.",
          actions: [
            { label: 'Jump to Contact Form', url: '#contact', type: 'internal' },
            { label: 'Email Mitesh Directly', url: 'mailto:miteshkhandait1601@gmail.com', type: 'email' }
          ],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setHasInteracted(false);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleActionClick = (action: ActionLink) => {
    if (action.type === 'internal') {
      const targetElement = document.querySelector(action.url);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* --- FLOATING 3D ROBOT MASCOT (Bottom Right) --- */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 30 }}
            transition={{ type: 'spring', damping: 22, stiffness: 300 }}
            className="fixed bottom-3 right-4 sm:bottom-5 sm:right-6 z-40 flex flex-col items-end select-none"
          >
            {/* Interactive Speech Bubble */}
            <motion.button
              onClick={() => {
                playBlimpSound();
                setIsOpen(true);
                setTimeout(() => inputRef.current?.focus(), 250);
              }}
              initial={{ opacity: 0, y: 15, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.6, type: 'spring', damping: 20 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Ask Mitesh's AI Assistant"
              className="group mb-0.5 mr-3 px-3.5 py-1.5 rounded-2xl bg-white/95 dark:bg-[#18120e]/95 text-stone-800 dark:text-stone-100 border border-stone-200 dark:border-stone-700 shadow-xl backdrop-blur-md cursor-pointer flex items-center gap-2 relative before:content-[''] before:absolute before:-bottom-1.5 before:right-8 before:w-3 before:h-3 before:bg-white dark:before:bg-[#18120e] before:rotate-45 before:border-r before:border-b before:border-stone-200 dark:before:border-stone-700"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              <span className="text-xs font-bold tracking-tight text-stone-900 dark:text-stone-100 group-hover:text-[#bf6a4b] transition-colors">
                Hi! I&apos;m Mitesh&apos;s AI
              </span>
              <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-mono font-semibold">
                <Volume2 className="w-2.5 h-2.5" />
                Ask me!
              </span>
            </motion.button>

            {/* Real-Time Interactive 3D Robot Canvas */}
            <div className="relative group flex flex-col items-center">
              {/* Soft Ambient Radial Backlight Aura */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-gradient-to-tr from-[#F9A1B0]/35 via-rose-300/20 to-cyan-500/15 dark:from-cyan-500/25 dark:via-[#bf6a4b]/15 dark:to-emerald-500/20 blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

              <Robot3DAvatar
                onClick={() => {
                  playBlimpSound();
                  setIsOpen(true);
                  setTimeout(() => inputRef.current?.focus(), 250);
                }}
                className="relative z-10 w-28 h-32 sm:w-32 sm:h-36 transition-transform duration-300 group-hover:scale-105 active:scale-95"
              />

              {/* Dynamic Contact Floor Shadow */}
              <motion.div
                animate={{
                  scale: [1, 0.78, 1],
                  opacity: [0.45, 0.2, 0.45]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.85,
                  ease: 'easeInOut'
                }}
                className="w-16 sm:w-20 h-3 rounded-full bg-stone-900/35 dark:bg-black/65 blur-[4px] -mt-3 pointer-events-none"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- COPILOT MODAL / CHAT DRAWER --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[94vw] sm:w-[440px] max-h-[85vh] sm:h-[620px] flex flex-col rounded-2xl bg-[#fbf9f6] dark:bg-[#18120e] border border-stone-300 dark:border-stone-800 shadow-2xl overflow-hidden backdrop-blur-2xl overscroll-contain"
          >
            {/* --- TOP HEADER BAR --- */}
            <div className="flex items-center justify-between px-4 py-3 bg-stone-100 dark:bg-[#120d0a] border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center overflow-hidden shrink-0 shadow-inner p-1">
                  <MiniRobotIcon className="w-full h-full" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                      Mitesh&apos;s AI Assistant
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-mono font-medium text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded-full border border-cyan-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                      Live AI
                    </span>
                  </div>
                  <div className="text-[10.5px] text-stone-500 dark:text-stone-400">
                    Grounded in verified resume & projects
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleReset}
                  title="Reset Conversation"
                  aria-label="Reset Conversation"
                  className="p-1.5 text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 rounded-lg hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close Copilot"
                  aria-label="Close Copilot"
                  className="p-1.5 text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 rounded-lg hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* --- STARTER CHIPS (Visible at top when fresh or scrollable) --- */}
            {!hasInteracted && (
              <div className="px-3 pt-3 pb-2 border-b border-stone-200 dark:border-stone-800/80 bg-stone-50/50 dark:bg-stone-900/30">
                <div className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#bf6a4b]" />
                  Suggested Evaluation Prompts:
                </div>
                <div
                  data-lenis-prevent
                  onWheel={(e) => e.stopPropagation()}
                  className="flex flex-wrap gap-1.5 max-h-[110px] overflow-y-auto no-scrollbar overscroll-contain"
                >
                  {STARTER_QUESTIONS.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(q)}
                      className="text-left text-[11.5px] px-2.5 py-1.5 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-[#bf6a4b] hover:text-[#bf6a4b] dark:hover:text-[#e08967] transition-all duration-150 shadow-xs"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* --- MESSAGE STREAM --- */}
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-4 text-sm overscroll-contain"
            >
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}
                  >
                    <div className="flex items-center gap-1.5 text-[10.5px] text-stone-400 dark:text-stone-500 px-1">
                      {isUser ? (
                        <>
                          <span>You</span>
                          <span>•</span>
                          <span>{msg.timestamp}</span>
                        </>
                      ) : (
                        <>
                          <div className="relative w-4 h-4 rounded-full overflow-hidden shrink-0 border border-cyan-500/40 bg-cyan-500/10 flex items-center justify-center p-[1px]">
                            <MiniRobotIcon className="w-full h-full" />
                          </div>
                          <span className="font-medium text-stone-700 dark:text-stone-300">AI Assistant</span>
                          <span>•</span>
                          <span>{msg.timestamp}</span>
                          {msg.model && (
                            <span className="text-[9px] px-1 rounded bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
                              {msg.model}
                            </span>
                          )}
                        </>
                      )}
                    </div>

                    <div
                      className={`relative group max-w-[88%] rounded-2xl px-4 py-3 ${
                        isUser
                          ? 'bg-[#bf6a4b] text-white rounded-br-xs shadow-md'
                          : 'bg-white dark:bg-stone-900/90 text-stone-800 dark:text-stone-100 rounded-bl-xs border border-stone-200 dark:border-stone-800 shadow-sm'
                      }`}
                    >
                      {isUser ? (
                        <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      ) : (
                        <FormattedText content={msg.text} />
                      )}

                      {/* Copy response action */}
                      {!isUser && (
                        <button
                          onClick={() => handleCopy(msg.id, msg.text)}
                          title="Copy response"
                          aria-label="Copy response"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Action Links / Buttons */}
                    {!isUser && msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1 pl-1 max-w-[88%]">
                        {msg.actions.map((act, actIdx) => (
                          <a
                            key={actIdx}
                            href={act.url}
                            target={act.type === 'internal' ? '_self' : '_blank'}
                            rel="noopener noreferrer"
                            onClick={() => handleActionClick(act)}
                            className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#bf6a4b]/10 dark:bg-[#bf6a4b]/15 text-[#bf6a4b] dark:text-[#e08967] border border-[#bf6a4b]/30 hover:bg-[#bf6a4b] hover:text-white transition-all duration-150"
                          >
                            <span>{act.label}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-start gap-2">
                  <div className="relative w-7 h-7 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center overflow-hidden shrink-0 shadow-xs animate-pulse p-1">
                    <MiniRobotIcon className="w-full h-full" />
                  </div>
                  <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl rounded-bl-xs px-4 py-3 shadow-xs">
                    <div className="flex items-center gap-1.5 text-stone-400 dark:text-stone-500">
                      <span className="w-2 h-2 rounded-full bg-cyan-500 animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-2 h-2 rounded-full bg-cyan-500 animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-2 h-2 rounded-full bg-cyan-500 animate-bounce" />
                      <span className="text-xs ml-1 text-stone-500 dark:text-stone-400">Analyzing portfolio data...</span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* --- INPUT BAR --- */}
            <div className="p-3 bg-stone-100 dark:bg-[#120d0a] border-t border-stone-200 dark:border-stone-800">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    limitReached
                      ? 'Session limit reached (15/15). Reach Mitesh via contact form!'
                      : 'Ask about projects, Qwen3 LLM, deduplication, hire...'
                  }
                  disabled={isLoading || limitReached}
                  className="flex-1 text-[13px] px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#18120e] text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 focus:outline-none focus:border-[#bf6a4b] focus:ring-1 focus:ring-[#bf6a4b] disabled:opacity-50 transition-all placeholder:text-stone-400 dark:placeholder:text-stone-500"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading || limitReached}
                  aria-label="Send query"
                  className="p-2.5 rounded-xl bg-[#bf6a4b] text-white hover:bg-[#a5593c] disabled:opacity-40 disabled:hover:bg-[#bf6a4b] transition-all shadow-sm active:scale-95"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <div className="flex items-center justify-between mt-2 px-1 text-[10px] text-stone-500 dark:text-stone-500">
                <span>
                  {limitReached
                    ? 'Limit reached (15/15) • Connect via contact form'
                    : remainingCount !== null
                    ? `${remainingCount} question${remainingCount === 1 ? '' : 's'} remaining this session`
                    : 'Fair-use demo • 15 questions/session'}
                </span>
                <span className="text-[#bf6a4b] font-medium">Navi Mumbai, India</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
