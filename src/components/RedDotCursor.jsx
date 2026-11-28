import React, { useEffect, useRef, useState } from 'react';

const TRAIL_DOTS = [
  { size: 11, lerp: 1.0, opacity: 1.0 },
  { size: 9, lerp: 0.48, opacity: 0.85 },
  { size: 7, lerp: 0.34, opacity: 0.65 },
  { size: 5, lerp: 0.24, opacity: 0.48 },
  { size: 3.5, lerp: 0.16, opacity: 0.32 },
];

/**
 * Accurate crimson cursor ball + 4-dot comet trail matching 00:00 of the reference video.
 * Lead dot locks directly to the exact pointer coordinates with zero lag.
 */
export default function RedDotCursor() {
  const [visible, setVisible] = useState(false);
  const dotRefs = useRef([]);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const target = { x: -100, y: -100 };
    const points = TRAIL_DOTS.map(() => ({ x: -100, y: -100 }));
    let hasMoved = false;
    let rafId;

    const handleMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        points.forEach((p) => {
          p.x = target.x;
          p.y = target.y;
        });
        setVisible(true);
      }
    };

    const handleLeave = () => {
      hasMoved = false;
      setVisible(false);
    };

    const animate = () => {
      if (hasMoved) {
        for (let i = 0; i < TRAIL_DOTS.length; i++) {
          const prev = i === 0 ? target : points[i - 1];
          const curr = points[i];
          const k = TRAIL_DOTS[i].lerp;
          curr.x += (prev.x - curr.x) * k;
          curr.y += (prev.y - curr.y) * k;

          const el = dotRefs.current[i];
          if (el) {
            const half = TRAIL_DOTS[i].size / 2;
            el.style.transform = `translate3d(${curr.x - half}px, ${curr.y - half}px, 0)`;
          }
        }
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      {TRAIL_DOTS.map((dot, idx) => (
        <span
          key={idx}
          ref={(el) => {
            dotRefs.current[idx] = el;
          }}
          style={{
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            opacity: dot.opacity,
          }}
          className="fixed top-0 left-0 rounded-full bg-[#E32619] will-change-transform"
        />
      ))}
    </div>
  );
}
