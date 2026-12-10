"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Brain, Heart, Utensils } from "lucide-react";
import type { CharacterCardConfig, HoloFinish } from "./cards";
import "./holo-card.css";

interface Holo25DCardProps {
  card: CharacterCardConfig;
  finish: HoloFinish;
  paused: boolean;
  fullscreen: boolean;
  quote: string;
  quoteKey: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
  onTapCard: () => void;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  alpha: number;
}

export function Holo25DCard({
  card,
  finish,
  paused,
  fullscreen,
  quote,
  quoteKey,
  pointerRef,
  onTapCard,
}: Holo25DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const fxRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef(0);

  const stateRef = useRef({
    card,
    paused,
    fullscreen,
    curX: 0.22,
    curY: -0.14,
    time: 0,
    reducedMotion: false,
    sparks: [] as Spark[],
  });
  stateRef.current.card = card;
  stateRef.current.paused = paused;
  stateRef.current.fullscreen = fullscreen;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    stateRef.current.reducedMotion = mq.matches;
    const onMq = (e: MediaQueryListEvent) => {
      stateRef.current.reducedMotion = e.matches;
    };
    mq.addEventListener("change", onMq);

    const st = stateRef.current;
    if (st.sparks.length === 0) {
      for (let i = 0; i < 36; i++) {
        st.sparks.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 0.05,
          vy: -0.03 - Math.random() * 0.06,
          r: 1.4 + Math.random() * 3.4,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.35 + Math.random() * 0.65,
        });
      }
    }

    const canvas = fxRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    let cw = 1;
    let ch = 1;
    const resize = () => {
      if (!canvas || !ctx) return;
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, r.width);
      ch = Math.max(1, r.height);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = canvas ? new ResizeObserver(resize) : null;
    if (canvas && ro) ro.observe(canvas);

    let rafId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const motion = st.paused || st.reducedMotion ? 0 : 1;
      st.time += dt * motion;
      if (burstRef.current > 0) burstRef.current = Math.max(0, burstRef.current - dt * 1.8);

      // Gentle ambient figure-8 auto-tilt when pointer is idle so the rainbow laser foil shimmers alive!
      const ptr = pointerRef.current;
      const idleX = Math.sin(st.time * 0.85) * 0.42;
      const idleY = Math.cos(st.time * 0.62) * 0.28;
      const targetX = ptr.active ? ptr.x : idleX;
      const targetY = ptr.active ? ptr.y : idleY;

      st.curX += (targetX - st.curX) * Math.min(1, dt * 7.5);
      st.curY += (targetY - st.curY) * Math.min(1, dt * 7.5);

      const el = cardRef.current;
      if (el) {
        const tiltMult = st.fullscreen ? 0 : 1;
        const maxRy = 18 * tiltMult;
        const maxRx = 15 * tiltMult;
        const rx = (-st.curY * maxRx * motion).toFixed(2);
        const ry = (st.curX * maxRy * motion).toFixed(2);
        const mx = (50 + st.curX * 48).toFixed(2);
        const my = (50 + st.curY * 48).toFixed(2);
        const bgX = (50 + st.curX * 44).toFixed(2);
        const bgY = (50 + st.curY * 44).toFixed(2);
        const hyp = Math.min(1, Math.hypot(st.curX, st.curY) + burstRef.current * 0.4).toFixed(3);

        el.style.setProperty("--rx", `${rx}deg`);
        el.style.setProperty("--ry", `${ry}deg`);
        el.style.setProperty("--px", (st.curX * motion).toFixed(3));
        el.style.setProperty("--py", (st.curY * motion).toFixed(3));
        el.style.setProperty("--mx", `${mx}%`);
        el.style.setProperty("--my", `${my}%`);
        el.style.setProperty("--bg-x", `${bgX}%`);
        el.style.setProperty("--bg-y", `${bgY}%`);
        el.style.setProperty("--hyp", hyp);
      }

      // Render foreground 2.5D floating particles (snow / fire embers / spectral wisps / crimson souls!)
      if (ctx) {
        ctx.clearRect(0, 0, cw, ch);
        const kind = st.card.particleKind;
        for (const sp of st.sparks) {
          if (motion > 0) {
            if (kind === "snow") {
              sp.y = (sp.y + Math.abs(sp.vy) * 0.65 * dt) % 1;
              sp.x = (sp.x + (sp.vx * 0.5 + Math.sin(st.time * 1.4 + sp.phase) * 0.02) * dt + 1) % 1;
            } else {
              sp.y = (sp.y + sp.vy * (1 + burstRef.current) * dt + 1) % 1;
              sp.x = (sp.x + (sp.vx + Math.sin(st.time * 2.1 + sp.phase) * 0.025) * dt + 1) % 1;
            }
          }
          const sx = (sp.x + st.curX * 0.07 * motion) * cw;
          const sy = (sp.y + st.curY * 0.06 * motion) * ch;
          const tw = 0.5 + 0.5 * Math.sin(st.time * 3.4 + sp.phase);
          const a = sp.alpha * tw;

          const grad = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, sp.r * 2.6);
          if (kind === "snow") {
            grad.addColorStop(0, `rgba(240, 249, 255, ${a})`);
            grad.addColorStop(0.5, `rgba(125, 211, 252, ${a * 0.55})`);
            grad.addColorStop(1, "rgba(125, 211, 252, 0)");
          } else if (kind === "embers") {
            grad.addColorStop(0, `rgba(255, 247, 204, ${a})`);
            grad.addColorStop(0.45, `rgba(251, 146, 60, ${a * 0.8})`);
            grad.addColorStop(1, "rgba(244, 63, 94, 0)");
          } else if (kind === "wisps") {
            grad.addColorStop(0, `rgba(243, 232, 255, ${a})`);
            grad.addColorStop(0.5, `rgba(192, 132, 252, ${a * 0.65})`);
            grad.addColorStop(1, "rgba(103, 232, 249, 0)");
          } else {
            grad.addColorStop(0, `rgba(255, 228, 230, ${a})`);
            grad.addColorStop(0.5, `rgba(244, 63, 94, ${a * 0.78})`);
            grad.addColorStop(1, "rgba(244, 63, 94, 0)");
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, sp.r * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, [pointerRef]);

  const handleClick = () => {
    burstRef.current = 1.0;
    onTapCard();
  };

  return (
    <div
      className={`gp-holo-scene relative flex shrink-0 items-center justify-center ${
        fullscreen
          ? "h-full w-full"
          : "aspect-[3/4] w-[min(84vw,356px)] sm:w-[388px] lg:w-[min(410px,51vh)]"
      }`}
    >
      <div
        ref={cardRef}
        data-finish={finish}
        onClick={handleClick}
        className={`gp-holo-card cursor-pointer ${fullscreen ? "h-full w-full" : "h-full w-full"}`}
      >
        {/* Metallic Prismatic Outer Border (card mode only) */}
        {!fullscreen && <div aria-hidden className="gp-holo-border" />}

        {/* LAYER 0 + LAYER 1: Clipped Base Card Plate + Deep Parallax Backdrop + Viral Holo Laser Foil */}
        <div
          className="gp-holo-plate"
          style={{
            borderRadius: fullscreen ? 0 : 24,
            background: card.cardBgGradient,
          }}
        >
          {/* Recessed Deep Backdrop Scene */}
          <div className="gp-holo-bg-depth">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.backdrop}
              alt=""
              aria-hidden
              className="h-full w-full object-cover opacity-35 mix-blend-luminosity"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 42%, ${card.accentSoft} 0%, rgba(8,12,22,0.55) 62%, rgba(5,8,15,0.92) 100%)`,
              }}
            />
          </div>

          {/* Subtle Collector Geometric Halo Ring Behind Character */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[42%] left-1/2 h-[72%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12 opacity-60"
            style={{
              boxShadow: `inset 0 0 60px ${card.accentSoft}, 0 0 40px ${card.accentSoft}`,
            }}
          />

          {/* VIRAL HOLOGRAPHIC LASER FOIL LAYERS (color-dodge + cross-beam + specular spotlight glare!) */}
          <div aria-hidden className="gp-foil-layer" style={{ borderRadius: fullscreen ? 0 : 24 }} />
          <div aria-hidden className="gp-foil-cross" style={{ borderRadius: fullscreen ? 0 : 24 }} />
          <div aria-hidden className="gp-glare-layer" style={{ borderRadius: fullscreen ? 0 : 24 }} />

          {/* Dark readability vignette at card bottom */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#060912]/95 via-[#060912]/55 to-transparent"
          />

          {/* Inner Metallic Foil Bevel */}
          {!fullscreen && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-2.5 rounded-[17px] border border-white/20"
            />
          )}
        </div>

        {/* LAYER 2A: Real Moving Drop Shadow Cast by the Pop-Out Official Character onto the Holo Plate! */}
        <div aria-hidden className="gp-pop-shadow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.portrait}
            alt=""
            className={`object-contain ${fullscreen ? "max-h-[72vh] max-w-[78vw]" : "h-[82%] w-[88%] -mt-6"}`}
          />
        </div>

        {/* LAYER 2B: TRUE 2.5D POP-OUT OFFICIAL KLEI CHARACTER BREAKING OUT OF THE CARD FRAME (Z = +54px)! */}
        <div className="gp-pop-character">
          <div
            data-breathing={!paused ? "true" : "false"}
            className={`gp-pop-character-inner ${fullscreen ? "!h-[72vh] !w-[78vw] max-w-[500px]" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.portrait}
              alt={`${card.name} · ${card.title}`}
              className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]"
            />
            {/* Masked Rainbow Laser Sheen Sweeping Across the Character Edges! */}
            <div
              aria-hidden
              className="gp-pop-holo-glint"
              style={{
                WebkitMaskImage: `url(${card.portrait})`,
                maskImage: `url(${card.portrait})`,
              }}
            />
          </div>
        </div>

        {/* LAYER 3: Foreground 2.5D Floating Sparks / Snow / Embers / Souls Canvas (Z = +70px) */}
        <canvas
          ref={fxRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ transform: "translateZ(70px)" }}
        />

        {/* LAYER 4: Floating Embossed Collector Card Metadata & Official Stats (Z = +78px, card mode only) */}
        {!fullscreen && (
          <div className="gp-pop-hud flex flex-col justify-between p-5">
            {/* Top Rarity & Serial Row */}
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider shadow-lg backdrop-blur-md"
                style={{
                  borderColor: `${card.accent}88`,
                  backgroundColor: "rgba(8, 12, 22, 0.76)",
                  color: card.accent,
                }}
              >
                {card.rarity}
              </span>
              <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[9.5px] font-bold tracking-wider text-white/80 backdrop-blur-md">
                {card.serial}
              </span>
            </div>

            {/* Bottom Floating Quote + Nameplate + Authentic DST 三围 Stats */}
            <div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={quoteKey}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mb-2.5 inline-block max-w-full rounded-xl border border-white/15 bg-[#080d18]/78 px-3 py-1.5 text-[11px] leading-relaxed text-[#f1f5f9] shadow-lg backdrop-blur-md"
                >
                  “{quote}”
                </motion.p>
              </AnimatePresence>

              <div className="flex items-end justify-between gap-2">
                <div>
                  <div className="text-[9.5px] font-bold tracking-[0.2em] text-white/60 uppercase">
                    {card.englishName}
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-2">
                    <h1 className="font-serif text-2xl font-black tracking-wide text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]">
                      {card.name}
                    </h1>
                    <span className="text-xs font-bold" style={{ color: card.accent }}>
                      {card.title}
                    </span>
                  </div>
                </div>

                {/* Classic DST 3-Stat Pill (HP / Hunger / Sanity) */}
                <div className="flex items-center gap-2 rounded-xl border border-white/14 bg-black/60 px-2.5 py-1 text-[10px] font-bold tabular-nums text-white/90 backdrop-blur-md">
                  <span className="inline-flex items-center gap-0.5 text-rose-300" title="生命">
                    <Heart className="h-2.5 w-2.5 fill-rose-400 text-rose-400" />
                    {card.stats.hp}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-amber-300" title="饥饿">
                    <Utensils className="h-2.5 w-2.5 text-amber-400" />
                    {card.stats.hunger}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-sky-300" title="理智">
                    <Brain className="h-2.5 w-2.5 text-sky-400" />
                    {card.stats.sanity}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
