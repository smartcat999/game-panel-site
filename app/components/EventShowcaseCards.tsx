"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LATEST_FINDERS_FEAST_HREF, WINTERS_FEAST_HREF } from "@/app/tools/dst/_lib/events";
import { DAY_QUESTS, EVENT_CONFIG } from "@/app/tools/dst/events/finders-feast-2026/data";

const SPRING = { type: "spring" as const, stiffness: 520, damping: 38 };
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

const FEAST_SKINS = DAY_QUESTS.filter(
  (q): q is typeof q & { rewardImage: string } => q.status === "unlocked" && Boolean(q.rewardImage),
).map((q) => ({ day: q.day, name: q.reward, img: q.rewardImage }));

const RECENT_SKINS = FEAST_SKINS.slice(-5);
const EXTRA_SKIN_COUNT = Math.max(0, FEAST_SKINS.length - RECENT_SKINS.length);

type StageSlideId = "map" | "feast" | "theater";

interface StageSlide {
  id: StageSlideId;
  gameLabel: string;
  shortTitle: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  ctaStyle: "cobalt" | "amber";
}

const STAGE_SLIDES: StageSlide[] = [
  {
    id: "map",
    gameLabel: "饥荒联机版 · 网页寻宝",
    shortTitle: "全岛寻宝地图",
    title: "全岛实景寻宝地图",
    description: `4K 全岛点位标记与${EVENT_CONFIG.latestDay >= EVENT_CONFIG.totalDays ? "全" : "前"} ${EVENT_CONFIG.latestDay} 天每日皮肤奖励，支持油猴雷达实时定位。`,
    ctaLabel: "立即进入寻宝地图",
    href: LATEST_FINDERS_FEAST_HREF,
    ctaStyle: "cobalt",
  },
  {
    id: "feast",
    gameLabel: "饥荒联机版 · 限时活动",
    shortTitle: "冬季盛宴 2026",
    title: "冬季盛宴 2026",
    description: "海上滑冰帽、蜡烛新护甲、雪落全员装扮与 +1,750 免费科雷点数一页直达。",
    ctaLabel: "进入冬季盛宴",
    href: WINTERS_FEAST_HREF,
    ctaStyle: "amber",
  },
  {
    id: "theater",
    gameLabel: "饥荒联机版 · 常驻舞台",
    shortTitle: "3D 折纸剧场",
    title: "3D 折纸皮影剧场",
    description: "18 位官方角色、四季原声音乐盒与实时昼夜月相，免登录直接体验。",
    ctaLabel: "打开 3D 剧场",
    href: "/tools/dst",
    ctaStyle: "amber",
  },
];

const MAP_BEACONS = [
  { left: "34%", top: "30%", delay: "0s" },
  { left: "54%", top: "42%", delay: "0.7s" },
  { left: "72%", top: "28%", delay: "1.4s" },
  { left: "82%", top: "52%", delay: "2.1s" },
];

