import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { editorialData } from '../data/portfolioData';

/**
 * Premium Cinematic Personal Loading Screen:
 * Sequentially showcases Suraj's 4 ambitions with real photographs,
 * background ambient blur, kinetic typography, smooth zoom-in reveals,
 * a live 0% -> 100% progress counter, and curtain transition to the portfolio.
 */
export default function IntroMontage({ onComplete }) {
  const scenes = editorialData.introFrames;
  const [sceneIdx, setSceneIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const assetsLoadedRef = useRef(false);
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  };

  useEffect(() => {
    assetsLoadedRef.current = assetsLoaded;
  }, [assetsLoaded]);

  // Preload the 4 local scene photos + hero portrait immediately
  useEffect(() => {
    let cancelled = false;
    const urls = [
      ...scenes.map((s) => s.image),
      editorialData.hero.portraitImage,
    ];

    const preload = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
      });

    const pageReady =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => {
            window.addEventListener('load', resolve, { once: true });
          });

    const safetyCap = new Promise((resolve) => setTimeout(resolve, 1400));

    Promise.race([
      Promise.all([Promise.all(urls.map(preload)), pageReady]),
      safetyCap,
    ]).then(() => {
      if (!cancelled) setAssetsLoaded(true);
    });

    return () => {
      cancelled = true;
    };
  }, [scenes]);

  // Smooth sequential timeline (~850ms per scene = 3.4s total) + live 0% -> 100% counter
  useEffect(() => {
    const sceneDurationMs = 850;
    const totalDurationMs = scenes.length * sceneDurationMs;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = Math.max(0, now - startTime);
      const ratio = Math.max(0, Math.min(1, elapsed / totalDurationMs));

      // Hold at 98% until assetsLoadedRef is true, then hit 100%
      const isReady = assetsLoadedRef.current;
      const targetPct = isReady ? Math.round(ratio * 100) : Math.min(98, Math.round(ratio * 100));
      setProgress(targetPct);

      const nextScene = Math.max(
        0,
        Math.min(scenes.length - 1, Math.floor(elapsed / sceneDurationMs))
      );
      setSceneIdx(nextScene);

      if (ratio >= 1 && isReady) {
        setProgress(100);
        setTimeout(finishIntro, 240);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scenes.length]);

  const currentScene = scenes[sceneIdx] || scenes[0];

  return (
    <motion.div
      key="cinematic-intro"
      initial={{ opacity: 1 }}
      exit={{
        y: '-100%',
        transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
      }}
      onClick={finishIntro}
      className="fixed inset-0 z-50 bg-[#0D0D0D] text-[#F2EFE9] overflow-hidden cursor-pointer select-none flex flex-col justify-between"
      title="Click anywhere to enter portfolio"
    >
      {/* Hidden pre-rendered image layer for zero-flicker scene cuts */}
      <div className="hidden" aria-hidden="true">
        {scenes.map((s) => (
          <img key={s.id} src={s.image} alt="" />
        ))}
      </div>

      {/* Subtle Ambient Blurred Background from Active Scene */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`blur-${currentScene.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={currentScene.image}
            alt=""
            className="h-full w-full object-cover scale-125 blur-3xl saturate-150"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85" />
        </motion.div>
      </AnimatePresence>

      {/* Top Cinema Header Bar */}
      <div className="relative z-20 flex items-center justify-between px-5 sm:px-10 pt-5 sm:pt-7">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#E32619] animate-pulse" />
          <span className="font-script text-2xl sm:text-3xl font-bold text-[#E32619]">
            {editorialData.brand.scriptName} ♥
          </span>
        </div>

        <div className="flex items-center gap-3 font-typewriter text-[10px] sm:text-xs tracking-widest text-[#F2EFE9]/70">
          <span>{currentScene.label}</span>
          <span className="text-[#E32619]">/ 0{scenes.length}</span>
        </div>
      </div>

      {/* Center Cinematic Stage: Framed Photo + Synced Kinetic Typography */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-5 sm:px-10 my-auto flex flex-col items-center justify-center gap-6 sm:gap-8">
        {/* Main Cinematic Frame */}
        <div className="relative w-full max-w-3xl aspect-[16/9] sm:aspect-[16/8.5] rounded-sm overflow-hidden border border-white/15 bg-black shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, scale: 1.14, clipPath: 'inset(6% 0% 6% 0%)' }}
              animate={{ opacity: 1, scale: 1.02, clipPath: 'inset(0% 0% 0% 0%)' }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={currentScene.image}
                alt={currentScene.fullText}
                className="h-full w-full object-cover contrast-110 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />
            </motion.div>
          </AnimatePresence>

          {/* Top-left Corner Crimson Accent Pill inside frame */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 flex items-center gap-2 bg-[#E32619] px-2.5 py-1 font-typewriter text-[10px] uppercase tracking-wider text-white">
            <span>SCENE {currentScene.step}</span>
          </div>

          {/* Subtle bottom letterbox caption inside frame */}
          <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-5 sm:right-5 z-10 flex items-center justify-between font-typewriter text-[10px] uppercase tracking-widest text-white/75">
            <span>WHY I WORK THIS HARD</span>
            <span className="hidden sm:inline">[ CLICK TO SKIP ]</span>
          </div>
        </div>

        {/* Synced Masked Typography Headline */}
        <div className="w-full max-w-4xl text-center overflow-hidden min-h-[72px] sm:min-h-[96px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`title-${currentScene.id}`}
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -28, opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1"
            >
              <span className="font-display-impact text-3xl sm:text-5xl md:text-6xl text-[#F2EFE9] tracking-tight">
                {currentScene.prefix}
              </span>
              <span className="font-display-impact text-3xl sm:text-5xl md:text-6xl text-[#E32619] tracking-tight">
                {currentScene.highlight}
              </span>
              <span className="text-2xl sm:text-4xl md:text-5xl leading-none">
                {currentScene.emoji}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Progress Bar + 4-Step Ticks + Percentage Counter */}
      <div className="relative z-20 px-5 sm:px-10 pb-6 sm:pb-8">
        <div className="mx-auto max-w-5xl space-y-3">
          <div className="flex items-end justify-between">
            {/* 4-Scene Stepper */}
            <div className="flex items-center gap-2 sm:gap-3">
              {scenes.map((scene, idx) => {
                const isActive = idx === sceneIdx;
                const isDone = idx < sceneIdx;
                return (
                  <div
                    key={scene.id}
                    className={`font-typewriter text-[10px] sm:text-[11px] transition-colors ${
                      isActive
                        ? 'text-[#E32619] font-bold'
                        : isDone
                        ? 'text-[#F2EFE9]/75'
                        : 'text-[#F2EFE9]/30'
                    }`}
                  >
                    {scene.step}
                  </div>
                );
              })}
            </div>

            {/* Live 0% - 100% Counter */}
            <div className="flex items-baseline gap-1 tabular-nums">
              <span className="font-display-impact text-3xl sm:text-5xl text-[#F2EFE9] leading-none">
                {String(progress).padStart(2, '0')}
              </span>
              <span className="font-typewriter text-xs sm:text-sm text-[#E32619] font-bold">
                %
              </span>
            </div>
          </div>

          {/* Sleek Animated Crimson Progress Track */}
          <div className="h-[3px] w-full bg-white/15 overflow-hidden rounded-full">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-[#E32619] transition-[width] duration-75 ease-linear"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
