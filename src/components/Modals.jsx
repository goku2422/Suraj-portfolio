import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Check, MessageCircle, Mail, ArrowLeft, ArrowRight } from 'lucide-react';
import { editorialData } from '../data/portfolioData';

export function ReelModal({ reel, onClose, onPrev, onNext }) {
  if (!reel) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex flex-col items-center gap-3 w-full max-w-[380px]"
        >
          {/* Top Bar */}
          <div className="w-full flex items-center justify-between text-[#F2EFE9] px-1">
            <div className="min-w-0 pr-3">
              <p className="font-display-impact text-2xl sm:text-3xl tracking-tight text-[#F2EFE9] truncate">
                {reel.title?.replace('\n', ' ')}
              </p>
              <p className="font-typewriter text-[10px] sm:text-xs text-[#F2EFE9]/70 truncate">
                {reel.subtitle || reel.caption}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close reel"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E32619] text-white hover:bg-[#F2EFE9] hover:text-[#141414] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 9:16 Video Player */}
          <div className="relative w-full aspect-[9/16] max-h-[78vh] rounded-[24px] overflow-hidden bg-black border-2 border-white/20 shadow-2xl">
            <video
              key={reel.videoUrl}
              src={reel.videoUrl}
              poster={reel.poster || reel.image}
              autoPlay
              loop
              controls
              playsInline
              className="h-full w-full object-cover"
            />
          </div>

          {/* Optional Prev / Next Reel switcher */}
          {(onPrev || onNext) && (
            <div className="flex items-center gap-4 pt-1">
              <button
                onClick={onPrev}
                aria-label="Previous reel"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-[#F2EFE9] hover:bg-[#E32619] hover:border-[#E32619] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="font-typewriter text-[11px] uppercase tracking-widest text-[#F2EFE9]/75">
                Watch Reels
              </span>
              <button
                onClick={onNext}
                aria-label="Next reel"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-[#F2EFE9] hover:bg-[#E32619] hover:border-[#E32619] transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function CaseStudyModal({ project, onClose, onPutToWork }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F2EFE9] text-[#141414] border-2 border-[#141414] shadow-2xl my-auto"
        >
          <button
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center bg-[#F2EFE9] text-[#141414] border border-[#141414] hover:bg-[#E32619] hover:text-white hover:border-[#E32619] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Crimson Header */}
          <div className="crimson-card-bg text-[#F2EFE9] p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-end justify-between">
            <div>
              <span className="font-typewriter text-[11px] uppercase tracking-widest text-white/75 block mb-2">
                [ {project.category} ]
              </span>
              <h3 className="font-display-impact text-4xl sm:text-5xl text-white">
                {project.title}
              </h3>
            </div>
            <img
              src={project.image}
              alt={project.title}
              className="h-24 w-24 object-cover grayscale contrast-125 border border-white/30 shrink-0"
            />
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-[#141414]/15 bg-white">
            {project.metrics.map((metric) => (
              <div
                key={metric}
                className="p-3.5 sm:p-4 text-center border-b sm:border-b-0 sm:border-r last:border-b-0 last:border-r-0 border-[#141414]/15 font-typewriter text-xs sm:text-sm font-bold text-[#E32619]"
              >
                {metric}
              </div>
            ))}
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h4 className="font-typewriter text-[11px] uppercase tracking-widest text-[#E32619] font-bold mb-2">
                WHAT HAPPENED
              </h4>
              <p className="text-sm text-[#141414]/85 leading-relaxed">
                {project.summary}
              </p>
            </div>

            {project.proofImage && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <h4 className="font-typewriter text-[11px] uppercase tracking-widest text-[#141414]/65 font-bold">
                    LIVE INSTAGRAM REELS &amp; FEED PROOF
                  </h4>
                  {project.instagramUrl && (
                    <a
                      href={project.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-typewriter text-[11px] font-bold text-[#E32619] hover:underline"
                    >
                      OPEN INSTAGRAM <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <div className="overflow-hidden border border-[#141414]/20 bg-[#111]">
                  <img
                    src={project.proofImage}
                    alt={`${project.title} work showcase`}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            )}

            <div>
              <h4 className="font-typewriter text-[11px] uppercase tracking-widest text-[#141414]/60 font-bold mb-3">
                DELIVERABLES
              </h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {project.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 border border-[#141414]/15 bg-white px-3 py-2 font-typewriter text-xs text-[#141414]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#E32619] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#141414]/15 flex items-center justify-between gap-4">
              <span className="font-script text-2xl text-[#E32619]">
                want results like this?
              </span>
              <button
                onClick={() => {
                  onClose();
                  onPutToWork();
                }}
                className="inline-flex items-center gap-1.5 bg-[#E32619] px-5 py-2.5 font-typewriter text-xs text-white hover:bg-[#141414] transition-colors"
              >
                PUT ME TO WORK <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function ContactModal({ isOpen, onClose }) {
  const [form, setForm] = useState({ name: '', handle: '', goal: '' });
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const waUrl = `https://wa.me/${editorialData.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hey ${editorialData.brand.scriptName}! I'm ${form.name || 'a brand'} (${
      form.handle || 'IG'
    }). Looking for help with: ${form.goal || 'Social Media Management'}`
  )}`;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-[#F2EFE9] text-[#141414] border-2 border-[#141414] p-7 sm:p-8 shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close contact"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center border border-[#141414] hover:bg-[#E32619] hover:text-white hover:border-[#E32619] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {!sent ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4"
          >
            <span className="font-typewriter text-[11px] text-[#E32619] uppercase tracking-widest block">
              [ PUT ME TO WORK ]
            </span>
            <h3 className="font-display-impact text-4xl text-[#141414]">
              LET&apos;S FIX YOUR FEED.
            </h3>

            <input
              required
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full border border-[#141414]/30 bg-white px-3.5 py-2.5 text-sm focus:border-[#E32619] focus:outline-none"
            />
            <input
              required
              type="text"
              placeholder="Brand / @handle"
              value={form.handle}
              onChange={(e) => setForm((f) => ({ ...f, handle: e.target.value }))}
              className="w-full border border-[#141414]/30 bg-white px-3.5 py-2.5 text-sm focus:border-[#E32619] focus:outline-none"
            />
            <textarea
              required
              rows={3}
              placeholder="What do you need? (Reels, full management, launch sprint...)"
              value={form.goal}
              onChange={(e) => setForm((f) => ({ ...f, goal: e.target.value }))}
              className="w-full border border-[#141414]/30 bg-white px-3.5 py-2.5 text-sm focus:border-[#E32619] focus:outline-none resize-none"
            />

            <button
              type="submit"
              className="w-full bg-[#E32619] py-3 font-typewriter text-xs uppercase tracking-wider text-white hover:bg-[#141414] transition-colors"
            >
              SEND BRIEF →
            </button>

            <div className="pt-2 flex items-center justify-between font-typewriter text-[11px] text-[#141414]/70">
              <a href={waUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#E32619]">
                <MessageCircle className="h-3.5 w-3.5" /> WHATSAPP
              </a>
              <a href={`mailto:${editorialData.brand.email}`} className="inline-flex items-center gap-1 hover:text-[#E32619]">
                <Mail className="h-3.5 w-3.5" /> {editorialData.brand.email}
              </a>
            </div>
          </form>
        ) : (
          <div className="py-4 text-center space-y-4">
            <p className="font-script text-4xl text-[#E32619]">got it, {form.name}!</p>
            <p className="text-xs text-[#141414]/75 leading-relaxed">
              Your brief for <strong>{form.handle}</strong> is ready. Drop it directly on WhatsApp for the fastest reply.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#E32619] px-6 py-3 font-typewriter text-xs text-white hover:bg-[#141414] transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> OPEN WHATSAPP
            </a>
          </div>
        )}
      </motion.div>
    </div>
  );
}
