'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Bot,
  Send,
  X,
  RotateCcw,
  ExternalLink,
  User,
  Copy,
  Check,
  ChevronDown
} from 'lucide-react';
import { STARTER_QUESTIONS, ActionLink } from '@/data/recruiterKnowledge';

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

export default function RecruiterCopilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [limitReached, setLimitReached] = useState(false);
  const [remainingCount, setRemainingCount] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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
      {/* --- FLOATING LAUNCHER PILL (Bottom Right) --- */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40"
          >
            <button
              onClick={() => {
                setIsOpen(true);
                setTimeout(() => inputRef.current?.focus(), 250);
              }}
              aria-label="Open Mitesh's AI Recruiter Copilot"
              className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-[#18120e] dark:bg-[#18120e] text-white border border-[#bf6a4b]/40 shadow-xl hover:shadow-[0_0_30px_rgba(191,106,75,0.4)] hover:border-[#bf6a4b] transition-all duration-300 backdrop-blur-md active:scale-95"
            >
              {/* Outer pulsing ring */}
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>

              {/* Bot Icon with glowing spark */}
              <div className="relative">
                <Bot className="w-5 h-5 text-[#bf6a4b] group-hover:scale-110 transition-transform duration-200" />
                <Sparkles className="w-2.5 h-2.5 text-amber-400 absolute -top-1 -right-1 animate-pulse" />
              </div>

              {/* Text label */}
              <div className="text-left">
                <div className="text-xs font-bold tracking-wide flex items-center gap-1.5 text-stone-100">
                  Ask Mitesh&apos;s AI
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#bf6a4b]/20 text-[#e08967] border border-[#bf6a4b]/30 font-mono">
                    Copilot
                  </span>
                </div>
                <div className="text-[10px] text-stone-400">
                  Projects • LLMs • Deduplication • Hire
                </div>
              </div>
            </button>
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
            <div className="flex items-center justify-between px-4 py-3.5 bg-stone-100 dark:bg-[#120d0a] border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#bf6a4b]/15 border border-[#bf6a4b]/40 flex items-center justify-center text-[#bf6a4b]">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                      Mitesh&apos;s AI Copilot
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live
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
                          <Bot className="w-3 h-3 text-[#bf6a4b]" />
                          <span>AI Copilot</span>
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
                  <div className="w-7 h-7 rounded-full bg-[#bf6a4b]/15 border border-[#bf6a4b]/30 flex items-center justify-center text-[#bf6a4b] shrink-0">
                    <Bot className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl rounded-bl-xs px-4 py-3 shadow-xs">
                    <div className="flex items-center gap-1.5 text-stone-400 dark:text-stone-500">
                      <span className="w-2 h-2 rounded-full bg-[#bf6a4b] animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-2 h-2 rounded-full bg-[#bf6a4b] animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-2 h-2 rounded-full bg-[#bf6a4b] animate-bounce" />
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
