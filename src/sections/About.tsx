'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function About() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="about" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Content, Sub-Heading, Headline & CTA */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            
            {/* Sub-Heading Label */}
            <h3 className="text-3xl sm:text-[44px] font-quaranta font-bold text-[#90FF00] flex items-center justify-center lg:justify-start gap-2">
              <span>About Us</span>
            </h3>

            {/* Main Section Headline */}
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-[1px] leading-[1.15]">
             Technology Meets <span className='text-[#90FF00]'>Creativity</span>
            </h2>

            {/* Detailed Body Paragraphs */}
            <div className="space-y-4 text-zinc-600 dark:text-zinc-300 text-base sm:text-lg tracking-[1px] leading-relaxed">
              <p>
                W.W TECK is a digital development company focused on creating modern, reliable, and user-friendly digital solutions.
              </p>
              <p>
                We work with businesses, startups, and individuals to transform their ideas into functional digital products. From building a professional online presence to developing customized software, we focus on delivering solutions that meet real-world needs.
              </p>
              <p>
                Our approach combines creativity, technology, and attention to detail to create digital experiences that make a difference.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Full-Card Magic Bento Stat Cards */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Top Full-Width Bento Stat Card */}
            <div 
              onMouseMove={handleMouseMove}
              className="group relative bg-white dark:bg-[#060805] rounded-[32px] border border-zinc-200 dark:border-[#90FF00]/30 hover:border-[#90FF00] shadow-xl dark:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1 theme-glow-hover"
            >
              {/* Full-Card Magic Bento Mouse-Tracking Radial Spotlight Glow */}
              <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
                <div 
                  className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(500px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(var(--glow-rgb), 0.16), transparent 50%)`
                  }}
                />
              </div>

              {/* Full Card Inner Content */}
              <div className="relative z-10 p-7 sm:p-8 space-y-8 text-center">
                {/* Category Icon & Label */}
                <div className="flex items-center justify-center gap-2.5">
                  <span className="text-base font-extrabold text-white tracking-[1px]">Projects Delivered</span>
                </div>

                {/* Big Metric Number & Description */}
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-1 text-5xl sm:text-6xl font-extrabold text-white tracking-[1px] font-sans leading-none">
                    <span>5</span>
                    <span className="text-[#90FF00] text-[44px] sm:text-[50px] leading-none">+</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 tracking-[1px] font-medium">
                    Websites, web apps &amp; Android apps shipped
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Row: 2 Split Full-Card Bento Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* Bottom Left Bento Stat Card */}
              <div 
                onMouseMove={handleMouseMove}
                className="group relative bg-white dark:bg-[#060805] rounded-[32px] border border-zinc-200 dark:border-[#90FF00]/30 hover:border-[#90FF00] shadow-xl dark:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1 theme-glow-hover"
              >
                {/* Full-Card Magic Bento Radial Spotlight Glow */}
                <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
                  <div 
                    className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(var(--glow-rgb), 0.16), transparent 50%)`
                    }}
                  />
                </div>

                {/* Full Card Inner Content */}
                <div className="relative z-10 p-6 sm:p-7 space-y-8 text-center">
                  <div className="flex items-center justify-center gap-2.5">
                    <span className="text-sm font-extrabold text-white tracking-[1px]">Faster Completion</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-1 text-4xl sm:text-5xl font-extrabold text-white tracking-[1px] font-sans leading-none">
                      <span>2 </span>
                      <span className="text-[#90FF00] text-[30px] leading-none"> x</span>
                    </div>
                    <p className="text-xs sm:text-sm tracking-[1px] text-zinc-400 font-medium">
                      Rapid sprint-based delivery
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Right Bento Stat Card */}
              <div 
                onMouseMove={handleMouseMove}
                className="group relative bg-white dark:bg-[#060805] rounded-[32px] border border-zinc-200 dark:border-[#90FF00]/30 hover:border-[#90FF00] shadow-xl dark:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1 theme-glow-hover"
              >
                {/* Full-Card Magic Bento Radial Spotlight Glow */}
                <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
                  <div 
                    className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(var(--glow-rgb), 0.16), transparent 50%)`
                    }}
                  />
                </div>

                {/* Full Card Inner Content */}
                <div className="relative z-10 p-6 sm:p-7 space-y-8 text-center">
                  <div className="flex items-center justify-center gap-2.5">
                    <span className="text-sm font-extrabold text-white tracking-[1px]">Client Ratings</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-1 text-4xl sm:text-5xl font-extrabold text-white tracking-[1px] font-sans leading-none">
                      <span>4.9</span>
                      <span className="text-[#90FF00] text-[30px] leading-none">★</span>
                    </div>
                    <p className="text-xs sm:text-sm tracking-[1px] text-zinc-400 font-medium">
                      Consistent client satisfaction
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
