'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '@/data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import GlowText from '../GlowText';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-24 select-none"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center w-full z-10">
        {/* Section Pill */}
        <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-md shadow-sm">
          <Briefcase className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788]" />
          <span className="text-[11px] font-mono tracking-widest text-[#1b4332] dark:text-[#52b788] font-bold">
            05 // TRACK RECORD & MILESTONES
          </span>
        </div>

        {/* Section Heading with word-by-word neon glow */}
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-center">
          <GlowText text="Industry & Research" />{' '}
          <span className="bg-gradient-to-r from-[#1b4332] to-[#bf6a4b] dark:from-[#52b788] dark:to-[#d9886c] bg-clip-text text-transparent">
            Experience
          </span>
        </h2>

        <p className="max-w-xl text-center text-sm sm:text-base text-[#4a382c] dark:text-[#d6c8bd] mb-12 font-medium">
          Hands-on experience in public-sector data transformation, enterprise de-duplication pipelines, and applied AI systems.
        </p>

        {/* Timeline Stack */}
        <div className="relative border-l border-[#d6c7bc] dark:border-[#3d2b20] pl-6 sm:pl-8 space-y-10 w-full text-left">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.id}
              data-card="true"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative group"
            >
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-[#18120e] border-2 border-[#1b4332] dark:border-[#52b788] group-hover:scale-125 transition-transform shadow-[0_0_10px_rgba(27,67,50,0.5)]" />

              <div className="portfolio-card p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#231a14] border border-[#e2d5cb] dark:border-[#3d2b20] shadow-sm hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#22150c] dark:text-[#fdfbf7]">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-bold text-[#1b4332] dark:text-[#52b788]">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-[#685346] dark:text-[#b5a89c] font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#3e2d23] dark:text-[#e5ddd4] leading-relaxed my-3 font-medium">
                  {exp.summary}
                </p>

                <ul className="space-y-1.5 mb-4">
                  {exp.highlights.map((h, hi) => (
                    <li key={hi} className="flex items-start gap-2 text-xs sm:text-sm text-[#4a382c] dark:text-[#d6c8bd] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#22150c] dark:text-[#fdfbf7] bg-[#f7eee8] dark:bg-[#2b2019] border border-[#dfbeae] dark:border-[#3d2b20] font-semibold"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
