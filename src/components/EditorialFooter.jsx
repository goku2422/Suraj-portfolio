import React, { useEffect, useRef } from 'react';
import { editorialData } from '../data/portfolioData';

/**
 * 00:25 - 00:28: Minimalist paper footer with indexed 01-08 links + interactive watermark.
 */
export default function EditorialFooter({ onSelectProjectById }) {
  const { brand, footer } = editorialData;
  const footerRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative pt-20 pb-4 px-5 sm:px-10 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Left Brand Signature & Social Links */}
        <div className="md:col-span-6 space-y-6">
          <div>
            <p className="font-script text-5xl font-bold text-[#E32619]">
              {brand.scriptName} <span className="text-lg align-top">♥</span>
            </p>
            <p className="mt-2.5 text-sm sm:text-base text-[#141414]/85 leading-relaxed">
              {footer.bio}
              <br />
              {footer.subBio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-typewriter text-xs sm:text-sm tracking-wider text-[#141414]/85">
            {footer.socials.map((s) => (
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
          </div>
        </div>

        {/* Right Back-To-Top + 2-Column Numbered Index */}
        <div className="md:col-span-6 flex flex-col md:items-end justify-between space-y-8">
          <button
            onClick={scrollToTop}
            className="font-typewriter text-xs sm:text-sm tracking-wider text-[#E32619] hover:text-[#141414] transition-colors w-fit"
          >
            [ BACK TO TOP ]
          </button>

          <div className="w-full max-w-md grid grid-cols-2 gap-8 font-typewriter text-xs sm:text-sm tracking-wider">
            <div className="space-y-2.5">
              {footer.col1.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  className="flex items-center justify-between border-b border-transparent hover:border-[#E32619]/40 pb-0.5 text-[#141414]/85 hover:text-[#E32619] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-[#E32619] font-bold">{item.num}</span>
                </a>
              ))}
            </div>

            <div className="space-y-2.5">
              {footer.col2.map((item) => (
                <button
                  key={item.num}
                  onClick={() => onSelectProjectById(item.projectId)}
                  className="w-full flex items-center justify-between border-b border-transparent hover:border-[#E32619]/40 pb-0.5 text-[#141414]/85 hover:text-[#E32619] transition-colors text-left"
                >
                  <span>{item.label}</span>
                  <span className="text-[#E32619] font-bold">{item.num}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="font-typewriter text-[10px] uppercase tracking-wider text-[#141414]/45">
            © {brand.year} {brand.fullName}. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>

      {/* Giant Tone-on-Tone Cursor-Reactive Bottom Watermark */}
      <MagneticWatermark text={brand.watermarkBottom} footerRef={footerRef} />
    </footer>
  );
}

function MagneticWatermark({ text, footerRef }) {
  const rowRef = useRef(null);
  const slotRefs = useRef([]);
  const charRefs = useRef([]);

  useEffect(() => {
    const chars = text.split('');
    const state = chars.map(() => ({ x: 0, y: 0, r: 0, s: 1, tint: 0 }));
    let rowX = 0;
    const pointer = { active: false, x: 0, y: 0 };
    let rafId;

    const updatePointer = (clientX, clientY) => {
      const footerEl = footerRef.current;
      if (!footerEl) return;
      const fRect = footerEl.getBoundingClientRect();
      // Active whenever pointer is inside or near the footer band
      const inZone =
        clientY >= fRect.top - 80 &&
        clientY <= fRect.bottom + 80 &&
        clientX >= 0 &&
        clientX <= window.innerWidth;

      if (inZone) {
        pointer.active = true;
        pointer.x = clientX;
        pointer.y = clientY;
      } else {
        pointer.active = false;
      }
    };

    const onMouseMove = (e) => updatePointer(e.clientX, e.clientY);
    const onMouseLeave = () => {
      pointer.active = false;
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (t) updatePointer(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      pointer.active = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    const tick = () => {
      const vw = window.innerWidth || 1200;
      const targetRowX = pointer.active ? -((pointer.x / vw) - 0.5) * 90 : 0;
      rowX += (targetRowX - rowX) * 0.14;

      if (rowRef.current) {
        rowRef.current.style.transform = `translate3d(${rowX.toFixed(2)}px, 0, 0)`;
      }

      const radius = Math.max(220, vw * 0.22);

      for (let i = 0; i < chars.length; i++) {
        if (chars[i] === ' ') continue;
        const slotEl = slotRefs.current[i];
        const charEl = charRefs.current[i];
        if (!slotEl || !charEl) continue;

        let tx = 0;
        let ty = 0;
        let tr = 0;
        let ts = 1;
        let ttint = 0;

        if (pointer.active) {
          const rect = slotEl.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < radius && dist > 0.001) {
            const strength = Math.pow(1 - dist / radius, 1.25);
            tx = (dx / dist) * strength * 42;
            ty = (dy / dist) * strength * 28 - strength * 34;
            tr = Math.max(-18, Math.min(18, (dx / radius) * strength * 40));
            ts = 1 + strength * 0.14;
            ttint = strength;
          }
        }

        const curr = state[i];
        curr.x += (tx - curr.x) * 0.22;
        curr.y += (ty - curr.y) * 0.22;
        curr.r += (tr - curr.r) * 0.22;
        curr.s += (ts - curr.s) * 0.22;
        curr.tint += (ttint - curr.tint) * 0.18;

        charEl.style.transform = `translate3d(${curr.x.toFixed(2)}px, ${curr.y.toFixed(
          2
        )}px, 0) rotate(${curr.r.toFixed(2)}deg) scale(${curr.s.toFixed(3)})`;

        // Base #E5E0D6 (229, 224, 214) blending smoothly toward crimson #E32619 (227, 38, 25) on proximity
        const mix = curr.tint * 0.35;
        const rCol = Math.round(229 + (227 - 229) * mix);
        const gCol = Math.round(224 + (38 - 224) * mix);
        const bCol = Math.round(214 + (25 - 214) * mix);
        charEl.style.color = `rgb(${rCol}, ${gCol}, ${bCol})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [text, footerRef]);

  return (
    <div className="mt-8 sm:mt-12 pt-10 pb-3 w-full flex justify-center select-none overflow-x-clip cursor-default">
      <p
        ref={rowRef}
        aria-label={text}
        className="font-display-impact text-[#E5E0D6] text-[12.6vw] sm:text-[13.2vw] leading-[0.82] tracking-[-0.02em] whitespace-nowrap flex items-baseline will-change-transform"
      >
        {text.split('').map((char, idx) => {
          if (char === ' ') {
            return (
              <span key={idx} className="inline-block w-[0.26em]">
                {' '}
              </span>
            );
          }

          return (
            <span
              key={idx}
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
              className="inline-block"
            >
              <span
                ref={(el) => {
                  charRefs.current[idx] = el;
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            </span>
          );
        })}
      </p>
    </div>
  );
}
