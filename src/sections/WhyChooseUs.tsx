'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function WhyChooseUs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const reasons = [
    {
      number: '01',
      title: 'Built Around Your Needs',
      description:
        'Every project starts with understanding your goals. We develop solutions based on your specific requirements.',
    },
    {
      number: '02',
      title: 'Designed for Every Screen',
      description:
        'We prioritize responsive layouts and user-friendly experiences across desktops, tablets, and mobile devices.',
    },
    {
      number: '03',
      title: 'Performance-Focused Development',
      description:
        'We follow modern development practices to create efficient, optimized, and reliable digital solutions.',
    },
    {
      number: '04',
      title: 'Quality You Can Rely On',
      description:
        'We pay attention to functionality, design consistency, and testing throughout the development process.',
    },
    {
      number: '05',
      title: 'Support Beyond Launch',
      description:
        "Our work doesn't have to end when your project goes live. We can help with updates, improvements, and ongoing maintenance.",
    },
  ];

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="why-choose-us" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-14 space-y-5 sm:space-y-3">
          <h3 className="text-3xl sm:text-[44px] font-quaranta font-bold text-[#90FF00]">
            Why Choose Us
          </h3>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-[1px] leading-[1.15] lg:whitespace-nowrap">
            Your Vision. Our Technical{' '}
            <span className="text-[#90FF00]">Expertise.</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base tracking-[1px] max-w-2xl mx-auto leading-relaxed">
            Choosing the right development partner matters. We focus on understanding your requirements and building solutions that deliver practical value.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-4xl mx-auto space-y-3.5">
          {reasons.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.number}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white dark:bg-[#060805] border-[#90FF00] shadow-lg theme-glow-sm'
                    : 'bg-white/70 dark:bg-[#060805]/70 border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#90FF00] text-black'
                          : 'bg-zinc-100 dark:bg-white/5 text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`text-base sm:text-lg tracking-[1px] font-extrabold transition-colors ${
                        isOpen
                          ? 'text-[#90FF00]'
                          : 'text-zinc-900 dark:text-white'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 shrink-0 ntransition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 text-[#90FF00]'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 pl-[4.25rem] text-xs tracking-[1px] sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
