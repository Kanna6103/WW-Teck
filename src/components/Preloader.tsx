'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease-out cubic for smooth progress fill
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setFading(true);
          window.dispatchEvent(new Event('preloader-done'));
        }, 120);
        setTimeout(() => setDone(true), 620);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f8fafc] dark:bg-black transition-all duration-500 ease-out ${
        fading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Dimmed Hexagon Grid Layer */}
      <div className="absolute inset-0 bg-hexagon-grid opacity-25 pointer-events-none" />

      {/* Center Orbital Logo */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
          {/* Outer subtle track */}
          <div className="absolute inset-0 rounded-full border border-zinc-300/80 dark:border-white/10" />
          {/* Spinning accent arc */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full animate-spin"
          >
            <circle
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="rgb(var(--glow-rgb))"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="95 210"
            />
          </svg>
          {/* Inner soft ring */}
          <div className="absolute inset-3 rounded-full bg-white/80 dark:bg-zinc-950/90 border border-zinc-200 dark:border-white/10 shadow-xl" />

          {/* Theme-aware Logo */}
          <div className="relative z-10 flex items-center justify-center">
            <Image
              src="/WW-logo-tran.webp"
              alt="WW-Teck Logo"
              width={64}
              height={64}
              priority
              className="hidden dark:block h-12 sm:h-14 w-auto object-contain"
            />
            <Image
              src="/WW-logo-light.webp"
              alt="WW-Teck Logo"
              width={64}
              height={64}
              priority
              className="block dark:hidden h-12 sm:h-14 w-auto object-contain"
            />
          </div>
        </div>

        {/* Brand & Progress Bar */}
        <div className="flex flex-col items-center gap-3">
          <div className="text-lg sm:text-xl font-quaranta font-bold tracking-[3px] text-zinc-900 dark:text-white">
            WW <span className="text-[#90FF00]">TECK</span>
          </div>

          <div className="w-44 sm:w-52 h-1 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#90FF00] transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="text-[10px] font-mono font-semibold tracking-widest text-zinc-500 dark:text-zinc-400">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
