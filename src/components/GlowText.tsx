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
      className={`inline-block transition-[text-shadow] duration-200 cursor-default select-none ${
        theme === 'dark'
          ? 'text-white hover:text-white hover:[text-shadow:0_0_8px_rgba(82,183,136,0.95),0_0_20px_rgba(217,136,108,0.75),0_0_36px_rgba(45,106,79,0.55)]'
          : 'text-[#22150c] hover:text-[#1b4332] hover:[text-shadow:0_0_10px_rgba(27,67,50,0.65),0_0_20px_rgba(191,106,75,0.45),0_0_35px_rgba(45,106,79,0.3)]'
      } ${className}`}
    >
      {children}
    </span>
  );
}

/** Renders a word in typographic small caps: larger initial capital followed by smaller uppercase letters */
export function SmallCapsWord({ word }: { word: string }) {
  if (!word) return null;
  if (!/[a-zA-Z]/.test(word[0])) {
    return <>{word.toUpperCase()}</>;
  }
  const firstChar = word[0].toUpperCase();
  const restChars = word.slice(1).toUpperCase();
  return (
    <>
      <span>{firstChar}</span>
      {restChars && <span className="text-[0.72em]">{restChars}</span>}
    </>
  );
}

/** Renders a multi-word phrase in typographic small caps cleanly without breaking gradient text clipping */
export function SmallCapsText({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          {i > 0 && ' '}
          <SmallCapsWord word={word} />
        </React.Fragment>
      ))}
    </>
  );
}

interface GlowTextProps {
  text: string;
  className?: string;
  smallCaps?: boolean;
}

export default function GlowText({ text, className = '', smallCaps = false }: GlowTextProps) {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap gap-x-2.5 ${className}`}>
      {words.map((word, i) => (
        <GlowWord key={i}>{smallCaps ? <SmallCapsWord word={word} /> : word}</GlowWord>
      ))}
    </span>
  );
}
