'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa6';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white/80 dark:bg-black/80 backdrop-blur-lg border-t border-zinc-200 dark:border-white/10 pt-14 pb-10 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center text-center md:items-start md:text-left justify-between gap-10 pb-10 border-b border-zinc-200 dark:border-white/10">
          {/* Left: Logo, Company Name & Short Description */}
          <div className="space-y-4 max-w-md mx-auto md:mx-0">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <Image
                src="/WW-logo-tran.webp"
                alt="WW-Teck Logo"
                width={40}
                height={40}
                className="hidden dark:block h-10 w-auto object-contain"
              />
              <Image
                src="/WW-logo-light.webp"
                alt="WW-Teck Logo"
                width={40}
                height={40}
                className="block dark:hidden h-10 w-auto object-contain"
              />
              <span className="font-extrabold text-xl tracking-[1px] text-zinc-900 dark:text-white">
                WW<span className="text-[#90FF00]">-Teck</span>
              </span>
            </a>

            <p className="text-xs sm:text-sm tracking-[1px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Digital engineering studio crafting high-speed websites, scalable web applications, and native Android apps built to convert.
            </p>
          </div>

          {/* Right: Contact Details & Social Links */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 sm:gap-12">
            {/* Contact Details */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-[#90FF00] uppercase tracking-[1px]">
                Contact
              </h4>
              <div className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <a
                  href="mailto:w.w.teckofficial@gmail.com"
                  className="flex items-center justify-center sm:justify-start gap-2.5 text-zinc-800 dark:text-zinc-200 hover:text-[#90FF00] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#90FF00] shrink-0" />
                  <span className='tracking-[1px]'>w.w.teckofficial@gmail.com</span>
                </a>
                <a
                  href="tel:6382164382"
                  className="flex items-center justify-center sm:justify-start gap-2.5 text-zinc-800 dark:text-zinc-200 hover:text-[#90FF00] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 text-[#90FF00] shrink-0" />
                  <span className="tracking-[1px]">+91 6382164382</span>
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-[#90FF00] uppercase tracking-[1px]">
                Socials
              </h4>
              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <a
                  href="https://www.instagram.com/_w.w_teck_?hvrq=bHByYno2NGxybm9k"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-[#90FF00] hover:border-[#90FF00] transition-all"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a
                  href="mailto:w.w.teckofficial@gmail.com"
                  aria-label="Email"
                  className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-[#90FF00] hover:border-[#90FF00] transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-mono text-zinc-500 text-center">
          <span>© {new Date().getFullYear()} WW-Teck. All rights reserved.</span>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="sm:absolute sm:right-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-[#90FF00] hover:border-[#90FF00] transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
