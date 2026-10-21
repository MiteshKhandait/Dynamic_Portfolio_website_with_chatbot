'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { Sun, Moon, FileText, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentSection: number;
  onNavigate: (index: number) => void;
}

export default function Navbar({ currentSection, onNavigate }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();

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
          onClick={() => onNavigate(0)}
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
              AI Engineer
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

          {/* Resume CTA */}
          <a
            href="#resume"
            onClick={(e) => {
              e.preventDefault();
              alert('Resume download triggered: Alex_Vance_AI_ML_Engineer.pdf');
            }}
            className="neon-button flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider bg-[#22150c] text-white dark:bg-white dark:text-[#18120e] hover:bg-[#1b4332] dark:hover:bg-[#e5ddd4] transition-colors shadow-sm cursor-pointer"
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
        </div>
      </div>
    </header>
  );
}
