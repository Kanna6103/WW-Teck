'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Play,
  Receipt,
  ShoppingBag,
  Users,
  Wallet,
  X,
} from 'lucide-react';

type Category =
  | 'All'
  | 'Websites'
  | 'Web Applications'
  | 'Android Applications'
  | 'Software';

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
  const [showDeployNotice, setShowDeployNotice] = useState(false);

  useEffect(() => {
    setShowDeployNotice(false);
    const locked = selectedProject !== null;
    document.documentElement.classList.toggle('lenis-stopped', locked);
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    document.body.style.overflow = locked ? 'hidden' : '';
    document.body.style.touchAction = locked ? 'none' : '';
    window.dispatchEvent(new CustomEvent('scroll-lock', { detail: locked }));

    return () => {
      document.documentElement.classList.remove('lenis-stopped');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      window.dispatchEvent(new CustomEvent('scroll-lock', { detail: false }));
    };
  }, [selectedProject]);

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
    'Software',
  ];

  const projects: Project[] = [
    {
      id: 'video-editor-portfolio-1',
      title: 'Video Editor Portfolio I',
      category: 'Websites',
      metric: '4K Showreel',
      speed: '0.3s Load',
      accent: 'from-[#90FF00]/20 via-emerald-950/30 to-transparent',
      description:
        'Showreel-first portfolio website built for a video editor featuring instant Cloudinary video streaming, categorized reels, and client booking inquiries.',
      tech: ['Next.js', 'Tailwind CSS', 'JavaScript', 'Cloudinary', 'Supabase', 'Vercel'],
      features: [
        'Optimized Cloudinary Video Reels',
        'Responsive Showreel Showcase',
        'Fast Edge Deployment on Vercel',
      ],
    },
    {
      id: 'video-editor-portfolio-2',
      title: 'Video Editor Portfolio II',
      category: 'Websites',
      metric: '60fps Playback',
      speed: '0.3s Load',
      accent: 'from-[#D0FF00]/20 via-lime-950/30 to-transparent',
      description:
        'Editorial-style portfolio website for a commercial video editor and colorist with smooth reel previews, project breakdowns, and direct contact forms.',
      tech: ['Next.js', 'Tailwind CSS', 'JavaScript', 'Cloudinary', 'Supabase', 'Vercel'],
      features: [
        'Categorized Commercial & Short-Form Reels',
        'Supabase-Backed Inquiry Storage',
        'Mobile-First Responsive Layout',
      ],
    },
    {
      id: 'developer-portfolio',
      title: 'Software Developer Portfolio',
      category: 'Websites',
      metric: '99+ Lighthouse',
      speed: '0.28s FCP',
      accent: 'from-emerald-500/20 via-teal-950/30 to-transparent',
      description:
        'Modern developer portfolio website highlighting engineering case studies, technical skills, live project previews, and streamlined client outreach.',
      tech: ['Next.js', 'Tailwind CSS', 'JavaScript', 'Cloudinary', 'Supabase', 'Vercel'],
      features: [
        'Clean Case Study Architecture',
        'Theme-Aware Modern UI',
        'SEO & Social Meta Optimization',
      ],
    },
    {
      id: 'ecommerce-website',
      title: 'E-Commerce Website',
      category: 'Websites',
      metric: 'Full Storefront',
      speed: '0.31s FCP',
      accent: 'from-cyan-500/20 via-slate-900/40 to-transparent',
      description:
        'Responsive online storefront with dynamic product filtering, Cloudinary-optimized product imagery, Supabase data management, and smooth cart checkout.',
      tech: ['Next.js', 'Tailwind CSS', 'JavaScript', 'Cloudinary', 'Supabase', 'Vercel'],
      features: [
        'Dynamic Product Catalog & Filters',
        'Cloudinary Media Optimization',
        'Supabase Auth & Order Management',
      ],
    },
    {
      id: 'restaurant-billing-webapp',
      title: 'Restaurant Billing Application',
      category: 'Web Applications',
      metric: 'POS & Billing',
      speed: 'Real-Time',
      accent: 'from-amber-400/20 via-zinc-900/40 to-transparent',
      description:
        'Full-stack restaurant billing and order management web application featuring table tracking, instant bill generation, menu management, and daily sales summaries.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      features: [
        'Table & Order Status Tracking',
        'Instant Tax & Invoice Generation',
        'MongoDB Sales & Menu Persistence',
      ],
    },
    {
      id: 'valletio-android',
      title: 'Valletio',
      category: 'Android Applications',
      metric: '3-in-1 Utility',
      speed: 'Native UI',
      accent: 'from-[#90FF00]/25 via-green-950/30 to-transparent',
      description:
        'All-in-one Android app combining quick notes, an expense calculator, and effortless bill splitting so users can organize daily finances in one place.',
      tech: ['Kotlin', 'React Native', 'TypeScript', 'Java'],
      features: [
        'Smart Notes & Checklists',
        'Daily Expense Calculator & History',
        'Instant Group Bill Splitting',
      ],
    },
    {
      id: 'acehub-android',
      title: 'AceHub',
      category: 'Android Applications',
      metric: 'Card Game App',
      speed: '60fps UI',
      accent: 'from-purple-500/20 via-zinc-900/40 to-transparent',
      description:
        'Interactive Android card game application designed for smooth 60fps gameplay, clean round-by-round score tracking, and responsive mobile controls.',
      tech: ['Kotlin', 'React Native', 'TypeScript', 'Java'],
      features: [
        'Fluid Card Animations & Controls',
        'Automated Score & Round Tracking',
        'Responsive Android Screen Support',
      ],
    },
    {
      id: 'clinicrew-android',
      title: 'CliniCrew',
      category: 'Android Applications',
      metric: 'Staff Manager',
      speed: 'Offline Ready',
      accent: 'from-sky-500/20 via-slate-900/40 to-transparent',
      description:
        'Clinic staff management Android application built to streamline shift scheduling, attendance tracking, and daily team coordination for healthcare clinics.',
      tech: ['Kotlin', 'React Native', 'TypeScript', 'Java'],
      features: [
        'Staff Shift & Duty Scheduling',
        'Attendance & Role Management',
        'Real-Time Clinic Team Updates',
      ],
    },
  ];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const renderCoverMockup = (project: Project) => {
    switch (project.id) {
      case 'video-editor-portfolio-1':
      case 'video-editor-portfolio-2':
        return (
          <div className="w-full h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/60 dark:bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/60 dark:bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#90FF00]" />
              </div>

            </div>
            <div className="flex items-center justify-center my-auto">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#90FF00]/20 border border-[#90FF00]/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#90FF00] fill-current ml-0.5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1/3 rounded-full bg-[#90FF00]" />
                <span className="h-1.5 w-1/4 rounded-full bg-zinc-300 dark:bg-white/20" />
                <span className="h-1.5 flex-1 rounded-full bg-zinc-200 dark:bg-white/10" />
              </div>
            </div>
          </div>
        );

      case 'developer-portfolio':
        return (
          <div className="w-full h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/60 dark:bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/60 dark:bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#90FF00]" />
              </div>

            </div>
            <div className="my-auto rounded-lg bg-white/80 dark:bg-black/60 border border-zinc-200 dark:border-white/10 p-2 sm:p-2.5 space-y-1.5">
              <div className="flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#90FF00] shrink-0" />
                <span className="h-1.5 w-16 sm:w-24 rounded-full bg-zinc-300 dark:bg-white/25" />
              </div>
              <div className="h-1.5 w-3/4 rounded-full bg-[#90FF00]/60" />
              <div className="h-1.5 w-1/2 rounded-full bg-zinc-200 dark:bg-white/15" />
            </div>
          </div>
        );

      case 'ecommerce-website':
        return (
          <div className="w-full h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/60 dark:bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/60 dark:bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#90FF00]" />
              </div>

            </div>
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 my-auto">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="rounded-lg bg-white/80 dark:bg-black/60 border border-zinc-200 dark:border-white/10 p-1.5 sm:p-2 space-y-1"
                >
                  <div className="h-5 sm:h-8 rounded bg-zinc-200/80 dark:bg-white/10 flex items-center justify-center">
                    <ShoppingBag className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#90FF00]" />
                  </div>
                  <div className="h-1 w-full rounded-full bg-zinc-300 dark:bg-white/20" />
                </div>
              ))}
            </div>
          </div>
        );

      case 'restaurant-billing-webapp':
        return (
          <div className="w-full h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/60 dark:bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/60 dark:bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#90FF00]" />
              </div>

            </div>
            <div className="grid grid-cols-12 gap-2 my-auto items-center">
              <div className="col-span-7 space-y-1.5">
                <div className="flex items-end gap-1 h-8 sm:h-11">
                  <span className="w-2 sm:w-2.5 h-4 rounded-t bg-zinc-300 dark:bg-white/20" />
                  <span className="w-2 sm:w-2.5 h-7 rounded-t bg-[#90FF00]/60" />
                  <span className="w-2 sm:w-2.5 h-5 rounded-t bg-zinc-300 dark:bg-white/20" />
                  <span className="w-2 sm:w-2.5 h-8 sm:h-10 rounded-t bg-[#90FF00]" />
                </div>
              </div>
              <div className="col-span-5 rounded-lg bg-white/80 dark:bg-black/60 border border-zinc-200 dark:border-white/10 p-1.5 sm:p-2 flex flex-col items-center gap-1">
                <Receipt className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#90FF00]" />
                <span className="h-1 w-full rounded-full bg-zinc-300 dark:bg-white/20" />
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[8px] sm:text-[10px] font-mono font-semibold text-zinc-500 dark:text-zinc-400">
                Android
              </span>

            </div>
            <div className="mx-auto mt-1 w-16 sm:w-24 h-12 sm:h-18 rounded-t-xl bg-white dark:bg-zinc-900 border-2 border-b-0 border-zinc-300 dark:border-white/20 p-1.5 sm:p-2 flex flex-col items-center justify-between shadow-sm group-hover:-translate-y-0.5 transition-transform duration-300">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-white/30" />
              <div className="flex flex-col items-center gap-1 my-auto">
                {project.id === 'valletio-android' && (
                  <Wallet className="w-4 h-4 sm:w-5 sm:h-5 text-[#90FF00]" />
                )}
                {project.id === 'acehub-android' && (
                  <span className="text-sm sm:text-base font-extrabold text-[#90FF00] leading-none">
                    ♠ A
                  </span>
                )}
                {project.id === 'clinicrew-android' && (
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#90FF00]" />
                )}
                <span className="h-1 w-10 sm:w-14 rounded-full bg-zinc-200 dark:bg-white/15" />
              </div>
            </div>
          </div>
        );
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
          <div className="flex flex-wrap justify-center sm:flex-nowrap items-center gap-1.5 bg-white/80 dark:bg-[#060805]/90 backdrop-blur-md p-1.5 rounded-2xl sm:rounded-full border border-zinc-200 dark:border-white/10 shadow-sm shrink-0 w-full max-w-md sm:max-w-none sm:w-fit">
            {categories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-mono font-bold tracking-[0.5px] whitespace-nowrap text-center transition-all cursor-pointer ${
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

        {/* Portfolio Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="max-w-xl mx-auto bg-white dark:bg-[#060805] rounded-[28px] p-8 sm:p-10 border border-zinc-200 dark:border-white/10 text-center space-y-4 shadow-xl">
            <h4 className="text-xl font-extrabold text-zinc-900 dark:text-white">
              No Software Projects Yet
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              We haven&apos;t published any custom software case studies yet. Have a bespoke software idea? Let&apos;s build it together.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#90FF00] text-black text-xs font-extrabold uppercase tracking-wider theme-glow-btn transition-all"
            >
              <span>Start a Software Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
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
              className="group relative bg-white dark:bg-[#060805] rounded-2xl sm:rounded-[28px] p-3.5 sm:p-5 border border-zinc-200 dark:border-white/10 hover:border-[#90FF00] shadow-xl dark:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 theme-glow-hover flex flex-col justify-between cursor-pointer overflow-hidden text-left"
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

              <div className="relative z-10 space-y-2.5 sm:space-y-3.5">
                {/* Top Meta Row: Index + Category + Action Circle */}
                <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                  <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#90FF00] text-black min-w-0">
                    <span className="text-[9px] sm:text-[10px] font-mono font-bold truncate">
                      {project.category}
                    </span>
                  </div>

                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 group-hover:bg-[#90FF00] group-hover:border-[#90FF00] flex items-center justify-center transition-all duration-300 shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>

                {/* Redesigned Cover Preview Frame */}
                <div
                  className={`relative h-20 sm:h-28 rounded-xl sm:rounded-2xl bg-gradient-to-br ${project.accent} bg-zinc-100 dark:bg-zinc-950/90 border border-zinc-200/80 dark:border-white/10 p-2.5 sm:p-3 pb-0 sm:pb-0 flex flex-col justify-between overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.08)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                  <div
                    className={`relative z-10 w-full h-full ${
                      project.category === 'Android Applications' ? 'pb-0' : 'pb-2.5 sm:pb-3'
                    }`}
                  >
                    {renderCoverMockup(project)}
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-extrabold tracking-[1px] text-zinc-900 dark:text-white group-hover:text-[#4d9900] dark:group-hover:text-[#90FF00] transition-colors line-clamp-1 sm:line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-600 tracking-[0.3px] dark:text-zinc-400 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Bottom Tech Stack Row */}
              <div className="relative z-10 hidden sm:flex pt-3 mt-3 border-t border-zinc-200/80 dark:border-white/10 flex-wrap gap-1">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md touch-none animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#0a0d08] max-w-2xl w-full rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-[#90FF00]/40 shadow-2xl relative space-y-6 touch-auto max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-4">
              <div className="space-y-1">
                <span className="inline-block text-xs font-mono font-bold text-[#4d9900] dark:text-[#90FF00] uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl font-extrabold tracking-[1px] text-zinc-900 dark:text-white">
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

            <p className="text-sm text-zinc-600 tracking-[1px] dark:text-zinc-300 leading-relaxed">
              {selectedProject.description}
            </p>

            {/* 3 Sample Layout Previews */}
            <div className="grid grid-cols-3 gap-3">
              {['Overview', 'Interface', 'Responsive'].map((label, idx) => (
                <div
                  key={label}
                  className={`relative h-24 sm:h-28 rounded-2xl bg-gradient-to-br ${selectedProject.accent} bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-white/10 p-3 flex flex-col justify-between overflow-hidden`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/60 dark:bg-white/25" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#90FF00]" />
                    </div>
                    <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-1.5 my-auto">
                    <div className="h-2 w-3/4 rounded-full bg-[#90FF00]/40" />
                    <div className="h-1.5 w-full rounded-full bg-zinc-300/80 dark:bg-white/15" />
                    <div className="h-1.5 w-2/3 rounded-full bg-zinc-200 dark:bg-white/10" />
                  </div>

                  <span className="text-[10px] font-mono font-semibold text-zinc-700 dark:text-zinc-300">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-xs font-mono font-bold tracking-[1px] text-[#4d9900] dark:text-[#90FF00] uppercase mb-3">
                Key Engineering Highlights
              </h4>
              <div className="space-y-2">
                {selectedProject.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 text-xs tracking-[1px] sm:text-sm text-zinc-700 dark:text-zinc-300"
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
                className="px-5 py-2.5 rounded-xl bg-zinc-100 tracking-[1px] dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs font-bold hover:bg-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
              >
                Close
              </button>
              <div className="relative group/demo">
                <span
                  role="status"
                  className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-900 dark:bg-zinc-800 border border-zinc-700 px-2.5 py-1 text-[10px] font-mono text-white shadow-lg transition-all duration-200 ${
                    showDeployNotice
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-1 group-hover/demo:opacity-100 group-hover/demo:translate-y-0'
                  }`}
                >
                  Not yet deployed
                </span>
                <button
                  type="button"
                  aria-disabled="true"
                  title="Not yet deployed"
                  onClick={() => setShowDeployNotice((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#90FF00] tracking-[1px] text-black text-xs font-extrabold uppercase opacity-50 cursor-not-allowed"
                >
                  <span>View Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
