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

const FEATURED_REEL = {
  videoUrl: '/reels/featured-atomz.mp4',
  poster: '/work/atomz-ig.png',
  handle: '@atomz._.official',
  badge: 'Suraj × ATOMZ Reel',
  caption: 'Story-driven streetwear hook • Shot & edited for retention',
};

const REEL_SLIDES = [
  {
    slideKey: 'atomz-hoodie',
    id: 'atomz-official',
    title: 'ATOMZ',
    subtitle: '54.4K Views • Hoodie & Fit Reel',
    bgColor: '#191716',
    image: '/work/atomz-ig.png',
    videoUrl: '/reels/atomz-hoodie.mp4',
    tags: ['Reels Strategy', 'Offer Hooks', 'Streetwear Feed'],
  },
  {
    slideKey: 'swastik-mosaic',
    id: 'swastik-tiles',
    title: 'SWASTIK\nTILES',
    subtitle: '298 Posts • Mosaic Showcase',
    bgColor: '#7A1410',
    image: '/work/swastik-ig.jpg',
    videoUrl: '/reels/swastik-reel.mp4',
    tags: ['Visual Direction', 'Pattern Postcards', 'Showroom Reels'],
  },
  {
    slideKey: 'atomz-statement',
    id: 'atomz-official',
    title: 'ATOMZ\nFIT',
    subtitle: 'Statement Outfit Reel',
    bgColor: '#361310',
    image: '/work/atomz-ig.png',
    videoUrl: '/reels/atomz-statement.mp4',
    tags: ['Streetwear Vibe', 'Fast Cuts', 'Brand Recall'],
  },
  {
    slideKey: 'wellness-gym',
    id: 'wellness-gym',
    title: 'WELLNESS\nCLUB',
    subtitle: '54.7K & 50.1K Views • Gym Challenge',
    bgColor: '#2B2927',
    image: '/work/wellness-ig.png',
    videoUrl: '/reels/wellness-reel.mp4',
    tags: ['POV Comedy', 'Zumba Highlights', 'Local Reach'],
  },
  {
    slideKey: 'cleensol-solar',
    id: 'cleensol-solar',
    title: 'CLEENSOL',
    subtitle: '180 Posts • Hinglish Hook Reel',
    bgColor: '#B81E14',
    image: '/work/cleensol-ig.jpg',
    videoUrl: '/reels/cleensol-reel.mp4',
    tags: ['Hinglish Hooks', 'Solar Infographics', 'Trust Content'],
  },
];

