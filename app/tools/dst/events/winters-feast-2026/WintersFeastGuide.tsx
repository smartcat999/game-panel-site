"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Compass, Flame, Snowflake, Sparkles, Tag } from "lucide-react";
import { LATEST_FINDERS_FEAST_HREF } from "../../_lib/events";
import g from "./guide.module.css";

const IMG = "/images/tools/dst/events/winters-feast-2026/items/";
const CAST = "/images/tools/dst/cast/";

const SKATING_HATS = [
  {
    id: "frost",
    name: "冰霜鱼鳍帽",
    badge: "全年可用",
    img: `${IMG}frosted-fin-cap.png`,
    sourceImg: `${IMG}frostjaw.png`,
    sourceAlt: "霜颚",
    tags: ["霜颚第 6 次重鱼", "60 保暖", "喂冰块无限修"],
    canRepair: true,
  },
  {
    id: "elf",
    name: "精灵帽",
    badge: "盛宴限定",
    img: `${IMG}elf-cap.png`,
    sourceImg: null,
    sourceAlt: "",
    tags: ["蜡烛活动掉落", "60 保暖", "限时 8 天"],
    canRepair: false,
  },
] as const;

const CANDLE_GEAR = [
  {
    id: "armor",
    name: "响铃护甲",
    img: `${IMG}chiming-armor.png`,
    recipe: ["4 蛛丝", "4 响壳甲壳"],
    stats: ["80% 减伤", "525 耐久", "60 保暖"],
  },
  {
    id: "humdinger",
    name: "响铃器",
    img: `${IMG}humdinger.png`,
    recipe: ["1 金块", "2 牛毛", "3 响壳甲壳"],
    stats: ["6 次耐久", "摇铃逗虫群"],
  },
  {
    id: "wingding",
    name: "甲壳风铃",
    img: `${IMG}wingding.png`,
    recipe: ["1 金块", "1 蛛丝", "1 响壳甲壳"],
    stats: ["可摆放", "节日发声风铃"],
  },
  {
    id: "stocking",
    name: "圣诞袜",
    img: `${IMG}stocking.png`,
    recipe: ["1 针线包", "4 牛毛"],
    stats: ["一次 4 只", "自带 4 款皮肤"],
  },
] as const;

const QOL_CHIPS = [
  "节食 / 糖果可堆叠",
  "克劳斯袋掉 5 根鹅毛",
  "香蕉料理换猴女王",
  "新增巨型漩涡地图",
] as const;

const REWARD_LINKS = [
  {
    id: "wintersale",
    title: "冬促随机礼",
    amount: "实测 +750 点",
    badge: "新 · 冬促",
    url: "https://accounts.klei.com/link/WinterSale2026",
  },
  {
    id: "holidays",
    title: "冬季盛宴礼",
    amount: "+1,000 点",
    badge: "新 · 盛宴",
    url: "https://accounts.klei.com/link/HappyHolidays2026",
  },
  {
    id: "newhome",
    title: "祝贺新家礼",
    amount: "+1,000 点",
    badge: "有效",
    url: "https://accounts.klei.com/link/CongratsNewhome",
  },
  {
    id: "kleifest",
    title: "科雷节订阅礼",
    amount: "+1,013 点",
    badge: "有效",
    url: "https://accounts.klei.com/link/NewsletterKleiFest2026",
  },
  {
    id: "20years",
    title: "20 周年感谢礼",
    amount: "+1,013 点",
    badge: "有效",
    url: "https://accounts.klei.com/link/ThankYouFor20Years",
  },
] as const;

const PERMANENT_LINKS = [
  { title: "周年隐藏礼", amount: "+1,700 点", url: "https://accounts.klei.com/link/4e19872e-5277-9ed6-6527-63901d70d90b" },
  { title: "常驻点数礼", amount: "+850 点", url: "https://accounts.klei.com/link/gimmepointsplz" },
  { title: "常驻线轴礼", amount: "+450 线轴", url: "https://accounts.klei.com/link/gimmesomespool" },
] as const;

const STORAGE_KEY = "gp_wf2026_claimed_v1";

