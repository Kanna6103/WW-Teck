'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Star, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote:
        'WW-Teck completely rebuilt our e-commerce platform using Next.js Commerce. Our Lighthouse score jumped from 48 to 99, and our checkout conversion rate increased by 185% in the first month!',
      author: 'Marcus Vance',
      role: 'CEO & Founder',
      company: 'Vortex Apparel',
    },
    {
      quote:
        'The sub-second page load times delivered by WW-Teck gave our SaaS platform a huge competitive edge. Their attention to design detail and type-safe architecture is unmatched.',
      author: 'Elena Rostova',
      role: 'Head of Product',
      company: 'Aether Analytics',
    },
    {
      quote:
        'Working with WW-Teck was the smoothest experience we’ve had with any web dev studio. They understood our requirements immediately and delivered our platform 3 days ahead of schedule.',
      author: 'David Chen',
      role: 'VP of Marketing',
      company: 'Nexus FinTech',
    },
    {
      quote:
        'Our Android companion app feels effortlessly fast at 60fps. Offline syncing and wearable BLE telemetry worked flawlessly from day one of launch.',
      author: 'Priya Nair',
      role: 'Co-Founder',
      company: 'PulseFit Health',
    },
    {
      quote:
        'They built a custom inventory and billing portal tailored to our exact warehouse workflow. It cut manual data entry by over 70% across our team.',
      author: 'Liam O’Connor',
      role: 'Operations Director',
      company: 'SwiftRoute Logistics',
    },
    {
      quote:
        'From initial wireframes to final deployment, WW-Teck combined sharp UI taste with rock-solid engineering. Our organic traffic tripled within two months.',
      author: 'Sofia Martinez',
      role: 'Brand Lead',
      company: 'Lumina Studio',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCount);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section id="testimonials" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 sm:space-y-4 mb-14">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-[1px]">
            Trusted By<span className="text-[#90FF00]"> Digital Brands</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-base tracking-[1px] sm:text-lg">
            We believe trust is built through quality work and clear communication.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative"
        >
          {/* Viewport */}
          <div className="overflow-hidden py-4 -my-4">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
              }}
            >
              {reviews.map((rev, idx) => (
                <div
                  key={idx}
                  className="shrink-0 px-3"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <div className="h-full glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-white/10 flex flex-col justify-between relative group">
                    <div className="space-y-4">
                      {/* Rating Stars */}
                      <div className="flex items-center gap-1 text-[#90FF00]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 tracking-[1px] leading-relaxed italic">
                        &quot;{rev.quote}&quot;
                      </p>
                    </div>

                    {/* Author Info */}
                    <div className="pt-6 mt-6 border-t border-zinc-200 dark:border-white/10 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border border-zinc-200 dark:border-white/20 bg-[#90FF00]/15 text-[#90FF00] shrink-0">
                        {rev.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-zinc-900 dark:text-white tracking-[1px] flex items-center gap-1.5">
                          <span>{rev.author}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#90FF00]" />
                        </h4>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400 tracking-[0.5px] font-mono">
                          {rev.role},{' '}
                          <span className="text-zinc-900 dark:text-white font-medium">
                            {rev.company}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls: Prev / Dots / Next */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white dark:bg-[#060805] border border-zinc-200 dark:border-white/10 hover:border-[#90FF00] text-zinc-700 dark:text-zinc-300 hover:text-[#90FF00] flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-7 bg-[#90FF00]'
                      : 'w-2 bg-zinc-300 dark:bg-white/20 hover:bg-zinc-400 dark:hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-white dark:bg-[#060805] border border-zinc-200 dark:border-white/10 hover:border-[#90FF00] text-zinc-700 dark:text-zinc-300 hover:text-[#90FF00] flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
