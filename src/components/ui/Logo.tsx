'use client';

import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export default function Logo({
  className = '',
  size = 'md',
  showText = true,
}: LogoProps) {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Bespoke Geometric Monogram Icon */}
      <div className={`relative ${iconSizes[size]} flex-shrink-0`}>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-xs transition-transform duration-200 group-hover:scale-105"
        >
          <defs>
            <linearGradient id="logoBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E1B2E" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
            <linearGradient id="logoA" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
            <linearGradient id="logoS" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          {/* Squircle Obsidian Plate */}
          <rect width="48" height="48" rx="13" fill="url(#logoBg)" />
          <rect
            width="46"
            height="46"
            x="1"
            y="1"
            rx="12"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="1.2"
            fill="none"
          />

          {/* The 'A' Apex Chevron */}
          <path
            d="M 13 36 L 24 11 L 35 36"
            stroke="url(#logoA)"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* The 'S' Weave Flow */}
          <path
            d="M 30 18 C 26 15, 21 16, 20 20 C 19 24, 29 23, 28 28 C 27 33, 20 33, 17 30"
            stroke="url(#logoS)"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Center Luminous Accent Node */}
          <circle cx="24" cy="23.5" r="1.8" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Companion Logotype */}
      {showText && (
        <div className="flex flex-col">
          <span className="font-extrabold text-sm sm:text-base text-neutral-900 dark:text-white leading-tight tracking-tight">
            Ahmad Surya
          </span>
          <span className="text-[10px] text-neutral-500 dark:text-neutral-400 font-semibold tracking-wide">
            IT Staff &amp; Web Developer
          </span>
        </div>
      )}
    </div>
  );
}

