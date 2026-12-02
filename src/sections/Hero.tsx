'use client';

import React from 'react';
import { Sparkles, Zap, ArrowRight, ShieldCheck, Cpu, Code, CheckCircle2, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-[1000px] mx-auto space-y-6">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl font-quaranta font-[800] lg:text-[80px] tracking-tight text-white leading-[1.1]">
            Build Your Online Presence With <br /> <span className="text-[#90FF00]">WW Teck</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto tracking-[1.5px] font-normal leading-relaxed">
            We bring your business online with professional websites and e-commerce stores that look great, work fast, and help you connect with more customers.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#90FF00] text-black font-extrabold text-sm uppercase tracking-wider transition-all duration-300 theme-glow-btn hover:scale-105 active:scale-95"
            >
              <span>Book Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
