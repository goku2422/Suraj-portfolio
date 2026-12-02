import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import { editorialData } from '../data/portfolioData';

/**
 * Pinned editorial testimonial / DM-receipt cards taped onto vintage paper.
 */
export default function ClientReceipts({ onSelectProjectById }) {
  const { tag, headline, scriptNote, cards } = editorialData.clientReceipts;

  return (
    <section id="receipts" className="relative py-20 sm:py-28 px-5 sm:px-10 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
          className="mb-12 sm:mb-16"
        >
          <span className="font-typewriter text-xs sm:text-sm font-bold tracking-widest text-[#E32619] block mb-2">
            {tag}
          </span>
          <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
            <h2 className="font-display-impact text-5xl sm:text-7xl lg:text-[82px] text-[#E32619] whitespace-pre-line leading-[0.86]">
              {headline}
            </h2>
            <div className="inline-flex flex-col items-start pb-1">
              <span className="font-script text-2xl sm:text-3xl font-bold text-[#141414] -rotate-3">
                {scriptNote}
              </span>
              <svg
                viewBox="0 0 46 32"
                className="w-8 h-6 ml-8 text-[#141414] hidden sm:block"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 3 C18 6, 26 15, 29 27"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M22 22 L29 28 L34 20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* 3 Taped Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch pt-2">
          {cards.map((card, idx) => (
            <ReceiptCard
              key={card.id}
              card={card}
              index={idx}
              onClick={() => onSelectProjectById?.(card.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReceiptCard({ card, index, onClick }) {
  const isDark = card.variant === 'dark';
  const isCrimson = card.variant === 'crimson';

  return (
    <motion.article
      onClick={onClick}
      initial={{ opacity: 0, y: 24, rotate: card.tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: card.tilt }}
      whileHover={{ y: -8, rotate: '0deg', scale: 1.015 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      title="View client case study"
      className={`relative cursor-pointer select-none px-7 pt-9 pb-7 flex flex-col justify-between min-h-[280px] sm:min-h-[300px] shadow-[0_14px_30px_rgba(20,20,20,0.12)] transition-shadow hover:shadow-[0_22px_40px_rgba(20,20,20,0.2)] ${
        isDark
          ? 'bg-[#141414] text-[#F2EFE9]'
          : isCrimson
          ? 'crimson-card-bg text-[#F2EFE9]'
          : 'bg-[#FBF9F4] text-[#141414] border-2 border-[#141414]'
      }`}
    >
      {/* Top Centered Red Washi Tape */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#E32619]/80 rotate-[-1.5deg] shadow-sm"
      />

      {/* Crimson Card Corner Star Doodle */}
      {card.hasStarNote && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -right-2 w-12 h-12 bg-[#F2EFE9] border border-[#141414]/15 shadow-md flex items-center justify-center rotate-6"
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#E32619]" fill="none">
            <path
              d="M12 2.5L14.7 8.8L21.5 9.4L16.3 13.9L17.9 20.5L12 17L6.1 20.5L7.7 13.9L2.5 9.4L9.3 8.8L12 2.5Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}

      {/* Card Body */}
      {isCrimson ? (
        <div className="my-auto py-4">
          <div className="relative bg-[#141414]/90 border border-white/10 rounded-xl px-5 py-4 shadow-lg">
            <div className="flex items-center gap-3">
              <span className="h-7 w-7 rounded-full bg-[#E32619] text-[#F2EFE9] font-display-impact text-xs flex items-center justify-center shrink-0">
                WC
              </span>
              <p className="text-sm sm:text-base text-[#F2EFE9]/95 leading-snug">
                {card.dmText}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="absolute -bottom-2 left-6 w-3.5 h-3.5 bg-[#141414]/90 rotate-45 border-r border-b border-white/10"
            />
          </div>
        </div>
      ) : isDark ? (
        <p className="font-serif text-xl sm:text-[22px] leading-snug text-[#F2EFE9]/95 pt-2">
          {card.quote}
        </p>
      ) : (
        <p className="font-display-impact text-2xl sm:text-[30px] leading-[0.98] text-[#141414] pt-2 normal-case">
          {card.quote}
        </p>
      )}

      {/* Card Footer Attribution */}
      <div
        className={`mt-6 pt-4 flex items-center justify-between gap-3 ${
          isDark ? 'border-t border-white/20' : ''
        }`}
      >
        <span
          className={`font-typewriter text-[11px] sm:text-xs font-bold tracking-wider uppercase ${
            isDark || isCrimson ? 'text-[#F2EFE9]/90' : 'text-[#141414]'
          }`}
        >
          {card.author}
        </span>

        {card.badge === 'verified' && (
          <BadgeCheck className="h-5 w-5 text-[#E32619] shrink-0" />
        )}

        {card.stamp && (
          <span className="border-2 border-[#E32619] px-2 py-0.5 font-display-impact text-xs sm:text-sm text-[#E32619] leading-none text-center -rotate-6 whitespace-pre-line shrink-0">
            {card.stamp}
          </span>
        )}
      </div>
    </motion.article>
  );
}
