import React from 'react';
import { motion } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

/**
 * 4-column 30-day working process connected by a dashed crimson timeline.
 */
export default function SprintProcess() {
  const { headline, scriptSubtitle, steps } = editorialData.sprintProcess;

  return (
    <section id="process" className="relative py-20 sm:py-28 px-5 sm:px-10 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12 sm:mb-16"
        >
          <h2 className="font-display-impact text-5xl sm:text-7xl lg:text-[78px] text-[#E32619] leading-[0.88]">
            {headline}
          </h2>
          <p className="font-script text-3xl sm:text-4xl font-bold text-[#141414] whitespace-pre-line leading-[1.05] lg:text-right">
            {scriptSubtitle}
          </p>
        </motion.div>

        {/* Timeline Wrapper */}
        <div className="relative">
          {/* Horizontal Dashed Crimson Connector on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 -left-10 -right-10 -translate-y-1/2 border-t-2 border-dashed border-[#E32619]/75 pointer-events-none"
          />

          {/* Tiny Spider Marker on Right End (Desktop) */}
          <span
            aria-hidden="true"
            className="hidden lg:flex absolute top-1/2 -right-6 -translate-y-1/2 w-5 h-5 items-center justify-center text-[#E32619]"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
              <circle cx="12" cy="11" r="3" />
              <circle cx="12" cy="15.5" r="2.2" />
              <path
                d="M9 10L4 6M9 12L3 12M9 14L4 18M15 10L20 6M15 12L21 12M15 14L20 18"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>

          {/* 4 Editorial Cards */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className={`relative rounded-md p-6 sm:p-7 flex flex-col justify-between min-h-[290px] transition-shadow ${
                  step.featured
                    ? 'bg-[#141414] text-[#F2EFE9] border-2 border-[#E32619] shadow-[0_18px_36px_rgba(227,38,25,0.18)]'
                    : 'bg-[#F7F4EE] text-[#141414] border-2 border-[#141414] shadow-[0_10px_24px_rgba(20,20,20,0.06)] hover:border-[#E32619]'
                }`}
              >
                {/* Connector Dot Between Cards (Desktop) */}
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute top-1/2 -left-[19px] -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#E32619] ring-4 ring-[#F2EFE9]"
                  />
                )}

                <div>
                  <span className="font-typewriter text-2xl sm:text-3xl font-bold text-[#E32619] block mb-4">
                    {step.num}
                  </span>
                  <h3
                    className={`font-display-impact text-3xl sm:text-[34px] leading-[0.94] whitespace-pre-line mb-4 ${
                      step.featured ? 'text-[#F2EFE9]' : 'text-[#141414]'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`font-typewriter text-xs sm:text-[13px] leading-relaxed ${
                      step.featured ? 'text-[#F2EFE9]/80' : 'text-[#141414]/80'
                    }`}
                  >
                    {step.body}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <span
                    className={`inline-block rounded-full px-3.5 py-1 font-typewriter text-[11px] font-bold tracking-wider border ${
                      step.featured
                        ? 'border-[#E32619] text-[#E32619]'
                        : 'border-[#141414] text-[#141414]'
                    }`}
                  >
                    {step.dayTag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
