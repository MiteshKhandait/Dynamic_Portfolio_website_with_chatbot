'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS, TECH_SKILLS } from '@/data/portfolioData';
import { ArrowRight, Terminal, Layers, ChevronDown } from 'lucide-react';
import GlowText, { SmallCapsText } from '../GlowText';

interface HeroSectionProps {
  onNavigate: (index: number) => void;
}

function getProjectEmoji(category: string): string {
  const normalized = category.toLowerCase();
  if (normalized.includes('llm') || normalized.includes('genai') || normalized.includes('ai')) {
    return '🤖';
  }
  if (normalized.includes('data') || normalized.includes('engineering') || normalized.includes('pipeline')) {
    return '⚡';
  }
  if (normalized.includes('predictive') || normalized.includes('machine learning') || normalized.includes('ml')) {
    return '📈';
  }
  return '🚀';
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const handleInspectProject = (projectId: string) => {
    onNavigate(3);
    // Dispatch event so ProjectsSection opens the matching project modal directly
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('inspect-project', { detail: { projectId } }));
    }, 450);
  };

  return (
    <section
      id="intro"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 pt-24 pb-12 sm:pt-28 sm:pb-16 text-center select-none"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-5xl mx-auto flex flex-col items-center z-10"
      >
        {/* Hero Title in Small Caps (Larger First Letter per Word, No Trailing Period) */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.15] mb-4 sm:mb-5">
          <GlowText text="Engineering Rigorous" smallCaps /> <br />
          <span className="bg-gradient-to-r from-[#1b4332] via-[#2d6a4f] to-[#bf6a4b] dark:from-[#52b788] dark:via-[#40916c] dark:to-[#d9886c] bg-clip-text text-transparent">
            <SmallCapsText text="Artificial Intelligence &" />
          </span>{' '}
          <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-[#1b4332] via-[#2d6a4f] to-[#bf6a4b] dark:from-[#52b788] dark:via-[#40916c] dark:to-[#d9886c] bg-clip-text text-transparent">
            <SmallCapsText text="Data Science" />
          </span>{' '}
          <GlowText text="Systems" smallCaps />
        </h1>

        {/* Quirky & Funny Narrative Subtitle */}
        <p className="max-w-2xl text-sm sm:text-base md:text-lg text-[#3e2d23] dark:text-[#e5ddd4] font-medium leading-relaxed mb-6">
          I turn messy real-world data into cold, hard logic, babysit autonomous LLMs so they don&apos;t hallucinate crazy answers, and deduplicate hundreds of thousands of records so humans don&apos;t have to suffer in Excel. Powered by Python, statistics, and dangerous quantities of caffeine.
        </p>

        {/* Dynamic Interactive Explorer synced with Featured Engineering Projects & Tech Stack */}
        <div className="w-full max-w-3xl mb-8 flex flex-col items-center">
          <div className="text-xs font-mono uppercase tracking-widest text-[#685346] dark:text-[#b5a89c] mb-2.5 flex items-center gap-1.5 font-bold">
            <Terminal className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788]" />
            <span>Interactive Explorer // Click to inspect</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                onClick={() => handleInspectProject(project.id)}
                className="neon-button px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-[#22150c] dark:text-[#fdfbf7] bg-white dark:bg-[#231a14] border border-[#d6c7bc] dark:border-[#3d2b20] hover:border-[#1b4332] dark:hover:border-[#52b788] hover:text-[#1b4332] dark:hover:text-[#52b788] transition-all cursor-pointer shadow-sm"
              >
                {getProjectEmoji(project.category)} {project.title}
              </button>
            ))}
            <button
              onClick={() => onNavigate(2)}
              className="neon-button px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-[#22150c] dark:text-[#fdfbf7] bg-white dark:bg-[#231a14] border border-[#d6c7bc] dark:border-[#3d2b20] hover:border-[#1b4332] dark:hover:border-[#52b788] hover:text-[#1b4332] dark:hover:text-[#52b788] transition-all cursor-pointer shadow-sm"
            >
              🛠️ Inspect {TECH_SKILLS.length}-Skill Technical Stack
            </button>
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

        {/* Scroll Wheel Indicator */}
        <button
          onClick={() => onNavigate(1)}
          className="mt-8 sm:mt-10 flex flex-col items-center gap-1.5 text-[#685346] dark:text-[#b5a89c] hover:text-[#1b4332] dark:hover:text-[#52b788] transition-colors cursor-pointer group"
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