const DECK_AVATARS = [
  { src: '/work/atomz-cutout.png', slideIdx: 0 },
  { src: '/work/swastik-cutout.png', slideIdx: 1 },
  { src: '/work/wellness-cutout.png', slideIdx: 3 },
  { src: '/work/cleensol-cutout.png', slideIdx: 4 },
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
 * Individual card inside the continuous scroll-scrubbed Stage 3 deck.
 * Computes smooth x, scale, opacity, and z-order continuously from deckProgress (0 -> 4).
 */
function ScrollDeckCard({
  item,
  idx,
  deckProgress,
  activeRoundedIdx,
  liked,
  onToggleLike,
  onOpen,
  onPrev,
  onNext,
}) {
  const x = useTransform(deckProgress, (p) => {
    const off = idx - p;
    if (off >= 0) return off * 255;
    return off * 175;
  });

  const scale = useTransform(deckProgress, (p) => {
    const dist = Math.abs(idx - p);
    return Math.max(0.76, 1 - dist * 0.11);
  });

  const opacity = useTransform(deckProgress, (p) => {
    const off = idx - p;
    if (off < -1.35 || off > 2.6) return 0;
    if (off < -0.7) return Math.max(0, 1 - (-0.7 - off) * 1.5);
    return Math.max(0.55, 1 - Math.abs(off) * 0.18);
  });

  const isFront = activeRoundedIdx === idx;
  const zIndex = isFront ? 35 : idx > activeRoundedIdx ? 30 - (idx - activeRoundedIdx) : 15;

  if (item.isMore) {
    return (
      <motion.div
        style={{ x, scale, opacity, zIndex }}
        className="absolute left-4 lg:left-8 w-[290px] lg:w-[310px] aspect-[9/14] rounded-[28px] bg-[#E32619] border-2 border-[#F2EFE9]/35 p-7 flex flex-col items-center justify-center text-center shadow-2xl select-none"
      >
        <h3 className="font-display-impact text-5xl text-[#F2EFE9] leading-[0.88]">
          MORE
          <br />
          REELS?
        </h3>
        <button
          onClick={onOpen}
          className="mt-6 rounded-full bg-[#F2EFE9] px-6 py-2.5 font-typewriter text-xs font-bold text-[#141414] hover:bg-[#141414] hover:text-[#F2EFE9] transition-colors cursor-pointer"
        >
          Work With Me
        </button>
      </motion.div>
    );
  }

  const likeKey = item.slideKey || item.id;
  const isLiked = !!liked[likeKey];
  const [cardMuted, setCardMuted] = useState(true);

  return (
    <motion.div
      style={{ x, scale, opacity, zIndex }}
      onClick={() => onOpen(item)}
      className={`absolute left-4 lg:left-8 w-[290px] lg:w-[310px] aspect-[9/14] rounded-[28px] overflow-hidden shadow-2xl border-2 border-white/25 cursor-pointer select-none transition-[filter] duration-300 ${
        isFront ? 'brightness-100' : 'brightness-75'
      }`}
    >
      {item.videoUrl ? (
        <video
          src={item.videoUrl}
          poster={item.image}
          autoPlay
          loop
          muted={isFront ? cardMuted : true}
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 bg-[#141414]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/35" />

      <div className="absolute top-4 left-4 right-4 flex justify-between items-center gap-2">
        <span className="rounded-full bg-black/55 backdrop-blur-sm px-3 py-1 font-typewriter text-[10px] text-[#F2EFE9] truncate">
          {item.subtitle}
        </span>
        {isFront && item.videoUrl && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCardMuted((m) => !m);
            }}
            aria-label={cardMuted ? 'Unmute card reel' : 'Mute card reel'}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/55 text-[#F2EFE9] hover:bg-[#E32619] transition-colors"
          >
            {cardMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>

      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center">
        <span className="inline-block bg-[#E32619] px-3 py-1 font-display-impact text-4xl text-[#F2EFE9] whitespace-pre-line shadow-lg">
          {item.title}
        </span>
      </div>

      {/* Interactive Controls on front card */}
      {isFront && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Scroll to previous card"
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white hover:bg-[#F2EFE9] hover:text-[#141414] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Scroll to next card"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white hover:bg-[#F2EFE9] hover:text-[#141414] transition-colors"
          >
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen(item);
                }}
                aria-label="Watch reel fullscreen"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E32619] text-white shadow-lg hover:scale-105 transition-transform"
              >
                <Plus className="h-4 w-4 stroke-[2.5]" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleLike(likeKey);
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
}

/**
 * Pure scroll-scrubbed 4-stage Reel showcase matching the reference video:
 * Stage 1 (Crimson Reel) -> Stage 2 (3D Card Flip on Paper) ->
 * Stage 3 (Scroll-scrubbed Color-Shifting 9:16 Client Carousel) ->
 * Stage 4 (Expanding Crimson Impact Statement).
 */
export default function ReelShowcase({ onOpenReel, onOpenContact }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [activeRoundedIdx, setActiveRoundedIdx] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoErr, setVideoErr] = useState(false);
  const [liked, setLiked] = useState({});

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Continuous background color morph matching every stage & carousel slide
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.14, 0.24, 0.42, 0.48, 0.54, 0.60, 0.67, 0.74, 0.80, 0.86, 1],
    [
      '#E32619', // Stage 1 Crimson
      '#E32619',
      '#F2EFE9', // Stage 2 Paper
      '#F2EFE9',
      '#191716', // Slide 1: ATOMZ Hoodie
      '#7A1410', // Slide 2: SWASTIK Mosaic
      '#361310', // Slide 3: ATOMZ Statement
      '#2B2927', // Slide 4: WELLNESS Club
      '#B81E14', // Slide 5: CLEENSOL Solar
      '#E32619', // Slide 6: MORE REELS?
      '#F2EFE9', // Stage 4 Paper Frame
      '#F2EFE9',
    ]
  );

  // Stage 1 text exits upward continuously while Stage 2 arrives
  const stage1Opacity = useTransform(scrollYProgress, [0, 0.12, 0.2], [1, 1, 0]);
  const stage1Y = useTransform(scrollYProgress, [0.1, 0.22], [0, -140]);

  // Center 3D Card: flips 0 -> 180deg (0.14 -> 0.26), slides into deck (0.42 -> 0.50), hands off at 0.48
  const flipCardRotateY = useTransform(scrollYProgress, [0.14, 0.26], [0, 180]);
  const flipCardX = useTransform(scrollYProgress, [0.41, 0.49], ['0px', '220px']);
  const flipCardOpacity = useTransform(scrollYProgress, [0.47, 0.51], [1, 0]);
  const flipCardScale = useTransform(scrollYProgress, [0.41, 0.49], [1, 0.94]);

  // Stage 2 text enters continuously (0.18 -> 0.28) and exits (0.40 -> 0.47)
  const stage2Opacity = useTransform(scrollYProgress, [0.18, 0.27, 0.39, 0.47], [0, 1, 1, 0]);
  const stage2Y = useTransform(scrollYProgress, [0.18, 0.27, 0.39, 0.47], [80, 0, 0, -90]);

  // Stage 3 Deck: continuously glides cards 0 -> 4 as user scrolls 0.48 -> 0.80
  const stage3Opacity = useTransform(scrollYProgress, [0.45, 0.50, 0.81, 0.86], [0, 1, 1, 0]);
  const deckProgress = useTransform(scrollYProgress, [0.49, 0.80], [0, REEL_SLIDES.length]);

  useMotionValueEvent(deckProgress, 'change', (val) => {
    const rounded = Math.max(0, Math.min(REEL_SLIDES.length, Math.round(val)));
    if (rounded !== activeRoundedIdx) setActiveRoundedIdx(rounded);
  });

  // Stage 4 Expanding Crimson Box (0.84 -> 0.95)
  const stage4Scale = useTransform(scrollYProgress, [0.83, 0.95], [0.22, 1]);
  const stage4Opacity = useTransform(scrollYProgress, [0.83, 0.89], [0, 1]);
  const stage4TextOpacity = useTransform(scrollYProgress, [0.88, 0.95], [0, 1]);

  const scrollToSlide = (targetIdx) => {
    if (!sectionRef.current) return;
    const clamped = Math.max(0, Math.min(REEL_SLIDES.length, targetIdx));
    const progressTarget = 0.49 + (clamped / REEL_SLIDES.length) * (0.80 - 0.49);
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = sectionRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: sectionTop + scrollable * progressTarget,
      behavior: 'smooth',
    });
  };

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
    if (videoRef.current) videoRef.current.muted = !videoRef.current.muted;
    setIsMuted((m) => !m);
  };

  const totalSlides = REEL_SLIDES.length + 1;
  const mobileIsMore = mobileIdx === REEL_SLIDES.length;
  const mobileActive = REEL_SLIDES[Math.min(mobileIdx, REEL_SLIDES.length - 1)];

  return (
    <section id="reels" ref={sectionRef} className="relative overflow-x-clip">
      {/* DESKTOP PURE SCROLL-SCRUBBED 4-STAGE CHOREOGRAPHY */}
      <div className="hidden md:block relative h-[560vh]">
        <motion.div
          style={{ backgroundColor }}
          className="sticky top-0 h-screen w-full flex items-center justify-center px-8 overflow-hidden"
        >
          {/* CENTER 3D FLIPPING CARD (STAGE 1 -> STAGE 2 -> SLIDES INTO STAGE 3) */}
          <motion.div
            style={{
              x: flipCardX,
              opacity: flipCardOpacity,
              scale: flipCardScale,
              perspective: 1200,
            }}
            className="relative z-20"
          >
            <motion.div
              style={{ rotateY: flipCardRotateY, transformStyle: 'preserve-3d' }}
              className="relative w-[300px] lg:w-[330px] aspect-[9/16]"
            >
              {/* FRONT FACE: STAGE 1 REEL PLAYER */}
              <div
                style={{ backfaceVisibility: 'hidden' }}
                onClick={() =>
                  onOpenReel?.({
                    title: 'ATOMZ × SURAJ',
                    subtitle: FEATURED_REEL.caption,
                    videoUrl: FEATURED_REEL.videoUrl,
                    poster: FEATURED_REEL.poster,
                  })
                }
                className="absolute inset-0 rounded-[28px] overflow-hidden bg-[#141414] shadow-2xl border-2 border-[#F2EFE9]/25 cursor-pointer"
              >
                {!videoErr ? (
                  <video
                    ref={videoRef}
                    src={FEATURED_REEL.videoUrl}
                    poster={FEATURED_REEL.poster}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    onError={() => setVideoErr(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={FEATURED_REEL.poster}
                    alt="Featured social media reel"
                    className={`h-full w-full object-cover transition-transform duration-[4000ms] ${
                      isPlaying ? 'scale-105' : 'scale-100'
                    }`}
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />

                <div className="absolute top-4 right-4 rounded-full bg-black/50 backdrop-blur-md px-3 py-1 font-typewriter text-[10px] text-[#F2EFE9] border border-white/15">
                  {FEATURED_REEL.handle}
                </div>

                <div className="absolute bottom-16 left-4 right-4 pointer-events-none">
                  <span className="inline-block bg-[#E32619] px-2 py-0.5 font-typewriter text-[10px] uppercase tracking-wider text-white mb-1">
                    {FEATURED_REEL.badge}
                  </span>
                  <p className="text-xs font-medium text-white/95">
                    {FEATURED_REEL.caption}
                  </p>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePlay();
                    }}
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
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMute();
                    }}
                    aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2EFE9] text-[#141414] shadow-lg hover:scale-105 transition-transform"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* BACK FACE: STAGE 2 SURAJ CHARACTER CARD */}
              <div
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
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

          {/* STAGE 1 TEXT OVERLAY */}
          <motion.div
            style={{ opacity: stage1Opacity, y: stage1Y }}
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

          {/* STAGE 2 TEXT OVERLAY */}
          <motion.div
            style={{ opacity: stage2Opacity, y: stage2Y }}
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

          {/* STAGE 3: CONTINUOUS SCROLL-SCRUBBED 9:16 CLIENT CAROUSEL */}
          <motion.div
            style={{ opacity: stage3Opacity }}
            className={`absolute inset-0 mx-auto max-w-7xl px-10 grid grid-cols-12 items-center gap-8 ${
              activeRoundedIdx >= 0 ? 'z-30' : ''
            }`}
          >
            {/* Left Side Headline + Sticker + Avatar Jumpers */}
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
                  {DECK_AVATARS.map((av) => (
                    <button
                      key={av.src}
                      onClick={() => scrollToSlide(av.slideIdx)}
                      className={`h-12 w-12 rounded-full bg-[#F2EFE9] p-1.5 border-2 overflow-hidden transition-transform hover:scale-110 ${
                        activeRoundedIdx === av.slideIdx
                          ? 'border-[#E32619] z-10 scale-105'
                          : 'border-white/40 opacity-85'
                      }`}
                    >
                      <img src={av.src} alt="" className="h-full w-full object-contain" />
                    </button>
                  ))}
                  <button
                    onClick={() => scrollToSlide(REEL_SLIDES.length)}
                    className={`flex h-12 w-12 items-center justify-center rounded-full bg-[#E32619] border-2 border-[#F2EFE9] font-display-impact text-base text-[#F2EFE9] transition-transform ${
                      activeRoundedIdx === REEL_SLIDES.length ? 'scale-110' : ''
                    }`}
                  >
                    +5
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side Smooth Scroll-Scrubbed Stacked 9:16 Deck */}
            <div className="col-span-7 relative h-[520px] flex items-center">
              {[...REEL_SLIDES, { slideKey: 'more', id: 'more', isMore: true }].map((item, idx) => (
                <ScrollDeckCard
                  key={item.slideKey}
                  item={item}
                  idx={idx}
                  deckProgress={deckProgress}
                  activeRoundedIdx={activeRoundedIdx}
                  liked={liked}
                  onToggleLike={(key) => setLiked((l) => ({ ...l, [key]: !l[key] }))}
                  onOpen={item.isMore ? onOpenContact : (slide) => onOpenReel?.(slide, REEL_SLIDES)}
                  onPrev={() => scrollToSlide(idx - 1)}
                  onNext={() => scrollToSlide(idx + 1)}
                />
              ))}
            </div>
          </motion.div>

          {/* STAGE 4: EXPANDING CRIMSON IMPACT STATEMENT */}
          <motion.div
            style={{ scale: stage4Scale, opacity: stage4Opacity }}
            className="pointer-events-none absolute inset-6 lg:inset-12 z-40 rounded-[32px] bg-[#E32619] flex items-center justify-center p-10 text-center shadow-2xl"
          >
            <motion.h2
              style={{ opacity: stage4TextOpacity }}
              className="font-display-impact text-5xl lg:text-7xl xl:text-8xl text-[#F2EFE9] leading-[0.9] max-w-4xl"
            >
              IT&apos;S THE IMPACT
              <br />
              OF REAL STORIES
              <br />
              THAT{' '}
              <span className="inline-block bg-[#141414] px-4 py-1 text-[#F2EFE9]">
                HIT HARD.
              </span>
            </motion.h2>
          </motion.div>
        </motion.div>
      </div>

      {/* MOBILE RESPONSIVE REEL FLOW */}
      <div className="md:hidden">
        <div className="bg-[#E32619] text-[#F2EFE9] py-16 px-5 flex flex-col items-center gap-8 text-center">
          <h2 className="font-display-impact text-4xl leading-[0.9]">
            I BRING THE SPARK,
          </h2>
          <div
            onClick={() =>
              onOpenReel?.({
                title: 'ATOMZ × SURAJ',
                subtitle: FEATURED_REEL.caption,
                videoUrl: FEATURED_REEL.videoUrl,
                poster: FEATURED_REEL.poster,
              })
            }
            className="relative w-[260px] aspect-[9/16] rounded-[24px] overflow-hidden bg-[#141414] shadow-2xl border-2 border-[#F2EFE9]/25 cursor-pointer"
          >
            <video
              src={FEATURED_REEL.videoUrl}
              poster={FEATURED_REEL.poster}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EFE9] text-[#141414]"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <span className="font-typewriter text-[10px] bg-[#E32619] px-2.5 py-1 rounded-full">
                {FEATURED_REEL.badge}
              </span>
            </div>
          </div>
          <div className="font-display-impact text-4xl leading-[0.9]">
            YOU ARE{' '}
            <span className="inline-block bg-[#141414] px-3 py-1">THE STORY.</span>
          </div>
        </div>

        <div className="bg-[#191716] text-[#F2EFE9] py-16 px-5 flex flex-col items-center text-center gap-6">
          <h2 className="font-display-impact text-4xl">I MAKE THEM TRULY SOCIAL.</h2>
          {!mobileIsMore ? (
            <div
              onClick={() => onOpenReel?.(mobileActive, REEL_SLIDES)}
              className="relative w-full max-w-[290px] aspect-[9/13] rounded-[24px] overflow-hidden border-2 border-white/20 shadow-xl cursor-pointer"
            >
              {mobileActive.videoUrl ? (
                <video
                  key={mobileActive.videoUrl}
                  src={mobileActive.videoUrl}
                  poster={mobileActive.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img src={mobileActive.image} alt={mobileActive.title} className="h-full w-full object-cover" />
              )}
              <div className="absolute inset-0 bg-black/35" />
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2">
                <span className="inline-block bg-[#E32619] px-3 py-1 font-display-impact text-3xl whitespace-pre-line">
                  {mobileActive.title}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="font-typewriter text-[10px] bg-black/65 px-2.5 py-1 rounded-full">
                  {mobileActive.subtitle}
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
              onClick={() => setMobileIdx((p) => (p === 0 ? totalSlides - 1 : p - 1))}
              aria-label="Previous reel"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-typewriter text-xs text-white/70">
              0{mobileIdx + 1} / 0{totalSlides}
            </span>
            <button
              onClick={() => setMobileIdx((p) => (p === totalSlides - 1 ? 0 : p + 1))}
              aria-label="Next reel"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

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
