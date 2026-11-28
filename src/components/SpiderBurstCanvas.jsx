import React, { useEffect, useRef } from 'react';

/**
 * 60fps canvas particle burst launching black & red spiders + crimson confetti
 * from the top-left "Suraj ♥" logo when clicked (matching 00:01 - 00:04).
 */
export default function SpiderBurstCanvas({ burstEvent }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const imagesRef = useRef({ red: null, black: null });
  const rafRef = useRef(null);

  // Preload crisp transparent spider PNGs
  useEffect(() => {
    const redImg = new Image();
    redImg.src = '/spider-red.png';
    redImg.onload = () => {
      imagesRef.current.red = redImg;
    };

    const blackImg = new Image();
    blackImg.src = '/spider-black.png';
    blackImg.onload = () => {
      imagesRef.current.black = blackImg;
    };
  }, []);

  // Setup DPR-aware resize + animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;
        p.life += 1;

        const fadeStart = p.maxLife * 0.68;
        const alpha =
          p.life > fadeStart
            ? Math.max(0, 1 - (p.life - fadeStart) / (p.maxLife - fadeStart))
            : 1;

        if (p.life >= p.maxLife || p.y > h + 80 || alpha <= 0) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind === 'spider') {
          const img = p.color === 'red' ? imagesRef.current.red : imagesRef.current.black;
          if (img) {
            const aspect = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 0.76;
            const drawH = p.size;
            const drawW = drawH * aspect;
            ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
          }
        } else {
          ctx.fillStyle = p.dotColor;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Spawn burst whenever burstEvent increments
  useEffect(() => {
    if (!burstEvent || !burstEvent.id) return;
    const { x, y } = burstEvent;

    // Wide fountain shower of Black & Red Spiders + Crimson Confetti Dots
    const spiderCount = 48;
    const dotCount = 65;

    for (let i = 0; i < spiderCount; i++) {
      const spreadAngle = -0.35 + Math.random() * 1.95; // arcs downward & rightward across screen
      const speed = 6 + Math.random() * 16;
      particlesRef.current.push({
        kind: 'spider',
        color: i % 2 === 0 ? 'red' : 'black',
        x: x + (Math.random() - 0.5) * 30,
        y: y + (Math.random() - 0.5) * 20,
        vx: Math.cos(spreadAngle) * speed + Math.random() * 5,
        vy: Math.sin(spreadAngle) * speed - (4 + Math.random() * 7),
        gravity: 0.24 + Math.random() * 0.14,
        drag: 0.985,
        size: 18 + Math.random() * 24,
        rotation: (Math.random() - 0.5) * 1.2,
        spin: (Math.random() - 0.5) * 0.14,
        life: 0,
        maxLife: 95 + Math.random() * 45,
      });
    }

    for (let i = 0; i < dotCount; i++) {
      const spreadAngle = -0.5 + Math.random() * 2.2;
      const speed = 5 + Math.random() * 18;
      particlesRef.current.push({
        kind: 'dot',
        dotColor: i % 4 === 0 ? '#141414' : '#E32619',
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 18,
        vx: Math.cos(spreadAngle) * speed + Math.random() * 6,
        vy: Math.sin(spreadAngle) * speed - (5 + Math.random() * 8),
        gravity: 0.26 + Math.random() * 0.15,
        drag: 0.982,
        size: 2.2 + Math.random() * 3.2,
        rotation: 0,
        spin: 0,
        life: 0,
        maxLife: 85 + Math.random() * 40,
      });
    }
  }, [burstEvent]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
