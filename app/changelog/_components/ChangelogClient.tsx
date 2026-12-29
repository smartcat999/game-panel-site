"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Moon,
  Sun,
} from "lucide-react";
import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import LogoMark from "@/app/components/LogoMark";
import { SITE_LINKS } from "@/app/lib/catalog";
import { useClientOS } from "@/app/lib/detectOS";
import { syncSiteTheme, toggleSiteTheme } from "@/app/lib/theme";
import type { MarkdownBlock } from "@/app/docs/_lib/markdown";
import type { ArchivedRelease, ReleaseEntry, ReleaseProduct } from "../_lib/releases";

type ProductFilter = "all" | ReleaseProduct;

const INSTALL_COMMAND = "curl -fsSL https://gamepanel.site/install.sh | bash";
const INLINE_RE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--docs-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--docs-ring-offset)]";

function GitHubIcon({ className = "h-[17px] w-[17px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function renderInline(text: string): ReactNode[] {
  const parts = text.split(INLINE_RE);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[var(--docs-ink)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded-md bg-[var(--docs-bg-code-inline)] px-1.5 py-0.5 font-mono text-[0.86em] text-[var(--docs-ink-code)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const label = linkMatch[1];
      const href = linkMatch[2];
      const cls =
        "font-medium text-[var(--docs-accent)] underline decoration-[var(--docs-accent-soft)] underline-offset-4 transition-colors duration-150 hover:decoration-[var(--docs-accent)]";
      if (href.startsWith("/")) {
        return (
          <Link key={idx} href={href} className={cls}>
            {label}
          </Link>
        );
      }
      return (
        <a key={idx} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {label}
        </a>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function CommandStrip({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard denial */
    }
  }

  return (
    <div className="flex min-h-10 items-center justify-between gap-2 overflow-hidden rounded-lg border border-[var(--docs-border-code)] bg-[var(--docs-bg-code-block)] px-3.5 py-2">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12.5px] text-[#EEF1FA] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {command}
      </code>
      <button
        type="button"
        onClick={() => void handleCopy()}
        className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[12px] text-[#C5CCE3] transition-colors duration-150 hover:bg-white/[0.08] hover:text-white ${focusRing}`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden />
            <span className="text-[#34D399]">已复制</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden />
            <span>复制</span>
          </>
        )}
      </button>
    </div>
  );
}

function ReleaseBody({ blocks }: { blocks: MarkdownBlock[] }) {
  return (
    <div className="mt-4 space-y-3.5 text-[14.5px] leading-[1.7] text-[var(--docs-ink-body)]">
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          return (
            <h3
              key={`${block.id}-${idx}`}
              className="pt-1 text-[14px] font-semibold text-[var(--docs-ink)]"
            >
              {block.text}
            </h3>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={idx} className="space-y-2">
              {block.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--docs-accent-bullet)]"
                  />
                  <div className="min-w-0 flex-1">
                    {item.title ? (
                      <>
                        <strong className="font-semibold text-[var(--docs-ink)]">
                          {item.title}：
                        </strong>
                        {renderInline(item.body)}
                      </>
                    ) : (
                      renderInline(item.body)
                    )}
                  </div>
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "paragraph") {
          return (
            <p key={idx} className="[text-wrap:pretty]">
              {renderInline(block.text)}
            </p>
          );
        }
        return null;
      })}
    </div>
  );
}

