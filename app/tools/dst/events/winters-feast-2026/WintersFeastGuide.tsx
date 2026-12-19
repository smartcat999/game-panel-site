import Link from "next/link";
import { ArrowUpRight, Compass, Gift, Shield, Sparkles, Tag, Tv } from "lucide-react";
import { LATEST_FINDERS_FEAST_HREF } from "../../_lib/events";

const IMG = "/images/tools/dst/events/winters-feast-2026/items/";

const CANDLE_GEAR = [
  {
    name: "响铃护甲",
    en: "Chiming Armor",
    img: `${IMG}chiming-armor.png`,
    recipe: "4 蛛丝 + 4 响壳甲壳",
    stat: "80% 减伤 · 525 耐久 · 60 保暖",
    accent: "border-[#f3c579]/35 hover:border-[#f3c579]/70",
    pill: "bg-[#f3c579]/15 text-[#ffd98f]",
  },
  {
    name: "响铃器",
    en: "Humdinger",
    img: `${IMG}humdinger.png`,
    recipe: "1 金块 + 2 牛毛 + 3 响壳甲壳",
    stat: "6 次耐久 · 摇铃触发节日虫群互动",
    accent: "border-[#7dd3fc]/30 hover:border-[#7dd3fc]/65",
    pill: "bg-[#7dd3fc]/15 text-[#bae6fd]",
  },
  {
    name: "甲壳风铃",
    en: "Wingding",
    img: `${IMG}wingding.png`,
    recipe: "1 金块 + 1 蛛丝 + 1 响壳甲壳",
    stat: "可摆放节日发声风铃（类似贝壳钟）",
    accent: "border-[#c4b5fd]/30 hover:border-[#c4b5fd]/65",
    pill: "bg-[#c4b5fd]/15 text-[#ddd6fe]",
  },
  {
    name: "圣诞袜",
    en: "Stocking",
    img: `${IMG}stocking.png`,
    recipe: "1 针线包 + 4 牛毛（一次 4 只）",
    stat: "自带 4 款免费皮肤 · 可塞节日礼物",
    accent: "border-[#fda4af]/30 hover:border-[#fda4af]/65",
    pill: "bg-[#fda4af]/15 text-[#fecdd3]",
  },
] as const;

const QOL_UPDATES = [
  { title: "冬季盛宴食物 & 万圣糖果自动堆叠", desc: "终于不再塞爆箱子和背包格子。" },
  { title: "克劳斯赃物袋大幅加强", desc: "新增概率掉落粗粝甲壳、蝙蝠帽，且鹅毛从 1 根改为直接掉 5 根。" },
  { title: "月亮码头女王新增交易", desc: "烹饪锅制作的香蕉料理现在可以直接拿去和猴女王交易。" },
  { title: "危险巨型漩涡地图", desc: "出海探索时可从多处拾取，直接定位海上巨型漩涡入口。" },
  { title: "768736 热修已同步", desc: "铃铛嗡嗡虫血量调至 250 HP，修复离线云端皮肤、冰面溺水与骑牛摇铃隐身等近 20 项 Bug。" },
] as const;

const REWARD_LINKS = [
  {
    slug: "WinterSale2026",
    title: "2026 Steam 冬促随机礼链",
    amount: "实测 +750 点",
    badge: "新 · 冬促",
    url: "https://accounts.klei.com/link/WinterSale2026",
    highlight: true,
  },
  {
    slug: "HappyHolidays2026",
    title: "2026 冬季盛宴隐藏礼链",
    amount: "+1,000 点",
    badge: "新 · 盛宴",
    url: "https://accounts.klei.com/link/HappyHolidays2026",
    highlight: true,
  },
  {
    slug: "CongratsNewhome",
    title: "祝贺新家纪念礼链",
    amount: "+1,000 点",
    badge: "2026 有效",
    url: "https://accounts.klei.com/link/CongratsNewhome",
    highlight: false,
  },
  {
    slug: "NewsletterKleiFest2026",
    title: "2026 科雷节订阅礼链",
    amount: "+1,013 点",
    badge: "2026 有效",
    url: "https://accounts.klei.com/link/NewsletterKleiFest2026",
    highlight: false,
  },
  {
    slug: "ThankYouFor20Years",
    title: "科雷 20 周年感谢礼链",
    amount: "+1,013 点",
    badge: "2026 有效",
    url: "https://accounts.klei.com/link/ThankYouFor20Years",
    highlight: false,
  },
] as const;

