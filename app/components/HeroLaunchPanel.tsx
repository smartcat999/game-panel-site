"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import { SITE_LINKS, type AnnouncementMeta } from "@/app/lib/catalog";

type LaunchMode = "desktop" | "server";

const SPRING = { type: "spring" as const, stiffness: 540, damping: 38 };
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export default function HeroLaunchPanel({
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
  const [mode, setMode] = useState<LaunchMode>("desktop");
  const [copied, setCopied] = useState(false);

  const intro = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.installCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard denial */
    }
  }

  return (
    <div className="relative z-10 max-w-[540px]">
      {announcement && (
        <motion.div {...intro(0.02)} className="mb-6">
          <Link
            href={announcement.href}
            className={`group inline-flex items-center gap-2 rounded-lg border border-white/85 bg-white/75 px-3 py-1.5 text-[13px] font-semibold text-[#14161F] backdrop-blur-md transition-colors duration-150 hover:bg-white ${focusRing}`}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2B3AE8]/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2B3AE8]" />
            </span>
            <span>{announcement.label}</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#2B3AE8] transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </motion.div>
      )}

      <motion.h1
        {...intro(0.08)}
        className="text-[44px] font-bold leading-[1.12] tracking-[-0.03em] text-[#14161F] sm:text-[56px] lg:text-[62px]"
      >
        轻松建服，
        <br />
        随时开黑
      </motion.h1>

      <motion.p
        {...intro(0.16)}
        className="mt-5 max-w-[42ch] text-[17px] leading-[1.68] text-[#3D4258]"
      >
        支持 41 款热门联机游戏，个人电脑与自建服务器都能用。
      </motion.p>

      {/* Connected Non-Pill Mode Switcher */}
      <motion.div {...intro(0.24)} className="mt-7">
        <div
          role="tablist"
          aria-label="选择使用形态"
          className="inline-grid grid-cols-2 rounded-lg border border-[#D4DCF5] bg-white/60 p-1 backdrop-blur-sm"
        >
          {(
            [
              { id: "desktop", label: "桌面版" },
              { id: "server", label: "服务器版" },
            ] as const
          ).map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(item.id)}
                className={`relative rounded-md px-5 py-1.5 text-[13.5px] font-semibold transition-colors duration-150 ${focusRing} ${
                  active ? "text-[#14161F]" : "text-[#5B6075] hover:text-[#14161F]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-mode-slider"
                    transition={reduce ? { duration: 0 } : SPRING}
                    aria-hidden
                    className="absolute inset-0 rounded-md bg-white shadow-[0_1px_3px_rgba(20,22,31,0.1)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Morphing Action Area */}
        <div className="mt-4 min-h-[82px]">
          <AnimatePresence mode="wait" initial={false}>
            {mode === "desktop" ? (
              <motion.div
                key="desktop"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={windowsUrl}
                    className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2B3AE8] px-5 text-[14px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(43,58,232,0.75)] transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#2230D0] active:translate-y-0 active:scale-[0.98] ${focusRing}`}
                  >
                    <Download className="h-4 w-4" aria-hidden />
                    <span>下载 Windows 版</span>
                  </a>
                  <a
                    href={macosUrl}
                    className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#D4DCF2] bg-white/95 px-5 text-[14px] font-semibold text-[#14161F] transition-[transform,border-color,background-color] duration-150 hover:-translate-y-0.5 hover:border-[#2B3AE8] hover:text-[#2B3AE8] active:translate-y-0 active:scale-[0.98] ${focusRing}`}
                  >
                    <Download className="h-4 w-4" aria-hidden />
                    <span>下载 macOS 版</span>
                  </a>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#5B6075]">
                  <span>免注册，下载打开即可开房</span>
                  <span aria-hidden>·</span>
                  <Link
                    href="/changelog?product=desktop"
                    className="font-mono text-[12.5px] font-medium text-[#2B3AE8] hover:underline"
                  >
                    {desktopVersion}
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="server"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex max-w-[500px] items-center gap-2 rounded-lg border border-[#242B42] bg-[#141827] py-1.5 pl-4 pr-1.5 shadow-[0_12px_28px_-16px_rgba(20,22,31,0.45)]">
                  <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto">
                    <code className="block whitespace-nowrap py-1 pr-2 font-mono text-[13px] text-[#EEF1FA]">
                      {SITE_LINKS.installCommand}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    aria-label={copied ? "已复制安装命令" : "复制一键安装命令"}
                    className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md px-3 text-[12.5px] font-medium transition-[transform,background-color] duration-150 active:scale-[0.96] ${focusRing} ${
                      copied
                        ? "bg-[#15803D] text-white"
                        : "bg-[#2B3AE8] text-white hover:bg-[#2230D0]"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden />
                        <span>复制</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#5B6075]">
                  <span>适用 Linux 与 NAS，默认走阿里云国内镜像</span>
                  <span aria-hidden>·</span>
                  <Link
                    href="/docs/quick-start/lite-deploy"
                    className="font-medium text-[#2B3AE8] hover:underline"
                  >
                    部署指南 ({liteVersion})
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
