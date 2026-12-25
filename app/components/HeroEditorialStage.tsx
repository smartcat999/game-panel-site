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
import { ArrowRight, ArrowUpRight, Check, Copy, Download, Terminal } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import { SITE_LINKS, type AnnouncementMeta } from "@/app/lib/catalog";
import HeroSeasonalCanvas from "./HeroSeasonalCanvas";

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
  desktopVersion,
  liteVersion,
  windowsUrl,
  macosUrl,
}: {
  announcement: AnnouncementMeta | null;
  desktopVersion: string;
  liteVersion: string;
  windowsUrl: string;
  macosUrl: string;
}) {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeScreenId, setActiveScreenId] = useState(PRODUCT_SCREENS[0].id);
  const [serverOpen, setServerOpen] = useState(false);
  const [copied, setCopied] = useState(false);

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
    PRODUCT_SCREENS.find((s) => s.id === activeScreenId) ?? PRODUCT_SCREENS[0];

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
      className="relative overflow-x-clip bg-[var(--site-bg)] pb-20 pt-28 transition-colors duration-200 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      {/* Adaptive studio skylight / dark cobalt aurora */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[660px]"
        style={{ background: "var(--site-hero-glow)" }}
      />

      <HeroSeasonalCanvas />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-6">
        <div className="mx-auto max-w-[780px] text-center">
          {announcement && (
            <motion.div {...intro(0.02)} className="mb-5 flex justify-center">
              <Link
                href={announcement.href}
                className={`group inline-flex items-center gap-2.5 rounded-md px-2 py-1 text-[13px] font-medium text-[var(--site-ink-body)] transition-colors duration-150 hover:text-[var(--site-accent)] ${focusRing}`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--site-accent)]/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--site-accent)]" />
                </span>
                <span className="text-[var(--site-ink-muted)]">当季活动</span>
                <span className="h-3 w-px bg-[var(--site-border)]" aria-hidden />
                <span className="text-[var(--site-ink)] group-hover:text-[var(--site-accent)]">
                  {announcement.label}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[var(--site-accent)] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </motion.div>
          )}

          <motion.h1
            {...intro(0.08)}
            className="text-[42px] font-bold leading-[1.08] tracking-[-0.035em] text-[var(--site-ink)] sm:text-[60px] lg:text-[72px] [text-wrap:balance]"
          >
            轻松建服，随时开黑
          </motion.h1>

          <motion.p
            {...intro(0.15)}
            className="mx-auto mt-5 max-w-[54ch] text-[16.5px] leading-[1.68] text-[var(--site-ink-body)] sm:text-[18px]"
          >
            支持 41 款热门联机游戏，个人电脑双击开房，或 NAS 与云服务器一键托管。
          </motion.p>

          <motion.div
            {...intro(0.22)}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href={windowsUrl}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2B3AE8] px-5 text-[14px] font-semibold text-white shadow-[0_12px_28px_-12px_rgba(43,58,232,0.75)] transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#3545F5] active:translate-y-0 active:scale-[0.98] ${focusRing}`}
            >
              <Download className="h-4 w-4" aria-hidden />
              <span>下载 Windows 版</span>
            </a>
            <a
              href={macosUrl}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--site-btn-secondary-border)] bg-[var(--site-btn-secondary-bg)] px-5 text-[14px] font-semibold text-[var(--site-ink)] shadow-[0_2px_8px_-4px_rgba(4,8,20,0.14)] transition-[transform,border-color,color] duration-150 hover:-translate-y-0.5 hover:border-[var(--site-accent)] hover:text-[var(--site-accent)] active:translate-y-0 active:scale-[0.98] ${focusRing}`}
            >
              <Download className="h-4 w-4" aria-hidden />
              <span>下载 macOS 版</span>
            </a>
            <button
              type="button"
              onClick={() => setServerOpen((v) => !v)}
              aria-expanded={serverOpen}
              className={`inline-flex h-11 items-center gap-1.5 rounded-lg px-3.5 text-[14px] font-semibold text-[var(--site-ink-body)] transition-colors duration-150 hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-accent)] ${focusRing}`}
            >
              <Terminal className="h-4 w-4" aria-hidden />
              <span>或部署 Linux 服务器版</span>
              <ArrowRight
                className={`h-3.5 w-3.5 transition-transform duration-200 ${serverOpen ? "rotate-90 text-[var(--site-accent)]" : ""}`}
                aria-hidden
              />
            </button>
          </motion.div>

          <motion.div
            {...intro(0.28)}
            className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[12.5px] text-[var(--site-ink-subtle)]"
          >
            <span>免注册，国内官网直链下载</span>
            <span aria-hidden>·</span>
            <Link href="/changelog" className="font-mono text-[var(--site-accent)] hover:underline">
              桌面版 {desktopVersion} / 服务器版 {liteVersion}
            </Link>
          </motion.div>

          <AnimatePresence initial={false}>
            {serverOpen && (
              <motion.div
                initial={reduce ? false : { height: 0, opacity: 0, y: -6 }}
                animate={{ height: "auto", opacity: 1, y: 0 }}
                exit={reduce ? undefined : { height: 0, opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-[540px] overflow-hidden"
              >
                <div className="mt-4 rounded-xl border border-white/[0.1] bg-[#131726] p-2.5 text-left shadow-[0_16px_36px_-18px_rgba(4,8,20,0.55)]">
                  <div className="flex items-center justify-between gap-2 pl-2">
                    <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-[#EEF1FA]">
                      {SITE_LINKS.installCommand}
                    </code>
                    <button
                      type="button"
                      onClick={() => void handleCopyInstall()}
                      className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-3 text-[12px] font-medium transition-colors duration-150 active:scale-[0.96] ${focusRing} ${
                        copied
                          ? "bg-emerald-600 text-white"
                          : "bg-[#2B3AE8] text-white hover:bg-[#3545F5]"
                      }`}
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? "已复制" : "复制命令"}</span>
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-white/[0.08] px-2 pt-2 text-[12px] text-[#929EB8]">
                    <span>阿里云杭州国内镜像，免配置 Docker 加速</span>
                    <Link
                      href="/docs/quick-start/lite-deploy"
                      className="font-medium text-[#7B8DFF] hover:underline"
                    >
                      查看部署文档 →
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sculptural 3D Real Software Window + 4 Orbiting Game Cover Cards */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-12 max-w-[1080px] sm:mt-16"
          style={{ perspective: "1400px" }}
        >
          {ORBIT_CARDS.map((card, idx) => (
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
                title={`查看 ${card.name} 开服教程`}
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
                className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[var(--site-accent)] hover:underline"
              >
                <span>在线体验</span>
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
              aria-label="切换真实产品界面预览"
              className="no-scrollbar flex max-w-full items-center gap-5 overflow-x-auto border-b border-[var(--site-border-subtle)]"
            >
              {PRODUCT_SCREENS.map((screen) => {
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
