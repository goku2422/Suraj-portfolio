import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { X } from 'lucide-react';
import { editorialData } from '../data/portfolioData';

export default function NavAndEnvelope({ onOpenContact, onReplayIntro, onLogoBurst }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNavIdx, setActiveNavIdx] = useState(0);

  // Wide scroll-driven roam, bob, and playful tilt for floating message envelope
  const { scrollY } = useScroll();
  const rawEnvX = useTransform(scrollY, (v) => -46 + Math.sin(v * 0.0045) * 44);
  const rawEnvY = useTransform(scrollY, (v) => -68 + Math.cos(v * 0.0055) * 64);
  const rawEnvRotate = useTransform(scrollY, (v) => -12 + Math.sin(v * 0.007) * 38);

  const envX = useSpring(rawEnvX, { stiffness: 95, damping: 12, mass: 0.75 });
  const envY = useSpring(rawEnvY, { stiffness: 95, damping: 12, mass: 0.75 });
  const envRotate = useSpring(rawEnvRotate, { stiffness: 90, damping: 11, mass: 0.75 });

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

      {/* Bottom-right Wide-Roaming & Scroll-Reactive Red Envelope Button */}
      <motion.div
        style={{ x: envX, y: envY, rotate: envRotate }}
        className="fixed bottom-8 right-6 sm:bottom-10 sm:right-8 z-40 pointer-events-none"
      >
        <motion.div
          animate={{
            x: [0, -34, 8, -26, 6, -16, 0],
            y: [0, -42, -18, -56, -10, 4, 0],
            rotate: [-8, 14, -16, 18, -10, 8, -8],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-auto"
        >
          <motion.button
            onClick={onOpenContact}
            aria-label="Open contact message"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.15, rotate: 10 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            className="bg-transparent p-0 cursor-pointer drop-shadow-[0_10px_18px_rgba(170,18,10,0.34)] focus:outline-none"
          >
            <RedEnvelope3D className="w-16 h-12 sm:w-[70px] sm:h-[54px]" />
          </motion.button>
        </motion.div>
      </motion.div>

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

/**
 * 3D clay-style red envelope with puffy ivory heart wax seal matching reference.
 */
function RedEnvelope3D({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 94"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Main pillowy red body gradient */}
        <linearGradient id="envBodyGrad" x1="18" y1="8" x2="104" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3D2A" />
          <stop offset="48%" stopColor="#E32619" />
          <stop offset="100%" stopColor="#A9130A" />
        </linearGradient>

        {/* Top flap clay bevel gradient */}
        <linearGradient id="envFlapGrad" x1="60" y1="8" x2="60" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF4B38" />
          <stop offset="65%" stopColor="#E5271A" />
          <stop offset="100%" stopColor="#CB1A0E" />
        </linearGradient>

        {/* Soft bottom pocket rim shading */}
        <linearGradient id="envPocketGrad" x1="60" y1="42" x2="60" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D72014" />
          <stop offset="100%" stopColor="#9E1108" />
        </linearGradient>

        {/* 3D puffy white heart gradient */}
        <radialGradient id="heartClayGrad" cx="42%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="62%" stopColor="#F5F1EB" />
          <stop offset="100%" stopColor="#D6CEC4" />
        </radialGradient>

        {/* Soft shadow behind flap and heart */}
        <filter id="flapShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.4" floodColor="#6E0702" floodOpacity="0.38" />
        </filter>
        <filter id="heartShadow" x="-30%" y="-25%" width="160%" height="170%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#5C0501" floodOpacity="0.44" />
        </filter>
      </defs>

      {/* Base pillowy rounded rectangle */}
      <rect x="6" y="8" width="108" height="78" rx="20" fill="url(#envBodyGrad)" />

      {/* Inner bottom pocket shading & side folds */}
      <path
        d="M14 78 L48 49 Q60 41 72 49 L106 78 C102 83 96 86 88 86 L32 86 C24 86 18 83 14 78 Z"
        fill="url(#envPocketGrad)"
        opacity="0.72"
      />
      <path
        d="M12 75 L46 47 M108 75 L74 47"
        stroke="#8B0E06"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.32"
      />

      {/* Top 3D Envelope Flap */}
      <path
        d="M12 22 C14 12 22 8 32 8 L88 8 C98 8 106 12 108 22 L68 53 C63 57 57 57 52 53 Z"
        fill="url(#envFlapGrad)"
        filter="url(#flapShadow)"
      />

      {/* Glossy top-left clay highlight rim */}
      <path
        d="M22 12.5 C34 10.5 80 10.5 96 12.5"
        stroke="#FFB5AC"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.48"
      />

      {/* Puffy 3D White Heart Seal */}
      <path
        d="M60 66.5 C59.1 66.5 58.2 66.1 57.5 65.4 C51.2 59.8 45.5 54.5 45.5 48.2 C45.5 43.7 48.9 40.3 53.3 40.3 C56.1 40.3 58.5 41.7 60 43.9 C61.5 41.7 63.9 40.3 66.7 40.3 C71.1 40.3 74.5 43.7 74.5 48.2 C74.5 54.5 68.8 59.8 62.5 65.4 C61.8 66.1 60.9 66.5 60 66.5 Z"
        fill="url(#heartClayGrad)"
        filter="url(#heartShadow)"
      />
    </svg>
  );
}