export function WinterEventPosters() {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState<StageSlideId>("map");
  const [paused, setPaused] = useState(false);
  const [hoveredSkin, setHoveredSkin] = useState<(typeof FEAST_SKINS)[number] | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (paused || reduce) return;
    const timer = window.setInterval(() => {
      setActiveId((curr) => {
        const idx = STAGE_SLIDES.findIndex((s) => s.id === curr);
        return STAGE_SLIDES[(idx + 1) % STAGE_SLIDES.length].id;
      });
    }, 7500);
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  const activeSlide = STAGE_SLIDES.find((s) => s.id === activeId) ?? STAGE_SLIDES[0];

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setParallax({ x: nx, y: ny });
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setParallax({ x: 0, y: 0 });
      }}
      onMouseMove={handleMove}
      className="rounded-2xl border border-[var(--site-bezel-border)] bg-[var(--site-bezel-bg)] p-1.5 shadow-[0_28px_68px_-30px_rgba(4,8,20,0.45)] transition-colors duration-200"
    >
      <div className="relative isolate flex h-[476px] flex-col justify-between overflow-hidden rounded-[12px] bg-[#0B1222] text-white sm:h-[450px]">
        {/* Full-Bleed Animated Artwork Layer */}
        <AnimatePresence mode="sync" initial={false}>
          {activeId === "map" && (
            <motion.div
              key="bg-map"
              initial={reduce ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={EVENT_CONFIG.fullMapImage}
                alt="饥荒冬日寻宝全岛实景地图"
                style={{
                  transform: reduce
                    ? undefined
                    : `scale(1.05) translate3d(${(-parallax.x * 10).toFixed(1)}px, ${(-parallax.y * 7).toFixed(1)}px, 0)`,
                }}
                className="h-full w-full object-cover object-[52%_48%] transition-transform duration-300 ease-out"
              />
              {/* Soft directional vignette ONLY on bottom-left so map art stays vivid */}
              <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,12,24,0.92)_0%,rgba(8,12,24,0.58)_42%,rgba(8,12,24,0.12)_76%,rgba(8,12,24,0.28)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,24,0.1)_0%,rgba(8,12,24,0.08)_46%,rgba(8,12,24,0.86)_100%)]" />

              {MAP_BEACONS.map((b, idx) => (
                <span
                  key={idx}
                  style={{ left: b.left, top: b.top }}
                  className="absolute hidden -translate-x-1/2 -translate-y-1/2 sm:block"
                >
                  {!reduce && (
                    <span
                      style={{ animationDelay: b.delay }}
                      className="absolute -inset-2.5 animate-ping rounded-full bg-amber-300/45"
                    />
                  )}
                  <span className="relative block h-3 w-3 rounded-full border-2 border-white bg-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.95)]" />
                </span>
              ))}
            </motion.div>
          )}

          {activeId === "feast" && (
            <motion.div
              key="bg-feast"
              initial={reduce ? false : { opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[radial-gradient(ellipse_at_72%_48%,rgba(245,158,11,0.26)_0%,rgba(28,50,86,0.72)_44%,#0A1222_88%)]"
            >
              {/* Back layer: Deerclops silhouette */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/tools/dst/cast/deerclops.png"
                alt=""
                style={{
                  transform: reduce
                    ? undefined
                    : `translate3d(${(-parallax.x * 8).toFixed(1)}px, ${(-parallax.y * 5).toFixed(1)}px, 0)`,
                }}
                className="absolute -top-6 right-10 h-[340px] w-auto object-contain opacity-20 brightness-0 invert transition-transform duration-300 ease-out"
              />
              {/* Mid layer: Festive Tree */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/tools/dst/cast/festive-tree.png"
                alt=""
                style={{
                  transform: reduce
                    ? undefined
                    : `translate3d(${(parallax.x * 6).toFixed(1)}px, ${(parallax.y * 4).toFixed(1)}px, 0)`,
                }}
                className="absolute bottom-20 right-[16%] h-[280px] object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.58)] transition-transform duration-300 ease-out sm:bottom-16 sm:h-[320px]"
              />
              {/* Front layer: Snowfallen quartet */}
              <div
                style={{
                  transform: reduce
                    ? undefined
                    : `translate3d(${(parallax.x * 14).toFixed(1)}px, ${(parallax.y * 8).toFixed(1)}px, 0)`,
                }}
                className="absolute bottom-20 right-6 z-10 flex items-end justify-center transition-transform duration-300 ease-out sm:bottom-16 sm:right-14"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/tools/dst/cast/willow-snowfallen-in-game.png"
                  alt=""
                  className="-mr-6 h-[170px] w-[118px] object-cover object-left drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)] sm:h-[210px] sm:w-[144px]"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/tools/dst/cast/wilson-snowfallen-in-game.png"
                  alt=""
                  className="relative z-10 h-[196px] w-[142px] object-cover object-left drop-shadow-[0_18px_24px_rgba(0,0,0,0.62)] sm:h-[240px] sm:w-[172px]"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/tools/dst/cast/wendy-snowfallen-in-game.png"
                  alt=""
                  className="-ml-5 h-[170px] w-[118px] object-cover object-left drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)] sm:h-[210px] sm:w-[144px]"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/tools/dst/cast/snow-chester.png"
                  alt=""
                  className="relative z-20 -ml-4 mb-1 h-[62px] w-[68px] object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.55)]"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(9,15,30,0.94)_0%,rgba(9,15,30,0.66)_44%,rgba(9,15,30,0.08)_78%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(9,15,30,0.88)_100%)]" />
            </motion.div>
          )}

          {activeId === "theater" && (
            <motion.div
              key="bg-theater"
              initial={reduce ? false : { opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[radial-gradient(circle_at_70%_42%,#E6B368_0%,#8F5A29_42%,#24160E_88%)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/tools/dst/cast/deerclops.png"
                alt=""
                style={{
                  transform: reduce
                    ? undefined
                    : `translate3d(${(-parallax.x * 8).toFixed(1)}px, ${(-parallax.y * 5).toFixed(1)}px, 0)`,
                }}
                className="absolute right-8 top-4 h-[290px] object-contain opacity-30 brightness-0 transition-transform duration-300 ease-out"
              />
              <div
                style={{
                  transform: reduce
                    ? undefined
                    : `translate3d(${(parallax.x * 12).toFixed(1)}px, ${(parallax.y * 6).toFixed(1)}px, 0)`,
                }}
                className="absolute bottom-20 right-10 flex items-end justify-center transition-transform duration-300 ease-out sm:right-20"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/tools/dst/cast/wilson-merrymaker-in-game.png"
                  alt=""
                  className="h-[190px] w-[138px] object-cover object-left drop-shadow-[0_14px_18px_rgba(0,0,0,0.65)] sm:h-[225px] sm:w-[162px]"
                />
                <div className="relative mx-2 mb-1 flex flex-col items-center">
                  <span className="mb-[-22px] h-20 w-20 rounded-full bg-[radial-gradient(circle,#FFF2B2_0%,#FF9F38_42%,rgba(255,140,0,0)_74%)] blur-[3px]" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/tools/dst/cast/firepit-bowl-classic.png"
                    alt=""
                    className="relative z-10 h-14 w-auto object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.68)]"
                  />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/tools/dst/cast/willow-merrymaker-in-game.png"
                  alt=""
                  className="h-[184px] w-[132px] object-cover object-left drop-shadow-[0_14px_18px_rgba(0,0,0,0.65)] sm:h-[218px] sm:w-[156px]"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(24,14,8,0.94)_0%,rgba(24,14,8,0.65)_44%,rgba(24,14,8,0.1)_78%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(18,11,6,0.9)_100%)]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Row: Subtle minimal live tag */}
        <div className="relative z-10 flex items-center justify-between px-6 pt-6 sm:px-9 sm:pt-8">
          <span className="inline-flex items-center gap-2 text-[13px] font-medium text-white/85">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{activeSlide.gameLabel}</span>
          </span>
        </div>

        {/* Bottom Row: Editorial Copy (Left) + Floating 3-Thumbnail Switcher (Right) */}
        <div className="relative z-10 flex flex-col justify-end gap-5 px-5 pb-5 pt-6 sm:gap-6 sm:px-9 sm:pb-8 sm:pt-12 lg:flex-row lg:items-end lg:justify-between">
          {/* Left Copy & CTA */}
          <div className="flex min-h-[188px] max-w-[520px] flex-col justify-end sm:min-h-[156px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[38px]">
                  {activeSlide.title}
                </h3>
                <p className="mt-2.5 line-clamp-2 text-[14px] leading-[1.6] text-white/82 sm:text-[15.5px] sm:leading-[1.65]">
                  {activeSlide.id === "map" && hoveredSkin
                    ? `第 ${hoveredSkin.day} 日奖励：${hoveredSkin.name}`
                    : activeSlide.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5 sm:gap-4">
                  <Link
                    href={activeSlide.href}
                    className={`inline-flex h-10 items-center gap-2 rounded-lg px-5 text-[14px] font-semibold transition-[transform,background-color] duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${focusRing} ${
                      activeSlide.ctaStyle === "cobalt"
                        ? "bg-[#2B3AE8] text-white shadow-[0_12px_28px_-10px_rgba(43,58,232,0.85)] hover:bg-[#3848F8]"
                        : "bg-amber-400 text-[#14161F] shadow-[0_12px_28px_-10px_rgba(245,158,11,0.55)] hover:bg-amber-300"
                    }`}
                  >
                    <span>{activeSlide.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>

                  {activeSlide.id === "map" && (
                    <div className="flex items-center gap-1.5">
                      {RECENT_SKINS.map((skin) => (
                        <span
                          key={skin.day}
                          onMouseEnter={() => setHoveredSkin(skin)}
                          onMouseLeave={() => setHoveredSkin(null)}
                          title={`第 ${skin.day} 日：${skin.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-[#0B1224]/70 p-1 backdrop-blur-md transition-transform duration-150 hover:-translate-y-1 hover:border-amber-300/70"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={skin.img}
                            alt={skin.name}
                            className="max-h-full max-w-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
                          />
                        </span>
                      ))}
                      {EXTRA_SKIN_COUNT > 0 && (
                        <span className="inline-flex h-8 items-center rounded-lg border border-white/15 bg-white/10 px-2 font-mono text-[11.5px] font-medium text-white/85 backdrop-blur-md">
                          +{EXTRA_SKIN_COUNT}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Floating Frosted 3-Thumbnail Switcher Tray */}
          <div
            role="tablist"
            aria-label="切换当季活动主舞台"
            className="grid shrink-0 grid-cols-3 gap-2 rounded-xl border border-white/15 bg-[#090E1C]/72 p-1.5 backdrop-blur-xl sm:w-[390px]"
          >
            {STAGE_SLIDES.map((slide) => {
              const active = slide.id === activeId;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(slide.id)}
                  className={`group relative overflow-hidden rounded-lg text-left transition-opacity duration-150 ${focusRing} ${
                    active ? "opacity-100" : "opacity-70 hover:opacity-95"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cinema-event-active"
                      transition={reduce ? { duration: 0 } : SPRING}
                      aria-hidden
                      className="pointer-events-none absolute inset-0 z-20 rounded-lg ring-2 ring-inset ring-white/85"
                    />
                  )}

                  {/* Miniature Real Art Preview */}
                  <div className="relative h-14 w-full overflow-hidden bg-[#121A30] sm:h-16">
                    {slide.id === "map" && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={EVENT_CONFIG.fullMapImage}
                        alt=""
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                    {slide.id === "feast" && (
                      <div className="relative flex h-full w-full items-end justify-center bg-[radial-gradient(ellipse_at_50%_40%,rgba(245,158,11,0.32),#0D182E_85%)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/tools/dst/cast/festive-tree.png"
                          alt=""
                          className="h-12 object-contain"
                        />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/tools/dst/cast/wilson-snowfallen-in-game.png"
                          alt=""
                          className="-ml-3 h-10 w-8 object-cover object-left"
                        />
                      </div>
                    )}
                    {slide.id === "theater" && (
                      <div className="relative flex h-full w-full items-end justify-center bg-[radial-gradient(circle_at_50%_45%,#E6B368,#3A2112_88%)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/tools/dst/cast/wilson-merrymaker-in-game.png"
                          alt=""
                          className="h-11 w-8 object-cover object-left"
                        />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/tools/dst/cast/willow-merrymaker-in-game.png"
                          alt=""
                          className="h-11 w-8 object-cover object-left"
                        />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/90 via-transparent to-transparent" />
                  </div>

                  <div className="bg-[#0B1020]/90 px-2 py-1.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          active ? "bg-[#7B8DFF]" : "bg-white/35"
                        }`}
                      />
                      <span className="truncate text-[11.5px] font-semibold text-white">
                        {slide.shortTitle}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Warm lantern-lit theatrical poster card for the 3D Origami Puppet Theater (/tools/dst).
 */
export function OrigamiTheaterPosterCard() {
  return (
    <Link
      href="/tools/dst"
      className={`group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#24160E] p-7 shadow-[0_20px_48px_-28px_rgba(36,22,14,0.65)] transition-transform duration-300 hover:-translate-y-0.5 ${focusRing}`}
    >
      {/* Warm parchment shadow-theater sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_54%_34%,#E6B368_0%,#8F5A29_44%,#26170E_88%)] opacity-90 transition-transform duration-700 group-hover:scale-105"
      />
      {/* Backlit Deerclops shadow on paper screen */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/tools/dst/cast/deerclops.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-2 h-[220px] object-contain opacity-30 brightness-0 transition-transform duration-700 group-hover:scale-[1.06]"
      />
      {/* Side evergreens */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/tools/dst/cast/evergreen.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-4 h-[210px] object-contain opacity-75 drop-shadow-[0_10px_16px_rgba(0,0,0,0.5)]"
      />
      {/* Center glowing campfire + Wilson & Willow */}
      <div className="pointer-events-none absolute inset-x-0 top-4 flex items-end justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tools/dst/cast/wilson-merrymaker-in-game.png"
          alt=""
          aria-hidden="true"
          className="h-[142px] w-[104px] object-cover object-left drop-shadow-[0_12px_16px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:-translate-x-1"
        />
        <div className="relative mx-1 mb-1 flex flex-col items-center">
          <span className="mb-[-18px] h-16 w-16 rounded-full bg-[radial-gradient(circle,#FFF2B2_0%,#FF9F38_42%,rgba(255,140,0,0)_74%)] blur-[2px]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/tools/dst/cast/firepit-bowl-classic.png"
            alt=""
            aria-hidden="true"
            className="relative z-10 h-11 w-auto object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tools/dst/cast/willow-merrymaker-in-game.png"
          alt=""
          aria-hidden="true"
          className="h-[138px] w-[98px] object-cover object-left drop-shadow-[0_12px_16px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:translate-x-1"
        />
      </div>

      {/* Bottom dark vignette for effortless contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(24,14,8,0.05)_0%,rgba(24,14,8,0.45)_54%,rgba(18,11,6,0.92)_100%)]"
      />

      <div className="relative z-10">
        <p className="text-xs font-semibold text-[#F6CA86]">饥荒联机版 · 常驻舞台</p>
        <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white">3D 折纸皮影剧场</h3>
        <p className="mt-1.5 text-sm text-white/78">
          18 位官方角色、四季原声与实时昼夜月相。
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F6CA86]">
          <span>进入剧场</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

const RADAR_PINS = [
  { left: "26%", top: "28%", tool: false },
  { left: "44%", top: "38%", tool: false },
  { left: "62%", top: "25%", tool: false },
  { left: "74%", top: "42%", tool: true },
  { left: "53%", top: "50%", tool: false },
];

/**
 * Tactical live-map radar poster card for the Tampermonkey userscript.
 */
export function RadarScriptPosterCard() {
  return (
    <a
      href="/tools/dst-finders-feast-radar.user.js"
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#0D1630] p-7 shadow-[0_20px_48px_-28px_rgba(13,22,48,0.65)] transition-transform duration-300 hover:-translate-y-0.5 ${focusRing}`}
    >
      {/* Real Klei map close-up with night radar tint */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/tools/dst/events/finders-feast-2026/full-map.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-[76%_42%] opacity-65 transition-transform duration-700 group-hover:scale-110"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,21,48,0.42)_0%,rgba(12,21,48,0.68)_52%,rgba(10,17,38,0.95)_100%)]"
      />

      {/* Floating miniature radar HUD preview */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#0C142B]/80 px-3 py-1 text-[11px] font-semibold tabular-nums text-white/90 backdrop-blur-md"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
        <span>D1–D{EVENT_CONFIG.latestDay} · v{EVENT_CONFIG.radarVersion}</span>
      </div>

      {/* Glowing precision target beacons over map */}
      {RADAR_PINS.map((pin, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          style={{ left: pin.left, top: pin.top }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
        >
          {pin.tool && (
            <span className="absolute -inset-2.5 animate-ping rounded-full bg-[#FB7185]/55" />
          )}
          <span
            className={`relative block rounded-full border-2 border-white shadow-[0_0_14px_rgba(43,58,232,0.85)] ${
              pin.tool ? "h-3.5 w-3.5 bg-[#F43F5E]" : "h-3 w-3 bg-[#3B82F6]"
            }`}
          />
        </span>
      ))}

      <div className="relative z-10">
        <p className="text-xs font-semibold text-[#93C5FD]">油猴脚本 · 零权限开源</p>
        <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white">冬日寻宝精准雷达</h3>
        <p className="mt-1.5 text-sm text-white/78">
          装一次自动同步至第 31 天，免每日手动更新。
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD]">
          <span>安装脚本</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </a>
  );
}

/**
 * Collector holographic poster card for the 18-survivor 2.5D laser card gallery (/tools/live2d).
 */
export function HoloCardsPosterCard() {
  return (
    <Link
      href="/tools/live2d"
      data-umami-event="open-holo-cards-from-events"
      className={`group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#0B1020] p-7 shadow-[0_20px_48px_-28px_rgba(11,16,32,0.72)] transition-transform duration-300 hover:-translate-y-0.5 ${focusRing}`}
    >
      {/* Subtle prismatic holographic aurora background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_22%,rgba(56,189,248,0.34),transparent_52%),radial-gradient(circle_at_78%_28%,rgba(244,63,94,0.3),transparent_54%),linear-gradient(145deg,#0d152a_0%,#151029_55%,#090d19_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 mix-blend-color-dodge bg-[repeating-linear-gradient(122deg,rgba(255,60,172,0.45)_0%,rgba(255,230,0,0.4)_18%,rgba(0,245,160,0.45)_38%,rgba(56,189,248,0.5)_58%,rgba(167,139,250,0.45)_78%,rgba(255,60,172,0.45)_100%)]"
      />

      {/* Fanned 3-Card Miniature Official Klei Portrait Showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-5 flex items-center justify-center"
      >
        <div className="relative h-[146px] w-[240px]">
          <div className="absolute top-3 left-2 flex h-[126px] w-[92px] -rotate-12 items-center justify-center rounded-xl border border-white/25 bg-[#121a30]/90 p-1.5 shadow-xl transition-transform duration-500 group-hover:-translate-x-2 group-hover:-rotate-[16deg]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/tools/live2d/official/willow.png" alt="" className="max-h-full max-w-full object-contain" />
          </div>
          <div className="absolute top-3 right-2 flex h-[126px] w-[92px] rotate-12 items-center justify-center rounded-xl border border-white/25 bg-[#1a132c]/90 p-1.5 shadow-xl transition-transform duration-500 group-hover:translate-x-2 group-hover:rotate-[16deg]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/tools/live2d/official/wanda.png" alt="" className="max-h-full max-w-full object-contain" />
          </div>
          <div className="relative z-10 mx-auto flex h-[138px] w-[102px] items-center justify-center rounded-xl border border-sky-300/60 bg-[linear-gradient(145deg,#183154,#0d1426)] p-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-105">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/tools/live2d/official/wilson.png" alt="" className="max-h-full max-w-full object-contain" />
          </div>
        </div>
      </div>

      {/* Bottom dark vignette for clean legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,24,0.08)_0%,rgba(8,12,24,0.52)_54%,rgba(7,10,20,0.95)_100%)]"
      />

      <div className="relative z-10">
        <p className="text-xs font-semibold text-[#7DD3FC]">全 18 角色 · 4 种镭射工艺</p>
        <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white">饥荒立体镭射典藏卡</h3>
        <p className="mt-1.5 text-sm text-white/78">
          官方立绘破框立体视差、体感反光、全屏壁纸与 .moc3 预览。
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7DD3FC]">
          <span>打开卡册</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/**
 * Torchlit ancient-ruins poster card for the permanent Cyclum & Metheus secret web puzzles (/tools/dst/puzzles).
 */
export function SecretPuzzlesPosterCard() {
  return (
    <Link
      href="/tools/dst/puzzles"
      className={`group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#16100C] p-7 shadow-[0_20px_48px_-28px_rgba(22,16,12,0.72)] transition-transform duration-300 hover:-translate-y-0.5 ${focusRing}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_28%,rgba(232,164,60,0.34),transparent_54%),radial-gradient(circle_at_24%_30%,rgba(147,96,216,0.26),transparent_54%),linear-gradient(155deg,#1d140e_0%,#140f17_55%,#0e0a08_100%)] transition-transform duration-700 group-hover:scale-105"
      />

      {/* Maxwell + Gothic Firepit torchlit vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-4 flex items-end justify-center gap-3"
      >
        <div className="relative mb-2 flex flex-col items-center">
          <span className="mb-[-18px] h-16 w-16 rounded-full bg-[radial-gradient(circle,#FFF2B2_0%,#F59E0B_44%,rgba(245,158,11,0)_74%)] blur-[3px]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/tools/dst/cast/firepit-bowl-gothic.png"
            alt=""
            className="relative z-10 h-12 w-auto object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.7)]"
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tools/dst/cast/maxwell-original-in-game.png"
          alt=""
          className="h-[146px] w-[104px] object-cover object-left drop-shadow-[0_14px_18px_rgba(0,0,0,0.68)] transition-transform duration-500 group-hover:-translate-y-1"
        />
      </div>

      {/* Subtle 3x2 ancient rune dots accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 grid grid-cols-3 gap-1.5 rounded-xl border border-[#e6be78]/25 bg-black/40 p-2 backdrop-blur-sm"
      >
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <span
            key={n}
            className="flex h-4 w-4 items-center justify-center rounded bg-[#e6a43c]/25 font-mono text-[9px] font-bold text-[#ffd87d]"
          >
            {n}
          </span>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,11,8,0.06)_0%,rgba(16,11,8,0.5)_54%,rgba(14,10,7,0.95)_100%)]"
      />

      <div className="relative z-10">
        <p className="text-xs font-semibold text-[#F6CA86]">永久常驻 · 3 件免费专属皮肤</p>
        <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white">循回 & 远古双解密助手</h3>
        <p className="mt-1.5 text-sm text-white/78">
          悲惨火把密语清单 + 远古棋盘 6 格算法求解器与宝箱指令。
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F6CA86]">
          <span>开始解密</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
