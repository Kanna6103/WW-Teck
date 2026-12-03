'use client';

import React from 'react';
import { Sparkles, Zap, ArrowRight, ShieldCheck, Cpu, Code, CheckCircle2, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-[900px] mx-auto space-y-6">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl font-quaranta font-[800] lg:text-[70px] tracking-tight text-white leading-[1.1]">
            We Turn Your Ideas<br /> <span> Into</span><span className="text-[#90FF00]"> Digital Reality.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto tracking-[1.5px] font-normal leading-relaxed">
We design and develop modern websites, powerful web applications, Android applications, and custom software solutions that help businesses grow, work smarter, and stand out in the digital world.          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
            <a
              href="#contact"
              className="w-auto inline-flex items-center justify-center gap-2 sm:gap-3 px-6 py-3 sm:px-8 sm:py-4 rounded-full bg-[#90FF00] text-black font-extrabold text-xs sm:text-sm uppercase tracking-[1px] transition-all duration-300 theme-glow-btn hover:scale-105 active:scale-95"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
            <a
              href="#contact"
              className="w-auto inline-flex items-center justify-center gap-2 sm:gap-3 px-6 py-3 sm:px-8 sm:py-4 rounded-full bg-white dark:bg-black text-[#90FF00] border border-[#90FF00]/40 font-extrabold text-xs sm:text-sm uppercase tracking-[1px] transition-all duration-300 theme-glow-btn hover:scale-105 active:scale-95"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
