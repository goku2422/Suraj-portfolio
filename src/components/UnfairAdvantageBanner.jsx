import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

/**
 * 00:22 - 00:24 / 00:29 - 00:30:
 * Repeating black handwritten script lines behind giant red kinetic words
 * sliding horizontally in opposing directions on scroll.
 */
export default function UnfairAdvantageBanner({ onOpenContact }) {
  const bannerRef = useRef(null);
  const { scriptLine } = editorialData.unfairAdvantage;

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  const row1X = useTransform(scrollYProgress, [0, 1], [-120, 100]);
  const row2X = useTransform(scrollYProgress, [0, 1], [120, -110]);

  const repeated = Array.from({ length: 5 }).map(() => scriptLine).join('  ');

  return (
    <section
      ref={bannerRef}
      onClick={onOpenContact}
      title="Click to hire"
      className="relative py-16 sm:py-24 overflow-hidden cursor-pointer select-none"
    >
      {/* Background 4 Rows of Handwritten Script */}
      <div className="space-y-1 sm:space-y-2 opacity-90">
        {[0, 1, 2, 3].map((row) => (
          <p
            key={row}
            className={`font-script text-5xl sm:text-7xl lg:text-[82px] text-[#141414] whitespace-nowrap leading-[0.92] ${
              row % 2 === 0 ? '-translate-x-10' : '-translate-x-36'
            }`}
          >
            {repeated}
          </p>
        ))}
      </div>

      {/* Foreground Giant Red Kinetic Words */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-1 sm:gap-2 px-4">
        <motion.div
          style={{ x: row1X }}
          className="flex items-center justify-center gap-10 sm:gap-28 whitespace-nowrap"
        >
          <span className="font-display-impact text-7xl sm:text-9xl lg:text-[148px] xl:text-[164px] text-[#E32619] leading-[0.82]">
            HIRE
          </span>
          <span className="font-display-impact text-7xl sm:text-9xl lg:text-[148px] xl:text-[164px] text-[#E32619] leading-[0.82]">
            ADVANTAGE
          </span>
        </motion.div>

        <motion.div
          style={{ x: row2X }}
          className="flex items-center justify-center gap-10 sm:gap-24 whitespace-nowrap"
        >
          <span className="font-display-impact text-7xl sm:text-9xl lg:text-[148px] xl:text-[164px] text-[#E32619] leading-[0.82]">
            UNFAIR
          </span>
          <span className="font-display-impact text-7xl sm:text-9xl lg:text-[148px] xl:text-[164px] text-[#E32619] leading-[0.82]">
            YOUR
          </span>
        </motion.div>
      </div>
    </section>
  );
}
