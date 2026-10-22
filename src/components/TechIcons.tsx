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
    case 'sql':
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C6.48 2 2 4.02 2 6.5v11C2 19.98 6.48 22 12 22s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zm0 2c4.41 0 8 1.42 8 2.5S16.41 9 12 9 4 7.58 4 6.5 7.59 4 12 4zm8 13.5c0 1.08-3.59 2.5-8 2.5s-8-1.42-8-2.5v-2.22c1.92 1.1 4.78 1.72 8 1.72s6.08-.62 8-1.72v2.22zm0-4c0 1.08-3.59 2.5-8 2.5s-8-1.42-8-2.5V10.78c1.92 1.1 4.78 1.72 8 1.72s6.08-.62 8-1.72V13.5z"/>
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M9.04 18.28c0 .02.02.03.03.05 1.05.57 2.62.9 4.34.88 2.12-.03 3.65-.62 3.65-.62s-.47.33-1.4.61c-1.28.38-2.9.46-4.33.39-1.99-.1-3.41-.67-3.41-.67s.35-.41 1.12-.64m-1.1-2.45s-.55.45.69.8c1.55.44 4.34.42 6.84-.13 1.25-.28 2.15-.65 2.15-.65s-.74.39-1.89.65c-2.43.55-5.26.54-6.84.1-1.3-.36-.95-.77-.95-.77m8.32-6.52c.69 1.42-.18 2.72-.18 2.72s.87-.78.43-2.18c-.46-1.44-1.92-2.19-1.92-2.19s1.17.65 1.67 1.65m-5.46-4.66s.96 1.02.26 2.45c-.83 1.69-2.61 2.56-2.61 2.56s1.65-.77 2.52-2.09c.84-1.28.21-2.42-.17-2.92m-2.1 16.5c2.4.15 5.51-.04 7.64-.87 0 0-.69.41-1.86.68-2.08.47-5.18.52-7.5-.09-.94-.25-1.57-.6-1.57-.6s.94.73 3.29.88"/>
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M6 3h3v7H6zm0 11h3v7H6zm9-11h3v18h-3zm-4.5 5h3v9h-3z"/>
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.2l7.8 3.9-3.4 1.7-7.8-3.9 3.4-1.7zm-8 4.7l7 3.5v7.2l-7-3.5V8.9zm9 10.7v-7.2l7-3.5v7.2l-7 3.5z"/>
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M21.62 10.45l-8.07-8.07a2.53 2.53 0 00-3.58 0L8.03 4.32l2.36 2.36a1.9 1.9 0 012.38 2.4l2.28 2.28a1.9 1.9 0 012.4 2.38l2.17 2.17c.99.99.99 2.59 0 3.58a2.53 2.53 0 01-3.58 0l-2.17-2.17a1.9 1.9 0 01-2.4-2.38l-2.28-2.28a1.9 1.9 0 01-2.38-2.4L6.03 6.32 2.38 9.97a2.53 2.53 0 000 3.58l8.07 8.07c.99.99 2.59.99 3.58 0l7.59-7.59a2.53 2.53 0 000-3.58z"/>
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.276A1 1 0 0 0 .32 8.685L4.1 12 .32 15.315a1 1 0 0 0 .007 1.409l1.322 1.218a1 1 0 0 0 1.276.056l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zM18 16.66l-6.85-4.66L18 7.34v9.32z"/>
        </svg>
      );
    case 'jupyter':
    case 'colab':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 4.5c-4.5 0-7.5 1.8-7.5 4.5s3 4.5 7.5 4.5 7.5-1.8 7.5-4.5-3-4.5-7.5-4.5zm0 12c-4.5 0-7.5-1.8-7.5-4.5h2c0 1.5 2.5 2.5 5.5 2.5s5.5-1 5.5-2.5h2c0 2.7-3 4.5-7.5 4.5zm0 4.5c-4.5 0-7.5-1.8-7.5-4.5h2c0 1.5 2.5 2.5 5.5 2.5s5.5-1 5.5-2.5h2c0 2.7-3 4.5-7.5 4.5z"/>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 0c-.3 0-.6.1-.8.3C10.7 1.1 6 6.3 6 13c0 4.2 2.6 8 6 10.8 3.4-2.8 6-6.6 6-10.8 0-6.7-4.7-11.9-5.2-12.7-.2-.2-.5-.3-.8-.3zm0 2.2c1.8 2.2 4.5 6.3 4.5 10.8 0 3.4-1.9 6.6-4.5 9-2.6-2.4-4.5-5.6-4.5-9 0-4.5 2.7-8.6 4.5-10.8z"/>
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm1.09 4.57l3.82 7.22h-3.95v7.64l-3.82-7.22h3.95V4.57z"/>
        </svg>
      );
    case 'linux':
    case 'ubuntu':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C9.5 2 7.8 3.8 7.8 6.5v4.2c-1.8.8-3.1 2.5-3.1 4.5 0 2.2 1.4 3.9 3.3 4.5.3 1.3 1.8 2.3 3.5 2.3h1c1.7 0 3.2-1 3.5-2.3 1.9-.6 3.3-2.3 3.3-4.5 0-2-1.3-3.7-3.1-4.5V6.5C16.2 3.8 14.5 2 12 2zm-1.8 4.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7zm3.6 0c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"/>
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M13.98 11.08h-2.31V8.77h2.31v2.31zm-2.77 0H8.9V8.77h2.31v2.31zm-2.77 0H6.13V8.77h2.31v2.31zm8.31 0h-2.31V8.77h2.31v2.31zm-2.77-2.77h-2.31V6h2.31v2.31zm-2.77 0H8.9V6h2.31v2.31zm8.31 2.77h-2.31V8.77h2.31v2.31zm5.54 1.48c-.46-.37-1.57-.46-2.4-.37-.19-.83-.74-1.57-1.48-2.03l-.46.37c.74.74.74 1.94.37 2.77-.55.28-1.75.28-2.58-.28l-.37.46c.83.65 2.03.74 3.05.46.28.65.65 1.11 1.2 1.48-1.02.55-2.49.83-4.25.83H2.07c-.46 1.48.28 3.23 1.66 4.34C6.32 24.38 15.09 24.2 19.8 19.3c2.77-2.86 3.14-5.63 2.95-6.74h-.19z"/>
        </svg>
      );
    case 'scikitlearn':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <circle cx="7" cy="7" r="3" />
          <circle cx="17" cy="7" r="3" />
          <circle cx="12" cy="17" r="3" />
          <path d="M7 7l5 10m0 0l5-10" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      // High-tech AI chip default icon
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
