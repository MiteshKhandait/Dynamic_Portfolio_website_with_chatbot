'use client';

import React from 'react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { GithubIcon, LinkedinIcon, TwitterXIcon, HuggingFaceIcon } from './BrandIcons';

export default function SocialSidebar() {
  return (
    <aside className="fixed left-6 bottom-12 z-30 hidden md:flex flex-col items-center gap-5 pointer-events-none">
      <div className="pointer-events-auto flex flex-col items-center gap-4 p-2 rounded-full border border-[#d6c7bc] dark:border-[#3d2b20] bg-white/95 dark:bg-[#231a14]/90 backdrop-blur-xl shadow-md">
        <a
          href={PERSONAL_INFO.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="neon-button p-2 rounded-full text-[#22150c] dark:text-[#fdfbf7] hover:text-[#1b4332] dark:hover:text-[#52b788] hover:bg-[#f7eee8] dark:hover:bg-white/10 transition-all hover:scale-110"
        >
          <GithubIcon className="w-4 h-4" />
        </a>

        <a
          href={PERSONAL_INFO.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="neon-button p-2 rounded-full text-[#22150c] dark:text-[#fdfbf7] hover:text-[#1b4332] dark:hover:text-[#52b788] hover:bg-[#f7eee8] dark:hover:bg-white/10 transition-all hover:scale-110"
        >
          <LinkedinIcon className="w-4 h-4" />
        </a>

        <a
          href={PERSONAL_INFO.socials.x}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X (Twitter)"
          className="neon-button p-2 rounded-full text-[#22150c] dark:text-[#fdfbf7] hover:text-[#bf6a4b] dark:hover:text-[#d9886c] hover:bg-[#f7eee8] dark:hover:bg-white/10 transition-all hover:scale-110"
        >
          <TwitterXIcon className="w-4 h-4" />
        </a>

        <a
          href={PERSONAL_INFO.socials.huggingface}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hugging Face"
          className="neon-button p-2 rounded-full text-[#22150c] dark:text-[#fdfbf7] hover:text-[#bf6a4b] dark:hover:text-[#d9886c] hover:bg-[#f7eee8] dark:hover:bg-white/10 transition-all hover:scale-110"
        >
          <HuggingFaceIcon className="w-4 h-4" />
        </a>
      </div>

      <div className="w-[1px] h-14 bg-gradient-to-b from-[#b5a89c] dark:from-[#423228] to-transparent" />
    </aside>
  );
}