const deferredStyle = {
  contentVisibility: "auto" as const,
  containIntrinsicSize: "auto none auto 540px",
};

export function WintersFeastGuide() {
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
    <div id="guide" className={g.banquet}>
      <div className={g.inner}>
        {/* Carved Wood Anchor Nav */}
        <nav aria-label="盛宴长桌目录" className={g.ribbonNav}>
          {[
            { href: "#skating", label: "海上滑冰台" },
            { href: "#candle", label: "蜡烛制作台" },
            { href: "#drops", label: "盛宴珍藏墙" },
            { href: "#rewards", label: "科雷点数袋" },
          ].map((tab) => (
            <a key={tab.href} href={tab.href} className={g.ribbonTab}>
              {tab.label}
            </a>
          ))}
        </nav>

        {/* Module 1: Interactive Skating Hat Rink */}
        <section id="skating" className="scroll-mt-8" style={deferredStyle}>
          <div className={g.secHead}>
            <h2 className={g.secTitle}>海上滑冰台</h2>
            <span className={g.secBadge}>
              <Snowflake className="size-3.5 text-[#9bdcff]" />
              踩海面直接滑冰
            </span>
          </div>

          <div className={`${g.woodBoard} grid gap-5 p-5 md:grid-cols-[1.45fr_1fr] md:p-6`}>
            {/* Interactive Ice Rink Showcase */}
            <div className={`${g.iceStage} flex min-h-[290px] flex-col items-center justify-center p-6 sm:min-h-[330px]`}>
              <div className={g.iceGlint} aria-hidden="true" />
              <span className="absolute top-4 left-4 rounded-md border border-[#9bdcff]/45 bg-[#0b2336]/90 px-3 py-1 text-xs font-bold text-[#bae6fd]">
                {activeHat.badge}
              </span>

              <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-8">
                {activeHat.sourceImg && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeHat.sourceImg}
                      alt={activeHat.sourceAlt}
                      loading="lazy"
                      decoding="async"
                      className="block h-36 w-36 object-contain drop-shadow-[0_14px_26px_rgba(56,189,248,0.3)] sm:h-44 sm:w-44"
                    />
                    <span className="font-serif text-3xl font-black text-[#9bdcff]">→</span>
                  </>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={`${activeHat.id}-${repairCount}`}
                  src={activeHat.img}
                  alt={activeHat.name}
                  loading="lazy"
                  decoding="async"
                  className={`block h-36 w-36 object-contain drop-shadow-[0_14px_26px_rgba(125,211,252,0.4)] sm:h-44 sm:w-44 ${
                    repairCount > 0 && activeHat.canRepair ? g.repairBurst : g.skateFloat
                  }`}
                />
              </div>

              {activeHat.canRepair && (
                <button
                  type="button"
                  onClick={() => setRepairCount((n) => n + 1)}
                  className="relative z-10 mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#9bdcff]/60 bg-[#0d334c]/90 px-4 py-1.5 text-xs font-bold text-[#dcf4ff] shadow-lg transition hover:border-[#dcf4ff] hover:bg-[#134668]"
                >
                  <Snowflake className="size-3.5 text-[#7dd3fc]" />
                  {repairCount === 0 ? "试喂一块冰" : `冰块修满 ×${repairCount}`}
                </button>
              )}
            </div>

            {/* Right: DST Inventory Switcher + Parchment Spec Card */}
            <div className="flex flex-col justify-between gap-4">
              <div className="grid grid-cols-2 gap-3">
                {SKATING_HATS.map((hat, idx) => (
                  <button
                    key={hat.id}
                    type="button"
                    data-active={hatIdx === idx}
                    onClick={() => setHatIdx(idx)}
                    className={g.slot}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={hat.img}
                      alt={hat.name}
                      loading="lazy"
                      decoding="async"
                      className="block h-16 w-16 object-contain"
                    />
                    <span className={g.slotLabel}>{hat.name}</span>
                  </button>
                ))}
              </div>

              <div className={`${g.parchment} flex flex-1 flex-col justify-center gap-3 p-5`}>
                <h3 className="font-serif text-2xl font-black text-[#3a1f0e]">{activeHat.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {activeHat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#7c5024]/50 bg-[#fff5d8]/75 px-3 py-1 text-xs font-extrabold text-[#4b2a13]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Module 2: Interactive Candle Crafting Bench */}
        <section id="candle" className="scroll-mt-8" style={deferredStyle}>
          <div className={g.secHead}>
            <h2 className={g.secTitle}>冬季蜡烛制作台</h2>
            <span className={g.secBadge}>
              <Flame className="size-3.5 text-[#ffcf6e]" />
              点蜡烛打虫 · 做 4 件新装
            </span>
          </div>

          <div className={`${g.woodBoard} flex flex-col gap-5 p-5 md:p-6`}>
            {/* Interactive Candle Lighting Stage */}
            <div
              data-lit={candleLit}
              className={`${g.candleStage} grid items-center gap-5 p-5 md:grid-cols-[1fr_auto_1fr]`}
            >
              <div className="flex items-center justify-center gap-5">
                <div className="relative flex h-28 w-24 shrink-0 items-center justify-center">
                  {candleLit && <span className={`${g.flameGlow} -top-1 left-2`} aria-hidden="true" />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${IMG}candle.png`}
                    alt="冬季盛宴蜡烛"
                    loading="lazy"
                    decoding="async"
                    className={`relative z-10 block h-28 w-24 object-contain transition duration-300 ${
                      candleLit ? "brightness-110" : "brightness-75 saturate-75"
                    }`}
                  />
                </div>
                <div className="flex flex-col items-start gap-2">
                  <h3 className="font-serif text-xl font-black text-[#ffdf99]">冬季盛宴蜡烛</h3>
                  <span className={g.woodTag}>1 石砖 + 1 蜂蜡 + 1 节日欢愉</span>
                  <button
                    type="button"
                    onClick={() => setCandleLit((v) => !v)}
                    className={g.actionBtn}
                  >
                    <Flame className="size-3.5" />
                    {candleLit ? "已点燃 · 吹灭看看" : "点燃冬季蜡烛"}
                  </button>
                </div>
              </div>

              <span className="hidden font-serif text-3xl font-black text-[#f3c579] md:block">→</span>

              <div className="flex items-center justify-center gap-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}bell-hum-bug.png`}
                  alt="铃铛嗡嗡虫"
                  loading="lazy"
                  decoding="async"
                  className={`block h-28 w-28 shrink-0 object-contain drop-shadow-[0_10px_20px_rgba(147,197,253,0.3)] transition duration-300 ${
                    candleLit ? `${g.bugHover} opacity-100` : "opacity-35 grayscale"
                  }`}
                />
                <div className="flex flex-col items-start gap-2">
                  <h3 className="font-serif text-xl font-black text-[#bde0ff]">铃铛嗡嗡虫</h3>
                  <span className={g.woodTag}>{candleLit ? "掉响壳甲壳，做下方 4 件" : "先点亮左侧蜡烛引出"}</span>
                </div>
              </div>
            </div>

            {/* Interactive 4-Slot DST Crafting Rack + Parchment Blueprint */}
            <div className="grid gap-5 md:grid-cols-[1.05fr_1.2fr]">
              <div className="grid grid-cols-2 gap-3">
                {CANDLE_GEAR.map((gear, idx) => (
                  <button
                    key={gear.id}
                    type="button"
                    data-active={gearIdx === idx}
                    onClick={() => setGearIdx(idx)}
                    className={`${g.slot} min-h-[126px]`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={gear.img}
                      alt={gear.name}
                      loading="lazy"
                      decoding="async"
                      className="block h-20 w-20 object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.55)]"
                    />
                    <span className={g.slotLabel}>{gear.name}</span>
                  </button>
                ))}
              </div>

              <div className={`${g.parchment} flex flex-col items-center justify-center gap-4 p-6 text-center sm:flex-row sm:text-left`}>
                <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-xl border-2 border-[#7b5227]/40 bg-[#4b311a]/15 p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={activeGear.id}
                    src={activeGear.img}
                    alt={activeGear.name}
                    loading="lazy"
                    decoding="async"
                    className={`block h-32 w-32 object-contain drop-shadow-[0_10px_14px_rgba(40,20,8,0.45)] ${g.repairBurst}`}
                  />
                </div>
                <div className="flex flex-col items-center gap-3 sm:items-start">
                  <h3 className="font-serif text-3xl font-black text-[#3a1f0e]">{activeGear.name}</h3>
                  <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                    {activeGear.recipe.map((mat) => (
                      <span
                        key={mat}
                        className="rounded-md bg-[#842d21] px-3 py-1 text-xs font-extrabold text-[#fff2d4] shadow-sm"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                    {activeGear.stats.map((st) => (
                      <span
                        key={st}
                        className="rounded-md border border-[#7c5024]/50 bg-[#fff5d8]/75 px-2.5 py-1 text-xs font-bold text-[#4b2a13]"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Module 3: Feast Scrapbook Wall (Visual-dominant framed art + Trinkets) */}
        <section id="drops" className="scroll-mt-8" style={deferredStyle}>
          <div className={g.secHead}>
            <h2 className={g.secTitle}>盛宴珍藏墙</h2>
            <span className={g.secBadge}>
              <Sparkles className="size-3.5 text-[#ffd98f]" />
              皮肤掉落 · 实用加强
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* Streaming Drop */}
            <article className={g.scrapCard}>
              <div className="aspect-[16/10] w-full bg-[#1a130c]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}twitch-drop.png`}
                  alt="爬行捕鸟陷阱"
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-black text-[#fff0cb]">爬行捕鸟陷阱</h3>
                  <span className={g.woodTag}>看播 3 小时</span>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  <a
                    href="http://klei.gg/currentdrop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={g.actionBtn}
                  >
                    掉落规则 <ArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href="https://accounts.klei.com/account/info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#a58451]/70 bg-[#2b1e13] px-3.5 py-1.5 text-xs font-bold text-[#ffebbd] hover:border-[#ffd98f]"
                  >
                    绑 B站/斗鱼 <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </article>

            {/* 5 Free Festive Skins */}
            <article className={g.scrapCard}>
              <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-b from-[#251d16] to-[#19130e] p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}free-attire.png`}
                  alt="5 件免费圣诞皮肤"
                  loading="lazy"
                  decoding="async"
                  className="block max-h-full max-w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-4">
                <h3 className="font-serif text-xl font-black text-[#fff0cb]">5 件圣诞皮肤免费穿</h3>
                <div className="flex flex-wrap gap-2">
                  <span className={g.woodTag}>登录即穿</span>
                  <span className={g.woodTag}>大衣 / 裙装有永久版</span>
                </div>
              </div>
            </article>

            {/* Dessert Chests */}
            <article className={g.scrapCard}>
              <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-b from-[#261c22] to-[#181216] p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}dessert-chests.png`}
                  alt="甜点皮肤箱"
                  loading="lazy"
                  decoding="async"
                  className="block max-h-full max-w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-4">
                <h3 className="font-serif text-xl font-black text-[#fff0cb]">甜点皮肤箱 &amp; 新手包</h3>
                <div className="flex flex-wrap gap-2">
                  <span className={g.woodTag}>商城上新</span>
                  <span className={g.woodTag}>稀有礼物掉率提升</span>
                </div>
              </div>
            </article>
          </div>

          {/* 2 Tactile Pocket Trinkets + Carved Wood Buff Strip */}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className={`${g.woodBoard} flex items-center gap-5 p-4 sm:p-5`}>
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-[#9bdcff]/35 bg-[#122638] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}chilled-amulet.png`}
                  alt="寒冰护符"
                  loading="lazy"
                  decoding="async"
                  className="block h-20 w-20 object-contain"
                />
              </div>
              <div className="flex flex-col items-start gap-2">
                <h3 className="font-serif text-xl font-black text-[#bae6fd]">寒冰护符变随身冰箱</h3>
                <span className={g.woodTag}>食物保鲜 · 冰块不化</span>
              </div>
            </div>

            <div className={`${g.woodBoard} flex items-center gap-5 p-4 sm:p-5`}>
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-[#f3c579]/35 bg-[#2a1d13] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}pearl-tea-shop.png`}
                  alt="珍珠茶馆"
                  loading="lazy"
                  decoding="async"
                  className="block h-20 w-20 object-contain"
                />
              </div>
              <div className="flex flex-col items-start gap-2">
                <h3 className="font-serif text-xl font-black text-[#ffd98f]">珍珠茶馆冬季上新</h3>
                <span className={g.woodTag}>节日欢愉茶 · 圣诞外观</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 rounded-xl border border-[#8e6c3d]/45 bg-[#21160e]/90 px-4 py-3.5">
            <span className="font-serif text-sm font-black text-[#ffdf99]">更多加强</span>
            {QOL_CHIPS.map((label) => (
              <span key={label} className={g.woodTag}>
                {label}
              </span>
            ))}
          </div>
        </section>

        {/* Module 4: Wax-Sealed Klei Point Vouchers with Claimed Stamp */}
        <section id="rewards" className="scroll-mt-8" style={deferredStyle}>
          <div className={g.secHead}>
            <h2 className={g.secTitle}>免费科雷点数袋</h2>
            <span className={g.secBadge}>共 +4,776 点 · 无需兑换码</span>
            <span className={g.secBadge}>
              已点开 {claimed.length} / {REWARD_LINKS.length} 张
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                  className={g.voucher}
                >
                  <div>
                    <span className={`${g.waxSeal} ${isClaimed ? g.waxStampDone : ""}`}>
                      {isClaimed ? (
                        <span className="inline-flex items-center gap-1">
                          <Check className="size-3" /> 已点开
                        </span>
                      ) : (
                        item.badge
                      )}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-black text-[#381f0e]">{item.title}</h3>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="font-serif text-xl font-black text-[#84261a]">{item.amount}</span>
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#663e1b]">
                      直领 <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </a>
              );
            })}

            {/* Steam Winter Sale Card */}
            <a
              href="https://store.steampowered.com/app/322330/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${g.woodBoard} flex items-center justify-between gap-3 p-4 transition hover:-translate-y-0.5 hover:border-[#9bdcff]`}
            >
              <div>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#123149] px-2.5 py-0.5 text-xs font-bold text-[#9bdcff]">
                  <Tag className="size-3" /> Steam 冬促 · 至 1/5
                </span>
                <h3 className="mt-2 font-serif text-lg font-black text-[#fff0cb]">本体 5 折 ¥12（买一送一）</h3>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-[#9bdcff]" />
            </a>
          </div>

          {/* Permanent Rewards Wood Strip with Real Firepit Sprite */}
          <div className={`${g.woodBoard} mt-5 flex flex-wrap items-center gap-3 p-4`}>
            <span className="font-serif text-sm font-black text-[#ffdf99]">常驻免费</span>
            {PERMANENT_LINKS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#967343]/70 bg-[#2a1d13] px-3 py-1.5 text-xs font-bold text-[#f6e4be] transition hover:border-[#ffd98f] hover:text-white"
              >
                {item.title}
                <span className="text-[#ffd98f]">{item.amount}</span>
                <ArrowUpRight className="size-3" />
              </a>
            ))}
            <a
              href="https://accounts.klei.com/account/rewards"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#c69853]/80 bg-[#352315] px-3 py-1 text-xs font-bold text-[#ffebbd] transition hover:border-[#ffd98f]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${CAST}firepit-bowl-homestyle.png`}
                alt="0 点数火坑皮肤"
                loading="lazy"
                decoding="async"
                className="block h-6 w-6 object-contain"
              />
              0 点数火坑皮肤 <ArrowUpRight className="size-3" />
            </a>
          </div>

          {/* Parchment Invitation to Finder's Feast 4K Map */}
          <div className={`${g.parchment} mt-7 flex flex-wrap items-center justify-between gap-4 px-6 py-5`}>
            <h3 className="flex items-center gap-2.5 font-serif text-xl font-black text-[#3a1f0e]">
              <Compass className="size-5 text-[#84261a]" />
              2026 冬日寻宝 4K 标点图（已更至第 18 天）
            </h3>
            <Link href={LATEST_FINDERS_FEAST_HREF} className={g.actionBtn}>
              前往寻宝地图 <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
