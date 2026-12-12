"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LATEST_FINDERS_FEAST_HREF, WINTERS_FEAST_HREF } from "@/app/tools/dst/_lib/events";
import { DAY_QUESTS, EVENT_CONFIG } from "@/app/tools/dst/events/finders-feast-2026/data";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F7FD]";

const FEAST_SKINS = DAY_QUESTS.filter(
  (q): q is typeof q & { rewardImage: string } => q.status === "unlocked" && Boolean(q.rewardImage)
).map((q) => ({ day: q.day, name: q.reward, img: q.rewardImage }));

export function WinterEventPosters() {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const activeSkin = hoveredDay ? FEAST_SKINS[hoveredDay - 1] : FEAST_SKINS[FEAST_SKINS.length - 1];
  const panel = "group relative isolate flex min-w-0 flex-col overflow-hidden px-6 py-7 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white lg:px-9 lg:py-9";
  const heading = "mt-2 text-[28px] font-bold leading-tight tracking-tight sm:text-[32px] lg:text-[36px]";
  const action = "mt-auto flex items-center gap-2 pt-6 text-sm font-semibold group-hover:underline underline-offset-4";

  return (
    <div className="grid gap-0.5 overflow-hidden rounded-[26px] bg-[#aebdd7] shadow-[0_24px_60px_-28px_rgba(18,29,66,0.55)] md:grid-cols-[1.12fr_1fr]">
      <Link href={LATEST_FINDERS_FEAST_HREF} className={`${panel} bg-[#121D42]`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={EVENT_CONFIG.fullMapImage}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[32%_68%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(13,21,50,.98),rgba(22,36,84,.82)_55%,rgba(26,48,125,.4))]" />
        <p className="text-[13px] font-semibold text-[#c4d3ff]">饥荒联机版 · 网页寻宝</p>
        <h3 className={heading}>全岛实景寻宝地图</h3>
        <p className="mt-2 text-sm leading-6 text-white/90">前 {EVENT_CONFIG.latestDay} 天的寻宝点位和每日奖励</p>
        <div className="mt-5">
          <div className="flex flex-wrap items-center gap-1 min-[360px]:gap-1.5 xl:gap-2">
            {FEAST_SKINS.map((skin) => {
              const isSelected = activeSkin.day === skin.day;
              return (
                <span
                  key={skin.day}
                  onMouseEnter={() => setHoveredDay(skin.day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  className={`inline-flex size-8 min-[360px]:size-[34px] items-center justify-center rounded-xl border p-1 backdrop-blur-md motion-safe:transition-[transform,background-color,border-color] duration-200 xl:h-10 xl:w-10 xl:p-1.5 ${
                    isSelected
                      ? "-translate-y-1 border-white/55 bg-white/22 shadow-[0_8px_18px_-6px_rgba(0,0,0,0.45)]"
                      : "border-white/15 bg-white/10 hover:-translate-y-0.5 hover:bg-white/16"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={skin.img}
                    alt={skin.name}
                    className="max-h-full max-w-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
                  />
                </span>
              );
            })}
          </div>
          <p className="mt-2.5 text-xs tabular-nums text-[#C4D3FF]">
            第 {activeSkin.day} 日奖励：{activeSkin.name}
          </p>
        </div>

        <span className={action}>进入寻宝地图 <ArrowRight size={16} /></span>
      </Link>

      <Link href={WINTERS_FEAST_HREF} className={`${panel} @container min-h-[286px] bg-[radial-gradient(ellipse_at_85%_64%,#7690b4_0%,#314770_48%,#101d3a_98%)]`}>
        <p className="text-[13px] font-semibold text-[#d4e9ff]">饥荒联机版 · 游戏内活动</p>
        <h3 className={heading}>冬季盛宴</h3>
        <p className="mt-2 text-sm leading-6 text-white/95">
          <time dateTime="2026-12-18T02:00:00+08:00">北京时间 12 月 18 日凌晨 2 点</time>开启
        </p>
        <div aria-hidden="true" className="pointer-events-none absolute -right-3 bottom-1 -z-10 flex h-[220px] w-[400px] origin-bottom-right scale-[.6] items-end justify-center @[270px]:scale-[.68] @[380px]:right-0 @[380px]:scale-[.8] @[460px]:scale-100">
          {/* Looming giant Deerclops shadow silhouette */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/tools/dst/cast/deerclops.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 right-2 h-[250px] w-auto object-contain opacity-25 brightness-0 invert blur-[0.5px] motion-safe:transition-transform duration-700 motion-safe:group-hover:scale-[1.04] sm:h-[310px]"
          />
          {/* Festive Tree */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/tools/dst/cast/festive-tree.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-[45%] h-[205px] -translate-x-1/2 object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)] @[460px]:h-[240px]"
          />
          {/* Snowfallen quartet with exact single-pose front crop */}
          <div className="relative z-10 flex origin-bottom scale-[0.94] items-end justify-center motion-safe:transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/tools/dst/cast/willow-snowfallen-in-game.png"
              alt="Willow"
              className="-mr-5 h-[168px] w-[118px] object-cover object-left drop-shadow-[0_14px_16px_rgba(0,0,0,0.48)]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/tools/dst/cast/wilson-snowfallen-in-game.png"
              alt="Wilson"
              className="relative z-10 h-[192px] w-[142px] object-cover object-left drop-shadow-[0_18px_22px_rgba(0,0,0,0.55)]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/tools/dst/cast/wendy-snowfallen-in-game.png"
              alt="Wendy"
              className="-ml-4 h-[168px] w-[118px] object-cover object-left drop-shadow-[0_14px_16px_rgba(0,0,0,0.48)]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/tools/dst/cast/snow-chester.png"
              alt="Snow Chester"
              className="relative z-20 -ml-4 mb-0.5 h-[60px] w-[66px] object-contain drop-shadow-[0_10px_12px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
        <span className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#ffdf99] underline-offset-4 group-hover:underline @[380px]:mt-auto">查看预告 <ArrowRight size={16} /></span>
      </Link>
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
