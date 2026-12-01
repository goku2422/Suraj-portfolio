import React, { useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';

/**
 * Full-site scroll-driven Spider-Man acrobatics overlay (00:01 - 00:07 choreography):
 * - Drops in & lands in crouch
 * - Shoots dual taut webs and slingshots upward
 * - Swings across the viewport on a pendulum web arc (left->right & right->left)
 * - Always pointer-events-none so text and buttons stay 100% interactive.
 */
export default function SpiderSwinger({ ready = true }) {
  const { scrollYProgress } = useScroll();
  const [pose, setPose] = useState('swing'); // 'swing' | 'shoot'
  const [flipX, setFlipX] = useState(1); // 1 = facing left-hand up, -1 = mirrored
  const [webMode, setWebMode] = useState('single'); // 'none' | 'single' | 'dual'

  // Anchor coordinates (in vw/vh percentages) for live SVG web strands
  const [anchor, setAnchor] = useState({ x1: 65, y1: 0, x2: 95, y2: 0 });
  const [spideyPos, setSpideyPos] = useState({ x: 86, y: 74 });

  // Continuous horizontal path across the site (vw)
  const xVw = useTransform(
    scrollYProgress,
    [0, 0.08, 0.16, 0.24, 0.28, 0.34, 0.52, 0.58, 0.76, 0.84, 0.94, 1],
    [88, 86, 86, 86, 12, 12, 88, 90, 12, 84, 84, 88]
  );

  // Continuous vertical pendulum arcs & slingshot leaps (vh)
  const yVh = useTransform(
    scrollYProgress,
    [0, 0.06, 0.12, 0.19, 0.24, 0.28, 0.34, 0.43, 0.52, 0.58, 0.67, 0.76, 0.84, 0.91, 1],
    [-18, 76, 76, 79, -15, -18, 22, 46, 18, 20, 48, 76, 78, 32, 74]
  );

  // Subtle tilt during pendulum swings
  const tiltDeg = useTransform(
    scrollYProgress,
    [0, 0.12, 0.24, 0.34, 0.43, 0.52, 0.58, 0.67, 0.76, 0.84, 0.94, 1],
    [12, 0, 0, 22, 0, -24, -22, 0, 18, 0, 0, -8]
  );

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const xv = xVw.get();
    const yv = yVh.get();
    setSpideyPos({ x: xv, y: yv });

    if (p < 0.09) {
      // Phase 1: Drop from ceiling
      setPose('swing');
      setFlipX(-1);
      setWebMode('single');
      setAnchor({ x1: 82, y1: 0, x2: 82, y2: 0 });
    } else if (p < 0.25) {
      // Phase 2: Dual web-shoot crouch & slingshot launch (00:03 - 00:05)
      setPose('shoot');
      setFlipX(1);
      setWebMode(p > 0.11 ? 'dual' : 'none');
      setAnchor({ x1: 42, y1: 0, x2: 100, y2: 8 });
    } else if (p < 0.54) {
      // Phase 3: Single-web pendulum swing Left -> Right (00:06 - 00:07)
      setPose('swing');
      setFlipX(-1);
      setWebMode('single');
      setAnchor({ x1: 52, y1: 0, x2: 52, y2: 0 });
    } else if (p < 0.77) {
      // Phase 4: Single-web pendulum swing Right -> Left
      setPose('swing');
      setFlipX(1);
      setWebMode('single');
      setAnchor({ x1: 50, y1: 0, x2: 50, y2: 0 });
    } else {
      // Phase 5: Dual web-shoot & slingshot finale
      setPose('shoot');
      setFlipX(1);
      setWebMode('dual');
      setAnchor({ x1: 46, y1: 0, x2: 100, y2: 6 });
    }
  });

  const left = useTransform(xVw, (v) => `${v}vw`);
  const top = useTransform(yVh, (v) => `${v}vh`);

  if (!ready) return null;

  // Hand attachment offsets relative to spidey center for live SVG webs
  const singleHandX = spideyPos.x + (flipX === 1 ? -2.2 : 2.2);
  const singleHandY = spideyPos.y - 5.5;
  const dualLeftX = spideyPos.x - 4.2;
  const dualRightX = spideyPos.x + 4.2;
  const dualHandY = spideyPos.y - 2.2;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35] overflow-hidden select-none"
    >
      {/* Live Taut SVG Web Lines visible on both light paper and dark/crimson sections */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {webMode === 'single' && spideyPos.y > -12 && (
          <g>
            <line
              x1={singleHandX}
              y1={singleHandY}
              x2={anchor.x1}
              y2={anchor.y1}
              stroke="#141414"
              strokeOpacity="0.28"
              strokeWidth="0.32"
            />
            <line
              x1={singleHandX}
              y1={singleHandY}
              x2={anchor.x1}
              y2={anchor.y1}
              stroke="#FFFFFF"
              strokeOpacity="0.92"
              strokeWidth="0.18"
            />
          </g>
        )}

        {webMode === 'dual' && spideyPos.y > -12 && (
          <g>
            {/* Left Web */}
            <line
              x1={dualLeftX}
              y1={dualHandY}
              x2={anchor.x1}
              y2={anchor.y1}
              stroke="#141414"
              strokeOpacity="0.28"
              strokeWidth="0.32"
            />
            <line
              x1={dualLeftX}
              y1={dualHandY}
              x2={anchor.x1}
              y2={anchor.y1}
              stroke="#FFFFFF"
              strokeOpacity="0.92"
              strokeWidth="0.18"
            />
            {/* Right Web */}
            <line
              x1={dualRightX}
              y1={dualHandY}
              x2={anchor.x2}
              y2={anchor.y2}
              stroke="#141414"
              strokeOpacity="0.28"
              strokeWidth="0.32"
            />
            <line
              x1={dualRightX}
              y1={dualHandY}
              x2={anchor.x2}
              y2={anchor.y2}
              stroke="#FFFFFF"
              strokeOpacity="0.92"
              strokeWidth="0.18"
            />
          </g>
        )}
      </svg>

      {/* Animated Spider-Man Sprite */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        style={{
          left,
          top,
          rotate: tiltDeg,
          x: '-50%',
          y: '-50%',
        }}
        className="absolute"
      >
        <img
          src={pose === 'shoot' ? '/spidey-shoot.png' : '/spidey-swing.png'}
          alt=""
          style={{ transform: `scaleX(${flipX})` }}
          className="w-16 sm:w-24 lg:w-32 h-auto object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.28)]"
        />
      </motion.div>
    </div>
  );
}
