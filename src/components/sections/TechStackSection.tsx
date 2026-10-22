'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TECH_SKILLS } from '@/data/portfolioData';
import { SkillCategory } from '@/types/portfolio';
import TechIcon from '../TechIcons';
import WireframeGlobe from '../WireframeGlobe';
import { Layers } from 'lucide-react';
import GlowText from '../GlowText';

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'all'>('all');

  const categories: { label: string; value: SkillCategory | 'all' }[] = [
    { label: 'ALL TOOLS', value: 'all' },
    { label: 'CORE & LANGUAGES', value: 'languages' },
    { label: 'ML & DEEP LEARNING', value: 'ml-dl' },
    { label: 'GENAI & LLMS', value: 'genai-llm' },
    { label: 'DATA ENGINEERING', value: 'data-eng' },
    { label: 'MLOPS & CLOUD', value: 'mlops-cloud' },
  ];

  const tier1 = TECH_SKILLS.filter((s) => s.tier === 1);
  const tier2 = TECH_SKILLS.filter((s) => s.tier === 2);
  const tier3 = TECH_SKILLS.filter((s) => s.tier === 3);
  const tier4 = TECH_SKILLS.filter((s) => s.tier === 4);

  const tiers = [
    { id: 1, items: tier1 },
    { id: 2, items: tier2 },
    { id: 3, items: tier3 },
    { id: 4, items: tier4 },
  ];

  return (
    <section
      id="tech-stack"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-24 select-none overflow-hidden"
    >
      {/* 3D Wireframe Globe Backdrop */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-40 dark:opacity-55">
        <WireframeGlobe className="scale-110 sm:scale-125" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center text-center w-full">
        {/* Section Pill */}
        <div className="mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-md shadow-sm">
          <Layers className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788]" />
          <span className="text-[11px] font-mono tracking-widest text-[#1b4332] dark:text-[#52b788] font-bold">
            03 // TECHNICAL ARSENAL
          </span>
        </div>

        {/* Section Heading with word-by-word neon glow */}
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-wider uppercase mb-4">
          <GlowText text="TECH STACK" />
        </h2>

        <p className="max-w-xl text-sm sm:text-base text-[#4a382c] dark:text-[#d6c8bd] mb-8 font-medium">
          Full-stack machine learning toolchain spanning mathematical model training,
          high-throughput inference engines, and cloud distributed orchestration.
        </p>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-10 max-w-3xl">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`neon-button px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1b4332] text-white shadow-md dark:bg-[#40916c]'
                    : 'text-[#22150c] dark:text-[#fdfbf7] bg-white dark:bg-[#231a14] border border-[#d6c7bc] dark:border-[#3d2b20] hover:border-[#1b4332] hover:text-[#1b4332] dark:hover:border-[#52b788] dark:hover:text-[#52b788] shadow-sm'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Amphitheater Stepped Tier Grid with Deep 3D Tiles & Word-Wrapped Titles */}
        <div className="flex flex-col items-center gap-3 sm:gap-4 w-full">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 max-w-full"
            >
              {tier.items.map((skill) => {
                const isDimmed =
                  activeCategory !== 'all' && skill.category !== activeCategory;

                return (
                  <motion.div
                    key={skill.id}
                    data-card="true"
                    whileHover={{ scale: 1.08, y: -6 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                    className={`relative group flex flex-col items-center justify-center w-[84px] h-[82px] sm:w-[96px] sm:h-[92px] p-2 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isDimmed
                        ? 'opacity-30 grayscale pointer-events-none'
                        : 'opacity-100 hover:border-[#1b4332] dark:hover:border-[#52b788] hover:shadow-[0_14px_30px_rgba(27,67,50,0.25),0_4px_10px_rgba(191,106,75,0.18)] dark:hover:shadow-[0_14px_34px_rgba(82,183,136,0.35),0_4px_12px_rgba(217,136,108,0.22)] hover:bg-gradient-to-b hover:from-white hover:to-[#fcf7f4] dark:hover:from-[#2a1e16] dark:hover:to-[#1e1510]'
                    } bg-white dark:bg-[#231a14] border-[#d8c8bd] dark:border-[#3a271c] shadow-[0_3px_10px_rgba(34,21,12,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)]`}
                  >
                    <div className="text-[#22150c] dark:text-[#fdfbf7] group-hover:text-[#1b4332] dark:group-hover:text-[#52b788] transition-transform duration-200 group-hover:scale-110">
                      <TechIcon id={skill.id} className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>

                    <span className="text-[10px] sm:text-[10.5px] font-mono font-bold tracking-tight text-[#22150c] dark:text-[#fdfbf7] mt-1 text-center leading-[1.18] break-words line-clamp-2 w-full px-0.5 select-none">
                      {skill.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
