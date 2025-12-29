'use client';

import Image from 'next/image';
import { useTheme } from '@/contexts/ThemeContext';
import { useState } from 'react';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [logoError, setLogoError] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/logo.png');

  const handleImageError = () => {
    const formats = ['/logo.png', '/logo.jpg', '/logo.jpeg', '/logo.webp'];
    const currentIndex = formats.indexOf(logoSrc);
    if (currentIndex < formats.length - 1) {
      setLogoSrc(formats[currentIndex + 1]);
    } else {
      setLogoError(true);
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          {logoError ? (
            <span className="logo-text">MovieSSam</span>
          ) : (
            <Image
              src={logoSrc}
              alt="MovieSSam Logo"
              width={80}
              height={80}
              className="logo-image"
              priority
              onError={handleImageError}
            />
          )}
        </div>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="테마 전환"
        >
          {theme === 'light' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

