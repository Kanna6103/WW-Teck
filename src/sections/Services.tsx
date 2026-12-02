'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Services() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const services = [
    {
      id: 'websites',
      number: '01',
      title: 'Websites',
      description:
        'Sub-second loading marketing websites, corporate platforms, and landing pages built with HTML, CSS, JavaScript, HTML5, Tailwind CSS, Next.js and React.js.',
      deliverables: [
        'Sub-0.5s Page Load Performance',
        'Conversion-Driven UI/UX Design',
        'Automated SEO & Social Meta Tags',
        'Headless CMS Content Integration',
      ],
    },
    {
      id: 'web-applications',
      number: '02',
      title: 'Web Applications',
      description:
        'Enterprise-grade web apps, SaaS portals, custom dashboards, and e-commerce platforms engineered for extreme scalability.',
      deliverables: [
        'Full-Stack Architecture & APIs',
        'Real-Time Data & Analytics Dashboards',
        'Secure Authentication & Payment Gateways',
        '99.99% Cloud Edge Uptime & Reliability',
      ],
    },
    {
      id: 'mobile-applications',
      number: '03',
      title: 'Mobile Applications',
      description:
        'High-performance mobile applications engineered for iOS and Android with smooth 60fps animations and offline capability.',
      deliverables: [
        'Native 60fps Performance & UI',
        'App Store & Google Play Deployment',
        'Offline Caching & Push Notifications',
        'Seamless Device Hardware Integration',
      ],
    },
  ];

  return (
    <section id="services" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <h3 className="text-base sm:text-[40px] font-quaranta font-bold text-[#90FF00]">
            Services
          </h3>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-[1px] leading-[1.1]">
            Engineering Digital{' '}
            <span className="text-[#90FF00]">Excellence</span>
          </h2>
        </div>

        {/* 3 Core Services Single Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch pb-6">
          {services.map((service) => (
            <div
              key={service.id}
              onMouseMove={handleMouseMove}
              className="group relative bg-white dark:bg-[#060805] p-5 sm:p-6 rounded-[26px] border border-zinc-200 dark:border-white/10 hover:border-[#90FF00] shadow-xl dark:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1 theme-glow-hover flex flex-col justify-between"
            >
              {/* Magic Bento Mouse-Tracking Spotlight Glow */}
              <div className="absolute inset-0 rounded-[26px] overflow-hidden pointer-events-none">
                <div
                  className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(500px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(var(--glow-rgb), 0.14), transparent 50%)`,
                  }}
                />
              </div>

              <div className="relative z-10 space-y-4 flex flex-col flex-grow">
                {/* Top Header: Neon Circle Number & Title */}
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#90FF00] flex items-center justify-center shrink-0 theme-glow-md">
                    <span className="text-lg font-extrabold text-black font-quaranta">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white font-quaranta tracking-tight group-hover:text-[#4d9900] dark:group-hover:text-[#90FF00] transition-colors">
                    {service.title}
                  </h3>
                </div>

                {/* Description Paragraph */}
                <p className="text-zinc-600 dark:text-zinc-300 text-xs sm:text-sm tracking-[1px] leading-relaxed font-medium">
                  {service.description}
                </p>

                {/* Deliverables List */}
                <div className="pt-3 border-t border-zinc-200 dark:border-white/10 space-y-2 mt-auto">
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs tracking-[1px] text-zinc-700 dark:text-zinc-200 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4d9900] dark:text-[#90FF00] shrink-0 stroke-[2.5]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
