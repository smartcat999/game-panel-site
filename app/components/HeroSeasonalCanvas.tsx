"use client";

import { useEffect, useRef } from "react";

type ResolvedEffect = "none" | "snow" | "sakura" | "summer" | "autumn";

interface Particle {
  x: number;
  y: number;
  depth: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  phase: number;
  tumble: number;
  vtumble: number;
  color: string;
  alpha: number;
  goldSparkle?: boolean;
}

interface CornerFirework {
  x: number;
  y: number;
  progress: number;
  color: string;
}

const AUTUMN_COLORS = ["#EA580C", "#D97706", "#DC2626", "#CA8A04", "#C2410C"];
const SAKURA_COLORS = ["#F472B6", "#FB7185", "#FDA4AF", "#F9A8D4"];

export function isNewYearWindow(now = new Date()): boolean {
  const month = now.getMonth() + 1;
  const day = now.getDate();
  return (month === 12 && day === 31) || (month === 1 && day <= 5);
}

function resolveSeasonalEffect(): ResolvedEffect {
  const month = new Date().getMonth() + 1;
  if (month === 12 || month === 1 || month === 2) return "snow";
  if (month === 3 || month === 4) return "sakura";
  if (month >= 6 && month <= 8) return "summer";
  if (month === 10 || month === 11) return "autumn";
  return "none";
}

function drawSnowflake(ctx: CanvasRenderingContext2D, p: Particle, isDark: boolean) {
  const r = p.size;
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.55);
  grad.addColorStop(0, isDark ? "rgba(224,242,254,0.55)" : "rgba(186,230,253,0.62)");
  grad.addColorStop(1, "rgba(56,189,248,0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.55, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = isDark ? "#E0F2FE" : "#38BDF8";
  ctx.lineWidth = Math.max(1, r * 0.17);
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    if (r > 4.4) {
      ctx.moveTo(0, -r * 0.56);
      ctx.lineTo(-r * 0.28, -r * 0.8);
      ctx.moveTo(0, -r * 0.56);
      ctx.lineTo(r * 0.28, -r * 0.8);
    }
    ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1, r * 0.22), 0, Math.PI * 2);
  ctx.fill();
}

function drawGoldSparkle(ctx: CanvasRenderingContext2D, p: Particle, isDark: boolean) {
  const r = p.size * 1.15;
  ctx.fillStyle = isDark ? "rgba(251, 191, 36, 0.82)" : "rgba(217, 119, 6, 0.58)";
  ctx.beginPath();
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.34, Math.sin(a + Math.PI / 4) * r * 0.34);
  }
  ctx.closePath();
  ctx.fill();
}

function drawCornerFireworks(
  ctx: CanvasRenderingContext2D,
  bursts: CornerFirework[],
  vw: number,
  vh: number,
  isDark: boolean,
) {
  for (const b of bursts) {
    b.progress += 0.0045;
    if (b.progress > 1) {
      b.progress = 0;
      b.x = Math.random() < 0.5 ? 0.12 + Math.random() * 0.16 : 0.72 + Math.random() * 0.16;
      b.y = 0.14 + Math.random() * 0.18;
      b.color = Math.random() < 0.55 ? "#F59E0B" : "#E11D48";
    }
    if (b.progress > 0.62) continue;
    const p = b.progress / 0.62;
    const alpha = (1 - p) * (isDark ? 0.48 : 0.32);
    const radius = 10 + p * 36;
    ctx.save();
    ctx.translate(b.x * vw, b.y * vh);
    ctx.strokeStyle = b.color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1.2;
    ctx.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * radius * 0.48, Math.sin(a) * radius * 0.48);
      ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawSakuraPetal(ctx: CanvasRenderingContext2D, p: Particle) {
  const s = p.size;
  const flip = 0.35 + Math.abs(Math.cos(p.tumble)) * 0.65;
  ctx.scale(1, flip);
  const grad = ctx.createLinearGradient(0, -s, 0, s);
  grad.addColorStop(0, "#FFF1F2");
  grad.addColorStop(0.45, p.color);
  grad.addColorStop(1, "#E11D48");
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(0, s * 0.85);
  ctx.bezierCurveTo(-s * 0.95, s * 0.35, -s * 0.85, -s * 0.75, -s * 0.22, -s * 0.9);
  ctx.lineTo(0, -s * 0.55);
  ctx.lineTo(s * 0.22, -s * 0.9);
  ctx.bezierCurveTo(s * 0.85, -s * 0.75, s * 0.95, s * 0.35, 0, s * 0.85);
  ctx.closePath();
  ctx.fill();
}

function drawMapleLeaf(ctx: CanvasRenderingContext2D, p: Particle) {
  const s = p.size * 1.12;
  const flip = 0.4 + Math.abs(Math.cos(p.tumble)) * 0.6;
  ctx.scale(1, flip);
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.lineTo(s * 0.22, -s * 0.42);
  ctx.lineTo(s * 0.85, -s * 0.52);
  ctx.lineTo(s * 0.46, -s * 0.05);
  ctx.lineTo(s * 0.78, s * 0.36);
  ctx.lineTo(s * 0.18, s * 0.28);
  ctx.lineTo(0, s * 0.85);
  ctx.lineTo(-s * 0.18, s * 0.28);
  ctx.lineTo(-s * 0.78, s * 0.36);
  ctx.lineTo(-s * 0.46, -s * 0.05);
  ctx.lineTo(-s * 0.85, -s * 0.52);
  ctx.lineTo(-s * 0.22, -s * 0.42);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.75);
  ctx.lineTo(0, -s * 0.72);
  ctx.stroke();
}

