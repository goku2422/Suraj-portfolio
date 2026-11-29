import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ArrowLeft,
  ArrowRight,
  Plus,
  Heart,
  Zap,
  Sparkles,
  Video,
} from 'lucide-react';
import { editorialData } from '../data/portfolioData';

const REEL_SLIDES = [
  {
    id: 'atomz-official',
    title: 'ATOMZ',
    subtitle: '54.4K Views • Storefront Hook',
    bgColor: '#191716',
    image: '/work/atomz-ig.png',
    tags: ['Reels Strategy', 'Offer Hooks', 'Streetwear Feed'],
  },
  {
    id: 'swastik-tiles',
    title: 'SWASTIK\nTILES',
    subtitle: '298 Posts • Editorial Series',
    bgColor: '#7A1410',
    image: '/work/swastik-ig.jpg',
    tags: ['Visual Direction', 'Pattern Postcards', 'Showroom Reels'],
  },
  {
    id: 'wellness-gym',
    title: 'WELLNESS\nCLUB',
    subtitle: '54.7K & 50.1K Views • Gym POVs',
    bgColor: '#2B2927',
    image: '/work/wellness-ig.png',
    tags: ['POV Comedy', 'Zumba Highlights', 'Local Reach'],
  },
  {
    id: 'cleensol-solar',
    title: 'CLEENSOL',
    subtitle: '180 Posts • Hinglish Infotainment',
    bgColor: '#B81E14',
    image: '/work/cleensol-ig.jpg',
    tags: ['Hinglish Hooks', 'Solar Infographics', 'Trust Content'],
  },
];

const DECK_AVATARS = [
  '/work/atomz-cutout.png',
  '/work/swastik-cutout.png',
  '/work/wellness-cutout.png',
  '/work/cleensol-cutout.png',
];