export function ChangelogClient({
  releases,
  latestDesktop,
  latestLite,
  liteArchive,
}: {
  releases: ReleaseEntry[];
  latestDesktop: ReleaseEntry | null;
  latestLite: ReleaseEntry | null;
  liteArchive: ArchivedRelease[];
}) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<ProductFilter>("all");
  const [archiveOpen, setArchiveOpen] = useState(false);

  useEffect(() => {
    syncSiteTheme();

    const params = new URLSearchParams(window.location.search);
    const p = params.get("product");
    if (p === "desktop" || p === "lite") {
      setFilter(p);
    }
  }, []);

  function updateFilter(next: ProductFilter) {
    setFilter(next);
    try {
      const url = new URL(window.location.href);
      if (next === "all") {
        url.searchParams.delete("product");
      } else {
        url.searchParams.set("product", next);
      }
      window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
    } catch {
      /* ignore history restriction */
    }
  }

  function toggleTheme() {
    toggleSiteTheme();
  }

  const desktopCount = useMemo(
    () => releases.filter((r) => r.product === "desktop").length,
    [releases],
  );
  const liteCount = useMemo(
    () => releases.filter((r) => r.product === "lite").length,
    [releases],
  );
  const visibleReleases = useMemo(
    () => (filter === "all" ? releases : releases.filter((r) => r.product === filter)),
    [releases, filter],
  );

  const clientOS = useClientOS();
  const isMac = clientOS === "macos";

  const showArchive = (filter === "all" || filter === "lite") && liteArchive.length > 0;

  return (
    <div className="docs-root min-h-[100dvh] bg-[var(--docs-bg)] text-[var(--docs-ink)] transition-colors duration-200">
      {/* Shared Direction 1 56px Header */}
      <header className="sticky top-0 z-40 h-14 border-b border-[var(--docs-border)] bg-[var(--docs-bg-header)] backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 shrink-0 items-center gap-2">
            <Link
              href="/"
              title="返回 GamePanel 官网首页"
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg text-[15px] font-semibold tracking-tight text-[var(--docs-ink)] transition-opacity duration-150 hover:opacity-85 ${focusRing}`}
            >
              <LogoMark />
              <span>GamePanel</span>
            </Link>
            <span className="hidden h-4 w-px bg-[var(--docs-border)] sm:block" aria-hidden />
            <nav aria-label="站内导航" className="hidden items-center gap-1 sm:flex">
              <Link
                href="/docs"
                className={`rounded-md px-2.5 py-1 text-[13.5px] font-medium text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] ${focusRing}`}
              >
                文档
              </Link>
              <Link
                href="/changelog"
                aria-current="page"
                className={`rounded-md bg-[var(--docs-bg-active)] px-2.5 py-1 text-[13.5px] font-semibold text-[var(--docs-accent)] transition-colors duration-150 ${focusRing}`}
              >
                更新日志
              </Link>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <Link
              href="/docs"
              className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-lg px-2.5 text-[13.5px] font-medium text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] sm:hidden ${focusRing}`}
            >
              文档
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="切换浅色或深色主题"
              title="切换浅色 / 深色主题"
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] ${focusRing}`}
            >
              <Moon className="docs-theme-icon-moon h-[17px] w-[17px]" aria-hidden />
              <Sun className="docs-theme-icon-sun h-[17px] w-[17px]" aria-hidden />
            </button>

            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub 开源仓库"
              title="GitHub 开源仓库"
              className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] sm:inline-flex ${focusRing}`}
            >
              <GitHubIcon />
            </a>

            <span aria-hidden className="mx-1 hidden h-4 w-px bg-[var(--docs-border)] sm:block" />

            <a
              href={SITE_LINKS.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-lg border border-[var(--docs-cta-border)] bg-[var(--docs-cta-bg)] px-3 text-[13px] font-medium text-[var(--docs-cta-ink)] transition-colors duration-150 hover:border-[var(--docs-cta-hover-border)] hover:bg-[var(--docs-cta-hover-bg)] hover:text-white sm:px-3.5 ${focusRing}`}
            >
              在线演示
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[980px] px-5 py-10 sm:px-8 sm:py-12">
        {/* Heading */}
        <div>
          <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--docs-ink)] sm:text-[34px]">
            版本与更新日志
          </h1>
          <p className="mt-2.5 max-w-[62ch] text-[15px] leading-[1.65] text-[var(--docs-ink-muted)]">
            获取最新桌面端国内直链安装包与 Lite 服务器一键部署脚本，浏览完整版本演进记录。
          </p>
        </div>

        {/* Direction 2 Top Latest Downloads Strip */}
        <section
          aria-label="最新版本快速获取"
          className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {latestDesktop && (
            <div className="flex flex-col justify-between rounded-xl border border-[var(--docs-border)] bg-[var(--docs-bg-subtle)] p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[16px] font-semibold text-[var(--docs-ink)]">
                    GamePanel 桌面端
                  </h2>
                  <span className="font-mono text-[12.5px] font-medium tabular-nums text-[var(--docs-accent)]">
                    {latestDesktop.version}
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] text-[var(--docs-ink-muted)]">
                  Windows / macOS 免登录本地开服，官网国内高速直链
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {(isMac
                    ? [
                        { id: "macos", href: latestDesktop.macosUrl, label: "macOS (.dmg)" },
                        { id: "windows", href: latestDesktop.windowsUrl, label: "Windows (.exe)" },
                      ]
                    : [
                        { id: "windows", href: latestDesktop.windowsUrl, label: "Windows (.exe)" },
                        { id: "macos", href: latestDesktop.macosUrl, label: "macOS (.dmg)" },
                      ]
                  )
                    .filter((item): item is { id: string; href: string; label: string } => Boolean(item.href))
                    .map((item, idx) => (
                      <a
                        key={item.id}
                        href={item.href}
                        className={
                          idx === 0
                            ? `inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#2B3AE8] px-3.5 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#2330C8] ${focusRing}`
                            : `inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[var(--docs-cta-border)] bg-[var(--docs-cta-bg)] px-3.5 text-[13px] font-medium text-[var(--docs-cta-ink)] transition-colors duration-150 hover:border-[var(--docs-cta-hover-border)] hover:bg-[var(--docs-cta-hover-bg)] hover:text-white ${focusRing}`
                        }
                      >
                        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden />
                        <span>{item.label}</span>
                      </a>
                    ))}
                </div>
                <div className="flex items-center justify-end gap-3 text-[12.5px] text-[var(--docs-ink-muted)]">
                  {latestDesktop.sha256Url && (
                    <>
                      <a
                        href={latestDesktop.sha256Url}
                        className="transition-colors duration-150 hover:text-[var(--docs-accent)]"
                      >
                        SHA256 校验
                      </a>
                      <span aria-hidden>·</span>
                    </>
                  )}
                  <Link
                    href="/docs/quick-start/desktop"
                    className="transition-colors duration-150 hover:text-[var(--docs-accent)]"
                  >
                    桌面端安装教程
                  </Link>
                </div>
              </div>
            </div>
          )}

          {latestLite && (
            <div className="flex flex-col justify-between rounded-xl border border-[var(--docs-border)] bg-[var(--docs-bg-subtle)] p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[16px] font-semibold text-[var(--docs-ink)]">
                    GamePanel Lite 服务器版
                  </h2>
                  <span className="font-mono text-[12.5px] font-medium tabular-nums text-[var(--docs-accent)]">
                    {latestLite.version}
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] text-[var(--docs-ink-muted)]">
                  Linux / NAS 一键容器部署，内置 41 款游戏与阿里云国内镜像
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                <CommandStrip command={INSTALL_COMMAND} />
                <div className="flex items-center justify-end gap-3 text-[12.5px] text-[var(--docs-ink-muted)]">
                  <Link
                    href="/docs/quick-start/lite-deploy"
                    className="transition-colors duration-150 hover:text-[var(--docs-accent)]"
                  >
                    服务器部署文档
                  </Link>
                  <span aria-hidden>·</span>
                  <a
                    href={SITE_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[var(--docs-accent)]"
                  >
                    <span>GitHub Releases</span>
                    <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Minimal Underline Filter Tabs */}
        <div
          role="tablist"
          aria-label="按产品线筛选更新日志"
          className="mt-10 flex items-center gap-6 border-b border-[var(--docs-border)]"
        >
          {(
            [
              { id: "all", label: "全部", count: releases.length },
              { id: "desktop", label: "桌面端", count: desktopCount },
              { id: "lite", label: "服务器版 Lite", count: liteCount },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
                <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => updateFilter(tab.id)}
                className={`relative -mb-px inline-flex items-center gap-1.5 pb-3 text-[14px] transition-colors duration-150 ${focusRing} ${
                  active
                    ? "font-semibold text-[var(--docs-ink)]"
                    : "font-medium text-[var(--docs-ink-muted)] hover:text-[var(--docs-ink)]"
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-mono text-[12px] tabular-nums text-[var(--docs-ink-subtle)]">
                  {tab.count}
                </span>
                {active && (
                  <motion.span
                    layoutId="changelog-tab-line"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 540, damping: 38 }}
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--docs-accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Direction 1 Linear-style Two-Column Sticky Date Timeline */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 divide-y divide-[var(--docs-border-subtle)]"
          >
            {visibleReleases.map((release) => (
            <article
              key={release.id}
              id={release.id}
              className="grid grid-cols-1 gap-4 py-8 first:pt-2 md:grid-cols-[184px_1fr] md:gap-8"
            >
              {/* Left Sticky Date + Version */}
              <div className="md:sticky md:top-20 md:self-start">
                <time
                  dateTime={release.date}
                  className="block font-mono text-[13px] tabular-nums text-[var(--docs-ink-subtle)]"
                >
                  {release.date}
                </time>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="font-mono text-[20px] font-bold tracking-tight text-[var(--docs-ink)]">
                    {release.version}
                  </span>
                  {release.isLatestForProduct && (
                    <span className="rounded-md bg-[var(--docs-bg-active)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--docs-accent)]">
                      最新
                    </span>
                  )}
                </div>
                <div className="mt-1 text-[13px] font-medium text-[var(--docs-ink-muted)]">
                  {release.product === "desktop" ? "桌面端（Desktop）" : "服务器版 Lite"}
                </div>
              </div>

              {/* Right Timeline Content */}
              <div className="relative md:border-l md:border-[var(--docs-border-subtle)] md:pl-8">
                <span
                  aria-hidden
                  className={`hidden md:block absolute -left-[4.5px] top-2.5 h-2 w-2 rounded-full ${
                    release.isLatestForProduct
                      ? "bg-[var(--docs-accent)]"
                      : "bg-[var(--docs-border-strong)]"
                  }`}
                />

                <h2 className="text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-[var(--docs-ink)] [text-wrap:balance]">
                  {release.title}
                </h2>
                {release.summary && (
                  <p className="mt-2 max-w-[66ch] text-[14.5px] leading-[1.65] text-[var(--docs-ink-muted)] [text-wrap:pretty]">
                    {release.summary}
                  </p>
                )}

                <ReleaseBody blocks={release.blocks} />

                {/* Per-release Action Bar */}
                <div className="mt-5 space-y-2.5">
                  {release.upgradeCommand && <CommandStrip command={release.upgradeCommand} />}

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
                    {(isMac
                      ? [
                          { id: "macos", href: release.macosUrl, label: "macOS (.dmg)" },
                          { id: "windows", href: release.windowsUrl, label: "Windows (.exe)" },
                        ]
                      : [
                          { id: "windows", href: release.windowsUrl, label: "Windows (.exe)" },
                          { id: "macos", href: release.macosUrl, label: "macOS (.dmg)" },
                        ]
                    )
                      .filter((item): item is { id: string; href: string; label: string } => Boolean(item.href))
                      .map((item) => (
                        <a
                          key={item.id}
                          href={item.href}
                          className="inline-flex items-center gap-1 font-medium text-[var(--docs-accent)] transition-opacity duration-150 hover:opacity-80"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden />
                          <span>{item.label}</span>
                        </a>
                      ))}
                    {release.sha256Url && (
                      <a
                        href={release.sha256Url}
                        className="text-[var(--docs-ink-muted)] transition-colors duration-150 hover:text-[var(--docs-ink)]"
                      >
                        SHA256 校验
                      </a>
                    )}
                    {release.githubUrl && (
                      <a
                        href={release.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--docs-ink-muted)] transition-colors duration-150 hover:text-[var(--docs-accent)]"
                      >
                        <span>GitHub Release</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
          </motion.div>
        </AnimatePresence>

        {/* Collapsible Early Archive (v0.2.0 - v0.2.19) */}
        {showArchive && (
          <section className="mt-6 border-t border-[var(--docs-border)] pt-6">
            <button
              type="button"
              onClick={() => setArchiveOpen((v) => !v)}
              aria-expanded={archiveOpen}
              className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] active:scale-[0.995] ${focusRing}`}
            >
              <span>
                查看早期历史版本（Lite v0.2.0 – v0.2.19，共 {liteArchive.length} 个归档版本）
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  archiveOpen ? "rotate-180" : ""
                }`}
                aria-hidden
              />
            </button>

            <AnimatePresence initial={false}>
              {archiveOpen && (
                <motion.div
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 overflow-x-auto px-1">
                    <table className="w-full min-w-[520px] border-collapse text-left text-[13.5px]">
                      <thead>
                        <tr className="border-b border-[var(--docs-border)] text-[var(--docs-ink-subtle)]">
                          <th scope="col" className="py-2 pr-4 font-semibold">
                            版本
                          </th>
                          <th scope="col" className="py-2 pr-4 font-semibold">
                            发布日期
                          </th>
                          <th scope="col" className="py-2 pr-4 font-semibold">
                            核心变更
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--docs-border-subtle)]">
                        {liteArchive.map((item) => (
                          <tr
                            key={item.version}
                            className="transition-colors duration-150 hover:bg-[var(--docs-bg-table-hover)]"
                          >
                            <td className="py-2.5 pr-4 font-mono font-medium text-[var(--docs-ink)]">
                              <a
                                href={item.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition-colors duration-150 hover:text-[var(--docs-accent)]"
                              >
                                {item.version}
                              </a>
                            </td>
                            <td className="py-2.5 pr-4 font-mono text-[13px] tabular-nums text-[var(--docs-ink-subtle)]">
                              {item.date}
                            </td>
                            <td className="py-2.5 text-[var(--docs-ink-body)]">{item.summary}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        )}
      </main>
    </div>
  );
}
