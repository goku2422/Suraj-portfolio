import React from 'react';
import { motion } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

/**
 * 00:21 / 00:31: "BEFORE YOU ASK..." 2-column editorial numbered Q&A grid.
 */
export default function BeforeYouAsk() {
  const { headline, items } = editorialData.beforeYouAsk;
  const col1 = items.slice(0, 3);
  const col2 = items.slice(3, 6);

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-32 px-5 sm:px-10"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Giant Red Stacked Title */}
        <div className="lg:col-span-3">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="font-display-impact text-6xl sm:text-7xl lg:text-[84px] text-[#E32619] whitespace-pre-line leading-[0.86]"
          >
            {headline}
          </motion.h2>
        </div>

        {/* Middle & Right 2-Column Numbered Q&A */}
        <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
          <div className="space-y-12">
            {col1.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <span className="font-typewriter text-xs sm:text-sm font-bold text-[#E32619] block mb-1.5">
                  {item.num}
                </span>
                <h3 className="font-display-impact text-3xl sm:text-4xl lg:text-[42px] text-[#141414] leading-[0.95] mb-2.5">
                  {item.q}
                </h3>
                <p className="text-sm sm:text-base text-[#141414]/75 leading-relaxed">
                  {item.a}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-12">
            {col2.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.08 }}
              >
                <span className="font-typewriter text-xs sm:text-sm font-bold text-[#E32619] block mb-1.5">
                  {item.num}
                </span>
                <h3 className="font-display-impact text-3xl sm:text-4xl lg:text-[42px] text-[#141414] leading-[0.95] mb-2.5">
                  {item.q}
                </h3>
                <p className="text-sm sm:text-base text-[#141414]/75 leading-relaxed">
                  {item.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
