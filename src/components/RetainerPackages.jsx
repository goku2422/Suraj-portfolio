import React from 'react';
import { motion } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

/**
 * 3-card retainer & sprint packages section with direct pre-filled WhatsApp CTAs.
 */
export default function RetainerPackages() {
  const { headline, scriptSubtitle, plans } = editorialData.retainerPackages;
  const waBase = `https://wa.me/${editorialData.brand.whatsappNumber}?text=`;

  return (
    <section id="packages" className="relative py-20 sm:py-28 px-5 sm:px-10 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14 sm:mb-18"
        >
          <h2 className="font-display-impact text-5xl sm:text-7xl lg:text-[82px] text-[#E32619] leading-[0.88]">
            {headline}
          </h2>
          <p className="font-script text-2xl sm:text-3xl lg:text-4xl font-bold text-[#141414] mt-2">
            {scriptSubtitle}
          </p>
        </motion.div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch pt-2">
          {plans.map((plan, idx) => {
            const isCrimson = plan.variant === 'crimson';
            const isDark = plan.variant === 'dark';
            const href = `${waBase}${encodeURIComponent(plan.waMessage)}`;

            return (
              <motion.div
                key={plan.num}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative p-7 sm:p-8 flex flex-col justify-between min-h-[370px] transition-shadow ${
                  isCrimson
                    ? 'crimson-card-bg text-[#F2EFE9] border-2 border-[#141414] shadow-[6px_8px_0px_#141414] lg:-translate-y-2'
                    : isDark
                    ? 'bg-[#141414] text-[#F2EFE9] border-2 border-[#141414] shadow-[0_14px_30px_rgba(20,20,20,0.16)]'
                    : 'bg-[#F7F4EE] text-[#141414] border-2 border-[#141414] shadow-[0_10px_24px_rgba(20,20,20,0.06)]'
                }`}
              >
                {/* MOST POPULAR Sticker */}
                {plan.popular && (
                  <span className="absolute -top-4 -right-2 sm:right-4 bg-[#141414] text-[#F2EFE9] border border-[#F2EFE9]/25 px-3.5 py-1.5 font-typewriter text-[11px] font-bold tracking-widest uppercase rotate-6 shadow-md">
                    MOST POPULAR
                  </span>
                )}

                <div>
                  <span
                    className={`font-typewriter text-xs sm:text-sm font-bold tracking-widest block mb-3 ${
                      isCrimson ? 'text-[#F2EFE9]/90' : 'text-[#E32619]'
                    }`}
                  >
                    {plan.num}
                  </span>

                  <h3
                    className={`font-display-impact text-4xl sm:text-[44px] leading-[0.92] whitespace-pre-line mb-6 ${
                      isCrimson || isDark ? 'text-[#F2EFE9]' : 'text-[#141414]'
                    }`}
                  >
                    {plan.title}
                  </h3>

                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm sm:text-[15px] leading-snug ${
                          isCrimson || isDark ? 'text-[#F2EFE9]/90' : 'text-[#141414]/85'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${
                            isCrimson ? 'bg-[#F2EFE9]' : 'bg-[#E32619]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`block w-full py-3.5 px-5 text-center font-typewriter text-xs sm:text-sm font-bold tracking-wider transition-colors ${
                      isCrimson
                        ? 'bg-[#F2EFE9] text-[#141414] hover:bg-[#141414] hover:text-[#F2EFE9]'
                        : isDark
                        ? 'bg-[#E32619] text-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#141414]'
                        : 'border-2 border-[#141414] text-[#141414] hover:bg-[#141414] hover:text-[#F2EFE9]'
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
