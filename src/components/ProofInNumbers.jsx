import React from 'react';
import { motion } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

/**
 * High-contrast dark stats band paired with an infinite crimson industry marquee.
 */
export default function ProofInNumbers() {
  const { tag, scriptSubtitle, stats, marqueeItems } = editorialData.proofInNumbers;
  const tickerText = `${marqueeItems.join(' • ')} • `;

  return (
    <section id="numbers" className="relative pt-14 sm:pt-20 overflow-hidden">
      {/* Paper Header */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-10 pb-8 sm:pb-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="font-typewriter text-xs sm:text-sm font-bold tracking-widest text-[#E32619]"
        >
          {tag}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="font-script text-4xl sm:text-5xl lg:text-6xl font-bold text-[#141414] mt-1 leading-tight"
        >
          {scriptSubtitle}
        </motion.p>
      </div>

      {/* Full-Width Charcoal Stats Grid */}
      <div className="w-full bg-[#141414] border-y border-[#141414]">
        <div className="mx-auto w-full max-w-7xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {stats.map((stat, idx) => {
            const isRed = stat.accent === 'red';
            return (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col items-center justify-center text-center px-4 py-10 sm:py-14 even:border-l even:border-white/10 lg:even:border-l-0"
              >
                <span
                  className={`font-display-impact text-6xl sm:text-7xl lg:text-[88px] leading-[0.88] ${
                    isRed ? 'text-[#E32619]' : 'text-[#F2EFE9]'
                  }`}
                >
                  {stat.value}
                </span>
                <span
                  className={`mt-3 font-typewriter text-[11px] sm:text-xs font-bold tracking-widest uppercase whitespace-pre-line leading-snug ${
                    isRed ? 'text-[#F2EFE9]/90' : 'text-[#E32619]'
                  }`}
                >
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Edge-to-Edge Crimson Marquee Ticker */}
      <div className="w-full bg-[#E32619] py-2.5 sm:py-3 overflow-hidden select-none border-b border-[#141414]/15">
        <div className="animate-editorial-marquee">
          {[0, 1, 2, 3].map((copy) => (
            <span
              key={copy}
              className="font-display-impact text-xl sm:text-2xl lg:text-[26px] tracking-wide text-[#F2EFE9] whitespace-nowrap pr-2"
            >
              {tickerText}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
