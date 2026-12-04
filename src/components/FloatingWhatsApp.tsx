'use client';

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa6';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/916382164382?text=Hi%20WW-Teck%2C%20I%27d%20like%20to%20discuss%20a%20project."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#90FF00] text-black shadow-lg theme-glow-btn hover:scale-110 active:scale-95 transition-all duration-300"
    >
      <FaWhatsapp className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
      <span className="pointer-events-none hidden sm:block absolute right-16 whitespace-nowrap rounded-full bg-zinc-900 dark:bg-zinc-800 border border-zinc-700 px-3 py-1.5 text-[11px] font-mono font-semibold text-white opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
        Chat on WhatsApp
      </span>
    </a>
  );
}
