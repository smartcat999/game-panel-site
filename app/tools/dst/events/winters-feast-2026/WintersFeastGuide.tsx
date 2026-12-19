import Link from "next/link";
import { ArrowUpRight, Compass, Tag } from "lucide-react";
import { LATEST_FINDERS_FEAST_HREF } from "../../_lib/events";

const IMG = "/images/tools/dst/events/winters-feast-2026/items/";

const CANDLE_GEAR = [
  {
    name: "响铃护甲",
    img: `${IMG}chiming-armor.png`,
    recipe: "4 蛛丝 + 4 响壳甲壳",
    stat: "80% 减伤 · 60 保暖",
    accent: "border-[#f3c579]/35 hover:border-[#f3c579]/70",
    pill: "bg-[#f3c579]/15 text-[#ffd98f]",
  },
  {
    name: "响铃器",
    img: `${IMG}humdinger.png`,
    recipe: "1 金块 + 2 牛毛 + 3 响壳甲壳",
    stat: "摇铃逗虫群",
    accent: "border-[#7dd3fc]/30 hover:border-[#7dd3fc]/65",
    pill: "bg-[#7dd3fc]/15 text-[#bae6fd]",
  },
  {
    name: "甲壳风铃",
    img: `${IMG}wingding.png`,
    recipe: "1 金块 + 1 蛛丝 + 1 响壳甲壳",
    stat: "节日发声风铃",
    accent: "border-[#c4b5fd]/30 hover:border-[#c4b5fd]/65",
    pill: "bg-[#c4b5fd]/15 text-[#ddd6fe]",
  },
  {
    name: "圣诞袜",
    img: `${IMG}stocking.png`,
    recipe: "1 针线包 + 4 牛毛",
    stat: "一次 4 只 · 免费皮肤",
    accent: "border-[#fda4af]/30 hover:border-[#fda4af]/65",
    pill: "bg-[#fda4af]/15 text-[#fecdd3]",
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
    title: "冬促随机礼",
    amount: "实测 +750 点",
    badge: "新 · 冬促",
    url: "https://accounts.klei.com/link/WinterSale2026",
    highlight: true,
  },
  {
    title: "冬季盛宴礼",
    amount: "+1,000 点",
    badge: "新 · 盛宴",
    url: "https://accounts.klei.com/link/HappyHolidays2026",
    highlight: true,
  },
  {
    title: "祝贺新家礼",
    amount: "+1,000 点",
    badge: "有效",
    url: "https://accounts.klei.com/link/CongratsNewhome",
    highlight: false,
  },
  {
    title: "科雷节订阅礼",
    amount: "+1,013 点",
    badge: "有效",
    url: "https://accounts.klei.com/link/NewsletterKleiFest2026",
    highlight: false,
  },
  {
    title: "20 周年感谢礼",
    amount: "+1,013 点",
    badge: "有效",
    url: "https://accounts.klei.com/link/ThankYouFor20Years",
    highlight: false,
  },
] as const;

const PERMANENT_LINKS = [
  { title: "周年隐藏礼", amount: "+1,700 点", url: "https://accounts.klei.com/link/4e19872e-5277-9ed6-6527-63901d70d90b" },
  { title: "常驻点数礼", amount: "+850 点", url: "https://accounts.klei.com/link/gimmepointsplz" },
  { title: "常驻线轴礼", amount: "+450 线轴", url: "https://accounts.klei.com/link/gimmesomespool" },
  { title: "0 点数火坑皮肤", amount: "去兑换", url: "https://accounts.klei.com/account/rewards" },
] as const;

const deferredStyle = {
  contentVisibility: "auto" as const,
  containIntrinsicSize: "auto none auto 520px",
};

