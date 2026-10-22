'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Database, Network, ShieldCheck, GraduationCap } from 'lucide-react';
import GlowText from '../GlowText';
import { PERSONAL_INFO } from '@/data/portfolioData';

export default function AboutSection() {
  const pillars = [
    {
      icon: Network,
      title: 'Agentic LLM Systems',
      description: 'Autonomous multi-tool orchestration using Python, Ollama, and Qwen3 8B with Pydantic validation and strict document evidence verification.',
    },
    {
      icon: Database,
      title: 'Large-Scale Data Engineering',
      description: 'Consolidating, standardizing, and deduplicating 319K+ enterprise records with YAML-driven data quality frameworks and survivorship audit workflows.',
    },
    {
      icon: Brain,
      title: 'Predictive Machine Learning',
      description: 'End-to-end classification modeling with Scikit-Learn and Random Forest, hyperparameter tuning, feature engineering, and stratified cross-validation.',
    },
    {
      icon: ShieldCheck,
      title: 'Data Governance & Privacy',
      description: 'Researching k-anonymity, pseudonymization, and public sector data platform architectures under the State Data Authority (SDA) at MITRA.',
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-24 select-none"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center z-10">
        {/* Chapter Header */}
        <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-md shadow-sm">
          <span className="text-[11px] font-mono tracking-widest text-[#1b4332] dark:text-[#52b788] font-bold">
            02 // PHILOSOPHY & CORE DOMAINS
          </span>
        </div>

        {/* Title with word-by-word neon glow */}
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
          <GlowText text="Inside the Mind of a" />{' '}
          <span className="bg-gradient-to-r from-[#1b4332] to-[#bf6a4b] dark:from-[#52b788] dark:to-[#d9886c] bg-clip-text text-transparent">
            Data Scientist
          </span>
        </h2>

        {/* High-Contrast Quote */}
        <p className="max-w-3xl text-base sm:text-lg text-[#3e2d23] dark:text-[#e5ddd4] leading-relaxed mb-8 font-medium">
          "{PERSONAL_INFO.summary}"
        </p>

        {/* Education & Academic Distinction Pill */}
        <div className="mb-10 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-[#231a14] border border-[#d6c7bc] dark:border-[#3d2b20] shadow-sm text-xs font-mono">
          <GraduationCap className="w-4 h-4 text-[#1b4332] dark:text-[#52b788]" />
          <span className="font-bold text-[#22150c] dark:text-[#fdfbf7]">{PERSONAL_INFO.education.degree}</span>
          <span className="text-[#685346] dark:text-[#b5a89c]">• {PERSONAL_INFO.education.institution} ({PERSONAL_INFO.education.score})</span>
        </div>

        {/* 4 Pillars Grid - Solid White in Light Mode, Cocoa in Dark Mode */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full text-left">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                data-card="true"
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="portfolio-card group relative p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#231a14] border border-[#e2d5cb] dark:border-[#3d2b20] shadow-sm hover:shadow-md transition-all overflow-hidden"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#f7eee8] dark:bg-[#bf6a4b]/15 border border-[#dfbeae] dark:border-[#bf6a4b]/30 text-[#1b4332] dark:text-[#52b788] group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#22150c] dark:text-[#fdfbf7] mb-2 group-hover:text-[#1b4332] dark:group-hover:text-[#52b788] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#4a382c] dark:text-[#d6c8bd] leading-relaxed font-medium">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
