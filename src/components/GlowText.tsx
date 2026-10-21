'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';

interface GlowWordProps {
  children: React.ReactNode;
  className?: string;
}

export function GlowWord({ children, className = '' }: GlowWordProps) {
  const { theme } = useTheme();

  return (
    <span
      className={`inline-block transition-all duration-200 cursor-default select-none ${
        theme === 'dark'
          ? 'text-white hover:text-white hover:[text-shadow:0_0_8px_rgba(82,183,136,0.95),0_0_20px_rgba(217,136,108,0.75),0_0_36px_rgba(45,106,79,0.55)]'
          : 'text-[#22150c] hover:text-[#1b4332] hover:[text-shadow:0_0_10px_rgba(27,67,50,0.65),0_0_20px_rgba(191,106,75,0.45),0_0_35px_rgba(45,106,79,0.3)]'
      } ${className}`}
    >
      {children}
    </span>
  );
}

interface GlowTextProps {
  text: string;
  className?: string;
}

export default function GlowText({ text, className = '' }: GlowTextProps) {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap gap-x-2.5 ${className}`}>
      {words.map((word, i) => (
        <GlowWord key={i}>{word}</GlowWord>
      ))}
    </span>
  );
}
