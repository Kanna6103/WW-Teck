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
      id: 'website-development',
      number: '01',
      title: 'Website',
      description:
        'Your website is often the first impression of your business. We create modern, responsive, and professional websites that represent your brand and connect you with your audience.',
      deliverables: [
        'Business & Corporate Websites',
        'Portfolio & Personal Websites',
        'Landing Pages',
        'E-commerce Websites',
        'Responsive Website Design',
        'Website Maintenance & Updates',
      ],
    },
    {
      id: 'web-application-development',
      number: '02',
      title: 'Web Application',
      description:
        'We develop interactive and scalable web applications that help businesses manage operations, improve productivity, and deliver better digital experiences.',
      deliverables: [
        'Custom Web Applications',
        'Admin Dashboards & Management Systems',
        'Business Management Applications',
        'Booking & Reservation Systems',
        'E-commerce Platforms',
        'API Integration',
      ],
    },
    {
      id: 'android-application-development',
      number: '03',
      title: 'Android Application',
      description:
        'Take your business mobile with Android applications designed for usability, performance, and functionality.',
      deliverables: [
        'Custom Android Applications',
        'Business & Service Applications',
        'Booking Applications',
        'User & Admin Management Systems',
        'API & Database Integration',
        'App Maintenance & Enhancements',
      ],
    },
    {
      id: 'custom-software-development',
      number: '04',
      title: 'Custom Software',
      description:
        'Every business has unique requirements. We develop customized software solutions that simplify workflows, automate tasks, and address specific business challenges.',
      deliverables: [
        'Business Management Software',
        'Inventory & Billing Systems',
        'Workflow Automation Solutions',
        'Data Management Systems',
        'Custom Administrative Tools',
        'Software Integration & Maintenance',
      ],
    },
  ];

  return (
    <section id="services" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-5xl mx-auto mb-12 sm:mb-16 space-y-5 sm:space-y-3">
          <h3 className="text-3xl sm:text-[44px] font-quaranta font-bold text-[#90FF00]">
            Services
          </h3>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-[1px] leading-[1.15] lg:whitespace-nowrap">
            Digital Solutions for
            <span className="text-[#90FF00]"> Every Ambition</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto tracking-[1px] leading-relaxed">
            We provide end-to-end digital development services designed to support your goals, simplify your processes, and strengthen your online presence.
          </p>
        </div>

        {/* 4 Core Services Single Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {services.map((service) => (
            <div
              key={service.id}
              onMouseMove={handleMouseMove}
              className="group relative bg-white dark:bg-[#060805] p-5 rounded-[24px] border border-zinc-200 dark:border-white/10 hover:border-[#90FF00] shadow-xl dark:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1 theme-glow-hover flex flex-col justify-between"
            >
              {/* Magic Bento Mouse-Tracking Spotlight Glow */}
              <div className="absolute inset-0 rounded-[24px] overflow-hidden pointer-events-none">
                <div
                  className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(500px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(var(--glow-rgb), 0.14), transparent 50%)`,
                  }}
                />
              </div>

              <div className="relative z-10 space-y-4 flex flex-col flex-grow">
                {/* Top Header: Neon Circle Number & Title */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 aspect-square rounded-full bg-[#90FF00] flex items-center justify-center shrink-0 theme-glow-md">
                    <span className="text-base font-extrabold text-black font-quaranta leading-none text-center tabular-nums -translate-y-[3px] sm:translate-y-0">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="text-lg xl:text-xl font-extrabold text-zinc-900 dark:text-white font-quaranta tracking-tight group-hover:text-[#4d9900] dark:group-hover:text-[#90FF00] transition-colors">
                    {service.title}
                  </h3>
                </div>

                {/* Description Paragraph */}
                <p className="text-zinc-600 dark:text-zinc-300 tracking-[0.5px] text-xs leading-relaxed font-medium">
                  {service.description}
                </p>

                {/* Deliverables List */}
                <div className="pt-3 border-t border-zinc-200 dark:border-white/10 space-y-2 mt-auto">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1">
                    What we offer:
                  </span>
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-zinc-700 tracking-[0.5px] dark:text-zinc-200 font-medium">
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
