'use client';

import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote:
        'WW-Teck completely rebuilt our e-commerce platform using Next.js Commerce. Our Lighthouse score jumped from 48 to 99, and our checkout conversion rate increased by 185% in the first month!',
      author: 'Marcus Vance',
      role: 'CEO & Founder',
      company: 'Vortex Apparel',
      metric: '+185% Conversion Rate',
      avatarBg: 'bg-[#90FF00]/20 text-[#90FF00]',
    },
    {
      quote:
        'The sub-second page load times delivered by WW-Teck gave our SaaS platform a huge competitive edge. Their attention to design detail and type-safe architecture is unmatched.',
      author: 'Elena Rostova',
      role: 'Head of Product',
      company: 'Aether Analytics',
      metric: '0.28s Load Speed',
      avatarBg: 'bg-[#D0FF00]/20 text-[#D0FF00]',
    },
    {
      quote:
        'Working with WW-Teck was the smoothest experience we’ve had with any web dev studio. The interactive cost calculator was spot on, and they delivered our site 3 days ahead of schedule.',
      author: 'David Chen',
      role: 'VP of Marketing',
      company: 'Nexus FinTech',
      metric: '3 Days Early Delivery',
      avatarBg: 'bg-emerald-950 text-[#90FF00]',
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-[1px]">
            Trusted By<span className="text-[#90FF00]"> Digital Brands</span>
          </h2>
          <p className="text-zinc-400 text-base tracking-[1px] sm:text-lg">
            See what founders have to say about our Next.js engineering quality and business results.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#90FF00]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 tracking-[1px] leading-relaxed italic">
                  &quot;{rev.quote}&quot;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border border-white/20 ${rev.avatarBg}`}>
                  {rev.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white tracking-[1px] flex items-center gap-1.5">
                    <span>{rev.author}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#90FF00]" />
                  </h4>
                  <span className="text-[11px] text-zinc-400 tracking-[0.5px] font-mono">
                    {rev.role}, <span className="text-white font-medium">{rev.company}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
