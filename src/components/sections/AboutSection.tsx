'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Network } from 'lucide-react';
import GlowText from '../GlowText';

export default function AboutSection() {
  const pillars = [
    {
      icon: Brain,
      title: 'Algorithmic Rigor',
      description: 'Grounded in statistical learning theory, optimization convexity, and empirical neural architecture design.',
    },
    {
      icon: Network,
      title: 'Agentic GenAI & LLMs',
      description: 'Designing self-correcting cognitive loops, hierarchical RAG graph retrieval, and tool execution engines.',
    },
    {
      icon: Cpu,
      title: 'High-Throughput MLOps',
      description: 'Sub-millisecond inference pipelines optimized via TensorRT, vLLM continuous batching, and Triton server.',
    },
    {
      icon: Database,
      title: 'Data-Centric AI',
      description: 'Engineering resilient ingestion workflows with Polars, pgvector, and automated data quality validation.',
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
            02 // PHILOSOPHY & CAPABILITIES
          </span>
        </div>

        {/* Title with word-by-word neon glow */}
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
          <GlowText text="Inside the Mind of an" />{' '}
          <span className="bg-gradient-to-r from-[#1b4332] to-[#bf6a4b] dark:from-[#52b788] dark:to-[#d9886c] bg-clip-text text-transparent">
            AI Engineer
          </span>
        </h2>

        {/* High-Contrast Quote */}
        <p className="max-w-3xl text-base sm:text-lg text-[#3e2d23] dark:text-[#e5ddd4] leading-relaxed mb-12 font-medium">
          "I build systems that don't just mimic intelligence—they execute with predictability, low latency, and provable business impact.
          The seam between deep learning theory and production distributed engineering is where real breakthroughs happen."
        </p>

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
