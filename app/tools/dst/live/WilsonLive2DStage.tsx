"use client";

import { useEffect, useRef } from "react";

export type WilsonMode = "live" | "static" | "explode";
export type WilsonMood = "idle" | "happy" | "poked" | "insane";

export interface WilsonLiveParams {
  angleX: number;
  angleY: number;
  eyeX: number;
  eyeY: number;
  hairSpring: number;
  sanity: number;
}

interface WilsonLive2DStageProps {
  mode: WilsonMode;
  sanity: number;
  mood: WilsonMood;
  paused: boolean;
  patSeq: number;
  pokeSeq: number;
  healSeq: number;
  speechText: string | null;
  onPatHead: () => void;
  onPokeFace: () => void;
  onClickFire: () => void;
  onParamsSample?: (params: WilsonLiveParams) => void;
}

const ASSET_BASE = "/images/tools/dst/live/wilson";
const CAST_BASE = "/images/tools/dst/cast";

const LAYER_KEYS = [
  "static",
  "legs",
  "arm_left",
  "arm_right",
  "torso",
  "ear_left",
  "ear_right",
  "head_base",
  "eye_sockets",
  "pupil_left",
  "pupil_right",
  "brow_left",
  "brow_right",
  "mouth_neutral",
  "hair_left",
  "hair_center",
  "hair_right",
] as const;

type LayerKey = (typeof LAYER_KEYS)[number];

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

interface SnowFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  phase: number;
}

