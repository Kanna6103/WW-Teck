'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Sun, Moon } from 'lucide-react';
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

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('light', next === 'light');
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  return (
    <header className="fixed top-6 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto bg-white/90 dark:bg-black backdrop-blur-md border-2 border-zinc-200 dark:border-white/10 flex items-center justify-between gap-4 px-4 py-1 rounded-full sm:px-8 transition-colors duration-300">
        
        {/* Far Left: Theme-aware WW-Teck Logo */}
        <a href="#" className="flex items-center shrink-0 group hover:opacity-90 transition-opacity">
          <div className="h-16 sm:h-16 w-auto relative flex items-center">
            <Image
              src="/WW-logo-tran.png"
              alt="WW-Teck Logo"
              width={40}
              height={40}
              className="hidden dark:block h-12 sm:h-12 w-auto object-contain"
              priority
            />
            <Image
              src="/WW-logo-light.png"
              alt="WW-Teck Logo"
              width={40}
              height={40}
              className="block dark:hidden h-12 sm:h-12 w-auto object-contain"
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
                className={`text-sm sm:text-[14px] tracking-[1px] duration-200 transition-all whitespace-nowrap ${
                  isActive
                    ? 'text-[#000] bg-[#90FF00] font-bold rounded-full px-4 py-2'
                    : 'text-zinc-300 hover:text-[#90FF00]'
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
            className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border transition-colors duration-300 cursor-pointer ${
              !mounted || theme === 'dark'
                ? 'bg-zinc-900 border-white/15 hover:border-[#90FF00]/50'
                : 'bg-zinc-200 border-zinc-300 hover:border-zinc-400'
            }`}
            aria-label={mounted && theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={mounted && theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            <Sun className="absolute left-1.5 w-3.5 h-3.5 text-inc-400 pointer-events-none" />
            <Moon className="absolute right-1.5 w-3.5 h-3.5 text-zinc-400 pointer-events-none" />
            <span
              className={`inline-flex h-6 w-6 items-center justify-center rounded-full shadow-sm transition-transform duration-300 ${
                !mounted || theme === 'dark'
                  ? 'translate-x-7 bg-[#90FF00] text-black'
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
            href="https://instagram.com/wwteck"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-full bg-[#90FF00] hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black text-black font-semibold text-xs sm:text-[16px] transition-all duration-300 shadow-md group"
          >
            <FaInstagram className="w-5 h-5 shrink-0" />
            <span>Follow Us</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white hover:text-[#90FF00]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 bg-white/95 dark:bg-[#141414]/95 backdrop-blur-2xl border border-zinc-200 dark:border-white/10 rounded-2xl p-4 space-y-2 shadow-2xl animate-in fade-in duration-200">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 text-xs font-medium rounded-xl transition-colors ${
                  isActive
                    ? 'text-[#90FF00] bg-white/10 font-bold'
                    : 'text-zinc-200 hover:text-[#90FF00] hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <a
              href="https://instagram.com/wwteck"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#90FF00] text-black font-semibold text-xs"
            >
              <FaInstagram className="w-4 h-4 text-black shrink-0" />
              <span>Follow Us On Instagram</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
