'use client';

import React from 'react';

export function TechIcon({ id, className = "w-7 h-7" }: { id: string; className?: string }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M11.91 2c-3.1 0-5.1 1.34-5.1 3.52v2.24h5.25v.75H4.28C2.1 8.51 1 10.51 1 13.6c0 3.09 1.1 5.1 3.28 5.1h1.79v-2.24c0-2.18 1.95-3.51 5.03-3.51h5.25v-.75H11.1V9.95h7.25c2.18 0 3.28-2.01 3.28-5.1 0-3.1-1.1-5.1-3.28-5.1H11.91zm-2.06 1.83c.51 0 .93.42.93.93 0 .52-.42.94-.93.94a.94.94 0 01-.94-.94c0-.51.42-.93.94-.93zm6.39 12.44a.94.94 0 01.94.94c0 .51-.42.93-.94.93-.51 0-.93-.42-.93-.93 0-.52.42-.94.93-.94z"/>
        </svg>
      );
    case 'pytorch':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12.77 2.02a.75.75 0 00-.9.23L9.12 6.01a6.75 6.75 0 106.39 10.98.75.75 0 10-1.1-1.02 5.25 5.25 0 11-4.97-8.54l2.42-3.32a.75.75 0 00-.09-1.09zM15.75 5a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z"/>
        </svg>
      );
    case 'tensorflow':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M1.5 6.64l9.75-5.63v11.94L7.5 10.66v3.29l3.75 2.16v6.54L1.5 17V6.64zm21 0v10.36l-9.75 5.65v-6.54l3.75-2.16v-3.29l-3.75 2.29V1.01l9.75 5.63z"/>
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2a10 10 0 00-6.88 17.24l1.3-1.52A8 8 0 1120 12h-2a6 6 0 10-6 6 6 6 0 004.24-1.76l1.42 1.42A8 8 0 0112 20a10 10 0 01-10-10A10 10 0 0112 2zm6 7v2h-2v2h2v2h2v-2h2v-2h-2V9h-2zm-6 0v2h-2v2h2v2h2v-2h2v-2h-2V9h-2z"/>
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M1.5 0h21A1.5 1.5 0 0124 1.5v21a1.5 1.5 0 01-1.5 1.5h-21A1.5 1.5 0 010 22.5v-21A1.5 1.5 0 011.5 0zm9.73 12.3h-3.4v8.28h-2.3V12.3H2.15v-1.9h9.08v1.9zm4.72 4.14c.64.44 1.45.74 2.37.74 1.13 0 1.83-.55 1.83-1.34 0-.8-.57-1.22-1.95-1.74-1.98-.74-3.1-1.63-3.1-3.32 0-2 1.66-3.4 4.09-3.4 1.48 0 2.58.4 3.29.9l-1 1.77c-.55-.38-1.29-.68-2.22-.68-1.12 0-1.78.53-1.78 1.25 0 .76.53 1.12 1.95 1.66 2.07.8 3.1 1.74 3.1 3.42 0 2.14-1.73 3.52-4.39 3.52-1.68 0-3.08-.48-3.95-1.07l.76-1.85z"/>
        </svg>
      );
    case 'sql':
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C6.48 2 2 4.02 2 6.5v11C2 19.98 6.48 22 12 22s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zm0 2c4.41 0 8 1.42 8 2.5S16.41 9 12 9 4 7.58 4 6.5 7.59 4 12 4zm8 13.5c0 1.08-3.59 2.5-8 2.5s-8-1.42-8-2.5v-2.22c1.92 1.1 4.78 1.72 8 1.72s6.08-.62 8-1.72v2.22zm0-4c0 1.08-3.59 2.5-8 2.5s-8-1.42-8-2.5V10.78c1.92 1.1 4.78 1.72 8 1.72s6.08-.62 8-1.72V13.5z"/>
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M13.98 11.08h-2.31V8.77h2.31v2.31zm-2.77 0H8.9V8.77h2.31v2.31zm-2.77 0H6.13V8.77h2.31v2.31zm8.31 0h-2.31V8.77h2.31v2.31zm-2.77-2.77h-2.31V6h2.31v2.31zm-2.77 0H8.9V6h2.31v2.31zm8.31 2.77h-2.31V8.77h2.31v2.31zm5.54 1.48c-.46-.37-1.57-.46-2.4-.37-.19-.83-.74-1.57-1.48-2.03l-.46.37c.74.74.74 1.94.37 2.77-.55.28-1.75.28-2.58-.28l-.37.46c.83.65 2.03.74 3.05.46.28.65.65 1.11 1.2 1.48-1.02.55-2.49.83-4.25.83H2.07c-.46 1.48.28 3.23 1.66 4.34C6.32 24.38 15.09 24.2 19.8 19.3c2.77-2.86 3.14-5.63 2.95-6.74h-.19z"/>
        </svg>
      );
    case 'huggingface':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-4 7c.83 0 1.5.67 1.5 1.5S8.83 12 8 12s-1.5-.67-1.5-1.5S7.17 9 8 9zm8 0c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5zm-4 8.5c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5z"/>
        </svg>
      );
    case 'opencv':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <circle cx="12" cy="7" r="4.5" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="7" cy="16" r="4.5" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="17" cy="16" r="4.5" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M14.28 12.3c-.07-.37-.23-.69-.47-.96-.24-.26-.55-.47-.93-.62-.37-.15-.81-.22-1.31-.22-.64 0-1.18.11-1.61.34-.43.23-.74.52-.92.88l-1.47-.98c.37-.58.91-1.04 1.63-1.39.71-.34 1.57-.52 2.58-.52.92 0 1.7.13 2.34.39.64.26 1.15.62 1.52 1.08.38.46.63 1 .75 1.62.12.63.18 1.34.18 2.12v4.86h-2.07v-1.45c-.38.51-.88.92-1.5 1.21-.62.3-1.33.45-2.12.45-.8 0-1.5-.12-2.11-.36-.61-.24-1.1-.58-1.47-1.01-.37-.43-.56-.96-.56-1.58 0-.66.19-1.22.58-1.68.39-.46.93-.8 1.62-1.02.69-.22 1.52-.33 2.49-.33h2.36v-.84zm-2.28 4.67c.56 0 1.05-.11 1.48-.34.42-.23.7-.55.84-.96v-1.29h-2.16c-.63 0-1.14.07-1.52.22-.38.15-.65.34-.82.59-.16.24-.25.53-.25.86 0 .42.14.77.41 1.03.28.26.68.39 1.2.39zM3 18.5c5.5 3.5 12.5 3.5 18 0 .5-.3 1 .2.7.6-6 4.5-13.4 4.5-19.4 0-.4-.4.2-.9.7-.6z"/>
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2zm0 2.31L5.34 8v8L12 19.69 18.66 16V8L12 4.31zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z"/>
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm1.09 4.57l3.82 7.22h-3.95v7.64l-3.82-7.22h3.95V4.57z"/>
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.88 18.17l-6.84-9.33v9.33H9.27V5.83h1.83l6.77 9.27V5.83h1.77v12.34h-1.76z"/>
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(30 12 12)"/>
          <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(90 12 12)"/>
          <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(150 12 12)"/>
          <circle cx="12" cy="12" r="1.8"/>
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M21.62 10.45l-8.07-8.07a2.53 2.53 0 00-3.58 0L8.03 4.32l2.36 2.36a1.9 1.9 0 012.38 2.4l2.28 2.28a1.9 1.9 0 012.4 2.38l2.17 2.17c.99.99.99 2.59 0 3.58a2.53 2.53 0 01-3.58 0l-2.17-2.17a1.9 1.9 0 01-2.4-2.38l-2.28-2.28a1.9 1.9 0 01-2.38-2.4L6.03 6.32 2.38 9.97a2.53 2.53 0 000 3.58l8.07 8.07c.99.99 2.59.99 3.58 0l7.59-7.59a2.53 2.53 0 000-3.58z"/>
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C9.5 2 7.8 3.8 7.8 6.5v4.2c-1.8.8-3.1 2.5-3.1 4.5 0 2.2 1.4 3.9 3.3 4.5.3 1.3 1.8 2.3 3.5 2.3h1c1.7 0 3.2-1 3.5-2.3 1.9-.6 3.3-2.3 3.3-4.5 0-2-1.3-3.7-3.1-4.5V6.5C16.2 3.8 14.5 2 12 2zm-1.8 4.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7zm3.6 0c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"/>
        </svg>
      );
    default:
      // High-tech AI chip/tensor default icon
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect width="16" height="16" x="4" y="4" rx="2" />
          <rect width="6" height="6" x="9" y="9" rx="1" />
          <path d="M15 2v2" />
          <path d="M15 20v2" />
          <path d="M2 15h2" />
          <path d="M2 9h2" />
          <path d="M20 15h2" />
          <path d="M20 9h2" />
          <path d="M9 2v2" />
          <path d="M9 20v2" />
        </svg>
      );
  }
}

export default TechIcon;