function SpeechBubble({ children, rotate = '-4deg' }) {
  return (
    <div
      style={{ transform: `rotate(${rotate})` }}
      className="relative inline-flex items-center gap-2 rounded-2xl bg-[#FAF7F5] px-3.5 py-2 text-[#141414] shadow-xl border border-[#141414]/15"
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 left-5 h-3.5 w-3.5 rotate-45 bg-[#FAF7F5] border-b border-r border-[#141414]/15"
      />
    </div>
  );
}

/**
 * Replicates the 4-stage pinned 9:16 Reel showcase & card-flip carousel
 * right after "BEFORE YOU ASK...", themed in vintage paper (#F2EFE9),
 * crimson (#E32619), and ink black (#141414).
 */
export default function ReelShowcase({ onSelectProjectById, onOpenContact }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [stage, setStage] = useState(1); // 1 | 2 | 3 | 4
  const [deckIdx, setDeckIdx] = useState(0); // 0..REEL_SLIDES.length (last = MORE REELS?)
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoErr, setVideoErr] = useState(false);
  const [liked, setLiked] = useState({});

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v < 0.25) setStage(1);
    else if (v < 0.5) setStage(2);
    else if (v < 0.82) setStage(3);
    else setStage(4);
  });

  const totalSlides = REEL_SLIDES.length + 1;
  const isMoreCard = deckIdx === REEL_SLIDES.length;
  const activeSlide = REEL_SLIDES[Math.min(deckIdx, REEL_SLIDES.length - 1)];

  const stageBg =
    stage === 1
      ? '#E32619'
      : stage === 2
      ? '#F2EFE9'
      : stage === 3
      ? isMoreCard
        ? '#E32619'
        : activeSlide.bgColor
      : '#F2EFE9';

  // 3D card flip between Stage 1 -> Stage 2 -> Stage 3
  const centerCardRotateY = useTransform(scrollYProgress, [0.2, 0.3], [0, 180]);
  const stage4Scale = useTransform(scrollYProgress, [0.8, 0.94], [0.28, 1]);
  const stage4Opacity = useTransform(scrollYProgress, [0.78, 0.86], [0, 1]);

  const togglePlay = () => {
    if (!videoRef.current || videoErr) {
      setIsPlaying((p) => !p);
      return;
    }
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
    }
    setIsMuted((m) => !m);
  };

  const prevSlide = () => setDeckIdx((p) => (p === 0 ? totalSlides - 1 : p - 1));
  const nextSlide = () => setDeckIdx((p) => (p === totalSlides - 1 ? 0 : p + 1));

  return (
    <section id="reels" ref={sectionRef} className="relative overflow-x-clip">
      {/* DESKTOP PINNED 4-STAGE CHOREOGRAPHY (380vh) */}
      <div className="hidden md:block relative h-[380vh]">
        <motion.div
          animate={{ backgroundColor: stageBg }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="sticky top-0 h-screen w-full flex items-center justify-center px-8 overflow-hidden"
        >
          {/* STAGE 1 & 2 SHARED CENTER 3D FLIPPING CARD */}
          <motion.div
            animate={{
              opacity: stage <= 2 ? 1 : 0,
              scale: stage <= 2 ? 1 : 0.88,
              x: stage === 3 ? 180 : 0,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1200 }}
            className={`relative z-20 ${stage <= 2 ? 'pointer-events-auto' : 'pointer-events-none'}`}
          >
            <motion.div
              style={{ rotateY: centerCardRotateY, transformStyle: 'preserve-3d' }}
              className="relative w-[300px] lg:w-[330px] aspect-[9/16]"
            >
              {/* FRONT FACE (STAGE 1): 9:16 REEL PLAYER */}
              <div
                style={{ backfaceVisibility: 'hidden' }}
                className="absolute inset-0 rounded-[28px] overflow-hidden bg-[#141414] shadow-2xl border-2 border-[#F2EFE9]/25"
              >
                {!videoErr ? (
                  <video
                    ref={videoRef}
                    src="https://assets.mixkit.co/videos/preview/mixkit-woman-using-a-smartphone-in-a-cafe-42657-large.mp4"
                    poster="/work/atomz-ig.png"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    onError={() => setVideoErr(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src="/work/atomz-ig.png"
                    alt="Featured social media reel"
                    className={`h-full w-full object-cover transition-transform duration-[4000ms] ${
                      isPlaying ? 'scale-105' : 'scale-100'
                    }`}
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />

                <div className="absolute top-4 right-4 rounded-full bg-black/50 backdrop-blur-md px-3 py-1 font-typewriter text-[10px] text-[#F2EFE9] border border-white/15">
                  @suraj.socials
                </div>

                <div className="absolute bottom-16 left-4 right-4 pointer-events-none">
                  <span className="inline-block bg-[#E32619] px-2 py-0.5 font-typewriter text-[10px] uppercase tracking-wider text-white mb-1">
                    54.7K+ Organic Reels
                  </span>
                  <p className="text-xs font-medium text-white/95">
                    Hooks engineered for watch-time &amp; shares
                  </p>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <button
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2EFE9] text-[#141414] shadow-lg hover:scale-105 transition-transform"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    )}
                  </button>
                  <button
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2EFE9] text-[#141414] shadow-lg hover:scale-105 transition-transform"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* BACK FACE (STAGE 2): CHARACTER / BRAND STORY CARD */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 rounded-[28px] overflow-hidden bg-[#1D1B1A] shadow-2xl border-2 border-[#141414]/15 flex flex-col justify-end"
              >
                <img
                  src={editorialData.hero.portraitImage}
                  alt="Suraj — Social Media Manager"
                  className="h-[88%] w-full object-contain object-bottom mx-auto drop-shadow-[0_12px_25px_rgba(0,0,0,0.6)]"
                />
                <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#E32619] text-[#F2EFE9] shadow-lg">
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* STAGE 1 TEXT OVERLAY (CRIMSON BG) */}
          <motion.div
            animate={{
              opacity: stage === 1 ? 1 : 0,
              y: stage === 1 ? 0 : -24,
            }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-10 flex items-center justify-between"
          >
            <h2 className="font-display-impact text-5xl lg:text-7xl text-[#F2EFE9] leading-[0.88] max-w-xs">
              I BRING
              <br />
              THE SPARK,
            </h2>

            <div className="flex flex-col items-end text-right">
              <span className="font-display-impact text-5xl lg:text-7xl text-[#F2EFE9] leading-[0.88]">
                YOU ARE
              </span>
              <span className="mt-1 inline-block bg-[#141414] px-3.5 py-1.5 font-display-impact text-5xl lg:text-7xl text-[#F2EFE9] leading-[0.88]">
                THE STORY.
              </span>
            </div>
          </motion.div>

          {/* STAGE 2 TEXT OVERLAY (VINTAGE PAPER BG) */}
          <motion.div
            animate={{
              opacity: stage === 2 ? 1 : 0,
              y: stage === 2 ? 0 : stage < 2 ? 28 : -28,
            }}
            transition={{ duration: 0.42 }}
            className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-10 flex items-center justify-between gap-8"
          >
            <div className="max-w-xs space-y-4">
              <SpeechBubble rotate="-4deg">
                <Zap className="h-4 w-4 text-[#E32619] fill-[#E32619]" />
                <Video className="h-4 w-4 text-[#141414]" />
                <Sparkles className="h-4 w-4 text-[#E32619]" />
              </SpeechBubble>
              <h2 className="font-display-impact text-5xl lg:text-7xl text-[#E32619] leading-[0.88]">
                I ELECTRIFY
                <br />
                YOUR SOCIALS,
              </h2>
            </div>

            <div className="max-w-xs text-left space-y-4">
              <p className="text-sm lg:text-base font-medium leading-relaxed text-[#141414]/85">
                Social media isn&apos;t about filling a calendar with forgettable posts.
              </p>
              <p className="text-xs lg:text-sm leading-relaxed text-[#141414]/75">
                It&apos;s about crafting hooks people finish watching, building brand recall in Jaipur &amp; beyond, and turning attention into real business.
              </p>
            </div>
          </motion.div>

          {/* STAGE 3: STACKED 9:16 CLIENT REELS DECK (00:08 - 00:15) */}
          <motion.div
            animate={{
              opacity: stage === 3 ? 1 : 0,
              scale: stage === 3 ? 1 : 0.94,
            }}
            transition={{ duration: 0.45 }}
            className={`absolute inset-0 mx-auto max-w-7xl px-10 grid grid-cols-12 items-center gap-8 ${
              stage === 3 ? 'pointer-events-auto z-30' : 'pointer-events-none z-0'
            }`}
          >
            {/* Left Side Headline + Sticker + Client Avatar Stack */}
            <div className="col-span-5 space-y-6">
              <SpeechBubble rotate="4deg">
                <Sparkles className="h-4 w-4 text-[#E32619]" />
                <Heart className="h-4 w-4 text-[#E32619] fill-[#E32619]" />
                <Zap className="h-4 w-4 text-[#141414]" />
              </SpeechBubble>

              <h2 className="font-display-impact text-5xl lg:text-7xl text-[#F2EFE9] leading-[0.88]">
                I MAKE THEM
                <br />
                TRULY SOCIAL.
              </h2>

              <div className="flex items-center">
                <div className="flex -space-x-3">
                  {DECK_AVATARS.map((img, i) => (
                    <button
                      key={img}
                      onClick={() => setDeckIdx(i)}
                      className={`h-12 w-12 rounded-full bg-[#F2EFE9] p-1.5 border-2 overflow-hidden transition-transform hover:scale-110 ${
                        deckIdx === i ? 'border-[#E32619] z-10' : 'border-white/40 opacity-85'
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-contain" />
                    </button>
                  ))}
                  <button
                    onClick={() => setDeckIdx(REEL_SLIDES.length)}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E32619] border-2 border-[#F2EFE9] font-display-impact text-base text-[#F2EFE9]"
                  >
                    +4
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side Overlapping 9:16 Cards */}
            <div className="col-span-7 relative h-[520px] flex items-center">
              {[...REEL_SLIDES, { id: 'more', isMore: true }].map((item, idx) => {
                const offset = idx - deckIdx;
                if (offset < -1 || offset > 2) return null;
                const isActive = offset === 0;
                const tx = offset === 0 ? 0 : offset === 1 ? 225 : offset === 2 ? 390 : -150;
                const sc = offset === 0 ? 1 : offset === 1 ? 0.9 : 0.82;
                const zi = offset === 0 ? 30 : offset === 1 ? 20 : 10;
                const op = offset === 0 ? 1 : offset === 1 ? 0.9 : 0.6;

                if (item.isMore) {
                  return (
                    <motion.div
                      key="more-reels"
                      animate={{ x: tx, scale: sc, opacity: op }}
                      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                      style={{ zIndex: zi }}
                      onClick={() => !isActive && setDeckIdx(idx)}
                      className="absolute left-6 w-[290px] aspect-[9/14] rounded-[28px] bg-[#E32619] border-2 border-[#F2EFE9]/30 p-7 flex flex-col items-center justify-center text-center shadow-2xl cursor-pointer"
                    >
                      <h3 className="font-display-impact text-5xl text-[#F2EFE9] leading-[0.88]">
                        MORE
                        <br />
                        REELS?
                      </h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenContact();
                        }}
                        className="mt-6 rounded-full bg-[#F2EFE9] px-6 py-2.5 font-typewriter text-xs font-bold text-[#141414] hover:bg-[#141414] hover:text-[#F2EFE9] transition-colors"
                      >
                        Work With Me
                      </button>

                      {isActive && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            prevSlide();
                          }}
                          aria-label="Previous reel"
                          className="mt-6 flex h-10 w-10 items-center justify-center rounded-full border border-[#F2EFE9]/60 text-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#141414] transition-colors"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                      )}
                    </motion.div>
                  );
                }

                const isLiked = !!liked[item.id];

                return (
                  <motion.div
                    key={item.id}
                    animate={{ x: tx, scale: sc, opacity: op }}
                    transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                    style={{ zIndex: zi }}
                    onClick={() =>
                      isActive ? onSelectProjectById(item.id) : setDeckIdx(idx)
                    }
                    className={`absolute left-6 w-[295px] aspect-[9/14] rounded-[28px] overflow-hidden shadow-2xl border-2 border-white/20 cursor-pointer select-none ${
                      !isActive ? 'brightness-75' : ''
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#141414]/45" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />

                    <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                      <span className="rounded-full bg-black/55 backdrop-blur-sm px-3 py-1 font-typewriter text-[10px] text-[#F2EFE9]">
                        {item.subtitle}
                      </span>
                    </div>

                    <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center">
                      <span className="inline-block bg-[#E32619] px-3 py-1 font-display-impact text-4xl text-[#F2EFE9] whitespace-pre-line shadow-lg">
                        {item.title}
                      </span>
                    </div>

                    {isActive && (
                      <>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            prevSlide();
                          }}
                          aria-label="Previous reel"
                          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white hover:bg-[#F2EFE9] hover:text-[#141414] transition-colors"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            nextSlide();
                          }}
                          aria-label="Next reel"
                          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white hover:bg-[#F2EFE9] hover:text-[#141414] transition-colors"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectProjectById(item.id);
                              }}
                              aria-label="Open project details"
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E32619] text-white shadow-lg hover:scale-105 transition-transform"
                            >
                              <Plus className="h-4 w-4 stroke-[2.5]" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setLiked((l) => ({ ...l, [item.id]: !l[item.id] }));
                              }}
                              aria-label="Like reel"
                              className={`flex h-10 w-10 items-center justify-center rounded-full shadow-lg transition-all ${
                                isLiked
                                  ? 'bg-[#E32619] text-white'
                                  : 'bg-[#F2EFE9] text-[#141414]'
                              }`}
                            >
                              <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                            </button>
                          </div>

                          <div className="flex flex-col items-end gap-1">
                            {item.tags.map((t) => (
                              <span
                                key={t}
                                className="rounded-full bg-[#F2EFE9] px-2.5 py-0.5 text-[10px] font-bold text-[#141414]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* STAGE 4 (00:16 - 00:18): EXPANDING CRIMSON IMPACT STATEMENT */}
          <motion.div
            style={{ scale: stage4Scale, opacity: stage4Opacity }}
            className={`absolute inset-6 lg:inset-12 rounded-[32px] bg-[#E32619] flex items-center justify-center p-10 text-center shadow-2xl ${
              stage === 4 ? 'pointer-events-auto z-40' : 'pointer-events-none z-0'
            }`}
          >
            <h2 className="font-display-impact text-5xl lg:text-7xl xl:text-8xl text-[#F2EFE9] leading-[0.9] max-w-4xl">
              IT&apos;S THE IMPACT
              <br />
              OF REAL STORIES
              <br />
              THAT{' '}
              <span className="inline-block bg-[#141414] px-4 py-1 text-[#F2EFE9]">
                HIT HARD.
              </span>
            </h2>
          </motion.div>
        </motion.div>
      </div>

      {/* MOBILE CLEAN STACKED REEL EXPERIENCE */}
      <div className="md:hidden">
        {/* Mobile Stage 1: Crimson Reel Player */}
        <div className="bg-[#E32619] text-[#F2EFE9] py-16 px-5 flex flex-col items-center gap-8 text-center">
          <h2 className="font-display-impact text-4xl leading-[0.9]">
            I BRING THE SPARK,
          </h2>
          <div className="relative w-[260px] aspect-[9/16] rounded-[24px] overflow-hidden bg-[#141414] shadow-2xl border-2 border-[#F2EFE9]/25">
            <img
              src="/work/atomz-ig.png"
              alt="Featured Reel"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <button
                onClick={togglePlay}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EFE9] text-[#141414]"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
              </button>
              <span className="font-typewriter text-[10px] bg-[#E32619] px-2.5 py-1 rounded-full">
                54.7K+ Reels
              </span>
            </div>
          </div>
          <div className="font-display-impact text-4xl leading-[0.9]">
            YOU ARE{' '}
            <span className="inline-block bg-[#141414] px-3 py-1">THE STORY.</span>
          </div>
        </div>

        {/* Mobile Stage 3: Client Reels Carousel */}
        <div className="bg-[#191716] text-[#F2EFE9] py-16 px-5 flex flex-col items-center text-center gap-6">
          <h2 className="font-display-impact text-4xl">
            I MAKE BRANDS TRULY SOCIAL.
          </h2>
          {!isMoreCard ? (
            <div
              onClick={() => onSelectProjectById(activeSlide.id)}
              className="relative w-full max-w-[290px] aspect-[9/13] rounded-[24px] overflow-hidden border-2 border-white/20 shadow-xl"
            >
              <img src={activeSlide.image} alt={activeSlide.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/50" />
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2">
                <span className="inline-block bg-[#E32619] px-3 py-1 font-display-impact text-3xl whitespace-pre-line">
                  {activeSlide.title}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="font-typewriter text-[10px] bg-black/65 px-2.5 py-1 rounded-full">
                  {activeSlide.subtitle}
                </span>
                <span className="bg-[#F2EFE9] text-[#141414] rounded-full px-2.5 py-1 font-typewriter text-[10px] font-bold">
                  open ↗
                </span>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-[290px] aspect-[9/13] rounded-[24px] bg-[#E32619] p-6 flex flex-col items-center justify-center gap-4">
              <h3 className="font-display-impact text-4xl">MORE REELS?</h3>
              <button
                onClick={onOpenContact}
                className="rounded-full bg-[#F2EFE9] px-5 py-2.5 font-typewriter text-xs font-bold text-[#141414]"
              >
                Work With Me
              </button>
            </div>
          )}
          <div className="flex items-center gap-4">
            <button
              onClick={prevSlide}
              aria-label="Previous reel"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-typewriter text-xs text-white/70">
              0{deckIdx + 1} / 0{totalSlides}
            </span>
            <button
              onClick={nextSlide}
              aria-label="Next reel"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Stage 4: Impact Banner */}
        <div className="bg-[#E32619] text-[#F2EFE9] py-16 px-5 text-center">
          <h2 className="font-display-impact text-4xl leading-[0.92]">
            IT&apos;S THE IMPACT OF REAL STORIES THAT{' '}
            <span className="inline-block bg-[#141414] px-3 py-1">HIT HARD.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
