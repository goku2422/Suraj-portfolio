import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

/**
 * Replicates the reference video's Work section (00:00 - 00:12):
 * 1. "WORK I'M SUPER PROUD OF." stays pinned in the center of the viewport.
 * 2. As you scroll, 4 staggered scrapbook cards rise sequentially from below
 *    to overlap across the headline in a diagonal cascade.
 * 3. Hovering a card lifts it forward with "open ↗"; clicking opens the case modal.
 * 4. Once all 4 cards have landed, the whole collage scrolls up naturally into "BEFORE YOU ASK...".
 */
function CollageCard({ card, idx, scrollYProgress, yRange, targetY, isHovered, onHover, onSelect }) {
  const y = useTransform(scrollYProgress, yRange, ['90vh', `${targetY}px`]);
  const opacity = useTransform(
    scrollYProgress,
    [yRange[0], yRange[0] + 0.08],
    [0, 1]
  );

  // Match the reference video where Card 2 (index 1) has a light B&W paper look
  // while Cards 1, 3, 4 have the rich crimson textured card look
  const isMonoCard = idx === 1;

  return (
    <motion.article
      style={{
        y,
        opacity,
        rotate: isHovered ? '0deg' : card.tilt,
        zIndex: isHovered ? 50 : 10 + idx,
      }}
      onMouseEnter={() => onHover(card.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(card)}
      whileHover={{ scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`relative w-[300px] lg:w-[370px] xl:w-[400px] aspect-square rounded-sm shadow-2xl cursor-pointer overflow-hidden select-none shrink-0 border ${
        idx > 0 ? '-ml-16 lg:-ml-20' : ''
      } ${
        isMonoCard
          ? 'mono-card-bg border-black/25'
          : 'crimson-card-bg border-black/25'
      }`}
    >
      {/* Photo Cutout or Sticker Cutout */}
      {card.isStickerCutout ? (
        card.isLargeCutout ? (
          <div className="absolute inset-0 flex items-end justify-center pt-3 px-2 z-10 pointer-events-none">
            <img
              src={card.image}
              alt={card.title}
              className="h-[94%] w-auto max-w-[94%] object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.52)] transition-transform duration-500"
              style={{
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              }}
            />
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-6 z-10 pointer-events-none">
            <img
              src={card.image}
              alt={card.title}
              className="max-h-[62%] max-w-[85%] w-auto h-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.48)] transition-transform duration-500"
              style={{
                transform: isHovered ? 'scale(1.07) rotate(-2deg)' : 'scale(1) rotate(-2deg)',
              }}
            />
          </div>
        )
      ) : (
        <>
          <img
            src={card.image}
            alt={card.title}
            className={`absolute transition-transform duration-500 grayscale contrast-125 ${
              isMonoCard
                ? 'inset-0 h-full w-full object-cover brightness-105'
                : 'right-0 bottom-0 h-[86%] w-[78%] object-cover brightness-95 mix-blend-luminosity opacity-90'
            }`}
            style={{
              transform: isHovered ? 'scale(1.06)' : 'scale(1)',
            }}
          />

          {/* Editorial Contrast Overlay */}
          {!isMonoCard ? (
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7A120F]/90 via-transparent to-[#9E1B16]/45" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          )}
        </>
      )}

      {/* Top Margin Annotation + Non-overlapping Open Prompt */}
      <div className="relative z-20 p-5 flex items-start justify-between gap-2">
        {card.topNote ? (
          <p className="font-typewriter text-[11px] lg:text-xs leading-snug text-[#F2EFE9] whitespace-pre-line max-w-[185px]">
            {card.topNote}
          </p>
        ) : (
          <span />
        )}

        <span
          className={`font-typewriter text-xs px-2.5 py-1 transition-all duration-200 shrink-0 ${
            isHovered
              ? 'bg-[#F2EFE9] text-[#141414] opacity-100 shadow-md'
              : 'bg-black/35 text-[#F2EFE9] opacity-90'
          }`}
        >
          open ↗
        </span>
      </div>

      {/* Bottom Margin Note / Category */}
      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-end gap-2">
        {card.bottomNote ? (
          <p
            className={`font-typewriter text-[11px] leading-snug whitespace-pre-line px-2 py-1 text-right ${
              isMonoCard
                ? 'bg-[#141414]/85 text-[#F2EFE9]'
                : 'bg-black/40 text-[#F2EFE9]'
            }`}
          >
            {card.bottomNote}
          </p>
        ) : (
          <span className="font-typewriter text-[10px] uppercase tracking-wider text-white/85 bg-black/40 px-2 py-0.5">
            {card.title}
          </span>
        )}
      </div>
    </motion.article>
  );
}

export default function WorkCollage({ onSelectProject }) {
  const sectionRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const { headline, cards } = editorialData.workSection;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Subtle headline scale/fade as cards stack across it
  const headlineScale = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.96, 0.93]);

  // Sequential rise windows & final staggered Y offsets matching 00:01 -> 00:10
  const cardConfigs = [
    { yRange: [0.02, 0.28], targetY: -55 },
    { yRange: [0.22, 0.48], targetY: 55 },
    { yRange: [0.42, 0.68], targetY: 15 },
    { yRange: [0.62, 0.88], targetY: 85 },
  ];

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-x-clip"
    >
      {/* DESKTOP / TABLET: Pinned Sticky 280vh Scroll Choreography (00:00 - 00:12) */}
      <div className="hidden md:block relative h-[285vh]">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center px-6 overflow-x-clip">
          {/* Pinned Giant Red Headline Behind Cards */}
          <motion.h2
            style={{ scale: headlineScale }}
            className="pointer-events-none select-none font-display-impact text-7xl lg:text-[116px] xl:text-[128px] text-[#E32619] text-center whitespace-pre-line z-0"
          >
            {headline}
          </motion.h2>

          {/* 4 Staggered Rising Scrapbook Cards */}
          <div className="absolute inset-0 flex items-center justify-center px-6 z-10 pointer-events-none">
            <div className="flex items-center justify-center pointer-events-auto">
              {cards.map((card, idx) => {
                const cfg = cardConfigs[idx] || { yRange: [0.2, 0.7], targetY: 0 };
                return (
                  <CollageCard
                    key={card.id}
                    card={card}
                    idx={idx}
                    scrollYProgress={scrollYProgress}
                    yRange={cfg.yRange}
                    targetY={cfg.targetY}
                    isHovered={hoveredId === card.id}
                    onHover={setHoveredId}
                    onSelect={onSelectProject}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE: Clean Vertical Staggered Cards */}
      <div className="md:hidden py-20 px-5 overflow-x-clip">
        <h2 className="font-display-impact text-5xl sm:text-6xl text-[#E32619] text-center whitespace-pre-line mb-12">
          {headline}
        </h2>
        <div className="flex flex-col items-center gap-8">
          {cards.map((card, idx) => {
            const isMonoCard = idx === 1;
            const mobileTilt = idx % 2 === 0 ? '-2deg' : '2deg';
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.45 }}
                onClick={() => onSelectProject(card)}
                style={{ rotate: mobileTilt }}
                className={`relative w-full max-w-[320px] aspect-square rounded-sm shadow-2xl overflow-hidden border cursor-pointer ${
                  isMonoCard
                    ? 'mono-card-bg border-black/25'
                    : 'crimson-card-bg border-black/25'
                }`}
              >
                {card.isStickerCutout ? (
                  card.isLargeCutout ? (
                    <div className="absolute inset-0 flex items-end justify-center pt-3 px-2 z-10">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-[94%] w-auto max-w-[94%] object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)]"
                      />
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center p-6 z-10">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="max-h-[60%] max-w-[85%] w-auto h-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.48)] -rotate-2"
                      />
                    </div>
                  )
                ) : (
                  <>
                    <img
                      src={card.image}
                      alt={card.title}
                      className={`absolute grayscale contrast-125 ${
                        isMonoCard
                          ? 'inset-0 h-full w-full object-cover brightness-105'
                          : 'right-0 bottom-0 h-[86%] w-[78%] object-cover brightness-95 mix-blend-luminosity opacity-90'
                      }`}
                    />
                    {!isMonoCard ? (
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#7A120F]/90 via-transparent to-[#9E1B16]/45" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    )}
                  </>
                )}
                {card.topNote && (
                  <p className="relative z-10 p-4 font-typewriter text-xs text-[#F2EFE9] whitespace-pre-line max-w-[185px]">
                    {card.topNote}
                  </p>
                )}
                <div className="absolute bottom-3 left-3 right-3 z-10 flex items-end justify-between gap-2">
                  <span className="font-typewriter text-[10px] bg-black/55 text-[#F2EFE9] px-2 py-1">
                    {card.title}
                  </span>
                  <span className="font-typewriter text-[11px] bg-[#F2EFE9] text-[#141414] px-2.5 py-0.5 shadow">
                    open ↗
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
