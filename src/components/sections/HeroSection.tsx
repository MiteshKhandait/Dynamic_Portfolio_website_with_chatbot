'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { ArrowRight, Terminal, Sparkles, Layers, ChevronDown } from 'lucide-react';
import GlowText from '../GlowText';

interface HeroSectionProps {
  onNavigate: (index: number) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const promptPills = [
    { label: '🤖 Agentic LLM Document Intelligence (Qwen3 8B)', targetIndex: 3 },
    { label: '⚡ 319K+ Udyam Enterprise Deduplication Pipeline', targetIndex: 3 },
    { label: '📈 Customer Churn Prediction & Retention Model', targetIndex: 3 },
    { label: '🛠️ Inspect 36-Skill Technical Stack', targetIndex: 2 },
  ];

  return (
    <section
      id="intro"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-20 text-center select-none"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto flex flex-col items-center z-10"
      >
        {/* Top Status Pill - Muted Clay + Forest Green */}
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#dfbeae] dark:border-[#bf6a4b]/30 bg-[#f7eee8] dark:bg-[#bf6a4b]/15 backdrop-blur-xl shadow-sm">
          <Sparkles className="w-4 h-4 text-[#1b4332] dark:text-[#52b788] animate-pulse" />
          <span className="text-xs font-mono font-bold tracking-wide text-[#9e472a] dark:text-[#e29a80]">
            {PERSONAL_INFO.status}
          </span>
        </div>

        {/* Hero Title with Word-by-Word Neon Glow & 100% Crisp Sharpness */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.12] mb-6">
          <GlowText text="Engineering Rigorous" /> <br />
          <span className="bg-gradient-to-r from-[#1b4332] via-[#2d6a4f] to-[#bf6a4b] dark:from-[#52b788] dark:via-[#40916c] dark:to-[#d9886c] bg-clip-text text-transparent">
            AI & Data Science
          </span>{' '}
          <GlowText text="Systems." />
        </h1>

        {/* Narrative Subtitle - High Contrast Dark Coffee in Light Mode */}
        <p className="max-w-2xl text-base sm:text-lg md:text-xl text-[#3e2d23] dark:text-[#e5ddd4] font-medium leading-relaxed mb-8">
          Analytical CS graduate turning complex data into actionable impact. Specializing in agentic LLM document processing, high-volume enterprise deduplication pipelines, and predictive machine learning architectures.
        </p>

        {/* Interactive Recruiter / Visitor Question Pills */}
        <div className="w-full max-w-2xl mb-10 flex flex-col items-center">
          <div className="text-xs font-mono uppercase tracking-widest text-[#685346] dark:text-[#b5a89c] mb-3 flex items-center gap-1.5 font-bold">
            <Terminal className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788]" />
            <span>Interactive Explorer // Click to inspect</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {promptPills.map((pill, i) => (
              <button
                key={i}
                onClick={() => onNavigate(pill.targetIndex)}
                className="neon-button px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-[#22150c] dark:text-[#fdfbf7] bg-white dark:bg-[#231a14] border border-[#d6c7bc] dark:border-[#3d2b20] hover:border-[#1b4332] dark:hover:border-[#52b788] hover:text-[#1b4332] dark:hover:text-[#52b788] transition-all cursor-pointer shadow-sm"
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => onNavigate(3)}
            className="neon-button w-full sm:w-auto px-7 py-3.5 rounded-xl font-mono text-sm font-bold tracking-wider text-white bg-[#1b4332] hover:bg-[#143326] dark:bg-[#2e7d52] dark:hover:bg-[#236340] shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <span>EXPLORE PROJECTS</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onNavigate(2)}
            className="neon-button w-full sm:w-auto px-7 py-3.5 rounded-xl font-mono text-sm font-bold tracking-wider text-[#22150c] dark:text-[#fdfbf7] bg-white dark:bg-[#231a14] border border-[#d6c7bc] dark:border-[#3d2b20] hover:border-[#bf6a4b] dark:hover:border-[#d9886c] hover:text-[#bf6a4b] dark:hover:text-[#d9886c] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <Layers className="w-4 h-4 text-[#bf6a4b] dark:text-[#d9886c]" />
            <span>INSPECT TECH STACK</span>
          </button>
        </div>

        {/* Live Metrics Row */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 w-full max-w-3xl pt-8 border-t border-[#d6c7bc] dark:border-[#3d2b20]">
          {PERSONAL_INFO.stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight bg-gradient-to-r from-[#1b4332] to-[#bf6a4b] dark:from-[#52b788] dark:to-[#d9886c] bg-clip-text text-transparent">
                {stat.value}
              </span>
              <span className="text-xs font-bold text-[#685346] dark:text-[#b5a89c] mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll Wheel Indicator */}
        <button
          onClick={() => onNavigate(1)}
          className="mt-12 flex flex-col items-center gap-1.5 text-[#685346] dark:text-[#b5a89c] hover:text-[#1b4332] dark:hover:text-[#52b788] transition-colors cursor-pointer group"
          aria-label="Scroll down to next section"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase font-bold">
            Scroll Wheel Down
          </span>
          <div className="w-5 h-8 rounded-full border-2 border-[#b5a89c] dark:border-[#423228] group-hover:border-[#1b4332] dark:group-hover:border-[#52b788] flex items-start justify-center p-1 transition-colors">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-[#1b4332] dark:bg-[#52b788]"
            />
          </div>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </motion.div>
    </section>
  );
}
