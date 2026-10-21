'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '@/data/portfolioData';
import { Project } from '@/types/portfolio';
import { ArrowUpRight, Sparkles, Eye } from 'lucide-react';
import { GithubIcon } from '../BrandIcons';
import GlowText from '../GlowText';
import ProjectModal from '../ProjectModal';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-24 select-none"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center w-full z-10">
        {/* Section Pill */}
        <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-md shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788]" />
          <span className="text-[11px] font-mono tracking-widest text-[#1b4332] dark:text-[#52b788] font-bold">
            04 // SELECTED SYSTEMS & BENCHMARKS
          </span>
        </div>

        {/* Section Heading with word-by-word neon glow */}
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-center">
          <GlowText text="Featured Engineering" />{' '}
          <span className="bg-gradient-to-r from-[#1b4332] to-[#bf6a4b] dark:from-[#52b788] dark:to-[#d9886c] bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <p className="max-w-2xl text-center text-sm sm:text-base text-[#4a382c] dark:text-[#d6c8bd] mb-12 font-medium">
          Compact case studies demonstrating algorithmic formulation, deployment architecture, and measured real-world metrics.
        </p>

        {/* Nesil Noble-inspired Compact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              data-card="true"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              onClick={() => setSelectedProject(project)}
              className="portfolio-card group relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#231a14] border border-[#e2d5cb] dark:border-[#3d2b20] shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold tracking-wider text-[#1b4332] dark:text-[#52b788] uppercase">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wide bg-[#f7eee8] dark:bg-[#bf6a4b]/20 text-[#9e472a] dark:text-[#e29a80] border border-[#dfbeae] dark:border-[#bf6a4b]/30">
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#22150c] dark:text-[#fdfbf7] mb-2 group-hover:text-[#1b4332] dark:group-hover:text-[#52b788] transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm font-medium text-[#4a382c] dark:text-[#d6c8bd] leading-relaxed mb-4">
                  {project.tagline}
                </p>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-2 py-3 px-3.5 rounded-2xl bg-[#fbf9f6] dark:bg-[#18120e] border border-[#e2d5cb] dark:border-[#3d2b20] mb-4">
                  {project.metrics.map((metric, mi) => (
                    <div key={mi} className="flex flex-col">
                      <span className="text-[10px] font-semibold text-[#685346] dark:text-[#b5a89c] truncate">
                        {metric.label}
                      </span>
                      <span className="text-sm sm:text-base font-bold font-mono text-[#1b4332] dark:text-[#52b788] mt-0.5">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium text-[#22150c] dark:text-[#fdfbf7] bg-[#f7eee8] dark:bg-[#2b2019] border border-[#dfbeae] dark:border-[#3d2b20]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono text-[#685346] dark:text-[#b5a89c]">
                      +{project.techStack.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex items-center justify-between pt-4 border-t border-[#e2d5cb] dark:border-[#3d2b20]">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#1b4332] dark:text-[#52b788] group-hover:underline">
                  <Eye className="w-3.5 h-3.5" />
                  <span>DEEP DIVE ARCHITECTURE</span>
                </span>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Repository"
                      className="neon-button p-2 rounded-xl text-[#22150c] dark:text-[#fdfbf7] hover:text-[#1b4332] dark:hover:text-[#52b788] bg-[#f7eee8] dark:bg-[#2b2019] hover:bg-[#edd8cc] dark:hover:bg-[#3d2b20] transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Live Demo"
                      className="neon-button p-2 rounded-xl text-[#22150c] dark:text-[#fdfbf7] hover:text-[#1b4332] dark:hover:text-[#52b788] bg-[#f7eee8] dark:bg-[#2b2019] hover:bg-[#edd8cc] dark:hover:bg-[#3d2b20] transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Project Deep-Dive Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
