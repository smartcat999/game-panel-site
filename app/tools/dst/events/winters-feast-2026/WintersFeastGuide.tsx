"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import LogoMark from "@/app/components/LogoMark";
import { LATEST_FINDERS_FEAST_HREF } from "../../_lib/events";
import { ArtTitle } from "./ArtTitle";
import g from "./guide.module.css";

const IMG = "/images/tools/dst/events/winters-feast-2026/items/";
const CAST = "/images/tools/dst/cast/";

const SKATING_HATS = [
  {
    id: "frost",
    name: "冰霜鱼鳍帽",
    tagline: "全年可用 · 踩海面直接滑冰",
    specs: ["霜颚第 6 次重鱼", "60 保暖", "喂冰块无限修"],
    img: `${IMG}frosted-fin-cap.png`,
    sourceImg: `${IMG}frostjaw.png`,
    canRepair: true,
  },
  {
    id: "elf",
    name: "精灵帽",
    tagline: "冬季盛宴限定 · 轻快跨海探图",
    specs: ["蜡烛活动掉落", "60 保暖", "限时 8 天"],
    img: `${IMG}elf-cap.png`,
    sourceImg: null,
    canRepair: false,
  },
] as const;

const CANDLE_GEAR = [
  {
    id: "armor",
    name: "响铃护甲",
    img: `${IMG}chiming-armor.png`,
    recipe: "4 蛛丝 + 4 响壳甲壳",
    stat: "80% 减伤 · 525 耐久 · 60 保暖",
  },
  {
    id: "humdinger",
    name: "响铃器",
    img: `${IMG}humdinger.png`,
    recipe: "1 金块 + 2 牛毛 + 3 响壳甲壳",
    stat: "6 次耐久 · 摇铃逗虫群",
  },
  {
    id: "wingding",
    name: "甲壳风铃",
    img: `${IMG}wingding.png`,
    recipe: "1 金块 + 1 蛛丝 + 1 响壳甲壳",
    stat: "可摆放 · 节日发声风铃",
  },
  {
    id: "stocking",
    name: "圣诞袜",
    img: `${IMG}stocking.png`,
    recipe: "1 针线包 + 4 牛毛",
    stat: "一次 4 只 · 自带 4 款免费皮肤",
  },
] as const;

const REWARD_LINKS = [
  {
    id: "wintersale",
    title: "2026 Steam 冬促",
    tag: "新",
    amount: "+750 点",
    url: "https://accounts.klei.com/link/WinterSale2026",
  },
  {
    id: "holidays",
    title: "2026 冬季盛宴",
    tag: "新",
    amount: "+1,000 点",
    url: "https://accounts.klei.com/link/HappyHolidays2026",
  },
  {
    id: "newhome",
    title: "祝贺新家纪念",
    tag: "",
    amount: "+1,000 点",
    url: "https://accounts.klei.com/link/CongratsNewhome",
  },
  {
    id: "kleifest",
    title: "2026 科雷节订阅",
    tag: "",
    amount: "+1,013 点",
    url: "https://accounts.klei.com/link/NewsletterKleiFest2026",
  },
  {
    id: "20years",
    title: "科雷 20 周年感谢",
    tag: "",
    amount: "+1,013 点",
    url: "https://accounts.klei.com/link/ThankYouFor20Years",
  },
] as const;

const PERMANENT_LINKS = [
  { title: "周年隐藏 +1,700 点", url: "https://accounts.klei.com/link/4e19872e-5277-9ed6-6527-63901d70d90b" },
  { title: "常驻点数 +850 点", url: "https://accounts.klei.com/link/gimmepointsplz" },
  { title: "常驻线轴 +450 线轴", url: "https://accounts.klei.com/link/gimmesomespool" },
] as const;

const STORAGE_KEY = "gp_wf2026_claimed_v1";

