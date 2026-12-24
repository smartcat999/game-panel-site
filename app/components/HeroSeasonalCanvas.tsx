"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  spin: number;
  angle: number;
}

type SeasonKind = "snow" | "sakura" | "firefly" | "leaf";

function detectSeason(): SeasonKind {
  const month = new Date().getMonth() + 1;
  if (month === 12 || month <= 2) return "snow";
  if (month >= 3 && month <= 5) return "sakura";
  if (month >= 6 && month <= 8) return "firefly";
  return "leaf";
}

export default function HeroSeasonalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const season = detectSeason();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = season === "firefly" ? 22 : 28;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: season === "snow" ? 1.8 + Math.random() * 2.4 : 2.6 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: season === "firefly" ? (Math.random() - 0.5) * 0.28 : 0.28 + Math.random() * 0.45,
      alpha: 0.35 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      angle: Math.random() * Math.PI * 2,
    }));

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    let t = 0;
    const tick = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        const dx = p.x - pointerX;
        const dy = p.y - pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 110) {
          const force = (1 - dist / 110) * 0.35;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force * 0.5;
        }

        p.vx *= 0.985;
        const drift = Math.sin(t * 0.9 + p.phase) * 0.16;
        p.x += p.vx + drift;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > height + 16) {
          p.y = -12;
          p.x = Math.random() * width;
          p.vy = season === "firefly" ? (Math.random() - 0.5) * 0.28 : 0.28 + Math.random() * 0.45;
        } else if (p.y < -20) {
          p.y = height + 10;
        }
        if (p.x > width + 16) p.x = -12;
        if (p.x < -16) p.x = width + 12;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        if (season === "snow") {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (season === "sakura") {
          ctx.fillStyle = `rgba(255, 196, 214, ${p.alpha})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.4, p.r * 0.75, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (season === "firefly") {
          const glow = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.phase));
          ctx.fillStyle = `rgba(253, 224, 71, ${p.alpha * glow})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(245, 158, 11, ${p.alpha * 0.8})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.5, p.r * 0.85, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