const PERMANENT_LINKS = [
  { title: "周年隐藏点数链", amount: "+1,700 点", url: "https://accounts.klei.com/link/4e19872e-5277-9ed6-6527-63901d70d90b" },
  { title: "gimmepointsplz 补给链", amount: "+850 点", url: "https://accounts.klei.com/link/gimmepointsplz" },
  { title: "gimmesomespool 线轴链", amount: "+450 线轴", url: "https://accounts.klei.com/link/gimmesomespool" },
  { title: "0 点数「家用炉灶」火坑皮肤", amount: "兑换中心", url: "https://accounts.klei.com/account/rewards" },
] as const;

const deferredStyle = {
  contentVisibility: "auto" as const,
  containIntrinsicSize: "auto none auto 560px",
};

export function WintersFeastGuide() {
  return (
    <div id="guide" className="relative z-10 w-full border-t border-[#f3c579]/15 bg-gradient-to-b from-[#0d141a] via-[#0e1620] to-[#0a1017] text-left text-[#f2ead8]">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-16 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Quick section anchor bar */}
        <nav aria-label="冬季盛宴攻略目录" className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {[
            { href: "#skating", label: "海上滑冰帽" },
            { href: "#candle", label: "蜡烛新装备" },
            { href: "#drops", label: "直播掉落 & 暗改" },
            { href: "#rewards", label: "实测 +4,776 点数直链" },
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

        {/* Section 1: Skating Hats */}
        <section id="skating" className="scroll-mt-8" style={deferredStyle}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#7dd3fc] uppercase">
                <Sparkles className="size-3.5" /> 2026 核心新玩法
              </p>
              <h2 className="mt-1 font-serif text-2xl font-black text-[#fff5df] sm:text-3xl">
                两大「海上滑冰帽」实装图鉴
              </h2>
            </div>
            <p className="text-xs text-[#9cb0c6] sm:text-sm">
              踩上海面自动结冰滑行 · 免疫打滑（滑行略耗饥饿，不可边滑边用工具或原地久停）
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Frosted Fin Cap */}
            <article className="relative overflow-hidden rounded-3xl border border-[#7dd3fc]/35 bg-[#121e2b]/90 p-6 shadow-xl">
              <span className="inline-flex rounded-full bg-[#0f364d] px-3 py-1 text-xs font-bold text-[#7dd3fc]">
                全年常驻 · 强烈推荐
              </span>
              <div className="my-5 flex items-center justify-center gap-4 sm:gap-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}frostjaw.png`}
                  alt="霜颚 Frostjaw"
                  className="h-32 w-32 object-contain drop-shadow-[0_10px_22px_rgba(56,189,248,0.28)] sm:h-40 sm:w-40"
                />
                <span className="text-2xl font-bold text-[#7dd3fc]">→</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}frosted-fin-cap.png`}
                  alt="冰霜鱼鳍帽 Frosted Fin Cap"
                  className="h-28 w-28 object-contain drop-shadow-[0_10px_22px_rgba(125,211,252,0.35)] sm:h-36 sm:w-36"
                />
              </div>
              <h3 className="text-xl font-bold text-[#fff5df]">冰霜鱼鳍帽（Frosted Fin Cap）</h3>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[#1a3347] px-3 py-1 text-[#bae6fd]">霜颚第 6 次重鱼交易</span>
                <span className="rounded-full bg-[#1a3347] px-3 py-1 text-[#bae6fd]">60 保暖 · +1.33 理智/分</span>
                <span className="rounded-full border border-[#38bdf8]/50 bg-[#0d3b54] px-3 py-1 text-[#7dd3fc]">冰块无限修复</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#bdd0e2]">
                8 天过期后会变为普通鱼鳍帽，直接喂冰块即可恢复水上滑冰能力，冬季盛宴结束后全年可用。活动期间首次与霜颚交易重鱼，还会额外赠送包含霜颚华丽挂饰、雕像草图与 2 份冬宴食物的大礼盒。
              </p>
            </article>

            {/* Elf Cap */}
            <article className="relative overflow-hidden rounded-3xl border border-[#f3c579]/35 bg-[#1a1c26]/90 p-6 shadow-xl">
              <span className="inline-flex rounded-full bg-[#45341a] px-3 py-1 text-xs font-bold text-[#ffd98f]">
                冬季盛宴限定
              </span>
              <div className="my-5 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}elf-cap.png`}
                  alt="精灵帽 Elf Cap"
                  className="h-32 w-32 object-contain drop-shadow-[0_10px_24px_rgba(245,184,65,0.3)] sm:h-40 sm:w-40"
                />
              </div>
              <h3 className="text-xl font-bold text-[#fff5df]">精灵帽（Elf Cap）</h3>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[#332a1d] px-3 py-1 text-[#fde68a]">蜡烛防守活动奖励</span>
                <span className="rounded-full bg-[#332a1d] px-3 py-1 text-[#fde68a]">60 保暖 · +2 理智/分 · 8 天</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#d4cbb8]">
                冬季盛宴节日限定版滑冰帽，理智恢复比冰霜鱼鳍帽更高，适合活动期间尝鲜跨海、直冲月岛或快速探开海上迷雾。注意水上滑行时无法使用工具，站着不动过久会直接沉水。
              </p>
            </article>
          </div>
        </section>

        {/* Section 2: Candle Event & 4 New Craftables */}
        <section id="candle" className="scroll-mt-8" style={deferredStyle}>
          <div className="mb-6">
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#f3c579] uppercase">
              <Shield className="size-3.5" /> 全新节日事件与配方
            </p>
            <h2 className="mt-1 font-serif text-2xl font-black text-[#fff5df] sm:text-3xl">
              冬季盛宴蜡烛活动 &amp; 4 件新制作物
            </h2>
          </div>

          {/* Trigger flow banner */}
          <div className="mb-6 grid items-center gap-5 rounded-3xl border border-[#f3c579]/30 bg-[#151c28]/90 p-5 sm:grid-cols-[1fr_auto_1fr] sm:p-6">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}candle.png`}
                alt="冬季盛宴蜡烛"
                className="h-24 w-20 shrink-0 object-contain drop-shadow-[0_8px_18px_rgba(245,184,65,0.3)]"
              />
              <div>
                <h3 className="text-base font-bold text-[#ffd98f] sm:text-lg">① 制作冬季盛宴蜡烛</h3>
                <p className="mt-1 text-sm font-medium text-[#f2ead8]">1 石砖 + 1 蜂蜡 + 1 节日欢愉</p>
                <p className="mt-1 text-xs text-[#9cb0c6]">摆放并点燃即可触发节日蜡烛防守小游戏</p>
              </div>
            </div>
            <div className="hidden text-center text-2xl font-bold text-[#f3c579] sm:block">→</div>
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}bell-hum-bug.png`}
                alt="铃铛嗡嗡虫 Bell Hum Bug"
                className="h-24 w-24 shrink-0 object-contain drop-shadow-[0_8px_18px_rgba(147,197,253,0.28)]"
              />
              <div>
                <h3 className="text-base font-bold text-[#93c5fd] sm:text-lg">② 击杀铃铛嗡嗡虫</h3>
                <p className="mt-1 text-sm font-medium text-[#f2ead8]">768736 热修后 250 HP · 掉落响壳甲壳</p>
                <p className="mt-1 text-xs text-[#9cb0c6]">收集新材料 Chimetin 解锁下方全套制作物</p>
              </div>
            </div>
          </div>

          {/* 4 Craftables Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CANDLE_GEAR.map((gear) => (
              <article
                key={gear.name}
                className={`flex flex-col items-center rounded-3xl border bg-[#131a24]/90 p-5 text-center transition ${gear.accent}`}
              >
                <div className="flex h-32 w-full items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={gear.img}
                    alt={gear.name}
                    className="max-h-28 max-w-28 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
                  />
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#fff5df]">{gear.name}</h3>
                <p className="text-[11px] text-[#8fa3b8]">{gear.en}</p>
                <span className={`mt-3 rounded-full px-3 py-1 text-xs font-semibold ${gear.pill}`}>
                  {gear.recipe}
                </span>
                <p className="mt-3 text-xs leading-relaxed text-[#c6d3e1]">{gear.stat}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3: Twitch/Bilibili Drops, Free Attire & QoL Changes */}
        <section id="drops" className="scroll-mt-8" style={deferredStyle}>
          <div className="mb-6">
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#fda4af] uppercase">
              <Tv className="size-3.5" /> 直播掉落 · 免费圣诞装 · 实用暗改
            </p>
            <h2 className="mt-1 font-serif text-2xl font-black text-[#fff5df] sm:text-3xl">
              挂播皮肤、节日装扮与 768513 / 768736 改动
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* Streaming Drop */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#131a24]/90">
              <div className="relative h-44 w-full overflow-hidden bg-[#1a130c]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${IMG}twitch-drop.png`} alt="爬行捕鸟陷阱直播掉落" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-[#fff5df]">直播掉落：爬行捕鸟陷阱</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#bdd0e2]">
                  至 2027 年 1 月 15 日，科雷账号绑定 <strong>B站 / 斗鱼 / Twitch</strong> 观看认证直播满 30 分钟领图标、1.5 小时领肖像、3 小时领永久皮肤。
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  <a
                    href="http://klei.gg/currentdrop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#f3c579]/15 px-3 py-1.5 text-xs font-semibold text-[#ffd98f] hover:bg-[#f3c579]/25"
                  >
                    官方掉落说明 <ArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href="https://accounts.klei.com/account/info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#dce4f0] hover:border-white/35"
                  >
                    去绑定直播账号 <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </article>

            {/* 5 Free Festive Skins */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#131a24]/90">
              <div className="flex h-44 w-full items-center justify-center bg-[#18202c] p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${IMG}free-attire.png`} alt="5 件冬季盛宴圣诞皮肤" className="max-h-full max-w-full object-contain" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-[#fff5df]">登录免费穿 5 件圣诞皮肤</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#bdd0e2]">
                  更新登录游戏即自动开放体验：<strong>姜饼箱子、铃铛高礼帽、李子布丁帽</strong>为纯活动限时（结束收回）；<strong>圣诞大衣与圣诞裙装</strong>另有卓越永久版（掉落池或 Steam 市场可得）。
                </p>
              </div>
            </article>

            {/* New Shop Chests */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#131a24]/90">
              <div className="flex h-44 w-full items-center justify-center bg-[#1b1926] p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${IMG}dessert-chests.png`} alt="甜点皮肤箱" className="max-h-full max-w-full object-contain" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-[#fff5df]">甜点皮肤箱 &amp; 2027 新手包</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#bdd0e2]">
                  商城上架甜点人物箱（$6.99，韦伯/温蒂/韦斯/薇格弗德/WX-78）、甜点物品箱（$4.99）及 2027 新手包（$7.99，含旺达与 4 套人物皮肤），活动期间游戏内稀有礼物掉率大幅提升。
                </p>
              </div>
            </article>
          </div>

          {/* Highlighted QoL row with real sprites */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr_1.35fr]">
            <div className="flex items-center gap-4 rounded-3xl border border-[#7dd3fc]/25 bg-[#121d29]/90 p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}chilled-amulet.png`} alt="寒冰护符" className="h-20 w-20 shrink-0 object-contain" />
              <div>
                <h3 className="text-base font-bold text-[#bae6fd]">寒冰护符变随身冰箱</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#b9cde0]">
                  寒冰护符与叠加制冷电路现在可直接减缓身上食物腐烂，并让背包里的冰块不再融化。
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-3xl border border-[#f3c579]/25 bg-[#1b1a22]/90 p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}pearl-tea-shop.png`} alt="珍珠茶馆" className="h-24 w-20 shrink-0 object-contain" />
              <div>
                <h3 className="text-base font-bold text-[#ffd98f]">珍珠茶馆冬季限定</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#d4cbb8]">
                  上新季节限定「节日欢愉茶」（Holiday Cheer Tea）与冬季装饰任务，用清洁扫把可将珍珠建筑切为圣诞外观。
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#121923]/90 p-5">
              <h3 className="text-sm font-bold text-[#fff5df]">其余 5 项实用实机改动</h3>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#b8c9dc]">
                {QOL_UPDATES.map((q) => (
                  <li key={q.title}>
                    <strong className="text-[#f2ead8]">{q.title}：</strong>
                    {q.desc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4: Live-Verified Klei Points Links & Steam Winter Sale */}
        <section id="rewards" className="scroll-mt-8" style={deferredStyle}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#f3c579] uppercase">
                <Gift className="size-3.5" /> 逐条实测有效 · 无需兑换码
              </p>
              <h2 className="mt-1 font-serif text-2xl font-black text-[#fff5df] sm:text-3xl">
                2026 科雷点数直领链（共 +4,776 点）&amp; 冬促
              </h2>
            </div>
            <p className="text-xs text-[#9cb0c6] sm:text-sm">
              浏览器登录科雷账号直接点开即秒到账，Steam / WeGame / 国际版手游均适用
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {REWARD_LINKS.map((item) => (
              <a
                key={item.slug}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between gap-3 rounded-2xl border p-4 transition ${
                  item.highlight
                    ? "border-[#f3c579]/50 bg-[#221d18]/95 hover:border-[#ffd98f] hover:bg-[#2a231c]"
                    : "border-white/12 bg-[#141b26]/90 hover:border-[#f3c579]/45 hover:bg-[#1a2230]"
                }`}
              >
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-[#f3c579]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#ffd98f]">
                    {item.badge}
                  </span>
                  <h3 className="mt-1.5 truncate text-sm font-bold text-[#fff5df] group-hover:text-[#ffd98f]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-[#8fa3b8]">{item.slug}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="text-sm font-extrabold text-[#ffd98f]">{item.amount}</span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] text-[#9cb0c6] group-hover:text-white">
                    直领 <ArrowUpRight className="size-3.5" />
                  </span>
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
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#7dd3fc]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#7dd3fc]">
                  <Tag className="size-3" /> Steam 冬促 · 至 1/5
                </span>
                <h3 className="mt-1.5 text-sm font-bold text-[#fff5df] group-hover:text-[#bae6fd]">
                  本体 5 折 ¥12（买一送一）
                </h3>
                <p className="mt-0.5 text-[11px] text-[#9cb0c6]">折合 ¥6 一份 · 全系列同步特惠</p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-[#7dd3fc]" />
            </a>
          </div>

          {/* Permanent links strip */}
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#101722]/90 p-3.5">
            <span className="px-2 text-xs font-semibold text-[#9cb0c6]">常驻永久福利：</span>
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
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#f3c579]/30 bg-gradient-to-r from-[#1a2232] via-[#1b1f2e] to-[#241e19] p-6">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-[#fff5df]">
                <Compass className="size-5 text-[#f3c579]" />
                同步进行中：2026 冬日寻宝网页活动（补领至 2027 年 2 月底）
              </h3>
              <p className="mt-1 text-xs text-[#b8c9dc] sm:text-sm">
                已实测更新至第 18 天（薄荷金铲子），免登录查看 4K 缩放标点图与电脑端免重装自动高亮雷达。
              </p>
            </div>
            <Link
              href={LATEST_FINDERS_FEAST_HREF}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f3c579] px-5 py-2.5 text-sm font-bold text-[#1a140c] transition hover:bg-[#ffd98f]"
            >
              前往 4K 寻宝地图 <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
