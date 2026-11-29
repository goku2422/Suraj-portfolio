import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { X, Mail } from 'lucide-react';
import { editorialData } from '../data/portfolioData';

export default function NavAndEnvelope({ onOpenContact, onReplayIntro, onLogoBurst }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNavIdx, setActiveNavIdx] = useState(0);

  // Smooth cursor-reactive pendulum physics for hanging Spider-Man
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);

  const spiderX = useSpring(rawX, { stiffness: 95, damping: 16, mass: 0.7 });
  const spiderY = useSpring(rawY, { stiffness: 95, damping: 16, mass: 0.7 });
  const spiderRotate = useSpring(rawRotate, { stiffness: 80, damping: 14, mass: 0.8 });

  const handleMenuMouseMove = (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
    const ny = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
    rawX.set(nx * 30);
    rawY.set(ny * 14);
    rawRotate.set(-nx * 6.5);
  };

  const resetSpiderMotion = () => {
    rawX.set(0);
    rawY.set(0);
    rawRotate.set(0);
  };

  const navItems = [
    { label: 'HOME', href: '#hero' },
    { label: 'WORK', href: '#work' },
    { label: 'ABOUT', href: '#capabilities' },
    { label: 'FAQ', href: '#faq' },
    { label: 'REELS', href: '#reels' },
    { label: 'HIRE ME', action: 'contact' },
  ];

  const handleNavClick = (item, idx) => {
    setActiveNavIdx(idx);
    setMenuOpen(false);
    if (item.action === 'contact') {
      onOpenContact();
    }
  };

  return (
    <>
      {/* Top Minimal Editorial Header */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 sm:px-8 py-4 pointer-events-none">
        <button
          type="button"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            onLogoBurst?.(rect.left + rect.width / 2, rect.top + rect.height / 2);
            if (window.scrollY > 10) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          title="Back to top & spider burst!"
          className="pointer-events-auto inline-flex items-center gap-1 font-script text-4xl sm:text-5xl font-bold text-[#E32619] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <span>{editorialData.brand.scriptName}</span>
          <span className="text-base sm:text-lg -mt-4">♥</span>
        </button>

        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="pointer-events-auto group flex flex-col justify-center gap-2 p-2.5 rounded-md hover:bg-[#E32619]/10 transition-colors"
        >
          <span className="block h-[2.5px] w-7 bg-[#E32619] transition-transform group-hover:translate-x-0.5" />
          <span className="block h-[2.5px] w-7 bg-[#E32619]" />
          <span className="block h-[2.5px] w-5 bg-[#E32619] ml-auto transition-all group-hover:w-7" />
        </button>
      </header>

      {/* Bottom-right Tilted Red Floating Envelope Button */}
      <motion.button
        onClick={onOpenContact}
        aria-label="Open contact message"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, rotate: -10 }}
        whileHover={{ scale: 1.12, rotate: 4 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-14 items-center justify-center rounded-xl bg-[#E32619] text-[#F2EFE9] shadow-xl ring-2 ring-[#F2EFE9]"
      >
        <Mail className="h-6 w-6 stroke-[2.2]" />
      </motion.button>

      {/* Fullscreen Circular Wipe Menu Expanding From Top-Right (00:02 - 00:06) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="editorial-menu"
            onMouseMove={handleMenuMouseMove}
            onMouseLeave={resetSpiderMotion}
            initial={{ clipPath: 'circle(0% at calc(100% - 42px) 34px)' }}
            animate={{ clipPath: 'circle(155% at calc(100% - 42px) 34px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 42px) 34px)' }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-[#1D1B1A] text-[#F2EFE9] px-6 sm:px-12 py-6 sm:py-8 flex flex-col justify-between overflow-hidden"
          >
            {/* Top-right Close Icon aligned with Hamburger */}
            <div className="relative z-20 flex items-center justify-end">
              <button
                onClick={() => {
                  resetSpiderMotion();
                  setMenuOpen(false);
                }}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center text-[#F2EFE9] hover:text-[#E32619] transition-colors"
              >
                <X className="h-6 w-6 stroke-[2]" />
              </button>
            </div>

            {/* Right Hanging Spider-Man Cutout reacting to cursor movement */}
            <motion.div
              initial={{ y: -320, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                y: { type: 'spring', stiffness: 120, damping: 16, delay: 0.22 },
                opacity: { duration: 0.35, delay: 0.22 },
              }}
              className="flex absolute top-0 right-1 sm:right-10 lg:right-24 xl:right-32 z-10 pointer-events-none select-none flex-col items-center opacity-45 sm:opacity-75 md:opacity-100"
            >
              <motion.div
                style={{
                  x: spiderX,
                  y: spiderY,
                  rotate: spiderRotate,
                  transformOrigin: 'top center',
                }}
              >
                <img
                  src="/menu-spiderman.png"
                  alt="Spider-Man hanging cutout"
                  className="h-[44vh] sm:h-[58vh] md:h-[74vh] lg:h-[82vh] w-auto object-contain object-top drop-shadow-[0_24px_38px_rgba(0,0,0,0.7)]"
                />
              </motion.div>
            </motion.div>

            {/* Middle Left Giant Condensed Links */}
            <div className="relative z-20 my-auto mx-auto w-full max-w-7xl">
              <nav className="max-w-xl flex flex-col items-start gap-1 sm:gap-2">
                {navItems.map((item, idx) => {
                  const isActive = activeNavIdx === idx;
                  const WrapperTag = item.href ? 'a' : 'button';

                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.2 + idx * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative flex items-center"
                    >
                      {/* Red Dot Indicator on Active/Hovered Link */}
                      <div className="w-6 sm:w-8 flex items-center justify-start">
                        {isActive && (
                          <motion.span
                            layoutId="menu-active-dot"
                            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                            className="h-2.5 w-2.5 rounded-full bg-[#E32619]"
                          />
                        )}
                      </div>

                      <WrapperTag
                        href={item.href}
                        onMouseEnter={() => setActiveNavIdx(idx)}
                        onClick={() => handleNavClick(item, idx)}
                        className={`font-display-impact text-5xl sm:text-8xl lg:text-[98px] leading-[0.88] tracking-tight text-left transition-colors duration-200 ${
                          isActive
                            ? 'text-[#F2EFE9]'
                            : 'text-[#43403E] hover:text-[#F2EFE9]'
                        }`}
                      >
                        {item.label}
                      </WrapperTag>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Bar matching 00:04 - 00:06 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.36, duration: 0.35 }}
              className="mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-4 pt-4 font-typewriter text-[11px] tracking-wider"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#F2EFE9]/85">
                {editorialData.footer.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#E32619] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onReplayIntro();
                  }}
                  className="text-[#E32619] hover:underline uppercase ml-2"
                >
                  [ REPLAY INTRO ]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
