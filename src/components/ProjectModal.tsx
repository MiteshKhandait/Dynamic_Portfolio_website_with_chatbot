'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/types/portfolio';
import { X, ExternalLink, CheckCircle2, Cpu, BarChart3, Layers } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#18120e]/75 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-3xl rounded-3xl border border-[#d6c7bc] dark:border-[#3d2b20] bg-white dark:bg-[#231a14] shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#e2d5cb] dark:border-[#3d2b20] bg-[#fbf9f6] dark:bg-[#18120e]">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1b4332] dark:text-[#52b788]">
                {project.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#22150c] dark:text-[#fdfbf7] mt-1">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#685346] hover:text-[#22150c] dark:hover:text-white bg-[#f7eee8] dark:bg-[#2b2019] hover:bg-[#edd8cc] dark:hover:bg-[#3d2b20] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            {/* Tagline & Overview */}
            <div>
              <h4 className="text-xs font-mono text-[#685346] dark:text-[#b5a89c] uppercase tracking-widest mb-2 font-bold">
                Executive Overview
              </h4>
              <p className="text-base sm:text-lg font-bold text-[#22150c] dark:text-[#fdfbf7] leading-relaxed">
                {project.tagline}
              </p>
              <p className="text-sm text-[#4a382c] dark:text-[#d6c8bd] mt-2 leading-relaxed font-medium">
                {project.description}
              </p>
            </div>

            {/* Performance Metrics Grid */}
            <div className="p-4 rounded-2xl bg-[#f7eee8] dark:bg-[#18120e] border border-[#dfbeae] dark:border-[#3d2b20]">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-4 h-4 text-[#1b4332] dark:text-[#52b788]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#22150c] dark:text-[#fdfbf7]">
                  Empirical Benchmarks & Impact
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.metrics.map((metric, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-white dark:bg-[#231a14] border border-[#e2d5cb] dark:border-[#3d2b20] shadow-sm"
                  >
                    <span className="text-xs font-semibold text-[#685346] dark:text-[#b5a89c]">
                      {metric.label}
                    </span>
                    <p className="text-xl font-bold font-mono text-[#1b4332] dark:text-[#52b788] mt-0.5">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Details */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Cpu className="w-4 h-4 text-[#1b4332] dark:text-[#52b788]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#22150c] dark:text-[#fdfbf7]">
                  Technical Architecture & Engineering Highlights
                </span>
              </div>
              <ul className="space-y-2.5">
                {project.architectureDetails.map((detail, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#3e2d23] dark:text-[#e5ddd4] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#1b4332] dark:text-[#52b788] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Pills */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-4 h-4 text-[#bf6a4b] dark:text-[#d9886c]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#22150c] dark:text-[#fdfbf7]">
                  Toolchain & Infrastructure
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#f7eee8] dark:bg-[#2b2019] text-[#22150c] dark:text-[#fdfbf7] border border-[#dfbeae] dark:border-[#3d2b20]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-[#e2d5cb] dark:border-[#3d2b20] bg-[#fbf9f6] dark:bg-[#18120e]">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-button flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold text-[#22150c] dark:text-[#fdfbf7] border border-[#d6c7bc] dark:border-[#3d2b20] hover:border-[#1b4332] dark:hover:border-[#52b788] transition-colors bg-white dark:bg-[#231a14] shadow-sm"
              >
                <GithubIcon className="w-4 h-4" />
                <span>VIEW REPO</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-button flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-mono font-bold text-white bg-[#1b4332] hover:bg-[#143326] dark:bg-[#2e7d52] dark:hover:bg-[#236340] shadow-md transition-all"
              >
                <span>LIVE DEMO</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
