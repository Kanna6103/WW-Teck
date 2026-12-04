'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Sun, Moon, ArrowUpRight } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa6';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Works', href: '#projects', id: 'projects' },
    { name: 'Team', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let current = 'home';

      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= triggerY) {
            current = link.id;
          }
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('theme');
    const initial = saved === 'light' ? 'light' : 'dark';
    setTheme(initial);
    document.documentElement.classList.toggle('light', initial === 'light');
    document.documentElement.classList.toggle('dark', initial === 'dark');
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('lenis-stopped', mobileMenuOpen);
    document.documentElement.style.overflow = mobileMenuOpen ? 'hidden' : '';
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    document.body.style.touchAction = mobileMenuOpen ? 'none' : '';
    window.dispatchEvent(new CustomEvent('scroll-lock', { detail: mobileMenuOpen }));

    return () => {
      document.documentElement.classList.remove('lenis-stopped');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      window.dispatchEvent(new CustomEvent('scroll-lock', { detail: false }));
    };
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('light', next === 'light');
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  return (
    <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 px-4 sm:px-6">
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-sm touch-none z-40"
        />
      )}
      <div className="relative z-50 max-w-7xl mx-auto bg-white/90 dark:bg-black backdrop-blur-md border-2 border-zinc-200 dark:border-white/10 flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-8 py-1.5 sm:py-1 rounded-full transition-colors duration-300 shadow-lg dark:shadow-none">
        
        {/* Far Left: Theme-aware WW-Teck Logo */}
        <a href="#home" className="flex items-center shrink-0 group hover:opacity-90 transition-opacity">
          <div className="h-11 sm:h-16 w-auto relative flex items-center">
            <Image
              src="/WW-logo-tran.webp"
              alt="WW-Teck Logo"
              width={40}
              height={40}
              className="hidden dark:block h-9 sm:h-12 w-auto object-contain"
              priority
            />
            <Image
              src="/WW-logo-light.webp"
              alt="WW-Teck Logo"
              width={40}
              height={40}
              className="block dark:hidden h-9 sm:h-12 w-auto object-contain"
              priority
            />
          </div>
        </a>

        {/* Center: Dark Pill Container Enclosing All Nav Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 px-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm sm:text-[14px] tracking-[1.5px] duration-200 transition-all whitespace-nowrap ${
                  isActive
                    ? 'text-[#000] bg-[#90FF00] font-bold rounded-full px-4 py-2'
                    : 'text-zinc-300 font-bold hover:text-[#90FF00]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Far Right: Theme Switch Toggle, Instagram Follow Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={!mounted || theme === 'dark'}
            onClick={toggleTheme}
            className={`relative inline-flex h-8 w-16 shrink-0 items-center rounded-full border transition-colors duration-300 cursor-pointer ${
              !mounted || theme === 'dark'
                ? 'bg-zinc-900 border-white/15 hover:border-[#90FF00]/50'
                : 'bg-zinc-200 border-zinc-300 hover:border-zinc-400'
            }`}
            aria-label={mounted && theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={mounted && theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            <Sun className="absolute left-2 w-3.5 h-3.5 text-amber-500/80 dark:text-zinc-400 pointer-events-none" />
            <Moon className="absolute right-2 w-3.5 h-3.5 text-zinc-400 pointer-events-none" />
            <span
              className={`inline-flex h-6 w-6 items-center justify-center rounded-full shadow-sm transition-transform duration-300 ${
                !mounted || theme === 'dark'
                  ? 'translate-x-8.5 bg-[#90FF00] text-black'
                  : 'translate-x-1 bg-white text-black'
              }`}
            >
              {mounted && theme === 'light' ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </span>
          </button>

          <a
            href="https://www.instagram.com/_w.w_teck_?hvrq=bHByYno2NGxybm9k"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center tracking-[1px] gap-2.5 px-6 py-2.5 rounded-full bg-[#90FF00] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-black font-semibold text-xs sm:text-[16px] transition-all duration-300 shadow-md group"
          >
            <FaInstagram className="w-5 h-5 shrink-0" />
            <span>Follow Us</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu"
            className={`md:hidden relative w-10 h-10 rounded-full border flex flex-col items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${
              mobileMenuOpen
                ? 'bg-[#90FF00] border-[#90FF00] text-black theme-glow-sm'
                : 'bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-white/15 text-zinc-900 dark:text-white hover:border-[#90FF00]/60'
            }`}
          >
            <span
              className={`w-4 h-0.5 rounded-full bg-current transition-all duration-300 ${
                mobileMenuOpen ? 'translate-y-1 rotate-45' : ''
              }`}
            />
            <span
              className={`w-4 h-0.5 rounded-full bg-current transition-all duration-300 ${
                mobileMenuOpen ? '-translate-y-1 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden relative z-50 max-w-7xl mx-auto overflow-hidden transition-all duration-300 ease-out ${
          mobileMenuOpen
            ? 'max-h-[480px] opacity-100 mt-3 pointer-events-auto'
            : 'max-h-0 opacity-0 mt-0 pointer-events-none'
        }`}
      >
        <div className="bg-white/95 dark:bg-[#060805]/95 backdrop-blur-2xl border-2 border-zinc-200 dark:border-white/10 rounded-[28px] p-4 space-y-2 shadow-2xl">
          <div className="space-y-1">
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-200 ${
                    isActive
                      ? 'bg-[#90FF00] text-black font-bold theme-glow-sm'
                      : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[11px] font-mono font-bold ${
                        isActive ? 'opacity-80' : 'text-zinc-400 dark:text-zinc-500'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm tracking-[0.5px]">{link.name}</span>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 ${
                      isActive ? 'opacity-90' : 'text-zinc-400 dark:text-zinc-600'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-white/10">
            <a
              href="https://www.instagram.com/_w.w_teck_?hvrq=bHByYno2NGxybm9k"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center tracking-[1px] justify-center gap-2 py-3 rounded-full bg-[#90FF00] text-black font-bold text-xs uppercase tracking-wider theme-glow-btn transition-all"
            >
              <FaInstagram className="w-4 h-4 shrink-0" />
              <span>Follow Us On Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
