'use client';

import React from 'react';

interface SectionNavPillProps {
  currentSection: number;
  totalSections: number;
  onNavigate: (index: number) => void;
  sectionNames: string[];
}

export default function SectionNavPill({
  currentSection,
  totalSections,
  onNavigate,
  sectionNames,
}: SectionNavPillProps) {
  return (
    <aside className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-3 pointer-events-none">
      <div className="pointer-events-auto p-2 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-xl shadow-md flex flex-col items-center gap-2">
        {Array.from({ length: totalSections }).map((_, index) => {
          const isActive = currentSection === index;
          return (
            <button
              key={index}
              onClick={() => onNavigate(index)}
              className="group relative flex items-center justify-center p-1.5 cursor-pointer outline-none"
              aria-label={`Jump to ${sectionNames[index]}`}
            >
              {/* Tooltip on Hover */}
              <span className="absolute right-8 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold tracking-wider text-[#22150c] dark:text-[#fdfbf7] bg-white dark:bg-[#241b15] backdrop-blur-md border border-[#d6c7bc] dark:border-[#3d2b20] shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                0{index + 1} // {sectionNames[index]}
              </span>

              {/* Indicator Dot/Bar */}
              <div
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? 'w-2 h-6 bg-gradient-to-b from-[#1b4332] to-[#bf6a4b] dark:from-[#52b788] dark:to-[#d9886c] shadow-[0_0_10px_rgba(27,67,50,0.5)] dark:shadow-[0_0_10px_rgba(82,183,136,0.6)]'
                    : 'w-2 h-2 bg-[#b5a89c] dark:bg-white/20 group-hover:bg-[#22150c] dark:group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Numerical Chapter Tracker */}
      <div className="pr-1 text-[11px] font-mono text-[#3e2d23] dark:text-[#b5a89c] select-none font-bold">
        <span className="text-[#1b4332] dark:text-[#52b788] font-bold">
          0{currentSection + 1}
        </span>
        <span className="opacity-70"> / 0{totalSections}</span>
      </div>
    </aside>
  );
}
