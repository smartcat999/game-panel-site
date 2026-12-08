"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F7FD]";

const FEAST_SKINS = [
  { day: 1, name: "礼品包装木甲", img: "/images/tools/dst/events/finders-feast-2026/skins/day1-skin.png" },
  { day: 2, name: "尤尔节日背包", img: "/images/tools/dst/events/finders-feast-2026/skins/day2-skin.png" },
  { day: 3, name: "槲寄生飞弹", img: "/images/tools/dst/events/finders-feast-2026/skins/day3-skin.png" },
  { day: 4, name: "节日毛刷", img: "/images/tools/dst/events/finders-feast-2026/skins/day4-skin.png" },
  { day: 5, name: "600 科雷点数", img: "/images/tools/dst/events/finders-feast-2026/skins/day5-skin.png" },
  { day: 6, name: "拐杖糖营火", img: "/images/tools/dst/events/finders-feast-2026/skins/day6-skin.png" },
  { day: 7, name: "礼物制图桌", img: "/images/tools/dst/events/finders-feast-2026/skins/day7-skin.png" },
  { day: 8, name: "节庆绒毛猫帽", img: "/images/tools/dst/events/finders-feast-2026/skins/day8-skin.png" },
];

/**
 * Full-bleed Nordic twilight poster card for the 2026 DST Winter Finder's Feast.
 * Combines real stitched Klei island art, looming Deerclops shadow, front-pose
 * Snowfallen diorama, and an interactive daily skin hover ribbon.
 */
export function FeastHeroPosterCard() {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const activeSkin = hoveredDay ? FEAST_SKINS[hoveredDay - 1] : FEAST_SKINS[FEAST_SKINS.length - 1];

  return (
    <Link
      href="/tools/dst/events/finders-feast-2026"
      className={`group relative block overflow-hidden rounded-[26px] bg-[#121D42] shadow-[0_24px_60px_-28px_rgba(18,29,66,0.55)] transition-transform duration-300 hover:-translate-y-0.5 ${focusRing}`}
    >
      {/* Full-bleed real island backdrop tinted in GamePanel's twilight cobalt */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/tools/dst/events/finders-feast-2026/full-map.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] object-cover object-[32%_68%] opacity-40 transition-transform duration-700 ease-out group-hover:scale-[1.11]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(104deg,rgba(13,21,50,0.95)_0%,rgba(22,36,84,0.86)_48%,rgba(43,58,232,0.42)_100%)]"
      />
      {/* Subtle frost aurora bloom on the right stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-16 h-[340px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(165,186,255,0.28)_0%,rgba(43,58,232,0)_70%)]"
      />

      <div className="relative z-10 grid min-h-[340px] grid-cols-1 items-center gap-6 px-7 py-8 sm:min-h-[370px] sm:px-11 sm:py-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-8">
        {/* Left editorial typography + interactive 7-skin prize strip */}
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#A8BCFF]">饥荒联机版 · 2026 冬日寻宝</p>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-[38px] sm:leading-[1.12]">
            全岛实景寻宝地图
          </h3>
          <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-white/78">
            D1 至 D8 免费皮肤实测坐标，4K 全岛地图自由缩放与官方原声。
          </p>

          {/* Interactive 7-Skin Prize Ribbon (hover to inspect each day's reward) */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {FEAST_SKINS.map((skin) => {
                const isSelected = activeSkin.day === skin.day;
                return (
                  <span
                    key={skin.day}
                    onMouseEnter={() => setHoveredDay(skin.day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-xl border p-1 backdrop-blur-md transition-[transform,background-color,border-color] duration-200 sm:h-10 sm:w-10 sm:p-1.5 ${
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

          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
            <span>进入寻宝地图</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>

        {/* Right layered shadow-puppet winter stage */}
        <div className="relative flex h-[235px] items-end justify-center sm:h-[285px]">
          {/* Looming giant Deerclops shadow silhouette */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/tools/dst/cast/deerclops.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 right-2 h-[250px] w-auto object-contain opacity-25 brightness-0 invert blur-[0.5px] transition-transform duration-700 group-hover:scale-[1.04] sm:h-[295px]"
          />
          {/* Festive Tree */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/tools/dst/cast/festive-tree.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-1/2 h-[205px] -translate-x-1/2 object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)] sm:h-[240px]"
          />
          {/* Snowfallen quartet with exact single-pose front crop */}
          <div className="relative z-10 flex origin-bottom scale-[0.76] items-end justify-center transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:scale-[0.94] lg:scale-100">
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
      </div>
    </Link>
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
        <span>D1–D8 · v2.2.4</span>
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
          在官方活动页按日高亮目标，定位自动还原缩放。
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD]">
          <span>安装脚本</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </a>
  );
}
