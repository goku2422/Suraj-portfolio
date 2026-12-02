import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

/**
 * Vintage airmail postcard inline CTA sending a free 3-hook audit request to WhatsApp.
 */
export default function AuditPostcard() {
  const [handle, setHandle] = useState('');
  const [goal, setGoal] = useState('');
  const cfg = editorialData.auditPostcard;

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanHandle = handle.trim() || '@mybrand';
    const cleanGoal = goal.trim() || '3 custom reel hooks & feed audit';
    const message = `Hey ${editorialData.brand.scriptName}! Audit my page (${cleanHandle}) for a Free 3-Hook Reel Audit. Niche/Goal: ${cleanGoal}`;
    const url = `https://wa.me/${editorialData.brand.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="audit" className="relative py-16 sm:py-24 px-5 sm:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mx-auto w-full max-w-5xl airmail-border p-3 sm:p-4 shadow-[0_20px_45px_rgba(20,20,20,0.14)]"
      >
        <div className="relative bg-[#FBF9F4] p-7 sm:p-10 lg:p-12">
          {/* Top-Right Perforated Crimson Spider Stamp */}
          <div
            aria-hidden="true"
            className="hidden sm:inline-flex items-center gap-2 border-2 border-dashed border-[#E32619] bg-[#E32619] px-3.5 py-1.5 text-[#F2EFE9] absolute top-6 right-6 lg:top-8 lg:right-8 shadow-sm"
          >
            <span className="font-display-impact text-sm tracking-wider">
              {cfg.stampText}
            </span>
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor">
              <circle cx="12" cy="11" r="2.8" />
              <circle cx="12" cy="15" r="2" />
              <path
                d="M9.5 10L5 6.5M9.5 12L4 12M9.5 14L5 17.5M14.5 10L19 6.5M14.5 12L20 12M14.5 14L19 17.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-4">
              <span className="font-typewriter text-xs font-bold tracking-widest text-[#E32619] block">
                {cfg.eyebrow}
              </span>

              <h2 className="font-display-impact text-5xl sm:text-6xl leading-[0.88]">
                <span className="text-[#141414] block">{cfg.headlineLead}</span>
                <span className="text-[#E32619] whitespace-pre-line block">
                  {cfg.headlineAccent}
                </span>
              </h2>

              <p className="font-script text-2xl sm:text-[28px] font-bold text-[#141414] whitespace-pre-line leading-[1.08] pt-1">
                {cfg.scriptNote}
              </p>
            </div>

            {/* Dashed Vertical Divider on Desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:flex lg:col-span-1 justify-center self-stretch py-2"
            >
              <div className="border-l-2 border-dashed border-[#141414]/35 h-full" />
            </div>

            {/* Right Underlined Form Column */}
            <form onSubmit={handleSubmit} className="lg:col-span-5 space-y-6 lg:pt-8">
              <div>
                <label
                  htmlFor="audit-handle"
                  className="block font-typewriter text-[11px] font-bold tracking-wider text-[#141414] mb-1.5"
                >
                  {cfg.handleLabel}
                </label>
                <input
                  id="audit-handle"
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder={cfg.handlePlaceholder}
                  className="w-full bg-transparent border-b-2 border-[#141414] py-2 font-typewriter text-sm text-[#141414] placeholder:text-[#141414]/45 focus:outline-none focus:border-[#E32619] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="audit-goal"
                  className="block font-typewriter text-[11px] font-bold tracking-wider text-[#141414] mb-1.5"
                >
                  {cfg.goalLabel}
                </label>
                <input
                  id="audit-goal"
                  type="text"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder={cfg.goalPlaceholder}
                  className="w-full bg-transparent border-b-2 border-[#141414] py-2 font-typewriter text-sm text-[#141414] placeholder:text-[#141414]/45 focus:outline-none focus:border-[#E32619] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#E32619] text-[#F2EFE9] py-3.5 px-4 font-display-impact text-lg sm:text-xl tracking-wide hover:bg-[#141414] transition-colors cursor-pointer"
              >
                {cfg.cta}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
