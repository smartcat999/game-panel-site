"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { SITE_LINKS, type AnnouncementMeta } from "@/app/lib/catalog";
import { useClientOS } from "@/app/lib/detectOS";
import { DEFAULT_LOCALE, localizePath, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";
import HeroSeasonalCanvas, { isNewYearWindow } from "./HeroSeasonalCanvas";

const SPRING = { type: "spring" as const, stiffness: 540, damping: 38 };
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

interface ProductScreen {
  id: string;
  label: string;
  windowTitle: string;
  src: string;
  alt: string;
  caption: string;
}

const PRODUCT_SCREENS: ProductScreen[] = [
  {
    id: "overview",
    label: "房间概览",
    windowTitle: "GamePanel Desktop — 房间概览与联机地址",
    src: "/docs/screenshots/desktop-overview.png",
    alt: "GamePanel 桌面端房间概览实景界面",
    caption: "实时查看 CPU / 内存占用与在线人数，一键放行 Windows 防火墙",
  },
  {
    id: "network",
    label: "多网络联机",
    windowTitle: "GamePanel Desktop — 局域网 / 组网 / IPv6 切换",
    src: "/docs/screenshots/desktop-network-menu.png",
    alt: "GamePanel 桌面端多网络地址自动识别下拉菜单",
    caption: "自动识别局域网、EasyTier、蒲公英、Radmin、Tailscale 与公网 IPv6",
  },
  {
    id: "mods",
    label: "模组商店",
    windowTitle: "GamePanel Desktop — Modrinth 与创意工坊直装",
    src: "/docs/screenshots/desktop-mods.png",
    alt: "GamePanel 桌面端模组与插件安装实景界面",
    caption: "31 款游戏内置模组市场，搜索即装、自动匹配版本并生成加载配置",
  },
  {
    id: "backups",
    label: "存档备份",
    windowTitle: "GamePanel Desktop — 备份与本地存档导入",
    src: "/docs/screenshots/desktop-backups.png",
    alt: "GamePanel 桌面端本地快照与存档导入实景界面",
    caption: "定时自动快照防丢档，支持一键导入本机 Steam 存档或跨设备迁移",
  },
  {
    id: "lite",
    label: "服务器面板",
    windowTitle: "GamePanel Lite — 浏览器自托管控制台",
    src: "/docs/screenshots/console-server-detail.png",
    alt: "GamePanel Lite 网页端服务器控制台实景界面",
    caption: "NAS 与云服务器 7×24 托管，内置阿里云国内镜像与可取消后台任务",
  },
];

interface OrbitCard {
  id: string;
  name: string;
  cover: string;
  href: string;
  positionClass: string;
  baseRotate: number;
}

const ORBIT_CARDS: OrbitCard[] = [
  {
    id: "mc",
    name: "Minecraft",
    cover: "/landing/games/minecraft-paper.jpg",
    href: "/docs/games/minecraft",
    positionClass: "left-0 top-[10%] xl:-left-10",
    baseRotate: -8,
  },
  {
    id: "dst",
    name: "饥荒联机版",
    cover: "/landing/games/dont-starve-together.jpg",
    href: "/docs/games/dst",
    positionClass: "left-4 bottom-[8%] xl:-left-4",
    baseRotate: -5,
  },
  {
    id: "palworld",
    name: "幻兽帕鲁",
    cover: "/landing/games/palworld-dedicated.jpg",
    href: "/docs/games/palworld",
    positionClass: "right-0 top-[8%] xl:-right-10",
    baseRotate: 7,
  },
  {
    id: "terraria",
    name: "泰拉瑞亚",
    cover: "/landing/games/terraria-tmodloader.jpg",
    href: "/docs/games/terraria-tmodloader",
    positionClass: "right-4 bottom-[10%] xl:-right-4",
    baseRotate: 6,
  },
];

export default function HeroEditorialStage({
  announcement,
  windowsUrl,
  macosUrl,
  locale = DEFAULT_LOCALE,
}: {
  announcement: AnnouncementMeta | null;
  windowsUrl: string;
  macosUrl: string;
  locale?: SiteLocale;
}) {
  const t = getMessages(locale);
  const screens = PRODUCT_SCREENS.map((s) => {
    const localized = t.hero.screens.find((item) => item.id === s.id);
    return localized ? { ...s, ...localized } : s;
  });
  const orbitCards = ORBIT_CARDS.map((card) => ({
    ...card,
    name: t.hero.orbitNames[card.id] || card.name,
    href: localizePath(card.href, locale),
  }));
  const reduce = useReducedMotion();
  const clientOS = useClientOS();
  const stageRef = useRef<HTMLDivElement>(null);
  const [manualScreenId, setManualScreenId] = useState<string | null>(null);
  const [manualInstallMode, setManualInstallMode] = useState<"desktop" | "linux" | null>(null);
  const [copied, setCopied] = useState(false);
  const [newYearWindow, setNewYearWindow] = useState(false);

  useEffect(() => {
    setNewYearWindow(isNewYearWindow());
  }, []);

  const installMode: "desktop" | "linux" =
    manualInstallMode ?? (clientOS === "linux" ? "linux" : "desktop");
  const activeScreenId =
    manualScreenId ?? (installMode === "linux" ? "lite" : PRODUCT_SCREENS[0].id);
  const setActiveScreenId = (id: string) => setManualScreenId(id);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 140, damping: 24 });
  const smoothY = useSpring(rawMouseY, { stiffness: 140, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });
  const windowRotateX = useTransform(smoothScroll, [0, 0.85], [11, 0]);
  const windowScale = useTransform(smoothScroll, [0, 0.85], [0.95, 1]);
  const windowY = useTransform(smoothScroll, [0, 0.85], [18, 0]);

  const cardLeftTopX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const cardLeftTopY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const cardLeftBotX = useTransform(smoothX, [-1, 1], [-26, 26]);
  const cardLeftBotY = useTransform(smoothY, [-1, 1], [-16, 16]);
  const cardRightTopX = useTransform(smoothX, [-1, 1], [18, -18]);
  const cardRightTopY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const cardRightBotX = useTransform(smoothX, [-1, 1], [26, -26]);
  const cardRightBotY = useTransform(smoothY, [-1, 1], [-18, 18]);

  const parallaxCoords = [
    { x: cardLeftTopX, y: cardLeftTopY },
    { x: cardLeftBotX, y: cardLeftBotY },
    { x: cardRightTopX, y: cardRightTopY },
    { x: cardRightBotX, y: cardRightBotY },
  ];

  const activeScreen =
    screens.find((s) => s.id === activeScreenId) ?? screens[0];

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawMouseX.set(Math.max(-1, Math.min(1, nx)));
    rawMouseY.set(Math.max(-1, Math.min(1, ny)));
  }

  function handleMouseLeave() {
    rawMouseX.set(0);
    rawMouseY.set(0);
  }

  async function handleCopyInstall() {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.installCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  function switchInstallMode(mode: "desktop" | "linux") {
    setManualInstallMode(mode);
    if (mode === "linux") {
      setManualScreenId("lite");
    } else if (activeScreenId === "lite") {
      setManualScreenId("overview");
    }
  }

  const intro = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-x-clip bg-[var(--site-bg)] pb-16 pt-24 transition-colors duration-200 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      {/* Adaptive studio skylight / dark cobalt aurora */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[660px]"
        style={{ background: "var(--site-hero-glow)" }}
      />

      {/* Automatic New Year warm atmosphere layer (Dec 31 – Jan 5, zero layout shift) */}
      {newYearWindow && (
        <>
          <div
            aria-hidden
            className="gp-ny-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[560px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-14 z-10 hidden justify-between px-4 sm:flex lg:px-8"
          >
            <svg viewBox="0 0 180 175" className="h-32 w-32 overflow-visible opacity-90 lg:h-40 lg:w-40">
              <defs>
                <radialGradient id="gpNyLanternGrad" cx="45%" cy="38%" r="65%">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="48%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#BE123C" />
                </radialGradient>
              </defs>
              <path
                d="M-12 18 Q 38 28, 78 14 T 144 26"
                fill="none"
                stroke="#9F4A3A"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.65"
              />
              <path
                d="M48 22 Q 72 44, 102 48"
                fill="none"
                stroke="#9F4A3A"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.55"
              />
              <g fill="#E11D48" opacity="0.8">
                <circle cx="32" cy="18" r="4" />
                <circle cx="36" cy="14" r="3" />
                <circle cx="29" cy="14" r="3" />
                <circle cx="88" cy="16" r="3.5" />
                <circle cx="92" cy="13" r="2.8" />
                <circle cx="104" cy="48" r="3.5" />
                <circle cx="136" cy="25" r="3" />
              </g>
              <circle cx="33" cy="16" r="1.3" fill="#FDE047" />
              <circle cx="89" cy="15" r="1.2" fill="#FDE047" />
              <g className="gp-lantern-sway" style={{ transformOrigin: "60px 22px" }}>
                <line x1="60" y1="22" x2="60" y2="54" stroke="#D97706" strokeWidth="1.4" />
                <rect x="52" y="52" width="16" height="4" rx="1.5" fill="#D97706" />
                <ellipse cx="60" cy="78" rx="18" ry="24" fill="url(#gpNyLanternGrad)" stroke="#F59E0B" strokeWidth="1.2" />
                <path
                  d="M51 56 Q 60 78, 51 100 M69 56 Q 60 78, 69 100"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="0.9"
                  opacity="0.65"
                />
                <rect x="53" y="100" width="14" height="3.5" rx="1.5" fill="#D97706" />
                <line x1="60" y1="103.5" x2="60" y2="124" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="60" cy="110" r="2.2" fill="#F59E0B" />
              </g>
            </svg>

            <svg viewBox="0 0 150 150" className="h-28 w-28 overflow-visible opacity-85 lg:h-36 lg:w-36">
              <path
                d="M162 20 Q 112 30, 68 18"
                fill="none"
                stroke="#9F4A3A"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.6"
              />
              <g fill="#E11D48" opacity="0.75">
                <circle cx="122" cy="24" r="3.5" />
                <circle cx="76" cy="19" r="3" />
              </g>
              <g className="gp-lantern-sway-slow" style={{ transformOrigin: "96px 24px" }}>
                <line x1="96" y1="24" x2="96" y2="50" stroke="#D97706" strokeWidth="1.3" />
                <rect x="90" y="48" width="12" height="3.5" rx="1.2" fill="#D97706" />
                <ellipse cx="96" cy="69" rx="14" ry="19" fill="url(#gpNyLanternGrad)" stroke="#F59E0B" strokeWidth="1.1" />
                <rect x="90.5" y="87" width="11" height="3" rx="1.2" fill="#D97706" />
                <line x1="96" y1="90" x2="96" y2="108" stroke="#E11D48" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        </>
      )}

      <HeroSeasonalCanvas />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="mx-auto max-w-[780px] text-center">
          {(announcement || locale !== DEFAULT_LOCALE) && (
            <motion.div {...intro(0.02)} className="mb-3.5 flex justify-center sm:mb-5">
              <Link
                href={locale === DEFAULT_LOCALE && announcement ? announcement.href : localizePath("/changelog", locale)}
                data-umami-event="click-hero-announcement"
                className={`group inline-flex max-w-full min-w-0 items-center gap-2 rounded-md px-2 py-1 text-[13px] font-medium text-[var(--site-ink-body)] transition-colors duration-150 hover:text-[var(--site-accent)] sm:gap-2.5 ${focusRing}`}
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--site-accent)]/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--site-accent)]" />
                </span>
                <span className="shrink-0 text-[var(--site-ink-muted)]">{t.hero.seasonalEvent}</span>
                <span className="h-3 w-px shrink-0 bg-[var(--site-border)]" aria-hidden />
                <span className="min-w-0 truncate text-[var(--site-ink)] group-hover:text-[var(--site-accent)]">
                  {locale === DEFAULT_LOCALE && announcement ? announcement.label : t.hero.enAnnouncementLabel}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[var(--site-accent)] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </motion.div>
          )}

          <motion.h1
            {...intro(0.08)}
            className="text-[34px] font-bold leading-[1.1] tracking-[-0.035em] text-[var(--site-ink)] sm:text-[60px] sm:leading-[1.08] lg:text-[72px] [text-wrap:balance]"
          >
            {t.hero.h1}
          </motion.h1>

          <motion.p
            {...intro(0.15)}
            className="mx-auto mt-3.5 max-w-[54ch] text-[15px] leading-[1.65] text-[var(--site-ink-body)] sm:mt-5 sm:text-[18px] sm:leading-[1.68]"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Hairline Underline Mode Switcher */}
          <motion.div
            {...intro(0.2)}
            role="tablist"
            aria-label={t.hero.modeAria}
            className="mt-6 inline-flex items-center gap-7 border-b border-[var(--site-border-subtle)] text-[13.5px] sm:mt-7"
          >
            {(
              [
                { id: "desktop", label: t.hero.desktopTab },
                { id: "linux", label: t.hero.linuxTab },
              ] as const
            ).map((item) => {
              const active = installMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchInstallMode(item.id)}
                  className={`relative pb-2.5 font-medium transition-colors duration-150 ${focusRing} ${
                    active
                      ? "text-[var(--site-ink)]"
                      : "text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="hero-install-mode-line"
                      transition={reduce ? { duration: 0 } : SPRING}
                      aria-hidden
                      className="absolute inset-x-0 -bottom-px h-[1.5px] bg-[var(--site-accent)]"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>

          {/* Fixed-Height In-Place Morphing Action Slot (Zero Layout Shift) */}
          <motion.div
            {...intro(0.24)}
            className="mt-5 flex min-h-[44px] items-center justify-center"
          >
            <AnimatePresence mode="wait" initial={false}>
              {installMode === "desktop" ? (
                <motion.div
                  key="desktop"
                  initial={reduce ? false : { opacity: 0, y: 4, filter: "blur(3px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reduce ? undefined : { opacity: 0, y: -3, filter: "blur(2px)" }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="grid w-full max-w-[360px] grid-cols-2 gap-2.5 sm:inline-flex sm:w-auto sm:max-w-none sm:items-center sm:justify-center sm:gap-3"
                >
                  {(clientOS === "macos"
                    ? [
                        { id: "macos", href: macosUrl, label: t.hero.downloadMac, primary: true },
                        { id: "windows", href: windowsUrl, label: t.hero.downloadWin, primary: false },
                      ]
                    : [
                        { id: "windows", href: windowsUrl, label: t.hero.downloadWin, primary: true },
                        { id: "macos", href: macosUrl, label: t.hero.downloadMac, primary: false },
                      ]
                  ).map((btn) => (
                    <a
                      key={btn.id}
                      href={btn.href}
                      data-umami-event={`download-desktop-${btn.id}`}
                      data-umami-event-source="hero"
                      className={
                        btn.primary
                          ? `inline-flex h-11 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2B3AE8] px-2.5 text-[12.5px] font-semibold text-white shadow-[0_12px_28px_-12px_rgba(43,58,232,0.75)] transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#3545F5] active:translate-y-0 active:scale-[0.98] sm:gap-2 sm:px-5 sm:text-[14px] ${focusRing}`
                          : `inline-flex h-11 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--site-btn-secondary-border)] bg-[var(--site-btn-secondary-bg)] px-2.5 text-[12.5px] font-semibold text-[var(--site-ink)] shadow-[0_2px_8px_-4px_rgba(4,8,20,0.14)] transition-[transform,border-color,color] duration-150 hover:-translate-y-0.5 hover:border-[var(--site-accent)] hover:text-[var(--site-accent)] active:translate-y-0 active:scale-[0.98] sm:gap-2 sm:px-5 sm:text-[14px] ${focusRing}`
                      }
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden />
                      <span>{btn.label}</span>
                    </a>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="linux"
                  initial={reduce ? false : { opacity: 0, y: 4, filter: "blur(3px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reduce ? undefined : { opacity: 0, y: -3, filter: "blur(2px)" }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex h-11 w-full max-w-[500px] items-center justify-between gap-2.5 rounded-lg border bg-[var(--site-surface)] px-3.5 text-left shadow-[0_2px_10px_-6px_rgba(4,8,20,0.18)] transition-colors duration-200 ${
                    copied
                      ? "border-emerald-500/70 ring-2 ring-emerald-500/15"
                      : "border-[var(--site-btn-secondary-border)]"
                  }`}
                >
                  <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12.5px] text-[var(--site-ink)] sm:text-[13px]">
                    <span className="mr-1.5 select-none text-[var(--site-ink-subtle)]">$</span>
                    {SITE_LINKS.installCommand}
                  </code>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleCopyInstall()}
                      data-umami-event="copy-install-command"
                      data-umami-event-source="hero"
                      title={copied ? t.hero.copiedCmd : t.hero.copyCmd}
                      aria-label={copied ? t.hero.copiedCmd : t.hero.copyCmd}
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors duration-150 active:scale-[0.94] ${focusRing} ${
                        copied
                          ? "bg-emerald-500/12 text-emerald-500"
                          : "text-[var(--site-ink-muted)] hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)]"
                      }`}
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                    <span className="h-3.5 w-px bg-[var(--site-border)]" aria-hidden />
                    <Link
                      href={localizePath("/docs/quick-start/lite-deploy", locale)}
                      className={`inline-flex items-center gap-0.5 whitespace-nowrap rounded-md px-1 py-0.5 text-[12.5px] font-medium text-[var(--site-accent)] transition-opacity hover:opacity-80 ${focusRing}`}
                    >
                      <span>{t.hero.docsLink}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Sculptural 3D Real Software Window + 4 Orbiting Game Cover Cards */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-9 max-w-[1080px] sm:mt-16"
          style={{ perspective: "1400px" }}
        >
          {orbitCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={reduce ? false : { opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: reduce ? 0 : 0.25 + idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={
                reduce
                  ? { rotate: card.baseRotate }
                  : {
                      x: parallaxCoords[idx].x,
                      y: parallaxCoords[idx].y,
                      rotate: card.baseRotate,
                    }
              }
              className={`absolute z-20 hidden w-[132px] lg:block xl:w-[152px] ${card.positionClass}`}
            >
              <Link
                href={card.href}
                title={`${t.hero.orbitTitlePrefix}${card.name}${t.hero.orbitTitleSuffix}`}
                className={`group block overflow-hidden rounded-2xl border border-[var(--site-bezel-border)] bg-[var(--site-bezel-bg)] p-1.5 shadow-[0_26px_54px_-18px_rgba(4,8,20,0.45),0_8px_20px_-10px_rgba(43,58,232,0.18)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-[1.06] ${focusRing}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[10px] bg-[#1D2542]">
                  <Image
                    src={card.cover}
                    alt={card.name}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0E1A]/85 via-[#0B0E1A]/25 to-transparent px-2.5 pb-2 pt-6 text-[12px] font-semibold text-white">
                    {card.name}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={
              reduce
                ? undefined
                : {
                    rotateX: windowRotateX,
                    scale: windowScale,
                    y: windowY,
                    transformOrigin: "50% 0%",
                  }
            }
            className="relative z-10 mx-auto max-w-[900px] overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] shadow-[0_36px_80px_-28px_rgba(4,8,20,0.34),0_12px_28px_-14px_rgba(43,58,232,0.18)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--site-border-subtle)] bg-[var(--site-surface-subtle)] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--site-border)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--site-border)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--site-border)]" />
              </div>
              <div className="truncate px-3 text-[12px] font-medium text-[var(--site-ink-muted)]">
                {activeScreen.windowTitle}
              </div>
              <a
                href={SITE_LINKS.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden shrink-0 items-center gap-1 text-[12px] font-semibold text-[var(--site-accent)] hover:underline sm:inline-flex"
              >
                <span>{t.hero.liveDemo}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--site-surface-subtle)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeScreen.id}
                  initial={reduce ? false : { opacity: 0, scale: 1.01 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.995 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeScreen.src}
                    alt={activeScreen.alt}
                    fill
                    priority={activeScreen.id === "overview"}
                    sizes="(min-width: 1024px) 900px, 100vw"
                    className="site-screen-img object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="mx-auto mt-6 flex max-w-[900px] flex-col items-center justify-between gap-3 sm:flex-row">
            <div
              role="tablist"
              aria-label={t.hero.previewTabsAria}
              className="no-scrollbar flex max-w-full items-center gap-5 overflow-x-auto border-b border-[var(--site-border-subtle)]"
            >
              {screens.map((screen) => {
                const active = screen.id === activeScreenId;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScreenId(screen.id)}
                    className={`relative shrink-0 pb-2.5 text-[13.5px] transition-colors duration-150 ${focusRing} ${
                      active
                        ? "font-semibold text-[var(--site-ink)]"
                        : "font-medium text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
                    }`}
                  >
                    <span>{screen.label}</span>
                    {active && (
                      <motion.span
                        layoutId="hero-screen-tab"
                        transition={reduce ? { duration: 0 } : SPRING}
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--site-accent)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-center text-[13px] text-[var(--site-ink-muted)] sm:text-right">
              {activeScreen.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
