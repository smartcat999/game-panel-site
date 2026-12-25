"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Copy, Download, ExternalLink } from "lucide-react";
import { useState } from "react";
import { SITE_LINKS } from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

export default function QuickStartClosing({
  desktopVersion,
  liteVersion,
  windowsUrl,
  macosUrl,
}: {
  desktopVersion: string;
  liteVersion: string;
  windowsUrl: string;
  macosUrl: string;
}) {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.installCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-24 pt-2 sm:px-6">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="border-t border-[var(--site-border-subtle)] pt-14"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--site-ink)] sm:text-3xl">
            选好方式，现在就开始
          </h2>
          <Link
            href="/docs/quick-start/choose-edition"
            className={`inline-flex items-center gap-1 text-sm font-semibold text-[var(--site-accent)] hover:underline ${focusRing}`}
          >
            <span>查看桌面版与服务器版对比</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[18px] font-bold text-[var(--site-ink)]">
                  自己电脑开房（桌面版）
                </h3>
                <span className="font-mono text-[12.5px] font-medium text-[var(--site-accent)]">
                  {desktopVersion}
                </span>
              </div>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--site-ink-muted)]">
                适合和朋友临时开黑、玩完即关。无需安装 Docker，下载打开即可建房，自动识别局域网与异地组网地址。
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={windowsUrl}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#2B3AE8] px-4 text-[13.5px] font-semibold text-white transition-[transform,background-color] duration-150 hover:bg-[#3545F5] active:scale-[0.98] ${focusRing}`}
              >
                <Download className="h-4 w-4" aria-hidden />
                <span>Windows 版</span>
              </a>
              <a
                href={macosUrl}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--site-btn-secondary-border)] bg-[var(--site-btn-secondary-bg)] px-4 text-[13.5px] font-semibold text-[var(--site-ink)] transition-[transform,border-color,color] duration-150 hover:border-[var(--site-accent)] hover:text-[var(--site-accent)] active:scale-[0.98] ${focusRing}`}
              >
                <Download className="h-4 w-4" aria-hidden />
                <span>macOS 版</span>
              </a>
              <Link
                href="/docs/quick-start/desktop"
                className={`ml-auto inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--site-ink-muted)] transition-colors hover:text-[var(--site-accent)] ${focusRing}`}
              >
                <span>安装教程</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[18px] font-bold text-[var(--site-ink)]">
                  NAS / 云服务器长驻（Lite）
                </h3>
                <span className="font-mono text-[12.5px] font-medium text-[var(--site-accent)]">
                  {liteVersion}
                </span>
              </div>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--site-ink-muted)]">
                适合 24 小时常驻联机服。默认托管于阿里云杭州国内镜像，浏览器里统一管理多台游戏服与定时备份。
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.1] bg-[#141827] px-3.5 py-2">
                <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12.5px] text-[#EEF1FA]">
                  {SITE_LINKS.installCommand}
                </code>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[12px] font-medium transition-colors duration-150 active:scale-[0.95] ${focusRing} ${
                    copied ? "text-emerald-400" : "text-[#C5CCE3] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "已复制" : "复制"}</span>
                </button>
              </div>
              <div className="flex items-center justify-between text-[13px] text-[var(--site-ink-muted)]">
                <a
                  href={SITE_LINKS.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--site-accent)] hover:underline"
                >
                  <span>打开在线演示站</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
                <Link
                  href="/docs/quick-start/lite-deploy"
                  className="inline-flex items-center gap-1 font-medium hover:text-[var(--site-accent)]"
                >
                  <span>部署教程</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