interface FloatingIcon {
  x: number;
  y: number;
  vy: number;
  kind: "heart" | "bulb" | "sweat" | "spark";
  life: number;
  maxLife: number;
  rot: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function drawShadowHand(
  ctx: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  targetX: number,
  targetY: number,
  progress: number,
  time: number,
  seed: number
) {
  if (progress <= 0.01) return;
  const dx = targetX - originX;
  const dy = targetY - originY;
  const curX = originX + dx * progress;
  const curY = originY + dy * progress;
  const angle = Math.atan2(dy, dx);
  const dist = Math.hypot(curX - originX, curY - originY);

  ctx.save();
  ctx.translate(originX, originY);
  ctx.rotate(angle);

  // Smoky undulating shadow arm (high-contrast nightmare rim for crisp mobile video visibility!)
  ctx.save();
  ctx.shadowColor = `rgba(168, 85, 247, ${0.65 * progress})`;
  ctx.shadowBlur = 16;
  ctx.beginPath();
  const steps = 18;
  const halfW = 19;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const x = f * dist;
    const wave = Math.sin(f * 6.5 - time * 3.8 + seed) * (12 * f);
    const taper = halfW * (1.28 - f * 0.52);
    if (i === 0) ctx.moveTo(x, wave - taper);
    else ctx.lineTo(x, wave - taper);
  }
  for (let i = steps; i >= 0; i--) {
    const f = i / steps;
    const x = f * dist;
    const wave = Math.sin(f * 6.5 - time * 3.8 + seed) * (12 * f);
    const taper = halfW * (1.28 - f * 0.52);
    ctx.lineTo(x, wave + taper);
  }
  ctx.closePath();
  ctx.fillStyle = `rgba(10, 6, 18, ${0.92 * progress})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(216, 180, 254, ${0.62 * progress})`;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Creepy outstretched 4-clawed hand at tip
  const tipWave = Math.sin(6.5 - time * 3.8 + seed) * 12;
  ctx.translate(dist, tipWave);
  ctx.fillStyle = `rgba(8, 5, 16, ${0.96 * progress})`;
  ctx.strokeStyle = `rgba(216, 180, 254, ${0.68 * progress})`;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(8, 0, 18, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const fingers = [
    { a: -0.64, len: 38, curl: 0.25 },
    { a: -0.2, len: 48, curl: 0.12 },
    { a: 0.18, len: 46, curl: -0.1 },
    { a: 0.6, len: 34, curl: -0.28 },
  ];
  for (const fg of fingers) {
    const twitch = Math.sin(time * 5.2 + seed + fg.a * 5) * 0.14;
    ctx.save();
    ctx.rotate(fg.a + twitch);
    ctx.beginPath();
    ctx.moveTo(8, -4);
    ctx.quadraticCurveTo(fg.len * 0.65, fg.curl * 20 - 4, fg.len, fg.curl * 24);
    ctx.quadraticCurveTo(fg.len * 0.65, fg.curl * 20 + 5, 8, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
}

export function WilsonLive2DStage({
  mode,
  sanity,
  mood,
  paused,
  patSeq,
  pokeSeq,
  healSeq,
  speechText,
  onPatHead,
  onPokeFace,
  onClickFire,
  onParamsSample,
}: WilsonLive2DStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef({
    mode,
    sanity,
    mood,
    paused,
    speechText,
    onPatHead,
    onPokeFace,
    onClickFire,
    onParamsSample,
  });
  propsRef.current = {
    mode,
    sanity,
    mood,
    paused,
    speechText,
    onPatHead,
    onPokeFace,
    onClickFire,
    onParamsSample,
  };

  // Animation state stored in ref for zero-re-render 60fps loop
  const animRef = useRef({
    targetX: 0,
    targetY: 0,
    angleX: 0,
    angleY: 0,
    velAngleX: 0,
    velAngleY: 0,
    eyeX: 0,
    eyeY: 0,
    hairX: 0,
    hairY: 0,
    velHairX: 0,
    velHairY: 0,
    squash: 1,
    velSquash: 0,
    recoilX: 0,
    velRecoilX: 0,
    explode: 0,
    insanityBlend: 0,
    blinkValue: 0, // 0 open, 1 closed
    nextBlinkAt: 2.6,
    blinkPhase: 0,
    happyTimer: 0,
    pokeTimer: 0,
    fireFlare: 0,
    saccadeX: 0,
    saccadeY: 0,
    nextSaccadeAt: 1.5,
    time: 0,
    lastSampleAt: 0,
    reducedMotion: false,
    // Hitbox rects in CSS pixels for accurate clicks
    headRect: { x: 0, y: 0, w: 0, h: 0 },
    faceRect: { x: 0, y: 0, w: 0, h: 0 },
    fireRect: { x: 0, y: 0, w: 0, h: 0 },
    particles: [] as FloatingIcon[],
    embers: [] as Ember[],
    snow: [] as SnowFlake[],
  });

  // React to pat/poke/heal impulses from buttons OR canvas clicks
  useEffect(() => {
    if (patSeq === 0) return;
    const a = animRef.current;
    a.happyTimer = 2.6;
    a.velSquash -= 3.6;
    a.velHairY -= 120;
    a.velHairX += (Math.random() - 0.5) * 90;
    for (let i = 0; i < 6; i++) {
      a.particles.push({
        x: (Math.random() - 0.5) * 120,
        y: -115 + (Math.random() - 0.5) * 30,
        vy: -42 - Math.random() * 34,
        kind: i === 0 ? "bulb" : "heart",
        life: 0,
        maxLife: 1.3 + Math.random() * 0.5,
        rot: (Math.random() - 0.5) * 0.4,
      });
    }
  }, [patSeq]);

  useEffect(() => {
    if (pokeSeq === 0) return;
    const a = animRef.current;
    a.pokeTimer = 1.15;
    a.happyTimer = 0;
    const dir = Math.random() > 0.5 ? 1 : -1;
    a.velRecoilX += dir * 240;
    a.velSquash += 4.2;
    a.velHairX -= dir * 220;
    a.velHairY -= 130;
    for (let i = 0; i < 5; i++) {
      a.particles.push({
        x: (Math.random() - 0.5) * 90,
        y: -70 + (Math.random() - 0.5) * 40,
        vy: -30 - Math.random() * 45,
        kind: i < 3 ? "sweat" : "spark",
        life: 0,
        maxLife: 0.9 + Math.random() * 0.4,
        rot: (Math.random() - 0.5) * 0.7,
      });
    }
  }, [pokeSeq]);

  useEffect(() => {
    if (healSeq === 0) return;
    const a = animRef.current;
    a.fireFlare = 1.0;
    a.happyTimer = 2.0;
    a.velSquash -= 2.4;
    for (let i = 0; i < 8; i++) {
      a.particles.push({
        x: (Math.random() - 0.5) * 140,
        y: 60 + (Math.random() - 0.5) * 40,
        vy: -55 - Math.random() * 45,
        kind: "spark",
        life: 0,
        maxLife: 1.1 + Math.random() * 0.5,
        rot: 0,
      });
    }
  }, [healSeq]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    animRef.current.reducedMotion = mq.matches;
    const onMq = (e: MediaQueryListEvent) => {
      animRef.current.reducedMotion = e.matches;
    };
    mq.addEventListener("change", onMq);

    // Load all 17 Wilson layers + campfire + shadow creature
    const images: Partial<Record<LayerKey | "firepit" | "shadow", HTMLImageElement>> = {};
    const loadImg = (key: LayerKey | "firepit" | "shadow", src: string) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        images[key] = img;
      };
    };
    for (const key of LAYER_KEYS) {
      loadImg(key, `${ASSET_BASE}/${key}.png`);
    }
    loadImg("firepit", `${CAST_BASE}/firepit-bowl-classic.png`);
    loadImg("shadow", `${CAST_BASE}/shadow-creature.png`);

    // Seed ambient snow
    const a = animRef.current;
    if (a.snow.length === 0) {
      for (let i = 0; i < 36; i++) {
        a.snow.push({
          x: Math.random(),
          y: Math.random(),
          r: 1.2 + Math.random() * 2.2,
          vy: 0.03 + Math.random() * 0.05,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    let width = 0;
    let height = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
      a.targetX = clamp(nx, -1, 1);
      a.targetY = clamp(ny, -1, 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };
    const onPointerLeave = () => {
      a.targetX = 0;
      a.targetY = 0;
    };
    const onPointerDown = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const { headRect, faceRect, fireRect } = a;

      const hit = (r: { x: number; y: number; w: number; h: number }) =>
        px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;

      if (hit(fireRect)) {
        propsRef.current.onClickFire();
      } else if (hit(headRect)) {
        propsRef.current.onPatHead();
      } else if (hit(faceRect)) {
        propsRef.current.onPokeFace();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown);

    let rafId = 0;
    let lastTs = performance.now();

    const drawLayer = (
      key: LayerKey,
      dx: number,
      dy: number,
      rot: number,
      pivotX: number,
      pivotY: number,
      sx = 1,
      sy = 1,
      label?: string,
      explodeAmt = 0
    ) => {
      const img = images[key];
      if (!img) return;
      ctx.save();
      ctx.translate(pivotX + dx, pivotY + dy);
      if (rot !== 0) ctx.rotate(rot);
      if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
      ctx.drawImage(img, -pivotX, -pivotY);

      if (explodeAmt > 0.15 && label) {
        // Technical Live2D rig overlay: pivot dot + crisp layer tag
        ctx.save();
        ctx.globalAlpha = clamp((explodeAmt - 0.15) / 0.85, 0, 1);
        ctx.fillStyle = "#f0ad42";
        ctx.beginPath();
        ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(125, 211, 252, 0.72)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const rawDt = (now - lastTs) / 1000;
      lastTs = now;
      const dt = Math.min(rawDt, 0.05);
      const { mode: curMode, sanity: curSanity, paused: isPaused, speechText: curSpeech } = propsRef.current;

      const motionScale = isPaused || a.reducedMotion ? 0 : 1;
      const dtM = dt * motionScale;
      a.time += dtM;

      // Smoothly transition Explode view & Insanity blend
      const targetExplode = curMode === "explode" ? 1 : 0;
      a.explode = lerp(a.explode, targetExplode, Math.min(1, dt * 6.5));
      const targetInsane = curSanity <= 35 ? clamp((38 - curSanity) / 38, 0, 1) : 0;
      a.insanityBlend = lerp(a.insanityBlend, targetInsane, Math.min(1, dt * 3.2));

      if (a.happyTimer > 0) a.happyTimer = Math.max(0, a.happyTimer - dt);
      if (a.pokeTimer > 0) a.pokeTimer = Math.max(0, a.pokeTimer - dt);
      if (a.fireFlare > 0) a.fireFlare = Math.max(0, a.fireFlare - dt * 1.4);

      if (curMode !== "static" && motionScale > 0) {
        // Spring-damped head angle following pointer
        const stiff = 62;
        const damp = 11.5;
        const fx = (a.targetX - a.angleX) * stiff - a.velAngleX * damp;
        const fy = (a.targetY - a.angleY) * stiff - a.velAngleY * damp;
        a.velAngleX += fx * dtM;
        a.velAngleY += fy * dtM;
        a.angleX += a.velAngleX * dtM;
        a.angleY += a.velAngleY * dtM;

        // Micro-saccades for lifelike eye focus
        if (a.time >= a.nextSaccadeAt) {
          a.nextSaccadeAt = a.time + 1.4 + Math.random() * 2.2;
          a.saccadeX = (Math.random() - 0.5) * 0.14;
          a.saccadeY = (Math.random() - 0.5) * 0.1;
        }
        a.eyeX = lerp(a.eyeX, clamp(a.targetX + a.saccadeX, -1, 1), Math.min(1, dtM * 14));
        a.eyeY = lerp(a.eyeY, clamp(a.targetY + a.saccadeY, -1, 1), Math.min(1, dtM * 14));

        // Second-order hair inertia spring driven by head velocity + impulses
        const hTargetX = -a.velAngleX * 14 - a.angleX * 4;
        const hTargetY = -a.velAngleY * 10 - a.angleY * 3;
        a.velHairX += ((hTargetX - a.hairX) * 85 - a.velHairX * 7.2) * dtM;
        a.velHairY += ((hTargetY - a.hairY) * 85 - a.velHairY * 7.2) * dtM;
        a.hairX = clamp(a.hairX + a.velHairX * dtM, -24, 24);
        a.hairY = clamp(a.hairY + a.velHairY * dtM, -18, 18);

        // Squash & stretch spring
        a.velSquash += ((1 - a.squash) * 140 - a.velSquash * 11) * dtM;
        a.squash = clamp(a.squash + a.velSquash * dtM, 0.86, 1.15);

        // Poke horizontal recoil spring
        a.velRecoilX += ((0 - a.recoilX) * 160 - a.velRecoilX * 12) * dtM;
        a.recoilX = clamp(a.recoilX + a.velRecoilX * dtM, -28, 28);

        // Natural blinking every 2.8 - 5.2s
        if (a.time >= a.nextBlinkAt) {
          a.blinkPhase = 0.001;
          a.nextBlinkAt = a.time + 2.8 + Math.random() * 2.4;
        }
        if (a.blinkPhase > 0) {
          a.blinkPhase += dtM * 7.8;
          if (a.blinkPhase >= Math.PI) {
            a.blinkPhase = 0;
            a.blinkValue = 0;
          } else {
            a.blinkValue = Math.sin(a.blinkPhase);
          }
        }
      }

      // Report live parameter telemetry ~15Hz when exploded
      if (propsRef.current.onParamsSample && now - a.lastSampleAt > 66) {
        a.lastSampleAt = now;
        propsRef.current.onParamsSample({
          angleX: Math.round(a.angleX * 30),
          angleY: Math.round(a.angleY * 24),
          eyeX: Number(a.eyeX.toFixed(2)),
          eyeY: Number(a.eyeY.toFixed(2)),
          hairSpring: Number((a.hairX / 10).toFixed(2)),
          sanity: curSanity,
        });
      }

      // ==================== RENDER STAGE ====================
      ctx.clearRect(0, 0, width, height);

      // 1. Atmospheric DST Winter Night Backdrop (shifts smoothly into Nightmare Violet when Insane)
      const ins = a.insanityBlend;
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.58,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      const warmPulse = 1 + Math.sin(a.time * 4.2) * 0.04 + a.fireFlare * 0.25;
      bgGrad.addColorStop(
        0,
        `rgba(${Math.round(lerp(56 * warmPulse, 36, ins))}, ${Math.round(lerp(36 * warmPulse, 14, ins))}, ${Math.round(lerp(24, 44, ins))}, 1)`
      );
      bgGrad.addColorStop(
        0.52,
        `rgba(${Math.round(lerp(18, 16, ins))}, ${Math.round(lerp(24, 11, ins))}, ${Math.round(lerp(38, 28, ins))}, 1)`
      );
      bgGrad.addColorStop(1, `rgba(${Math.round(lerp(9, 6, ins))}, ${Math.round(lerp(13, 5, ins))}, ${Math.round(lerp(22, 14, ins))}, 1)`);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle technical blueprint grid when Exploded
      if (a.explode > 0.02) {
        ctx.save();
        ctx.globalAlpha = a.explode * 0.16;
        ctx.strokeStyle = "#7cc6f7";
        ctx.lineWidth = 1;
        const step = 32;
        for (let gx = (width % step) / 2; gx < width; gx += step) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, height);
          ctx.stroke();
        }
        for (let gy = (height % step) / 2; gy < height; gy += step) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(width, gy);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Ambient Snowflakes
      ctx.save();
      for (const fl of a.snow) {
        fl.y = (fl.y + fl.vy * dtM) % 1;
        const sx = (fl.x + Math.sin(a.time * 0.9 + fl.phase) * 0.015) * width;
        const sy = fl.y * height;
        ctx.fillStyle = `rgba(226, 236, 255, ${lerp(0.28, 0.12, ins)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, fl.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 3. Drifting Official Shadow Creatures in the background during Low Sanity (with glowing eyes!)
      if (ins > 0.05 && images.shadow) {
        ctx.save();
        const ghosts = [
          { bx: width * 0.18, by: height * 0.36, s: 0.72, ph: 0 },
          { bx: width * 0.82, by: height * 0.4, s: 0.64, ph: 2.1 },
        ];
        for (const g of ghosts) {
          const gx = g.bx + Math.sin(a.time * 1.4 + g.ph) * 18;
          const gy = g.by + Math.cos(a.time * 1.9 + g.ph) * 14;
          const sw = images.shadow.width * g.s;
          const sh = images.shadow.height * g.s;
          ctx.globalAlpha = ins * (0.68 + Math.sin(a.time * 2.5 + g.ph) * 0.12);
          ctx.shadowColor = "rgba(192, 132, 252, 0.55)";
          ctx.shadowBlur = 14;
          ctx.drawImage(images.shadow, gx - sw / 2, gy - sh / 2, sw, sh);
          // Glowing white nightmare eyes matching the creature sprite
          ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * ins})`;
          ctx.shadowColor = "rgba(216, 180, 254, 0.9)";
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(gx - sw * 0.04, gy + sh * 0.12, 4.5 * g.s, 0, Math.PI * 2);
          ctx.arc(gx + sw * 0.08, gy + sh * 0.13, 3.6 * g.s, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Compute responsive Wilson stage scale (leaves clean breathing room above head on 9:16 mobile!)
      const isNarrow = width < 520;
      const spriteW = 226;
      const spriteH = 375;
      const availH = height * (isNarrow ? 0.56 : 0.64);
      const availW = width * (isNarrow ? 0.76 : 0.78);
      const baseScale = clamp(Math.min(availH / spriteH, availW / spriteW), 0.72, 1.45);
      const scale = lerp(baseScale, baseScale * (isNarrow ? 0.78 : 0.84), a.explode);
      const centerX = width * 0.5;
      const groundY = height * (isNarrow ? 0.8 : 0.79);

      // Ground snow mound & warm fire glow pool
      ctx.save();
      const poolGrad = ctx.createRadialGradient(centerX, groundY, 12, centerX, groundY, 210 * scale);
      poolGrad.addColorStop(0, `rgba(245, 166, 55, ${lerp(0.28 + a.fireFlare * 0.25, 0.06, ins)})`);
      poolGrad.addColorStop(0.55, `rgba(180, 198, 224, ${lerp(0.12, 0.04, ins)})`);
      poolGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = poolGrad;
      ctx.beginPath();
      ctx.ellipse(centerX, groundY, 220 * scale, 58 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Contact shadow directly under Wilson's feet
      ctx.save();
      ctx.fillStyle = "rgba(5, 8, 16, 0.58)";
      ctx.beginPath();
      ctx.ellipse(centerX, groundY - 4 * scale, 52 * scale, 13 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 4. Campfire on bottom-left of Wilson (kept fully inside 9:16 frame & clickable to heal Sanity!)
      const fireX = Math.max(62, centerX - (isNarrow ? 118 : 138) * scale);
      const fireY = groundY + 10 * scale;
      a.fireRect = { x: fireX - 55 * scale, y: fireY - 75 * scale, w: 110 * scale, h: 90 * scale };

      if (images.firepit && a.explode < 0.7) {
        ctx.save();
        ctx.globalAlpha = 1 - a.explode * 0.85;
        const fw = 104 * scale;
        const fh = (images.firepit.height / images.firepit.width) * fw;
        ctx.drawImage(images.firepit, fireX - fw / 2, fireY - fh * 0.7, fw, fh);

        // Animated cozy layered fire flame (dims when Insane, roars on heal!)
        const flameLife = clamp(lerp(1, 0.35, ins) + a.fireFlare * 0.65, 0.25, 1.6);
        const flicker = Math.sin(a.time * 11) * 3 * scale;
        const drawFlame = (rX: number, rY: number, col: string, ox: number) => {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(fireX - rX + ox, fireY - 12 * scale);
          ctx.quadraticCurveTo(fireX - rX * 0.7 + ox + flicker * 0.4, fireY - rY * 0.65, fireX + ox + flicker, fireY - rY);
          ctx.quadraticCurveTo(fireX + rX * 0.7 + ox + flicker * 0.4, fireY - rY * 0.65, fireX + rX + ox, fireY - 12 * scale);
          ctx.closePath();
          ctx.fill();
        };
        drawFlame(24 * scale * flameLife, 64 * scale * flameLife, "rgba(235, 92, 34, 0.86)", 0);
        drawFlame(16 * scale * flameLife, 48 * scale * flameLife, "rgba(250, 178, 52, 0.92)", -2 * scale);
        drawFlame(9 * scale * flameLife, 30 * scale * flameLife, "rgba(255, 242, 185, 0.96)", 1 * scale);

        // Rising campfire embers
        if (motionScale > 0 && Math.random() < 0.32 * flameLife) {
          a.embers.push({
            x: fireX + (Math.random() - 0.5) * 28 * scale,
            y: fireY - 28 * scale,
            vx: (Math.random() - 0.5) * 18,
            vy: -38 - Math.random() * 48 * flameLife,
            r: (1.5 + Math.random() * 2.2) * scale,
            life: 0,
            maxLife: 0.9 + Math.random() * 0.8,
          });
        }
        for (let i = a.embers.length - 1; i >= 0; i--) {
          const em = a.embers[i];
          em.life += dtM;
          if (em.life >= em.maxLife) {
            a.embers.splice(i, 1);
            continue;
          }
          em.x += (em.vx + Math.sin(a.time * 6 + i) * 12) * dtM;
          em.y += em.vy * dtM;
          const alpha = 1 - em.life / em.maxLife;
          ctx.fillStyle = `rgba(255, 198, 92, ${alpha})`;
          ctx.beginPath();
          ctx.arc(em.x, em.y, em.r * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 5. Draw WILSON (Static vs Live2D Multi-Layer Rig!)
      const charOriginX = centerX - (spriteW * scale) / 2;
      const charOriginY = groundY - spriteH * scale;

      // Update interactive hitboxes in screen CSS coords
      a.headRect = {
        x: centerX - 96 * scale,
        y: charOriginY + 2 * scale,
        w: 192 * scale,
        h: 122 * scale,
      };
      a.faceRect = {
        x: centerX - 78 * scale,
        y: charOriginY + 122 * scale,
        w: 156 * scale,
        h: 148 * scale,
      };

      ctx.save();
      ctx.translate(charOriginX, charOriginY);
      ctx.scale(scale, scale);

      if (curMode === "static") {
        // Pure untouched original PNG (Before comparison!)
        if (images.static) {
          ctx.drawImage(images.static, 0, 0);
        }
      } else {
        // ==================== LIVE2D RIGGING TRANSFORMATIONS ====================
        const breath = Math.sin(a.time * 2.3);
        const tremble = ins > 0.25 ? Math.sin(a.time * 42) * 2.4 * ins : 0;
        const trembleY = ins > 0.25 ? Math.cos(a.time * 37) * 1.3 * ins : 0;
        const ex = a.explode;

        const bodyShiftX = a.angleX * 4.5 + a.recoilX * 0.28 + tremble;
        const bodyShiftY = breath * 2.0 + trembleY;
        const squashY = a.squash;
        const squashX = 2 - a.squash;

        // Head transform (pivots at neck 122, 256)
        const headRot = a.angleX * 0.095 + a.recoilX * 0.008 + Math.sin(a.time * 1.1) * 0.015 + tremble * 0.006;
        const headDx = a.angleX * 7.5 + a.recoilX * 0.65 + tremble;
        const headDy = a.angleY * 5.0 + breath * 2.6 - (squashY - 1) * 14 + trembleY;

        // Arms swing: gentle idle, cheerful lift when happy, defensive tremble up when insane!
        const happyArmLift = a.happyTimer > 0 ? Math.sin(a.time * 10) * 0.25 - 0.45 : 0;
        const insaneArmLift = ins * -0.58 + (ins > 0.2 ? Math.sin(a.time * 26) * 0.08 * ins : 0);
        const armLeftRot = Math.sin(a.time * 2.3) * 0.045 - a.angleX * 0.05 - happyArmLift - insaneArmLift;
        const armRightRot = -Math.sin(a.time * 2.3) * 0.045 - a.angleX * 0.05 + happyArmLift + insaneArmLift;

        // Exploded Rig bone guide lines
        if (ex > 0.1) {
          ctx.save();
          ctx.globalAlpha = ex * 0.55;
          ctx.strokeStyle = "#7cc6f7";
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1.4;
          const drawBone = (x1: number, y1: number, x2: number, y2: number) => {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          };
          drawBone(122, 340 + ex * 28, 122, 290 + ex * 10); // legs -> torso
          drawBone(122, 290 + ex * 10, 88 - ex * 42, 272 + ex * 8); // torso -> left arm
          drawBone(122, 290 + ex * 10, 156 + ex * 42, 272 + ex * 8); // torso -> right arm
          drawBone(122, 260, 122, 185 - ex * 18); // torso -> head
          drawBone(122, 185 - ex * 18, 48 - ex * 52, 190 - ex * 14); // head -> left ear
          drawBone(122, 185 - ex * 18, 188 + ex * 52, 190 - ex * 14); // head -> right ear
          drawBone(122, 120 - ex * 20, 48 - ex * 44, 64 - ex * 52); // head -> hair L
          drawBone(122, 120 - ex * 20, 118, 48 - ex * 66); // head -> hair C
          drawBone(122, 120 - ex * 20, 190 + ex * 44, 64 - ex * 52); // head -> hair R
          ctx.restore();
        }

        // Layer 1: Legs (planted firmly on ground)
        drawLayer("legs", 0, ex * 32, 0, 122, 368, 1, 1, "legs", ex);

        // Layer 2 & 3: Arms (pivoted at shoulders)
        drawLayer("arm_left", bodyShiftX - ex * 48, bodyShiftY + ex * 12, armLeftRot, 94, 266, 1, 1, "arm_L", ex);
        drawLayer("arm_right", bodyShiftX + ex * 48, bodyShiftY + ex * 12, armRightRot, 150, 266, 1, 1, "arm_R", ex);

        // Layer 4: Torso (breathing + squash/stretch)
        drawLayer(
          "torso",
          bodyShiftX,
          bodyShiftY + ex * 10,
          a.angleX * 0.025,
          122,
          324,
          squashX,
          squashY + breath * 0.015,
          "torso",
          ex
        );

        // ==================== HEAD GROUP (All facial parts share neck pivot!) ====================
        ctx.save();
        ctx.translate(122 + headDx, 256 + headDy - ex * 14);
        ctx.rotate(headRot);
        ctx.scale(squashX, squashY);
        ctx.translate(-122, -256);

        // Layer 5 & 6: Ears (opposite-phase 2.5D parallax behind head!)
        const earDepthX = -a.angleX * 6.5;
        const earDepthY = -a.angleY * 3.0;
        drawLayer("ear_left", earDepthX - ex * 50, earDepthY, -a.angleX * 0.04, 54, 192, 1, 1, "ear_L", ex);
        drawLayer("ear_right", earDepthX + ex * 50, earDepthY, -a.angleX * 0.04, 182, 192, 1, 1, "ear_R", ex);

        // Layer 7: Clean White Head Base + Nose
        drawLayer("head_base", 0, 0, 0, 122, 190, 1, 1, "head", ex);

        // Subtle rosy cheek blush when happy!
        if (a.happyTimer > 0) {
          const bAlpha = clamp(a.happyTimer / 0.8, 0, 0.55);
          ctx.save();
          ctx.fillStyle = `rgba(244, 114, 114, ${bAlpha})`;
          ctx.beginPath();
          ctx.ellipse(84 + a.angleX * 4, 204 + a.angleY * 2, 12, 6, -0.1, 0, Math.PI * 2);
          ctx.ellipse(158 + a.angleX * 4, 204 + a.angleY * 2, 12, 6, 0.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Facial parallax offset (features shift slightly more than head contour = true 2.5D Live2D!)
        const facePx = a.angleX * 5.2;
        const facePy = a.angleY * 3.6;

        // Layer 8: Grey Eye Sockets
        drawLayer("eye_sockets", facePx, facePy, 0, 124, 185, 1, 1, undefined, 0);

        // Layer 9 & 10: Independent Tracking Pupils (clipped cleanly inside eye sockets!)
        const isHappyEyes = a.happyTimer > 0 && a.pokeTimer <= 0;
        const pupilShiftX = facePx + a.eyeX * 5.8 + (ins > 0.25 ? Math.sin(a.time * 48) * 1.4 * ins : 0);
        const pupilShiftY = facePy + a.eyeY * 4.2 + (ins > 0.25 ? Math.cos(a.time * 43) * 1.1 * ins : 0);
        const pupilScale = lerp(1.0, 0.52, ins); // Terrified pinprick pupils on low Sanity!!

        if (!isHappyEyes) {
          // Left eye clipped
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(96 + facePx, 185 + facePy, 18, 17, 0, 0, Math.PI * 2);
          ctx.clip();
          // Tiny white sclera highlight in terrified mode
          if (ins > 0.2) {
            ctx.fillStyle = `rgba(255, 255, 255, ${ins * 0.78})`;
            ctx.fillRect(72, 162, 52, 46);
          }
          drawLayer("pupil_left", pupilShiftX - ex * 18, pupilShiftY, 0, 102, 182, pupilScale, pupilScale, "eye_L", ex);
          // Smooth Blink Eyelid (Wilson white skin + thick hand-inked lash line)
          if (a.blinkValue > 0.02) {
            const lidH = a.blinkValue * 38;
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(74 + facePx, 166 + facePy, 44, lidH);
            ctx.strokeStyle = "#111111";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(76 + facePx, 166 + facePy + lidH);
            ctx.quadraticCurveTo(96 + facePx, 170 + facePy + lidH, 116 + facePx, 166 + facePy + lidH);
            ctx.stroke();
          }
          ctx.restore();

          // Right eye clipped
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(152 + facePx, 185 + facePy, 18, 17, 0, 0, Math.PI * 2);
          ctx.clip();
          if (ins > 0.2) {
            ctx.fillStyle = `rgba(255, 255, 255, ${ins * 0.78})`;
            ctx.fillRect(130, 162, 52, 46);
          }
          drawLayer("pupil_right", pupilShiftX + ex * 18, pupilShiftY, 0, 146, 182, pupilScale, pupilScale, "eye_R", ex);
          if (a.blinkValue > 0.02) {
            const lidH = a.blinkValue * 38;
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(130 + facePx, 166 + facePy, 44, lidH);
            ctx.strokeStyle = "#111111";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(132 + facePx, 166 + facePy + lidH);
            ctx.quadraticCurveTo(152 + facePx, 170 + facePy + lidH, 172 + facePx, 166 + facePy + lidH);
            ctx.stroke();
          }
          ctx.restore();
        } else {
          // Happy squinted `^ ^` hand-inked Don't Starve smile eyes!
          ctx.save();
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 4.6;
          ctx.lineCap = "round";
          // Left happy arc
          ctx.beginPath();
          ctx.moveTo(81 + facePx, 186 + facePy);
          ctx.quadraticCurveTo(96 + facePx, 170 + facePy, 111 + facePx, 186 + facePy);
          ctx.stroke();
          // Right happy arc
          ctx.beginPath();
          ctx.moveTo(137 + facePx, 186 + facePy);
          ctx.quadraticCurveTo(152 + facePx, 170 + facePy, 167 + facePx, 186 + facePy);
          ctx.stroke();
          ctx.restore();
        }

        // Layer 11 & 12: Expressive Eyebrows
        const browY = facePy - (isHappyEyes ? 6 : 0) - ins * 7 + (a.pokeTimer > 0 ? 4 : 0) - ex * 16;
        const browLRot = (isHappyEyes ? -0.14 : 0) - ins * 0.22 + (a.pokeTimer > 0 ? 0.2 : 0);
        const browRRot = (isHappyEyes ? 0.14 : 0) + ins * 0.22 - (a.pokeTimer > 0 ? 0.2 : 0);
        drawLayer("brow_left", facePx - ex * 14, browY, browLRot, 94, 162, 1, 1, undefined, 0);
        drawLayer("brow_right", facePx + ex * 14, browY, browRRot, 152, 162, 1, 1, undefined, 0);

        // Layer 13: Dynamic Mouth (neutral sprite -> happy grin / shocked O / trembling insane grimace)
        if (isHappyEyes) {
          ctx.save();
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 4.2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(110 + facePx, 224 + facePy);
          ctx.quadraticCurveTo(126 + facePx, 238 + facePy, 142 + facePx, 222 + facePy);
          ctx.stroke();
          ctx.restore();
        } else if (a.pokeTimer > 0.35) {
          // Shocked O mouth!
          ctx.save();
          ctx.fillStyle = "#181414";
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.ellipse(126 + facePx, 228 + facePy, 8, 10, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else if (ins > 0.25) {
          // Trembling Don't Starve wavy terrified grimace!
          ctx.save();
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 4.2;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          const wy = 228 + facePy;
          ctx.beginPath();
          ctx.moveTo(106 + facePx, wy + 2);
          for (let i = 1; i <= 6; i++) {
            const mx = 106 + facePx + i * 6.5;
            const my = wy + (i % 2 === 0 ? 4 : -4) + Math.sin(a.time * 36 + i) * 1.4;
            ctx.lineTo(mx, my);
          }
          ctx.stroke();
          ctx.restore();
        } else {
          drawLayer("mouth_neutral", facePx, facePy + ex * 14, 0, 125, 226, 1, 1, undefined, 0);
        }

        // Layer 14, 15, 16: Iconic W-Shaped Hair Crown Split into 3 Spring-Physics Spikes!!
        const hx = a.hairX * 0.45;
        const hy = a.hairY * 0.35;
        drawLayer(
          "hair_left",
          hx * 1.15 - ex * 44,
          hy - ex * 42,
          a.hairX * 0.009 - ex * 0.14,
          64,
          122,
          1,
          1,
          "hair_L",
          ex
        );
        drawLayer(
          "hair_center",
          hx * 0.85,
          hy * 1.1 - ex * 58,
          a.hairX * 0.006,
          118,
          112,
          1,
          1,
          "hair_C",
          ex
        );
        drawLayer(
          "hair_right",
          hx * 1.15 + ex * 44,
          hy - ex * 42,
          a.hairX * 0.009 + ex * 0.14,
          172,
          122,
          1,
          1,
          "hair_R",
          ex
        );

        ctx.restore(); // End HEAD GROUP
      }

      ctx.restore(); // End WILSON world transform

      // 6. Exploded Layer Callout Labels (in crisp screen-space pixels)
      if (a.explode > 0.35) {
        const tagAlpha = clamp((a.explode - 0.35) / 0.65, 0, 1);
        ctx.save();
        ctx.globalAlpha = tagAlpha;
        ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
        const tags = [
          { text: "W左发簇 · 弹簧物理", x: centerX - 154 * scale, y: charOriginY + 26 * scale },
          { text: "W中发簇 · 弹簧物理", x: centerX - 42 * scale, y: charOriginY - 30 * scale },
          { text: "W右发簇 · 弹簧物理", x: centerX + 92 * scale, y: charOriginY + 26 * scale },
          { text: "双耳视差层", x: centerX - 168 * scale, y: charOriginY + 178 * scale },
          { text: "独立瞳孔 + 眨眼遮罩", x: centerX + 96 * scale, y: charOriginY + 168 * scale },
          { text: "左右臂骨骼", x: centerX - 152 * scale, y: charOriginY + 292 * scale },
          { text: "躯干呼吸 + 双腿锚点", x: centerX + 76 * scale, y: charOriginY + 332 * scale },
        ];
        for (const tg of tags) {
          const tw = ctx.measureText(tg.text).width + 14;
          const bx = clamp(tg.x, 12, width - tw - 12);
          const by = clamp(tg.y, 76, height - 110);
          ctx.fillStyle = "rgba(13, 19, 31, 0.88)";
          ctx.strokeStyle = "rgba(124, 198, 247, 0.55)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, tw, 22, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#e2f1ff";
          ctx.fillText(tg.text, bx + 7, by + 15);
        }
        ctx.restore();
      }

      // 7. CREEPING SHADOW HANDS (The Viral Low-Sanity Money Shot!!)
      if (ins > 0.05 && a.explode < 0.6) {
        const handAmt = ins * (1 - a.explode * 0.9);
        const reach = clamp(handAmt * 0.82 + Math.sin(a.time * 1.4) * 0.05, 0, 0.9);
        // Bottom-left hand creeping toward the campfire!
        drawShadowHand(ctx, -18, groundY + 12, fireX - 4 * scale, fireY - 16 * scale, reach, a.time, 0.4);
        // Right-mid hand reaching right toward Wilson's shoulder!
        drawShadowHand(ctx, width + 18, height * 0.54, centerX + 58 * scale, charOriginY + 195 * scale, reach * 0.96, a.time, 2.2);
        // Left-upper hand creeping behind Wilson's hair!
        drawShadowHand(ctx, -18, height * 0.35, centerX - 74 * scale, charOriginY + 135 * scale, reach * 0.9, a.time, 4.1);
        // Bottom-right hand creeping along the snow!
        drawShadowHand(ctx, width + 18, groundY + 26, centerX + 72 * scale, groundY - 22 * scale, reach * 0.84, a.time, 5.7);

        // Creeping dark sanity vignette around viewport edges (smooth pulse, <= 1Hz safe!)
        const vig = ctx.createRadialGradient(
          width * 0.5,
          height * 0.5,
          Math.min(width, height) * 0.25,
          width * 0.5,
          height * 0.5,
          Math.max(width, height) * 0.72
        );
        vig.addColorStop(0, "rgba(0, 0, 0, 0)");
        vig.addColorStop(1, `rgba(12, 4, 24, ${0.72 * handAmt})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, width, height);
      }

      // 8. Floating Reaction Particles (Hearts, Science Lightbulb, Sweat Drops, Sparks)
      for (let i = a.particles.length - 1; i >= 0; i--) {
        const p = a.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          a.particles.splice(i, 1);
          continue;
        }
        p.y += p.vy * dt;
        const alpha = 1 - p.life / p.maxLife;
        const px = centerX + p.x * scale;
        const py = charOriginY + 150 * scale + p.y * scale;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(px, py);
        ctx.rotate(p.rot);
        if (p.kind === "heart") {
          ctx.fillStyle = "#f43f5e";
          ctx.beginPath();
          ctx.moveTo(0, 5);
          ctx.bezierCurveTo(-10, -4, -10, -13, 0, -6);
          ctx.bezierCurveTo(10, -13, 10, -4, 0, 5);
          ctx.fill();
        } else if (p.kind === "bulb") {
          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(0, -4, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#94a3b8";
          ctx.fillRect(-4, 5, 8, 5);
        } else if (p.kind === "sweat") {
          ctx.fillStyle = "#7dd3fc";
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.quadraticCurveTo(8, 2, 0, 9);
          ctx.quadraticCurveTo(-8, 2, 0, -10);
          ctx.fill();
        } else {
          ctx.fillStyle = "#fbbf24";
          ctx.beginPath();
          ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 9. Hand-Drawn Don't Starve Speech Bubble above Wilson (never overlaps top HUD on 9:16!)
      if (curSpeech && curMode !== "static" && a.explode < 0.4) {
        ctx.save();
        ctx.globalAlpha = 1 - a.explode * 2.5;
        ctx.font = '700 13.5px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
        const padX = 14;
        const tw = ctx.measureText(curSpeech).width + padX * 2;
        const th = 34;
        const bx = clamp(centerX - tw / 2, 16, width - tw - 16);
        const minTop = isNarrow ? 132 : 84;
        const by = Math.max(minTop, charOriginY - 46 * scale);
        const jx = ins > 0.3 ? Math.sin(a.time * 38) * 1.8 * ins : 0;

        ctx.translate(jx, 0);
        ctx.fillStyle = ins > 0.35 ? "rgba(22, 12, 34, 0.94)" : "rgba(18, 24, 38, 0.92)";
        ctx.strokeStyle = ins > 0.35 ? "#c084fc" : "#f0ad42";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bx, by, tw, th, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = ins > 0.35 ? "#f5d0fe" : "#faf5ea";
        ctx.fillText(curSpeech, bx + padX, by + 22);
        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mq.removeEventListener("change", onMq);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="饥荒联机版威尔逊 Live2D 交互舞台：移动鼠标可追踪视线，点击头顶摸头，连戳脸颊触发掉 San 暗影手，点击左侧营火回 San"
      className="h-full w-full cursor-pointer touch-none select-none"
    />
  );
}
