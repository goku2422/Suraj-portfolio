import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

function CapabilityWord({ word }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'start 58%'],
  });

  const filter = useTransform(scrollYProgress, [0, 1], ['blur(6px)', 'blur(0px)']);
  const color = useTransform(scrollYProgress, [0, 1], ['#A6A29A', '#141414']);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.48, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ filter, color, opacity }}
      className="font-display-impact text-6xl sm:text-8xl lg:text-[114px] xl:text-[128px] leading-[0.88] tracking-[-0.015em] select-none will-change-[filter,opacity]"
    >
      {word}
    </motion.div>
  );
}

const QUOTE_SPIDERS = [
  { src: '/spider-black.png', className: 'left-[8%] sm:left-[12%] top-[22%] w-7 sm:w-10', rotate: -18, dy: -6, duration: 4.4 },
  { src: '/spider-red.png', className: 'right-[9%] sm:right-[14%] top-[20%] w-8 sm:w-11', rotate: 16, dy: 6, duration: 4.9 },
  { src: '/spider-red.png', className: 'left-[14%] sm:left-[20%] bottom-[18%] w-6 sm:w-9', rotate: 22, dy: 5, duration: 5.2 },
  { src: '/spider-black.png', className: 'right-[12%] sm:right-[18%] bottom-[20%] w-7 sm:w-9', rotate: -14, dy: -5, duration: 4.7 },
];

export default function QuoteAndCapabilities({ onOpenContact }) {
  const quoteRef = useRef(null);
  const quoteInView = useInView(quoteRef, { once: true, amount: 0.15 });
  const { list } = editorialData.capabilities;

  return (
    <>
      {/* SECTION 2: HANDWRITTEN CLIENT QUOTE (00:08 - 00:10) */}
      <section
        id="quote"
        className="relative py-28 sm:py-36 px-5 sm:px-10 flex items-center justify-center overflow-hidden"
      >
        {/* Scattered floating black & red spider emblems */}
        {QUOTE_SPIDERS.map((spider, idx) => (
          <motion.img
            key={idx}
            src={spider.src}
            alt=""
            aria-hidden="true"
            animate={{ rotate: spider.rotate, y: [0, spider.dy, 0] }}
            transition={{ y: { duration: spider.duration, repeat: Infinity, ease: 'easeInOut' } }}
            className={`pointer-events-none select-none absolute h-auto opacity-85 ${spider.className}`}
          />
        ))}

        <div ref={quoteRef} className="max-w-3xl mx-auto text-center">
          <div className="space-y-1.5">
            {editorialData.quote.lines.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 16 }}
                animate={quoteInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.11,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-script text-4xl sm:text-6xl lg:text-[62px] text-[#E32619] leading-[1.12]"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={quoteInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.45, delay: 0.7 }}
            className="mt-5 font-script text-3xl sm:text-4xl text-[#E32619]"
          >
            {editorialData.quote.attribution}
          </motion.p>
        </div>
      </section>

      {/* SECTION 3: RIGHT-ALIGNED STICKY PITCH + BLUR-TO-SHARP SCROLL SERVICES */}
      <section
        id="capabilities"
        className="relative py-24 sm:py-32 px-5 sm:px-10 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Pitch (Right-aligned like reference video 00:00 - 00:09) */}
          <div className="lg:col-span-6 lg:sticky lg:top-[36vh] text-center lg:text-right flex flex-col items-center lg:items-end lg:pr-4 pb-8 lg:pb-[32vh]">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="font-display-impact text-5xl sm:text-6xl lg:text-[64px] text-[#E32619]"
            >
              {editorialData.capabilities.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-4 text-sm sm:text-base leading-relaxed text-[#141414]/85 max-w-lg"
            >
              {editorialData.capabilities.body}
            </motion.p>

            <button
              onClick={onOpenContact}
              className="mt-8 font-typewriter text-xs sm:text-sm tracking-wider text-[#E32619] hover:text-[#141414] transition-colors"
            >
              {editorialData.capabilities.cta}
            </button>
          </div>

          {/* Right Vertical Stack: Blurry faded -> Sharp Ink Black on scroll */}
          <div className="lg:col-span-6 flex flex-col items-start gap-2 sm:gap-3 lg:pl-2 pb-16 lg:pb-[42vh]">
            {list.map((word) => (
              <CapabilityWord key={word} word={word} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
