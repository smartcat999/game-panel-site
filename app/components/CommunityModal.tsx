"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Loader2, MessageSquare, Users, X } from "lucide-react";
import LogoMark from "./LogoMark";
import { SITE_LINKS } from "@/app/lib/catalog";
import { DEFAULT_LOCALE, type SiteLocale } from "@/app/lib/i18n/config";

interface QQGroupInfo {
  name: string;
  number: string;
  joinUrl: string;
  note: string;
  qrDataUrl: string;
}

interface FeishuGroupInfo {
  name: string;
  joinUrl: string;
  note: string;
  qrDataUrl: string;
}

interface CommunityPayload {
  enabled: boolean;
  qq: QQGroupInfo | null;
  feishu: FeishuGroupInfo | null;
}

const SPRING_FAST = { type: "spring" as const, stiffness: 460, damping: 34, mass: 0.72 };

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-surface)]";

let cachedCommunity: CommunityPayload | null = null;

export function CommunityModal({
  open,
  onClose,
  locale = DEFAULT_LOCALE,
}: {
  open: boolean;
  onClose: () => void;
  locale?: SiteLocale;
}) {
  const isEn = locale !== DEFAULT_LOCALE;
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState<CommunityPayload | null>(cachedCommunity);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"qq" | "feishu">("qq");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open || isEn) return;
    setCopied(false);
    if (cachedCommunity) {
      setData(cachedCommunity);
      setTab(cachedCommunity.qq ? "qq" : "feishu");
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch("/api/community", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<CommunityPayload>) : null))
      .then((payload) => {
        if (cancelled || !payload) return;
        cachedCommunity = payload;
        setData(payload);
        setTab(payload.qq ? "qq" : "feishu");
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, isEn]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleCopyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  if (!mounted) return null;

  const hasBoth = Boolean(data?.qq && data?.feishu);
  const activeChannel =
    tab === "feishu" && data?.feishu
      ? {
          kind: "feishu" as const,
          name: data.feishu.name,
          number: "",
          joinUrl: data.feishu.joinUrl,
          note: data.feishu.note,
          qrDataUrl: data.feishu.qrDataUrl,
          ctaLabel: "打开飞书加入群聊",
          scanHint: "使用飞书扫一扫加入",
        }
      : data?.qq
        ? {
            kind: "qq" as const,
            name: data.qq.name,
            number: data.qq.number,
            joinUrl: data.qq.joinUrl,
            note: data.qq.note,
            qrDataUrl: data.qq.qrDataUrl,
            ctaLabel: "打开 QQ 加入群聊",
            scanHint: "手机 QQ 扫一扫立即进群",
          }
        : null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gp-community-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={SPRING_FAST}
            className="relative z-10 w-full overflow-hidden rounded-t-2xl border-x border-t border-[var(--site-border)] bg-[var(--site-surface)] text-[var(--site-ink)] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.5)] sm:max-w-[380px] sm:rounded-xl sm:border"
          >
            <div
              aria-hidden
              className="mx-auto mt-2 h-1 w-9 rounded-full bg-[var(--site-border-strong)]/60 sm:hidden"
            />

            <div className="flex items-center justify-between gap-3 border-b border-[var(--site-border-subtle)] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2 text-[12.5px]">
                <LogoMark className="h-4 w-4" />
                <span className="font-medium text-[var(--site-ink-muted)]">GamePanel</span>
                <span aria-hidden className="text-[var(--site-ink-subtle)]">/</span>
                <h2 id="gp-community-title" className="font-semibold text-[var(--site-ink)]">
                  {isEn ? "Community" : "加入玩家交流群"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isEn ? "Close community modal" : "关闭交流群弹窗"}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--site-ink-muted)] transition-colors hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] sm:h-6 sm:w-6 ${focusRing}`}
              >
                <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              </button>
            </div>

            {isEn ? (
              <div className="px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center sm:py-6">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--site-accent-soft)] text-[var(--site-accent)]">
                  <MessageSquare className="h-5 w-5" aria-hidden />
                </div>
                <div className="mt-3.5 text-[16px] font-bold tracking-tight text-[var(--site-ink)]">
                  Join GamePanel on GitHub
                </div>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--site-ink-muted)]">
                  Ask questions, request new game templates, share mod tips, or report bugs directly with the maintainers.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={`${SITE_LINKS.github}/discussions`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="join-community-github"
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#2b3ae8] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2432cf] ${focusRing}`}
                  >
                    <span>GitHub Discussions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                  <a
                    href={`${SITE_LINKS.github}/issues`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-4 py-2.5 text-[13px] font-medium text-[var(--site-ink-body)] transition-colors hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)] ${focusRing}`}
                  >
                    <span>GitHub Issues</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            ) : (
            <>
            {hasBoth && (
              <div className="flex items-center gap-4 border-b border-[var(--site-border-subtle)] px-5 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => {
                    setTab("qq");
                    setCopied(false);
                  }}
                  className={`relative py-2.5 font-medium transition-colors ${
                    tab === "qq" ? "text-[var(--site-ink)]" : "text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
                  }`}
                >
                  QQ 交流群
                  {tab === "qq" && (
                    <motion.span
                      layoutId="gp-community-tab-line"
                      transition={SPRING_FAST}
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-[var(--site-accent)]"
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab("feishu");
                    setCopied(false);
                  }}
                  className={`relative py-2.5 font-medium transition-colors ${
                    tab === "feishu" ? "text-[var(--site-ink)]" : "text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
                  }`}
                >
                  飞书群
                  {tab === "feishu" && (
                    <motion.span
                      layoutId="gp-community-tab-line"
                      transition={SPRING_FAST}
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-[var(--site-accent)]"
                    />
                  )}
                </button>
              </div>
            )}

            <div className="px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center sm:py-6">
              {loading && !activeChannel ? (
                <div className="flex h-[340px] flex-col items-center justify-center gap-2 text-[13px] text-[var(--site-ink-muted)]">
                  <Loader2 className="h-5 w-5 animate-spin text-[var(--site-accent)]" />
                  <span>正在加载社群信息...</span>
                </div>
              ) : activeChannel ? (
                <>
                  <div className="truncate text-[16px] font-bold tracking-tight text-[var(--site-ink)]">
                    {activeChannel.name}
                  </div>
                  <p className="mt-1 h-[19px] truncate text-[12.5px] text-[var(--site-ink-muted)]">
                    {activeChannel.note || "\u00A0"}
                  </p>

                  {activeChannel.qrDataUrl && (
                    <div className="mt-4 inline-flex flex-col items-center">
                      <div className="rounded-xl border border-[var(--site-border)] bg-white p-2.5 shadow-sm">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={activeChannel.qrDataUrl}
                          alt={`${activeChannel.name}二维码`}
                          className="block h-[172px] w-[172px]"
                        />
                      </div>
                      <span className="mt-2 h-[17px] text-[11.5px] text-[var(--site-ink-subtle)]">
                        {activeChannel.scanHint}
                      </span>
                    </div>
                  )}

                  <div className="mt-4 flex h-[34px] items-center justify-center">
                    {activeChannel.number ? (
                      <button
                        type="button"
                        onClick={() => void handleCopyText(activeChannel.number)}
                        data-umami-event="copy-qq-group"
                        className={`inline-flex h-[34px] items-center gap-2 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-3 text-[12.5px] transition-colors hover:border-[var(--site-border-strong)] ${focusRing}`}
                      >
                        <span className="text-[var(--site-ink-subtle)]">群号</span>
                        <span className="font-mono font-semibold tabular-nums text-[var(--site-ink)]">
                          {activeChannel.number}
                        </span>
                        {copied ? (
                          <span className="inline-flex items-center gap-0.5 text-[11.5px] font-medium text-emerald-500">
                            <Check className="h-3.5 w-3.5" aria-hidden />
                            已复制
                          </span>
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-[var(--site-ink-muted)]" aria-hidden />
                        )}
                      </button>
                    ) : activeChannel.joinUrl ? (
                      <button
                        type="button"
                        onClick={() => void handleCopyText(activeChannel.joinUrl)}
                        className={`inline-flex h-[34px] items-center gap-2 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-3 text-[12.5px] transition-colors hover:border-[var(--site-border-strong)] ${focusRing}`}
                      >
                        <span className="text-[var(--site-ink-body)]">
                          {copied ? "已复制飞书加群链接" : "复制飞书加群链接"}
                        </span>
                        {copied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-[var(--site-ink-muted)]" aria-hidden />
                        )}
                      </button>
                    ) : null}
                  </div>

                  {activeChannel.joinUrl && (
                    <div className="mt-4">
                      <a
                        href={activeChannel.joinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-umami-event={`join-community-${activeChannel.kind}`}
                        className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#2b3ae8] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2432cf] ${focusRing}`}
                      >
                        <span>{activeChannel.ctaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    </div>
                  )}
                </>
              ) : (
                <p className="py-10 text-[13px] text-[var(--site-ink-muted)]">
                  交流群入口暂未开放，请稍后再试。
                </p>
              )}
            </div>
            </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function CommunityButton({
  label = "交流群",
  variant = "link",
  className = "",
  onOpen,
  locale = DEFAULT_LOCALE,
}: {
  label?: string;
  variant?: "link" | "drawer";
  className?: string;
  onOpen?: () => void;
  locale?: SiteLocale;
}) {
  const [open, setOpen] = useState(false);

  const variantClass =
    variant === "drawer"
      ? "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] text-[var(--docs-ink-muted)] transition-colors hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)]"
      : "inline-flex items-center gap-1.5 text-sm text-[var(--site-ink-muted)] transition-colors hover:text-[var(--site-ink)]";

  return (
    <>
      <button
        type="button"
        data-umami-event="open-community-modal"
        onClick={() => {
          onOpen?.();
          setOpen(true);
        }}
        className={`${variantClass} ${focusRing} ${className}`}
      >
        {variant === "drawer" && <Users className="h-3.5 w-3.5 shrink-0" aria-hidden />}
        <span>{label}</span>
      </button>
      <CommunityModal open={open} onClose={() => setOpen(false)} locale={locale} />
    </>
  );
}
