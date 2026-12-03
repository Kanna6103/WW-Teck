'use client';

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Globe,
  Layers,
  Smartphone,
  X,
} from 'lucide-react';

type Category = 'All' | 'Websites' | 'Web Applications' | 'Android Applications';

interface Project {
  id: string;
  title: string;
  category: Exclude<Category, 'All'>;
  metric: string;
  speed: string;
  accent: string;
  description: string;
  tech: string[];
  features: string[];
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const categories: Category[] = [
    'All',
    'Websites',
    'Web Applications',
    'Android Applications',
  ];

  const projects: Project[] = [
    {
      id: 'vortex-website',
      title: 'Vortex Cyberwear Storefront',
      category: 'Websites',
      metric: '+185% Checkout Rate',
      speed: '0.29s FCP',
      accent: 'from-[#90FF00]/20 via-emerald-950/30 to-transparent',
      description:
        'High-converting marketing & e-commerce website engineered for a streetwear brand with sub-second page transitions, 3D product previews, and 1-click Stripe checkout.',
      tech: ['Next.js 16', 'Tailwind CSS', 'Shopify Headless', 'Stripe'],
      features: [
        'Sub-Second Page Transitions',
        'Interactive 3D Product Showcase',
        'Automated SEO & OpenGraph Meta',
      ],
    },
    {
      id: 'lumina-website',
      title: 'Lumina Luxury Editorial',
      category: 'Websites',
      metric: '+320% Organic Traffic',
      speed: '0.28s FCP',
      accent: 'from-[#D0FF00]/20 via-lime-950/30 to-transparent',
      description:
        'Bespoke brand website with Payload CMS integration, responsive editorial layouts, localized multi-currency support, and instant search indexing.',
      tech: ['Next.js 16', 'Payload CMS', 'Tailwind CSS', 'TypeScript'],
      features: [
        'Headless CMS Content Workflow',
        'Multi-Currency Localization',
        '99+ Core Web Vitals Score',
      ],
    },
    {
      id: 'aether-webapp',
      title: 'Aether SaaS Analytics',
      category: 'Web Applications',
      metric: '+210% User Signups',
      speed: '0.31s FCP',
      accent: 'from-emerald-500/20 via-teal-950/30 to-transparent',
      description:
        'Real-time data analytics web application built for an enterprise SaaS startup featuring live WebSocket streams, custom reporting, and multi-tenant workspaces.',
      tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
      features: [
        'Real-Time WebSocket Streaming',
        'Multi-Tenant Role Permissions',
        'Interactive Analytics Dashboards',
      ],
    },
    {
      id: 'nexus-webapp',
      title: 'Nexus FinTech Portal',
      category: 'Web Applications',
      metric: '99/100 Lighthouse',
      speed: '0.25s FCP',
      accent: 'from-cyan-500/20 via-slate-900/40 to-transparent',
      description:
        'Bank-grade financial management web application with multi-layer authentication, real-time transaction ledgers, and automated compliance exports.',
      tech: ['React 19', 'Next.js App Router', 'GraphQL', 'AWS Lambda'],
      features: [
        'End-to-End Encrypted Sessions',
        'Zero-Latency Ledger Filtering',
        'Automated Compliance Reporting',
      ],
    },
    {
      id: 'pulsefit-android',
      title: 'PulseFit Companion',
      category: 'Android Applications',
      metric: '4.9★ Play Store',
      speed: '60fps Native',
      accent: 'from-[#90FF00]/25 via-green-950/30 to-transparent',
      description:
        'Native Android fitness & telemetry application built with Kotlin and Jetpack Compose, featuring wearable Bluetooth LE sync, offline workout caching, and fluid 60fps charts.',
      tech: ['Kotlin', 'Jetpack Compose', 'Room DB', 'BLE API'],
      features: [
        '60fps Jetpack Compose UI',
        'Offline-First Workout Sync',
        'Real-Time Wearable BLE Telemetry',
      ],
    },
    {
      id: 'swiftroute-android',
      title: 'SwiftRoute Driver Hub',
      category: 'Android Applications',
      metric: '99.9% Crash-Free',
      speed: '50K+ Drivers',
      accent: 'from-amber-400/20 via-zinc-900/40 to-transparent',
      description:
        'Enterprise Android logistics application for fleet drivers with background GPS turn-by-turn routing, instant barcode scanning, and resilient offline-first delivery proofs.',
      tech: ['Kotlin', 'Android SDK', 'SQLite', 'Firebase FCM'],
      features: [
        'Background GPS Fleet Tracking',
        'CameraX Instant Barcode Scan',
        'Offline Proof-of-Delivery Sync',
      ],
    },
  ];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const getCategoryIcon = (category: Exclude<Category, 'All'>) => {
    switch (category) {
      case 'Websites':
        return <Globe className="w-3.5 h-3.5 text-[#4d9900] dark:text-[#90FF00]" />;
      case 'Web Applications':
        return <Layers className="w-3.5 h-3.5 text-[#4d9900] dark:text-[#90FF00]" />;
      case 'Android Applications':
        return <Smartphone className="w-3.5 h-3.5 text-[#4d9900] dark:text-[#90FF00]" />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 gap-6">
          <div className="space-y-5 sm:space-y-3">
            <h3 className="text-3xl sm:text-[44px] font-quaranta font-bold text-[#90FF00]">
              Our Works
            </h3>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-[1px] leading-[1.15]">
              Ideas We&apos;ve Brought
              <span className="text-[#90FF00]"> to Life</span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl tracking-[1px] mx-auto leading-relaxed">
              Explore our projects and discover how we combine thoughtful design, modern technology, and practical functionality to create digital experiences.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="grid grid-cols-2 sm:flex sm:flex-nowrap items-center gap-1.5 bg-white/80 dark:bg-[#060805]/90 backdrop-blur-md p-1.5 rounded-2xl sm:rounded-full border border-zinc-200 dark:border-white/10 shadow-sm shrink-0 w-full max-w-sm sm:max-w-none sm:w-fit">
            {categories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-mono font-bold whitespace-nowrap text-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#90FF00] text-black theme-glow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-7">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              onMouseMove={handleMouseMove}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="group relative bg-white dark:bg-[#060805] rounded-2xl sm:rounded-[32px] p-3.5 sm:p-7 border border-zinc-200 dark:border-white/10 hover:border-[#90FF00] shadow-xl dark:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 theme-glow-hover flex flex-col justify-between cursor-pointer overflow-hidden text-left"
            >
              {/* Mouse-Tracking Spotlight Glow */}
              <div className="absolute inset-0 rounded-2xl sm:rounded-[32px] overflow-hidden pointer-events-none">
                <div
                  className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(450px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(var(--glow-rgb), 0.14), transparent 50%)`,
                  }}
                />
              </div>

              <div className="relative z-10 space-y-3 sm:space-y-5">
                {/* Top Meta Row: Index + Category + Action Circle */}
                <div className="flex items-center justify-between gap-1.5 sm:gap-3">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 min-w-0">
                    <span className="shrink-0">{getCategoryIcon(project.category)}</span>
                    <span className="text-[9px] sm:text-[11px] font-mono font-semibold text-zinc-800 dark:text-zinc-200 truncate">
                      {project.category}
                    </span>
                  </div>

                  <span className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 group-hover:bg-[#90FF00] group-hover:border-[#90FF00] flex items-center justify-center transition-all duration-300 shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-700 dark:text-zinc-300 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>

                {/* Minimal Device / UI Preview Frame */}
                <div
                  className={`relative h-24 sm:h-36 rounded-xl sm:rounded-2xl bg-gradient-to-br ${project.accent} bg-zinc-100 dark:bg-zinc-950/90 border border-zinc-200/80 dark:border-white/10 p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden`}
                >
                  {/* Top Window / Device Chrome */}
                  <div className="flex items-center justify-between gap-1">
                    {project.category === 'Android Applications' ? (
                      <div className="flex items-center gap-1 sm:gap-1.5">
                        <span className="w-3 sm:w-4 h-1 rounded-full bg-zinc-400/50 dark:bg-white/20" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4d9900] dark:bg-[#90FF00]" />
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 sm:gap-1.5">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-zinc-400/60 dark:bg-white/20" />
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-zinc-400/60 dark:bg-white/20" />
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#4d9900] dark:bg-[#90FF00]" />
                      </div>
                    )}
                    <span className="text-[8px] sm:text-[10px] font-mono font-bold px-1.5 sm:px-2.5 py-0.5 rounded-full bg-[#90FF00] text-black whitespace-nowrap">
                      {project.speed}
                    </span>
                  </div>

                  {/* Key Outcome Highlight */}
                  <div className="flex items-end justify-between gap-1 sm:gap-2">
                    <div className="min-w-0">
                      <div className="text-[8px] sm:text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Impact
                      </div>
                      <div className="text-xs sm:text-2xl font-extrabold text-zinc-900 dark:text-[#90FF00] font-mono leading-tight truncate">
                        {project.metric}
                      </div>
                    </div>
                    <span className="text-lg sm:text-3xl font-quaranta font-bold text-zinc-300 dark:text-white/10 select-none shrink-0">
                      0{index + 1}
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-1 sm:space-y-2">
                  <h3 className="text-sm sm:text-xl font-extrabold tracking-[0.5px] sm:tracking-[1px] text-zinc-900 dark:text-white group-hover:text-[#4d9900] dark:group-hover:text-[#90FF00] transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-zinc-600 tracking-[0.3px] sm:tracking-[1px] dark:text-zinc-400 leading-relaxed line-clamp-2 sm:line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Bottom Tech Stack Row */}
              <div className="relative z-10 hidden sm:flex pt-5 mt-5 border-t border-zinc-200/80 dark:border-white/10 flex-wrap gap-1.5">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[9px] sm:text-[10px] font-mono px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#0a0d08] max-w-2xl w-full rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-[#90FF00]/40 shadow-2xl relative space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#4d9900] dark:text-[#90FF00] uppercase tracking-wider">
                  {getCategoryIcon(selectedProject.category)}
                  <span>{selectedProject.category}</span>
                </span>
                <h3 className="text-2xl font-extrabold text-zinc-900 dark:text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="grid grid-cols-2 gap-4 bg-zinc-50 dark:bg-black/60 p-4 rounded-2xl border border-zinc-200 dark:border-white/10">
              <div>
                <span className="text-xs text-zinc-500 font-mono">PERFORMANCE</span>
                <p className="text-lg font-bold text-[#4d9900] dark:text-[#90FF00] font-mono">
                  {selectedProject.speed}
                </p>
              </div>
              <div>
                <span className="text-xs text-zinc-500 font-mono">OUTCOME</span>
                <p className="text-lg font-bold text-zinc-900 dark:text-[#D0FF00] font-mono">
                  {selectedProject.metric}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase mb-3">
                Key Engineering Highlights
              </h4>
              <div className="space-y-2">
                {selectedProject.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <Check className="w-4 h-4 text-[#4d9900] dark:text-[#90FF00] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-white/10 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs font-bold hover:bg-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl bg-[#90FF00] text-black text-xs font-extrabold uppercase tracking-wider hover:bg-[#D0FF00]"
              >
                Build Similar Project
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
