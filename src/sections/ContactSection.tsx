'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    service: 'Website',
    budget: '$3k – $6k',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [delivered, setDelivered] = useState(false);
  const [actionLinks, setActionLinks] = useState<{
    mailtoUrl: string;
    whatsappUrl: string;
  } | null>(null);

  const services = ['Website', 'Web App', 'Android App', 'Softwares'];
  const budgets = ['< $3k', '$3k – $6k', '$6k – $12k', '$12k+'];

  const buildWhatsappUrl = () => {
    const text = [
      'Hi WW-Teck! New project inquiry:',
      formData.name ? `Name: ${formData.name}` : null,
      formData.email ? `Email: ${formData.email}` : null,
      formData.mobile ? `Mobile: ${formData.mobile}` : null,
      `Service: ${formData.service}`,
      formData.message ? `\nProject Details:\n${formData.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/916382164382?text=${encodeURIComponent(text)}`;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
        setLoading(false);
        return;
      }

      setDelivered(Boolean(data.delivered));
      setActionLinks({
        mailtoUrl: data.mailtoUrl,
        whatsappUrl: data.whatsappUrl,
      });
      setSubmitted(true);

      if (!data.delivered && data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }
    } catch {
      setError('Network error. Please try WhatsApp or email directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-5 sm:space-y-3">
          <h3 className="text-3xl sm:text-[44px] font-quaranta font-bold text-[#90FF00]">
            Contact Us
          </h3>

          <p className="text-zinc-600 dark:text-zinc-400 tracking-[1px] text-sm sm:text-base">
            Share your idea below and receive a tailored roadmap &amp; fixed quote.
          </p>
        </div>

        {/* Unified Two-Panel Bento Card */}
        <div
          onMouseMove={handleMouseMove}
          className="group relative bg-white dark:bg-[#060805] rounded-[32px] border border-zinc-200 dark:border-white/10 hover:border-[#90FF00]/60 shadow-xl dark:shadow-2xl transition-all duration-500 overflow-hidden theme-glow-hover"
        >
          {/* Mouse-Tracking Spotlight Glow */}
          <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
            <div
              className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(var(--glow-rgb), 0.1), transparent 50%)`,
              }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="lg:col-span-5 p-7 sm:p-10 bg-zinc-50/80 dark:bg-white/[0.02] border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-white/10 flex flex-col justify-center gap-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-[1px] leading-[1.15]">
                    Let&apos;s Start Your <span className="text-[#90FF00]">Project</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 tracking-[1px] leading-relaxed">
                    No account managers or middlemen. You talk directly with the engineers building your product.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  <a
                    href="mailto:w.w.teckofficial@gmail.com"
                    className="flex items-center gap-3.5 text-sm text-zinc-800 dark:text-zinc-200 hover:text-[#90FF00] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#90FF00]/15 flex items-center justify-center text-[#90FF00] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-zinc-500 dark:text-zinc-400 block">
                        Email
                      </span>
                      <span className="font-bold tracking-[1px]">w.w.teckofficial@gmail.com</span>
                    </div>
                  </a>

                  <a
                    href="tel:6382164382"
                    className="flex items-center gap-3.5 text-sm text-zinc-800 dark:text-zinc-200 hover:text-[#90FF00] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#90FF00]/15 flex items-center justify-center text-[#90FF00] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-zinc-500 dark:text-zinc-400 block">
                        Phone
                      </span>
                      <span className="font-bold tracking-[1px]">+91 6382164382</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="lg:col-span-7 p-7 sm:p-10">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-5 animate-in zoom-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#90FF00]/15 border border-[#90FF00] flex items-center justify-center text-[#90FF00] theme-glow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold tracking-[1px] text-zinc-900 dark:text-white">
                      {delivered ? 'Message Sent !' : 'Ready to Send !'}
                    </h3>
                    <p className="text-sm tracking-[1px] text-zinc-600  dark:text-zinc-400 max-w-sm mx-auto">
                      {delivered
                        ? `Thanks, ${formData.name || 'there'}. Your inquiry has been emailed to our team and we will get back to you soon.`
                        : `Thanks, ${formData.name || 'there'}. Your email draft is ready — or send your brief directly on WhatsApp.`}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {actionLinks && (
                      <>
                        <a
                          href={actionLinks.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#90FF00] text-black text-xs font-mono font-bold theme-glow-btn transition-all"
                        >
                          <FaWhatsapp className="w-4 h-4" />
                          <span>Send via WhatsApp</span>
                        </a>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs font-mono font-bold text-[#90FF00] hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name, Email & Mobile */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase block mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-black/60 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm focus:border-[#90FF00] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase block mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-black/60 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm focus:border-[#90FF00] focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase block mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-black/60 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm focus:border-[#90FF00] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase block mb-2">
                      Service Needed
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {services.map((item) => {
                        const isSelected = formData.service === item;
                        return (
                          <button
                            type="button"
                            key={item}
                            onClick={() => setFormData({ ...formData, service: item })}
                            className={`py-2.5 px-3 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#90FF00] text-black border-[#90FF00] theme-glow-sm'
                                : 'bg-zinc-50 dark:bg-black/50 border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {/* Message */}
                  <div>
                    <label className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase block mb-1.5">
                      Project Details *
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Briefly describe your goals, timeline, or key features..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-black/60 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm focus:border-[#90FF00] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-mono text-red-500">{error}</p>
                  )}

                  {/* Submit & WhatsApp */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-3.5 px-6 rounded-full bg-[#90FF00] text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#D0FF00] theme-glow-btn transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {loading ? (
                        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Send Email</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <a
                      href={buildWhatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 px-6 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/15 hover:border-[#90FF00] text-zinc-900 dark:text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                    >
                      <FaWhatsapp className="w-4 h-4 text-[#90FF00]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