export function WintersFeastGuide() {
  const reduce = useReducedMotion();
  const frostRef = useRef<HTMLElement>(null);
  const { scrollYProgress: frostProgress } = useScroll({
    target: frostRef,
    offset: ["start end", "end start"],
  });
  const frostArtY = useTransform(frostProgress, [0, 1], reduce ? [0, 0] : [36, -36]);
  const frostSharkY = useTransform(frostProgress, [0, 1], reduce ? [0, 0] : [56, -20]);

  const [hatIdx, setHatIdx] = useState(0);
  const [repairCount, setRepairCount] = useState(0);
  const [candleLit, setCandleLit] = useState(true);
  const [gearIdx, setGearIdx] = useState(0);
  const [claimed, setClaimed] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setClaimed(parsed.filter((x): x is string => typeof x === "string"));
      }
    } catch {
      // ignore storage errors
    }

    // Support direct deep-links like ?section=points / ?section=skating / ?section=candle / ?section=drops
    const params = new URLSearchParams(window.location.search);
    const sec = params.get("section")?.toLowerCase();
    const targetId =
      sec === "points" || sec === "rewards"
        ? "rewards"
        : sec === "skating" || sec === "candle" || sec === "drops"
          ? sec
          : null;
    if (targetId) {
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, []);

  function markClaimed(id: string) {
    setClaimed((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  const activeHat = SKATING_HATS[hatIdx];
  const activeGear = CANDLE_GEAR[gearIdx];

  return (
    <div id="guide" className={g.editorialRoot}>
      {/* Subtle Right-Edge Chapter Navigation Dots */}
      <nav aria-label="章节导航" className={g.chapterRail}>
        {[
          { href: "#skating", label: "踏冰而行" },
          { href: "#candle", label: "烛火守夜" },
          { href: "#drops", label: "冬夜珍藏" },
          { href: "#rewards", label: "免费点数" },
        ].map((c) => (
          <a key={c.href} href={c.href} className={g.railDot} aria-label={c.label}>
            <span>{c.label}</span>
            <i />
          </a>
        ))}
      </nav>

      {/* =================================================
          CHAPTER 1: FROZEN HORIZON — UNBOXED HERO SPLIT
         ================================================= */}
      <section ref={frostRef} id="skating" className={`${g.frostChapter} scroll-mt-4`}>
        <div className={g.frostBackdrop} aria-hidden="true" />
        <span className={g.chapterWatermark} aria-hidden="true">冰</span>

        <div className="mx-auto grid w-full max-w-[1220px] items-center gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:gap-16">
          {/* Editorial Copy & Minimal Underline Switcher */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start text-left"
          >
            <ArtTitle
              as="h2"
              text="踏冰而行"
              tone="frost"
              className="text-6xl leading-[1.08] tracking-wider sm:text-7xl lg:text-8xl"
            />
            <p className="mt-4 pl-1 text-lg text-[#a9cce2] sm:text-xl">{activeHat.tagline}</p>

            {/* Minimal Underline Tabs — Zero Boxed Buttons */}
            <div className="mt-9 flex items-center gap-8 border-b border-white/10">
              {SKATING_HATS.map((hat, idx) => (
                <button
                  key={hat.id}
                  type="button"
                  data-active={hatIdx === idx}
                  onClick={() => setHatIdx(idx)}
                  className={`${g.display} ${g.tabLine}`}
                >
                  {hat.name}
                </button>
              ))}
            </div>

            {/* Clean Hairline Spec Row — Zero Pill Clutter, Zero Tab Shift */}
            <div className="mt-7 flex min-h-[28px] flex-wrap items-center gap-y-2 text-sm font-medium text-[#d5eaf8] sm:text-base">
              {activeHat.specs.map((spec, i) => (
                <span key={spec} className="inline-flex items-center">
                  {i > 0 && <span className="mx-3.5 text-[#7dd3fc]/40">|</span>}
                  {spec}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Unboxed Monumental Floating Art Stage with Parallax */}
          <div className="relative flex h-[340px] items-center justify-center sm:h-[430px]">
            <div className={g.iceFloor} aria-hidden="true" />
            {repairCount > 0 && activeHat.canRepair && (
              <span key={`ripple-${repairCount}`} className={g.iceRipple} aria-hidden="true" />
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeHat.id}
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="relative flex items-center justify-center"
              >
                {activeHat.sourceImg && (
                  <motion.img
                    src={activeHat.sourceImg}
                    alt="霜颚"
                    style={{ y: frostSharkY }}
                    loading="lazy"
                    decoding="async"
                    className="-mr-12 block h-56 w-56 object-contain opacity-90 drop-shadow-[0_24px_38px_rgba(6,24,42,0.85)] sm:-mr-14 sm:h-72 sm:w-72 lg:h-80 lg:w-80"
                  />
                )}
                <motion.img
                  key={`${activeHat.id}-${repairCount}`}
                  src={activeHat.img}
                  alt={activeHat.name}
                  style={{ y: frostArtY }}
                  onClick={activeHat.canRepair ? () => setRepairCount((n) => n + 1) : undefined}
                  initial={repairCount > 0 && activeHat.canRepair ? { scale: 0.84, rotate: -9 } : false}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  loading="lazy"
                  decoding="async"
                  className={`relative z-10 block h-56 w-56 object-contain drop-shadow-[0_28px_42px_rgba(56,189,248,0.34)] sm:h-72 sm:w-72 lg:h-80 lg:w-80 ${
                    activeHat.canRepair ? "cursor-pointer" : ""
                  }`}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =================================================
          CHAPTER 2: CANDLELIT ALTAR — INTERACTIVE THEATER
         ================================================= */}
      <section id="candle" data-lit={candleLit} className={`${g.candleChapter} scroll-mt-4`}>
        <div className={g.candleAura} aria-hidden="true" />
        <span className={g.chapterWatermarkWarm} aria-hidden="true">烛</span>

        <div className="mx-auto flex w-full max-w-[1220px] flex-col gap-14">
          {/* Top Atmospheric Candle Ritual Row */}
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="flex flex-col items-start text-left">
              <ArtTitle
                as="h2"
                text="烛火守夜"
                tone="ember"
                className="text-6xl leading-[1.08] tracking-wider sm:text-7xl lg:text-8xl"
              />
              <p className="mt-4 pl-1 text-base text-[#d5c1a0] sm:text-lg">
                1 石砖 + 1 蜂蜡 + 1 节日欢愉 · 点亮蜡烛引出铃铛嗡嗡虫，掉响壳甲壳
              </p>

              {/* Clickable Unboxed Candle + Summoned Bug Stage */}
              <div className="mt-8 flex items-center gap-8 sm:gap-12">
                <button
                  type="button"
                  onClick={() => setCandleLit((v) => !v)}
                  aria-label={candleLit ? "吹灭冬季蜡烛" : "点燃冬季蜡烛"}
                  className="group relative flex flex-col items-center cursor-pointer"
                >
                  {candleLit && <span className={g.flameHalo} aria-hidden="true" />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${IMG}candle.png`}
                    alt="冬季盛宴蜡烛"
                    loading="lazy"
                    decoding="async"
                    className={`relative z-10 block h-40 w-36 object-contain transition duration-500 group-hover:scale-105 sm:h-48 sm:w-40 ${
                      candleLit ? "brightness-110 drop-shadow-[0_18px_28px_rgba(255,176,56,0.4)]" : "brightness-60 saturate-50"
                    }`}
                  />
                </button>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}bell-hum-bug.png`}
                  alt="铃铛嗡嗡虫"
                  loading="lazy"
                  decoding="async"
                  className={`block h-36 w-36 object-contain transition duration-500 sm:h-44 sm:w-44 ${
                    candleLit
                      ? `${g.bugFloat} opacity-100 drop-shadow-[0_16px_28px_rgba(147,197,253,0.3)]`
                      : "opacity-20 grayscale"
                  }`}
                />
              </div>
            </div>

            {/* Right: Unboxed Floating Spotlight Craftable + Frameless Dock */}
            <div className="flex flex-col items-center">
              <div className="relative flex h-[320px] w-full flex-col items-center justify-center sm:h-[360px]">
                <div className={g.spotlightFloor} aria-hidden="true" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeGear.id}
                    initial={reduce ? false : { opacity: 0, y: 18, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, y: -12, scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 200, damping: 22 }}
                    className="relative z-10 flex flex-col items-center text-center"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeGear.img}
                      alt={activeGear.name}
                      loading="lazy"
                      decoding="async"
                      className="block h-44 w-44 object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.75)] sm:h-52 sm:w-52"
                    />
                    <ArtTitle
                      as="h3"
                      text={activeGear.name}
                      tone="gold"
                      subtle
                      className="mt-4 text-4xl sm:text-5xl"
                    />
                    <p className="mt-2 text-sm font-semibold text-[#ffd787]">{activeGear.recipe}</p>
                    <p className="mt-1 text-sm text-[#c8baa5]">{activeGear.stat}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Frameless 4-Sprite Gallery Dock */}
              <div className="mt-6 flex flex-wrap items-end justify-center gap-4 border-t border-white/10 pt-5 sm:gap-8">
                {CANDLE_GEAR.map((gear, idx) => (
                  <button
                    key={gear.id}
                    type="button"
                    data-active={gearIdx === idx}
                    onClick={() => setGearIdx(idx)}
                    className={g.dockItem}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={gear.img}
                      alt={gear.name}
                      loading="lazy"
                      decoding="async"
                      className="block h-14 w-14 object-contain sm:h-16 sm:w-16"
                    />
                    <span className={`${g.display} text-sm text-[#f7e7c8]`}>{gear.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          CHAPTER 3: ASYMMETRIC MAGAZINE EDITORIAL SPREAD
         ================================================= */}
      <section id="drops" className={`${g.galleryChapter} scroll-mt-4`}>
        {/* Part A: Full-Bleed Cinema Still for Live Drop */}
        <div className={g.cinemaBleed}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${IMG}twitch-drop.png`}
            alt="爬行捕鸟陷阱"
            loading="lazy"
            decoding="async"
            className={g.cinemaImg}
          />
          <div className={g.cinemaScrim} aria-hidden="true" />
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 mx-auto w-full max-w-[1220px] px-5 py-14 text-left"
          >
            <ArtTitle
              as="h2"
              text="爬行捕鸟陷阱"
              tone="gold"
              subtle
              className="text-5xl leading-tight sm:text-7xl"
            />
            <p className="mt-3 text-base text-[#e3d3b6] sm:text-lg">
              B站 / 斗鱼看播满 3 小时永久免费领 · 截止 2027 年 1 月 15 日
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-semibold">
              <a
                href="http://klei.gg/currentdrop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-[#ffd98f] pb-1 text-[#ffd98f] transition hover:text-white"
              >
                官方掉落说明 <ArrowUpRight className="size-4" />
              </a>
              <a
                href="https://accounts.klei.com/account/info"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-white/35 pb-1 text-[#f3e6cf] transition hover:border-white hover:text-white"
              >
                绑定直播账号 <ArrowUpRight className="size-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Part B: Unboxed Floating Art Duo (Zero Borders!) */}
        <div className="mx-auto mt-16 grid w-full max-w-[1220px] items-center gap-16 px-5 md:grid-cols-2 lg:mt-24">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex h-64 w-full items-center justify-center sm:h-72">
              <div className={g.artHaloWarm} aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}free-attire.png`}
                alt="5 件免费圣诞皮肤"
                loading="lazy"
                decoding="async"
                className="relative z-10 block max-h-60 max-w-[92%] object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.7)] sm:max-h-68"
              />
            </div>
            <ArtTitle as="h3" text="5 件圣诞装免费穿" tone="ivory" subtle className="mt-4 text-4xl" />
            <p className="mt-2 text-sm text-[#cbbda6]">更新登录即穿 · 圣诞大衣与裙装另有永久版</p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="flex flex-col items-center text-center md:mt-14"
          >
            <div className="relative flex h-64 w-full items-center justify-center sm:h-72">
              <div className={g.artHaloPlum} aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}dessert-chests.png`}
                alt="甜点皮肤箱"
                loading="lazy"
                decoding="async"
                className="relative z-10 block max-h-60 max-w-[92%] object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.7)] sm:max-h-68"
              />
            </div>
            <ArtTitle as="h3" text="甜点皮肤箱 & 新手包" tone="ivory" subtle className="mt-4 text-4xl" />
            <p className="mt-2 text-sm text-[#cbbda6]">商城上新 · 活动期间稀有礼物掉率大幅提升</p>
          </motion.div>
        </div>

        {/* Part C: Unboxed Floating Trinket Pair + Single Whisper Line */}
        <div className="mx-auto mt-20 w-full max-w-[1040px] px-5">
          <div className="grid gap-12 border-t border-white/10 pt-14 sm:grid-cols-2">
            <div className="flex items-center justify-center gap-6 sm:justify-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}chilled-amulet.png`}
                alt="寒冰护符"
                loading="lazy"
                decoding="async"
                className="block h-28 w-28 shrink-0 object-contain drop-shadow-[0_14px_26px_rgba(125,211,252,0.3)]"
              />
              <div className="text-left">
                <h3 className={`${g.display} text-2xl text-[#d6f0ff]`}>寒冰护符变随身冰箱</h3>
                <p className="mt-1.5 text-sm text-[#a6c1d4]">随身保鲜食物 · 背包冰块不化</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 sm:justify-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}pearl-tea-shop.png`}
                alt="珍珠茶馆"
                loading="lazy"
                decoding="async"
                className="block h-28 w-28 shrink-0 object-contain drop-shadow-[0_14px_26px_rgba(255,204,112,0.28)]"
              />
              <div className="text-left">
                <h3 className={`${g.display} text-2xl text-[#ffe3a3]`}>珍珠茶馆冬季上新</h3>
                <p className="mt-1.5 text-sm text-[#cfbda1]">季节限定节日欢愉茶 · 圣诞建筑外观</p>
              </div>
            </div>
          </div>

          <p className="mt-12 text-center text-sm tracking-wide text-[#a79c8c]">
            节食与糖果可堆叠<span className="mx-3 text-[#f3c579]/50">✦</span>
            克劳斯袋掉 5 根鹅毛<span className="mx-3 text-[#f3c579]/50">✦</span>
            香蕉料理换猴女王<span className="mx-3 text-[#f3c579]/50">✦</span>
            出海拾取巨型漩涡地图
          </p>
        </div>
      </section>

      {/* =================================================
          CHAPTER 4: MONUMENTAL FINALE & LUMINOUS LEDGER
         ================================================= */}
      <section id="rewards" className={`${g.finaleChapter} scroll-mt-4`}>
        <div className={g.finaleBackdrop} aria-hidden="true" />

        <div className="mx-auto w-full max-w-[920px]">
          {/* Monumental Typographic Centerpiece */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65 }}
            className="text-center"
          >
            <ArtTitle
              as="div"
              text="+4,776"
              tone="gold"
              subtle
              className="text-7xl leading-none sm:text-8xl lg:text-[128px]"
            />
            <ArtTitle
              as="h2"
              text="2026 免费科雷点数直领"
              tone="ivory"
              subtle
              className="mt-4 text-3xl sm:text-4xl"
            />
            <p className="mt-2 text-sm text-[#bfae95]">
              浏览器登录科雷账号点开即领，无需兑换码 · 已点开 {claimed.length} / {REWARD_LINKS.length}
            </p>
          </motion.div>

          {/* Frameless Hairline Interactive Ledger */}
          <div className="mt-12">
            {REWARD_LINKS.map((item) => {
              const isClaimed = claimed.includes(item.id);
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-claimed={isClaimed}
                  onClick={() => markClaimed(item.id)}
                  className={g.ledgerRow}
                >
                  <div className="flex items-center gap-3">
                    <span className={`${g.display} text-xl text-[#fff3d6] sm:text-2xl`}>{item.title}</span>
                    {isClaimed ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#86efac]">
                        <Check className="size-3.5" /> 已点开
                      </span>
                    ) : (
                      item.tag && (
                        <span className="text-xs font-bold tracking-wider text-[#ffd27d]">{item.tag}</span>
                      )
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className={`${g.display} text-xl text-[#ffd580] sm:text-2xl`}>{item.amount}</span>
                    <ArrowUpRight className="size-4 text-[#f3c579]/70" />
                  </div>
                </a>
              );
            })}
          </div>

          {/* Clean Editorial Footer Strip: Steam Sale + Permanent Links + Finder's Feast CTA */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-8 text-sm">
            <a
              href="https://store.steampowered.com/app/322330/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#bae6fd] transition hover:text-white"
            >
              Steam 冬促本体 5 折 ¥12（买一送一，至 1/5） <ArrowUpRight className="size-4" />
            </a>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#cbbda6]">
              {PERMANENT_LINKS.map((p) => (
                <a
                  key={p.title}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#ffd98f]"
                >
                  {p.title} ↗
                </a>
              ))}
              <a
                href="https://accounts.klei.com/account/rewards"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#ffdf99] transition hover:text-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${CAST}firepit-bowl-homestyle.png`}
                  alt="0 点数火坑皮肤"
                  loading="lazy"
                  decoding="async"
                  className="block h-5 w-5 object-contain"
                />
                0 点数火坑皮肤 ↗
              </a>
            </div>
          </div>

          {/* Grand Closing Cross-link */}
          <div className="mt-12 flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="text-center sm:text-left">
              <h3 className={`${g.display} text-2xl text-[#fff3d6]`}>2026 冬日寻宝 4K 标点图</h3>
              <p className="mt-1 text-sm text-[#b9a890]">已更新至第 29 天 · 补领至 2027 年 2 月底</p>
            </div>
            <Link href={LATEST_FINDERS_FEAST_HREF} className={g.ctaPrimary}>
              前往寻宝地图 <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Subtle GamePanel Homepage Return Strip */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <LogoMark className="h-6 w-6 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#f3e6cf]">想和朋友自建饥荒联机服？</p>
                <p className="text-xs text-[#a99882]">开源免费面板 GamePanel · 一键开服、模组管理与定时存档备份</p>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.05] px-4 text-xs font-semibold text-[#f5e7cb] transition hover:border-[#f7cb75] hover:text-[#ffe19c]"
            >
              进入 GamePanel 首页 <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
