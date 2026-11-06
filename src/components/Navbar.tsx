'use client';

import React, { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { Sun, Moon, FileText, Sparkles, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  currentSection: number;
  onNavigate: (index: number) => void;
}

export default function Navbar({ currentSection, onNavigate }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'ABOUT', index: 1 },
    { label: 'TECH STACK', index: 2 },
    { label: 'PROJECTS', index: 3 },
    { label: 'EXPERIENCE', index: 4 },
    { label: 'CONTACT', index: 5 },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 py-4 md:px-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <button
          onClick={() => {
            onNavigate(0);
            setMobileMenuOpen(false);
          }}
          className="pointer-events-auto flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1b4332] via-[#2d6a4f] to-[#bf6a4b] dark:from-[#52b788] dark:to-[#d9886c] p-[1.5px] shadow-md group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-[#22150c] dark:bg-[#18120e] rounded-[10px] flex items-center justify-center">
              <span className="font-mono font-bold text-sm tracking-wider text-white">
                {PERSONAL_INFO.shortName}
              </span>
            </div>
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-sm font-bold tracking-tight text-[#22150c] dark:text-white group-hover:text-[#1b4332] dark:group-hover:text-[#52b788] transition-colors">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#bf6a4b] dark:text-[#d9886c] flex items-center gap-1 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1b4332] dark:bg-[#52b788] animate-pulse" />
              Data Scientist
            </span>
          </div>
        </button>

        {/* Center: Email / Status Pill */}
        <div className="hidden md:flex pointer-events-auto items-center gap-2 px-4 py-1.5 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-xl shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#52b788]" />
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-xs font-mono font-bold text-[#22150c] dark:text-[#e5ddd4] hover:text-[#1b4332] dark:hover:text-white transition-colors"
          >
            {PERSONAL_INFO.email}
          </a>
        </div>

        {/* Right Nav Links & Controls */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-4">
          <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-xl shadow-sm">
            {navItems.map((item) => {
              const isActive = currentSection === item.index;
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigate(item.index)}
                  className={`neon-button px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#1b4332] text-white shadow-md dark:bg-[#40916c]'
                      : 'text-[#3e2d23] dark:text-[#e5ddd4] hover:text-[#22150c] dark:hover:text-white hover:bg-[#f7eee8] dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Ask AI Copilot CTA (desktop) */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-recruiter-copilot'))}
            className="hidden sm:flex neon-button items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider bg-[#bf6a4b] text-white hover:bg-[#a5593c] transition-colors shadow-sm cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>ASK AI</span>
          </button>

          {/* Resume CTA (desktop) */}
          <a
            href="/Mitesh_Khandait_Resume.pdf"
            download="Mitesh_Khandait_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex neon-button items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider bg-[#22150c] text-white dark:bg-white dark:text-[#18120e] hover:bg-[#1b4332] dark:hover:bg-[#e5ddd4] transition-colors shadow-sm cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </a>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="neon-button p-2 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-xl text-[#22150c] dark:text-neutral-200 hover:text-[#1b4332] dark:hover:text-[#52b788] transition-colors cursor-pointer shadow-sm"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#d9886c] transition-transform hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-[#1b4332] transition-transform hover:-rotate-12" />
            )}
          </button>

          {/* Mobile Hamburger Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden neon-button p-2 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-xl text-[#22150c] dark:text-[#fdfbf7] hover:text-[#1b4332] dark:hover:text-[#52b788] transition-colors cursor-pointer shadow-sm"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#18120e]/60 backdrop-blur-sm z-30 pointer-events-auto lg:hidden"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="pointer-events-auto absolute top-20 left-4 right-4 z-40 rounded-3xl border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/95 backdrop-blur-2xl shadow-2xl p-5 flex flex-col gap-2.5 lg:hidden"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#e2d5cb] dark:border-[#3d2b20]">
                <span className="text-xs font-mono font-bold tracking-wider text-[#1b4332] dark:text-[#52b788] uppercase">
                  Navigation Menu
                </span>
                <span className="text-[11px] font-mono text-[#685346] dark:text-[#b5a89c] font-semibold">
                  Mitesh Khandait
                </span>
              </div>

              <div className="flex flex-col gap-1 pt-1">
                {navItems.map((item) => {
                  const isActive = currentSection === item.index;
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        onNavigate(item.index);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1b4332] text-white dark:bg-[#40916c] shadow-sm'
                          : 'text-[#22150c] dark:text-[#fdfbf7] hover:bg-[#f7eee8] dark:hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] opacity-60">0{item.index + 1}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#e2d5cb] dark:border-[#3d2b20] flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.dispatchEvent(new CustomEvent('open-recruiter-copilot'));
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider bg-[#bf6a4b] text-white hover:bg-[#a5593c] transition-colors shadow-sm cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>ASK MITESH&apos;S AI COPILOT</span>
                </button>
                <a
                  href="/Mitesh_Khandait_Resume.pdf"
                  download="Mitesh_Khandait_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider bg-[#22150c] text-white dark:bg-white dark:text-[#18120e] hover:bg-[#1b4332] transition-colors shadow-sm cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>DOWNLOAD RESUME (PDF)</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
