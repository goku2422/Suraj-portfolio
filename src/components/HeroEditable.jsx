import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

const HERO_SPIDERS = [
  { src: '/spider-red.png', className: 'left-2 sm:left-3 top-[14%] w-10 sm:w-14', rotate: -16, dy: -7, delay: 0.25, duration: 4.0, opacity: 1 },
  { src: '/spider-black.png', className: 'right-2 sm:right-4 top-[10%] w-9 sm:w-12', rotate: 18, dy: 7, delay: 0.38, duration: 4.4, opacity: 0.92 },
  { src: '/spider-black.png', className: 'left-4 sm:left-6 bottom-[18%] w-7 sm:w-10', rotate: 24, dy: 5, delay: 0.5, duration: 4.8, opacity: 0.85 },
  { src: '/spider-red.png', className: 'right-4 sm:right-7 bottom-[12%] w-8 sm:w-11', rotate: -12, dy: -6, delay: 0.62, duration: 5.1, opacity: 0.9 },
  { src: '/spider-red.png', className: 'left-[22%] -top-4 sm:-top-6 w-6 sm:w-8', rotate: 10, dy: -5, delay: 0.72, duration: 4.6, opacity: 0.8 },
  { src: '/spider-black.png', className: 'right-[18%] -bottom-3 sm:-bottom-4 w-7 sm:w-9', rotate: -22, dy: 6, delay: 0.82, duration: 5.3, opacity: 0.85 },
];

/**
 * 00:04 - 00:07 & 00:43 - 00:50:
 * Hero with animated red squiggles around portrait, giant red typography,
 * live-editable visitor name `{{ NAME }}`, and typewriter tagline.
 */
export default function HeroEditable({ ready = true }) {
  const [visitorName, setVisitorName] = useState(editorialData.brand.defaultVisitorName);
  const [isEditingName, setIsEditingName] = useState(false);
  const [typedLength, setTypedLength] = useState(0);

  const fullTagline = editorialData.brand.taglineTyped;

  useEffect(() => {
    if (!ready) {
      setTypedLength(0);
      return;
    }
    const timer = setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= fullTagline.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 34);
    return () => clearInterval(timer);
  }, [fullTagline, ready]);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-20 pb-12 px-5 sm:px-10 flex items-center justify-center overflow-hidden"
    >
      <div className="relative mx-auto w-full max-w-7xl">
        {/* Main 3-Zone Grid: Left Words | Center Portrait + Red Squiggles | Right Words */}
        <div className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-0">
          {/* LEFT WORDS: HELLO / MEET */}
          <div className="md:col-span-4 flex flex-row md:flex-col justify-between md:justify-center gap-6 md:gap-24 z-20 md:pr-4">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display-impact text-[#E32619] text-[17vw] sm:text-8xl lg:text-[124px] xl:text-[138px] leading-[0.84]"
            >
              HELLO
            </motion.span>

            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-display-impact text-[#E32619] text-[17vw] sm:text-8xl lg:text-[124px] xl:text-[138px] leading-[0.84] md:self-end md:mr-4"
            >
              MEET
            </motion.span>
          </div>

          {/* CENTER CHARACTER + SMALL SPIDER EMBLEMS */}
          <div className="md:col-span-4 relative flex justify-center items-center z-10">
            {HERO_SPIDERS.map((spider, idx) => (
              <motion.img
                key={idx}
                src={spider.src}
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0, rotate: spider.rotate - 12 }}
                animate={{
                  opacity: spider.opacity,
                  scale: 1,
                  rotate: spider.rotate,
                  y: [0, spider.dy, 0],
                }}
                transition={{
                  opacity: { duration: 0.35, delay: spider.delay },
                  scale: { type: 'spring', stiffness: 260, damping: 16, delay: spider.delay },
                  y: { duration: spider.duration, repeat: Infinity, ease: 'easeInOut', delay: spider.delay + 0.3 },
                }}
                className={`pointer-events-none select-none absolute z-20 h-auto drop-shadow-sm ${spider.className}`}
              />
            ))}

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center"
            >
              <img
                src={editorialData.hero.portraitImage}
                alt={editorialData.hero.portraitAlt}
                className="h-[380px] sm:h-[480px] md:h-[540px] lg:h-[580px] w-auto object-contain drop-shadow-[0_24px_32px_rgba(20,20,20,0.18)] select-none"
              />
            </motion.div>
          </div>

          {/* RIGHT WORDS: INTERACTIVE {{ VISITOR NAME }} / TYPEWRITER + SURAJ */}
          <div className="md:col-span-4 flex flex-col justify-center items-center text-center md:text-left md:items-start gap-6 md:gap-16 z-20 md:pl-6">
            {/* Click-to-edit {{ VISITOR NAME }} replicating 00:43 - 00:50 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="group relative max-w-full"
            >
              {isEditingName ? (
                <div className="inline-flex items-center gap-1 font-display-impact text-[#E32619] text-4xl sm:text-7xl lg:text-[96px] leading-none max-w-full">
                  <span className="text-[#141414]/60 text-3xl sm:text-6xl">{'{{'}</span>
                  <input
                    autoFocus
                    type="text"
                    maxLength={14}
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value.toUpperCase())}
                    onBlur={() => {
                      if (!visitorName.trim()) {
                        setVisitorName(editorialData.brand.defaultVisitorName);
                      }
                      setIsEditingName(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        if (!visitorName.trim()) {
                          setVisitorName(editorialData.brand.defaultVisitorName);
                        }
                        setIsEditingName(false);
                      }
                    }}
                    className="w-[4.5ch] min-w-[110px] max-w-[60vw] bg-transparent text-[#E32619] uppercase outline-none border-b-2 border-[#E32619]"
                  />
                  <span className="text-[#141414]/60 text-3xl sm:text-6xl">{'}}'}</span>
                </div>
              ) : (
                <button
                  onClick={() => setIsEditingName(true)}
                  title="Click to personalize with your name"
                  className="text-center md:text-left group cursor-text max-w-full"
                >
                  <span className="font-display-impact text-[#E32619] text-[14vw] sm:text-8xl lg:text-[116px] xl:text-[128px] leading-[0.84] block group-hover:opacity-85 transition-opacity break-words">
                    {visitorName}
                  </span>
                  <span className="mt-1.5 inline-block font-typewriter text-[11px] sm:text-xs uppercase tracking-wider text-[#141414]/50 group-hover:text-[#E32619] transition-colors">
                    [ click to type your name ]
                  </span>
                </button>
              )}
            </motion.div>

            {/* Manager Tagline (Typewriter) + Big Red Brand Name */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="relative max-w-full"
            >
              <p className="font-typewriter text-[11px] sm:text-sm uppercase tracking-wider text-[#141414]/85 mb-2 min-h-[20px]">
                {fullTagline.slice(0, typedLength)}
                <span className="animate-pulse text-[#E32619]">|</span>
              </p>

              <div className="relative inline-flex items-start justify-center md:justify-start gap-2">
                {/* Tiny hand-drawn red arrow pointing at SURAJ */}
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block font-script text-3xl text-[#E32619] -mt-2 rotate-12"
                >
                  ↳
                </span>
                <span className="font-display-impact text-[#E32619] text-[16vw] sm:text-8xl lg:text-[118px] xl:text-[132px] leading-[0.84]">
                  {editorialData.brand.fullName}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