export function WintersFeastGuide() {
  return (
    <div id="guide" className="relative z-10 w-full border-t border-[#f3c579]/15 bg-gradient-to-b from-[#0d141a] via-[#0e1620] to-[#0a1017] text-left text-[#f2ead8]">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-16 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Anchor Nav */}
        <nav aria-label="冬季盛宴目录" className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {[
            { href: "#skating", label: "海上滑冰帽" },
            { href: "#candle", label: "蜡烛新装备" },
            { href: "#drops", label: "皮肤与加强" },
            { href: "#rewards", label: "免费点数" },
          ].map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#e6dfd0] transition hover:border-[#f3c579]/60 hover:bg-[#f3c579]/10 hover:text-[#ffdf99] sm:text-sm"
            >
              {tab.label}
            </a>
          ))}
        </nav>

        {/* Section 1: Skating Hats (Image-first, zero prose paragraphs) */}
        <section id="skating" className="scroll-mt-8" style={deferredStyle}>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <h2 className="font-serif text-2xl font-black text-[#fff5df] sm:text-3xl">海上滑冰帽</h2>
            <span className="rounded-full border border-[#7dd3fc]/30 bg-[#0f364d]/70 px-3 py-1 text-xs font-semibold text-[#bae6fd]">
              踩海面直接滑冰
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Frosted Fin Cap */}
            <article className="overflow-clip rounded-3xl border border-[#7dd3fc]/35 bg-[#121e2b]/90 shadow-xl">
              <div className="relative flex aspect-[16/10] w-full items-center justify-center gap-5 bg-gradient-to-b from-[#17283b] to-[#101b27] px-6">
                <span className="absolute top-4 left-4 rounded-full bg-[#0f364d] px-3 py-1 text-xs font-bold text-[#7dd3fc]">
                  全年可用
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}frostjaw.png`}
                  alt="霜颚"
                  loading="lazy"
                  decoding="async"
                  className="block h-36 w-36 object-contain drop-shadow-[0_12px_24px_rgba(56,189,248,0.28)] sm:h-44 sm:w-44"
                />
                <span className="text-2xl font-bold text-[#7dd3fc]">→</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}frosted-fin-cap.png`}
                  alt="冰霜鱼鳍帽"
                  loading="lazy"
                  decoding="async"
                  className="block h-32 w-32 object-contain drop-shadow-[0_12px_24px_rgba(125,211,252,0.35)] sm:h-40 sm:w-40"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                <h3 className="text-xl font-bold text-[#fff5df]">冰霜鱼鳍帽</h3>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-[#1a3347] px-3 py-1 text-[#bae6fd]">霜颚第 6 次重鱼</span>
                  <span className="rounded-full border border-[#38bdf8]/45 bg-[#0d3b54] px-3 py-1 text-[#7dd3fc]">
                    喂冰块无限修
                  </span>
                </div>
              </div>
            </article>

            {/* Elf Cap */}
            <article className="overflow-clip rounded-3xl border border-[#f3c579]/35 bg-[#1a1c26]/90 shadow-xl">
              <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-b from-[#25222d] to-[#171922] px-6">
                <span className="absolute top-4 left-4 rounded-full bg-[#45341a] px-3 py-1 text-xs font-bold text-[#ffd98f]">
                  盛宴限定
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}elf-cap.png`}
                  alt="精灵帽"
                  loading="lazy"
                  decoding="async"
                  className="block h-40 w-40 object-contain drop-shadow-[0_12px_24px_rgba(245,184,65,0.3)] sm:h-48 sm:w-48"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                <h3 className="text-xl font-bold text-[#fff5df]">精灵帽</h3>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-[#332a1d] px-3 py-1 text-[#fde68a]">蜡烛活动掉落</span>
                  <span className="rounded-full bg-[#332a1d] px-3 py-1 text-[#fde68a]">60 保暖 · 8 天</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Section 2: Candle Event & 4 Craftables (Plain Chinese, large sprites) */}
        <section id="candle" className="scroll-mt-8" style={deferredStyle}>
          <h2 className="mb-6 font-serif text-2xl font-black text-[#fff5df] sm:text-3xl">蜡烛活动 · 4 件新装备</h2>

          {/* Clean 2-step flow */}
          <div className="mb-6 grid items-center gap-4 rounded-3xl border border-[#f3c579]/25 bg-[#151c28]/90 p-5 sm:grid-cols-[1fr_auto_1fr] sm:px-7">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}candle.png`}
                alt="冬季盛宴蜡烛"
                loading="lazy"
                decoding="async"
                className="block h-24 w-24 shrink-0 object-contain drop-shadow-[0_8px_18px_rgba(245,184,65,0.3)]"
              />
              <div>
                <h3 className="text-lg font-bold text-[#ffd98f]">① 点亮冬季蜡烛</h3>
                <p className="mt-1.5 text-sm font-medium text-[#e6dfd0]">1 石砖 + 1 蜂蜡 + 1 节日欢愉</p>
              </div>
            </div>
            <div className="hidden text-center text-2xl font-bold text-[#f3c579] sm:block">→</div>
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}bell-hum-bug.png`}
                alt="铃铛嗡嗡虫"
                loading="lazy"
                decoding="async"
                className="block h-24 w-24 shrink-0 object-contain drop-shadow-[0_8px_18px_rgba(147,197,253,0.28)]"
              />
              <div>
                <h3 className="text-lg font-bold text-[#93c5fd]">② 打铃铛嗡嗡虫</h3>
                <p className="mt-1.5 text-sm font-medium text-[#e6dfd0]">掉响壳甲壳，做下面 4 件</p>
              </div>
            </div>
          </div>

          {/* 4 Craftables Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CANDLE_GEAR.map((gear) => (
              <article
                key={gear.name}
                className={`flex flex-col items-center overflow-clip rounded-3xl border bg-[#131a24]/90 text-center transition ${gear.accent}`}
              >
                <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#182130]/70 p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={gear.img}
                    alt={gear.name}
                    loading="lazy"
                    decoding="async"
                    className="block h-32 w-32 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)]"
                  />
                </div>
                <div className="flex flex-col items-center gap-2 px-4 py-4">
                  <h3 className="text-lg font-bold text-[#fff5df]">{gear.name}</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${gear.pill}`}>{gear.recipe}</span>
                  <span className="text-xs font-medium text-[#c6d3e1]">{gear.stat}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3: Free Skins, Drops & Highlights (Visual-dominant, zero paragraphs) */}
        <section id="drops" className="scroll-mt-8" style={deferredStyle}>
          <h2 className="mb-6 font-serif text-2xl font-black text-[#fff5df] sm:text-3xl">皮肤掉落与实用加强</h2>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* Streaming Drop */}
            <article className="flex flex-col overflow-clip rounded-3xl border border-white/12 bg-[#131a24]/90">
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
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#fff5df]">爬行捕鸟陷阱</h3>
                  <span className="rounded-full bg-[#f3c579]/15 px-2.5 py-0.5 text-xs font-semibold text-[#ffd98f]">
                    看播 3 小时
                  </span>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  <a
                    href="http://klei.gg/currentdrop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#f3c579]/15 px-3 py-1.5 text-xs font-semibold text-[#ffd98f] hover:bg-[#f3c579]/25"
                  >
                    掉落说明 <ArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href="https://accounts.klei.com/account/info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#dce4f0] hover:border-white/35"
                  >
                    绑定 B站/斗鱼 <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </article>

            {/* 5 Free Festive Skins */}
            <article className="flex flex-col overflow-clip rounded-3xl border border-white/12 bg-[#131a24]/90">
              <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#18202c] p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}free-attire.png`}
                  alt="5 件免费圣诞皮肤"
                  loading="lazy"
                  decoding="async"
                  className="block max-h-full max-w-full object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <h3 className="text-lg font-bold text-[#fff5df]">5 件圣诞皮肤免费穿</h3>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-white/8 px-3 py-1 text-[#dce4f0]">登录即穿</span>
                  <span className="rounded-full bg-[#f3c579]/15 px-3 py-1 text-[#ffd98f]">大衣 / 裙装有永久版</span>
                </div>
              </div>
            </article>

            {/* New Shop Chests */}
            <article className="flex flex-col overflow-clip rounded-3xl border border-white/12 bg-[#131a24]/90">
              <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#1b1926] p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}dessert-chests.png`}
                  alt="甜点皮肤箱"
                  loading="lazy"
                  decoding="async"
                  className="block max-h-full max-w-full object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <h3 className="text-lg font-bold text-[#fff5df]">甜点皮肤箱 &amp; 新手包</h3>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-white/8 px-3 py-1 text-[#dce4f0]">商城上新</span>
                  <span className="rounded-full bg-[#fda4af]/15 px-3 py-1 text-[#fecdd3]">稀有礼物掉率提升</span>
                </div>
              </div>
            </article>
          </div>

          {/* 2 Sprite Highlights + Single-row QoL Chips */}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="flex items-center gap-5 rounded-3xl border border-[#7dd3fc]/25 bg-[#121d29]/90 p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}chilled-amulet.png`}
                alt="寒冰护符"
                loading="lazy"
                decoding="async"
                className="block h-24 w-24 shrink-0 object-contain"
              />
              <div>
                <h3 className="text-lg font-bold text-[#bae6fd]">寒冰护符变随身冰箱</h3>
                <span className="mt-2 inline-block rounded-full bg-[#1a3347] px-3 py-1 text-xs font-semibold text-[#bae6fd]">
                  食物保鲜 · 冰块不化
                </span>
              </div>
            </div>

            <div className="flex items-center gap-5 rounded-3xl border border-[#f3c579]/25 bg-[#1b1a22]/90 p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}pearl-tea-shop.png`}
                alt="珍珠茶馆"
                loading="lazy"
                decoding="async"
                className="block h-24 w-24 shrink-0 object-contain"
              />
              <div>
                <h3 className="text-lg font-bold text-[#ffd98f]">珍珠茶馆冬季上新</h3>
                <span className="mt-2 inline-block rounded-full bg-[#332a1d] px-3 py-1 text-xs font-semibold text-[#fde68a]">
                  节日欢愉茶 · 圣诞外观
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 rounded-2xl border border-white/10 bg-[#111822]/90 px-4 py-3.5">
            <span className="text-xs font-bold text-[#9cb0c6]">其他实用改动</span>
            {QOL_CHIPS.map((label) => (
              <span
                key={label}
                className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#e6dfd0]"
              >
                {label}
              </span>
            ))}
          </div>
        </section>

        {/* Section 4: Live-Verified Klei Points Links (Clean Chinese, zero slugs) */}
        <section id="rewards" className="scroll-mt-8" style={deferredStyle}>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <h2 className="font-serif text-2xl font-black text-[#fff5df] sm:text-3xl">免费科雷点数直领</h2>
            <span className="rounded-full border border-[#f3c579]/35 bg-[#f3c579]/15 px-3 py-1 text-xs font-bold text-[#ffd98f]">
              共 +4,776 点 · 无需兑换码
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {REWARD_LINKS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between gap-3 rounded-2xl border p-4 transition ${
                  item.highlight
                    ? "border-[#f3c579]/50 bg-[#221d18]/95 hover:border-[#ffd98f] hover:bg-[#2a231c]"
                    : "border-white/12 bg-[#141b26]/90 hover:border-[#f3c579]/45 hover:bg-[#1a2230]"
                }`}
              >
                <div>
                  <span className="inline-block rounded-full bg-[#f3c579]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#ffd98f]">
                    {item.badge}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-[#fff5df] group-hover:text-[#ffd98f]">{item.title}</h3>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="text-base font-extrabold text-[#ffd98f]">{item.amount}</span>
                  <ArrowUpRight className="size-4 text-[#9cb0c6] group-hover:text-white" />
                </div>
              </a>
            ))}

            {/* Steam Winter Sale Card */}
            <a
              href="https://store.steampowered.com/app/322330/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#7dd3fc]/40 bg-[#122030]/95 p-4 transition hover:border-[#7dd3fc] hover:bg-[#17293d]"
            >
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#7dd3fc]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#7dd3fc]">
                  <Tag className="size-3" /> Steam 冬促 · 至 1/5
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#fff5df] group-hover:text-[#bae6fd]">
                  本体 5 折 ¥12（买一送一）
                </h3>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-[#7dd3fc]" />
            </a>
          </div>

          {/* Permanent links strip */}
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#101722]/90 p-3.5">
            <span className="px-2 text-xs font-bold text-[#9cb0c6]">常驻免费</span>
            {PERMANENT_LINKS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#e6dfd0] transition hover:border-[#f3c579]/50 hover:text-[#ffd98f]"
              >
                {item.title}
                <span className="font-bold text-[#ffd98f]">{item.amount}</span>
                <ArrowUpRight className="size-3" />
              </a>
            ))}
          </div>

          {/* Cross-link to Finder's Feast 4K Map */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#f3c579]/30 bg-gradient-to-r from-[#1a2232] via-[#1b1f2e] to-[#241e19] px-6 py-5">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#fff5df]">
              <Compass className="size-5 text-[#f3c579]" />
              2026 冬日寻宝 4K 标点图（已更至第 18 天）
            </h3>
            <Link
              href={LATEST_FINDERS_FEAST_HREF}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f3c579] px-5 py-2.5 text-sm font-bold text-[#1a140c] transition hover:bg-[#ffd98f]"
            >
              前往寻宝地图 <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
