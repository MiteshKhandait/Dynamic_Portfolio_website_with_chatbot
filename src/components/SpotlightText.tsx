'use client';

import React from 'react';
import { GlowWord } from './GlowText';

export default function SpotlightText({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
  as?: any;
}) {
  return <GlowWord className={className}>{children}</GlowWord>;
}