function drawFirefly(ctx: CanvasRenderingContext2D, p: Particle, isDark: boolean, t: number) {
  const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.0034 + p.phase));
  const r = p.size * (1.75 + pulse * 1.35);
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  if (isDark) {
    grad.addColorStop(0, `rgba(254, 249, 195, ${0.92 * pulse})`);
    grad.addColorStop(0.38, `rgba(163, 230, 53, ${0.52 * pulse})`);
    grad.addColorStop(1, "rgba(163, 230, 53, 0)");
  } else {
    grad.addColorStop(0, `rgba(245, 158, 11, ${0.82 * pulse})`);
    grad.addColorStop(0.42, `rgba(250, 204, 21, ${0.38 * pulse})`);
    grad.addColorStop(1, "rgba(250, 204, 21, 0)");
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
}

export default function HeroSeasonalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const activeEffect = resolveSeasonalEffect();
    if (activeEffect === "none") return;
    const newYearActive = activeEffect === "snow" && isNewYearWindow();
    const cornerBursts: CornerFirework[] = newYearActive
      ? [
          { x: 0.18, y: 0.2, progress: 0.15, color: "#F59E0B" },
          { x: 0.82, y: 0.18, progress: 0.65, color: "#E11D48" },
        ]
      : [];

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reduceQuery.matches;

    let rafId = 0;
    let vw = 0;
    let vh = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999, vx: 0, lastX: -9999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      vw = Math.max(1, rect.width);
      vh = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles = [];
      if (reduced) return;
      const count = Math.max(16, Math.min(24, Math.round(vw / 60)));
      for (let i = 0; i < count; i++) {
        const depth = 0.45 + Math.random() * 0.8;
        const baseSize = activeEffect === "snow" ? 5.2 : activeEffect === "summer" ? 4.3 : 6.8;
        particles.push({
          x: Math.random() * vw,
          y: Math.random() * vh,
          depth,
          size: baseSize * depth,
          vx: (Math.random() - 0.35) * 0.55 * depth,
          vy:
            activeEffect === "summer"
              ? (Math.random() - 0.5) * 0.4
              : (0.45 + Math.random() * 0.72) * depth,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.032,
          phase: Math.random() * Math.PI * 2,
          tumble: Math.random() * Math.PI * 2,
          vtumble: 0.018 + Math.random() * 0.026,
          color:
            activeEffect === "autumn"
              ? AUTUMN_COLORS[i % AUTUMN_COLORS.length]
              : SAKURA_COLORS[i % SAKURA_COLORS.length],
          alpha: (0.44 + Math.random() * 0.32) * Math.min(1, depth + 0.15),
          goldSparkle: newYearActive && i % 5 === 0,
        });
      }
    };

    const onPointerMove = (ev: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ev.clientX - rect.left;
      const ny = ev.clientY - rect.top;
      mouse.vx = mouse.lastX > -999 ? (nx - mouse.lastX) * 0.4 : 0;
      mouse.lastX = nx;
      mouse.x = nx;
      mouse.y = ny;
    };

    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.lastX = -9999;
    };

    const tick = (t: number) => {
      if (document.hidden || particles.length === 0) {
        ctx.clearRect(0, 0, vw, vh);
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, vw, vh);
      const isDark = document.documentElement.getAttribute("data-docs-theme") === "dark";
      mouse.vx *= 0.9;

      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          const force = (1 - dist / 110) * 0.85;
          p.x += (dx / dist) * force + mouse.vx * 0.06;
          p.y += (dy / dist) * force * 0.45;
        }

        if (activeEffect === "summer") {
          p.x += Math.cos(t * 0.001 + p.phase) * 0.42 + p.vx;
          p.y += Math.sin(t * 0.0013 + p.phase) * 0.34 + p.vy;
          if (p.y < -12) p.y = vh + 12;
          if (p.y > vh + 12) p.y = -12;
        } else {
          p.x += p.vx + Math.sin(t * 0.0013 + p.phase) * 0.48 * p.depth;
          p.y += p.vy;
          p.rot += p.vrot;
          p.tumble += p.vtumble;
          if (p.y > vh + 20) {
            p.y = -18;
            p.x = Math.random() * vw;
          }
        }
        if (p.x > vw + 20) p.x = -16;
        if (p.x < -20) p.x = vw + 16;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        if (activeEffect === "snow") {
          if (p.goldSparkle) drawGoldSparkle(ctx, p, isDark);
          else drawSnowflake(ctx, p, isDark);
        } else if (activeEffect === "sakura") drawSakuraPetal(ctx, p);
        else if (activeEffect === "autumn") drawMapleLeaf(ctx, p);
        else if (activeEffect === "summer") drawFirefly(ctx, p, isDark, t);
        ctx.restore();
      }

      if (newYearActive && vw >= 640) {
        drawCornerFireworks(ctx, cornerBursts, vw, vh, isDark);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || document.hidden || particles.length === 0) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const onReduceChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      seedParticles();
      startLoop();
    };

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };

    resize();
    seedParticles();
    startLoop();

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    reduceQuery.addEventListener("change", onReduceChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reduceQuery.removeEventListener("change", onReduceChange);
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
