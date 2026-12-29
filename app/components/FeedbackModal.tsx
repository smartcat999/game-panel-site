"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Bug,
  CheckCircle2,
  FileText,
  ImagePlus,
  Lightbulb,
  Loader2,
  Mail,
  MapPin,
  MessageSquarePlus,
  ThumbsDown,
  ThumbsUp,
  X,
  ZoomIn,
} from "lucide-react";
import LogoMark from "./LogoMark";
import { SITE_LINKS } from "@/app/lib/catalog";
import { DEFAULT_LOCALE, type SiteLocale } from "@/app/lib/i18n/config";
import {
  compressFeedbackImage,
  formatBytes,
  type CompressedImage,
} from "@/app/lib/imageCompress";

export type FeedbackCategory = "event" | "bug" | "feature" | "doc";

interface CategoryOption {
  id: FeedbackCategory;
  label: string;
  summaryPlaceholder: string;
  contentPlaceholder: string;
}

const CATEGORIES: CategoryOption[] = [
  {
    id: "event",
    label: "活动纠错",
    summaryPlaceholder: "简短摘要（选填，例如：第 14 天寻宝点位偏移）",
    contentPlaceholder: "说明具体点位、奖励信息偏差或想补充的游戏活动，可直接 Ctrl/Cmd+V 粘贴截图...",
  },
  {
    id: "bug",
    label: "Bug 报错",
    summaryPlaceholder: "简短摘要（选填，例如：启动饥荒房间提示端口占用）",
    contentPlaceholder: "补充复现步骤与报错内容，可直接 Ctrl/Cmd+V 粘贴截图...",
  },
  {
    id: "feature",
    label: "功能建议",
    summaryPlaceholder: "简短摘要（选填，例如：希望新增某款游戏模板）",
    contentPlaceholder: "补充你的使用场景或改进想法，可直接 Ctrl/Cmd+V 粘贴截图...",
  },
  {
    id: "doc",
    label: "文档问题",
    summaryPlaceholder: "简短摘要（选填，例如：EasyTier 联机步骤截图过时）",
    contentPlaceholder: "说明哪一步命令或说明不清晰，可直接 Ctrl/Cmd+V 粘贴截图...",
  },
];

const EN_CATEGORIES: CategoryOption[] = [
  {
    id: "event",
    label: "Content Issue",
    summaryPlaceholder: "Short summary (optional, e.g. outdated game info)",
    contentPlaceholder: "Describe the issue or detail to update. You can paste screenshots with Ctrl/Cmd+V...",
  },
  {
    id: "bug",
    label: "Bug Report",
    summaryPlaceholder: "Short summary (optional, e.g. port conflict on startup)",
    contentPlaceholder: "Include reproduction steps or error logs. You can paste screenshots with Ctrl/Cmd+V...",
  },
  {
    id: "feature",
    label: "Feature Request",
    summaryPlaceholder: "Short summary (optional, e.g. add a new game template)",
    contentPlaceholder: "Share your use case or idea. You can paste screenshots with Ctrl/Cmd+V...",
  },
  {
    id: "doc",
    label: "Docs Issue",
    summaryPlaceholder: "Short summary (optional, e.g. unclear setup command)",
    contentPlaceholder: "Let us know which step or command was unclear. Paste screenshots with Ctrl/Cmd+V...",
  },
];

const ENV_OPTIONS = ["桌面版 Windows", "桌面版 macOS", "Docker Lite", "官网 / 活动页"];
const EN_ENV_OPTIONS = ["Desktop Windows", "Desktop macOS", "Docker Lite", "Website / Docs"];
const MAX_IMAGES = 3;
const MAX_CONTENT_LEN = 3000;

const SPRING_FAST = { type: "spring" as const, stiffness: 460, damping: 34, mass: 0.72 };

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-surface)]";

function CategoryIcon({ id }: { id: FeedbackCategory }) {
  if (id === "event") return <MapPin className="h-3.5 w-3.5" aria-hidden />;
  if (id === "bug") return <Bug className="h-3.5 w-3.5" aria-hidden />;
  if (id === "feature") return <Lightbulb className="h-3.5 w-3.5" aria-hidden />;
  return <FileText className="h-3.5 w-3.5" aria-hidden />;
}

function detectClientSummary(): string {
  if (typeof window === "undefined") return "";
  const ua = navigator.userAgent;
  const os = /Windows/i.test(ua)
    ? "Windows"
    : /Macintosh|Mac OS X/i.test(ua)
      ? "macOS"
      : /Android/i.test(ua)
        ? "Android"
        : /iPhone|iPad/i.test(ua)
          ? "iOS"
          : /Linux/i.test(ua)
            ? "Linux"
            : "Unknown";
  const browser = /Edg\//i.test(ua)
    ? "Edge"
    : /Chrome\//i.test(ua)
      ? "Chrome"
      : /Firefox\//i.test(ua)
        ? "Firefox"
        : /Safari\//i.test(ua)
          ? "Safari"
          : "Browser";
  return `${os} · ${browser} · ${window.innerWidth}×${window.innerHeight}`;
}

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
  defaultCategory?: FeedbackCategory;
  defaultPageLabel?: string;
  locale?: SiteLocale;
}

export function FeedbackModal({
  open,
  onClose,
  defaultCategory = "feature",
  defaultPageLabel,
  locale = DEFAULT_LOCALE,
}: FeedbackModalProps) {
  const isEn = locale !== DEFAULT_LOCALE;
  const categories = isEn ? EN_CATEGORIES : CATEGORIES;
  const envOptions = isEn ? EN_ENV_OPTIONS : ENV_OPTIONS;
  const [mounted, setMounted] = useState(false);
  const [category, setCategory] = useState<FeedbackCategory>(defaultCategory);
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [environment, setEnvironment] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [pagePath, setPagePath] = useState("");
  const [shortPath, setShortPath] = useState("");
  const [clientInfo, setClientInfo] = useState("");
  const [images, setImages] = useState<CompressedImage[]>([]);
  const [compressing, setCompressing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [hintShakeKey, setHintShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [submittedImagesCount, setSubmittedImagesCount] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const imagesRef = useRef<CompressedImage[]>([]);
  imagesRef.current = images;

  useEffect(() => {
    setMounted(true);
    return () => {
      for (const img of imagesRef.current) {
        URL.revokeObjectURL(img.previewUrl);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setCategory(defaultCategory);
    setError(null);
    setSubmittedTicket(null);
    setSubmittedImagesCount(0);
    setLightboxUrl(null);
    if (typeof window !== "undefined") {
      const path = `${window.location.pathname}${window.location.search}`;
      setShortPath(window.location.pathname || "/");
      setPagePath(defaultPageLabel ? `${path} (${defaultPageLabel})` : path);
      setClientInfo(detectClientSummary());
    }
  }, [open, defaultCategory, defaultPageLabel]);

  const addImageFiles = useCallback(async (fileList: File[]) => {
    const incoming = fileList.filter((f) => f.type.startsWith("image/"));
    if (incoming.length === 0) {
      setError(isEn ? "Please choose PNG / JPG / WebP images." : "请选择 PNG / JPG / WebP 格式图片。");
      return;
    }
    const available = MAX_IMAGES - imagesRef.current.length;
    if (available <= 0) {
      setError(
        isEn
          ? `Up to ${MAX_IMAGES} screenshots per submission.`
          : `单次反馈最多附带 ${MAX_IMAGES} 张截图。`,
      );
      return;
    }
    const batch = incoming.slice(0, available);
    setCompressing(true);
    setError(null);
    try {
      const results: CompressedImage[] = [];
      for (const file of batch) {
        results.push(await compressFeedbackImage(file));
      }
      setImages((prev) => [...prev, ...results]);
      if (incoming.length > available) {
        setError(
          isEn
            ? `Added first ${available} image(s); max ${MAX_IMAGES} allowed.`
            : `已添加前 ${available} 张，最多支持 ${MAX_IMAGES} 张截图。`,
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isEn
            ? "Image compression failed. Please retry."
            : "图片压缩失败，请重试。",
      );
    } finally {
      setCompressing(false);
    }
  }, [isEn]);

  const removeImage = useCallback((id: string) => {
    setImages((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  const minContentLen = images.length > 0 ? 2 : 4;
  const trimmedLen = content.trim().length;
  const isReady = trimmedLen >= minContentLen;

  const submitNow = useCallback(async () => {
    if (submitting || compressing) return;
    const trimmed = content.trim();
    if (trimmed.length < minContentLen) {
      setHintShakeKey((k) => k + 1);
      textareaRef.current?.focus();
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.set("category", category);
      formData.set("summary", summary.trim());
      formData.set("content", trimmed);
      formData.set("contact", contact.trim());
      formData.set("environment", environment);
      formData.set("pageUrl", pagePath);
      formData.set("clientInfo", clientInfo);
      formData.set("website", website);
      for (const item of images) {
        formData.append("images", item.file, item.file.name);
      }

      const res = await fetch("/api/feedback", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        ticketId?: string;
        attachmentCount?: number;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || (isEn ? "Submission failed. Please try again." : "发送失败，请稍后重试。"));
        return;
      }
      setSubmittedTicket(data.ticketId || "GP-OK");
      setSubmittedImagesCount(data.attachmentCount ?? images.length);
      setSummary("");
      setContent("");
      setContact("");
      setEnvironment("");
      for (const img of images) URL.revokeObjectURL(img.previewUrl);
      setImages([]);
    } catch {
      setError(isEn ? "Network error. Please check your connection and retry." : "网络请求失败，请检查网络连接后重试。");
    } finally {
      setSubmitting(false);
    }
  }, [
    isEn,
    submitting,
    compressing,
    content,
    minContentLen,
    category,
    summary,
    contact,
    environment,
    pagePath,
    clientInfo,
    website,
    images,
  ]);

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      void submitNow();
    },
    [submitNow]
  );

  // Escape, Cmd/Ctrl+Enter submit, and global Ctrl/Cmd+V paste
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxUrl) setLightboxUrl(null);
        else onClose();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !submittedTicket) {
        e.preventDefault();
        void submitNow();
      }
    };
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const pastedImages: File[] = [];
      for (const item of Array.from(items)) {
        if (item.kind === "file" && item.type.startsWith("image/")) {
          const f = item.getAsFile();
          if (f) pastedImages.push(f);
        }
      }
      if (pastedImages.length > 0) {
        e.preventDefault();
        void addImageFiles(pastedImages);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("paste", onPaste);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("paste", onPaste);
    };
  }, [open, lightboxUrl, submittedTicket, onClose, addImageFiles, submitNow]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = "";
    if (files.length > 0) void addImageFiles(files);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) void addImageFiles(files);
  };

  const activeCategory = categories.find((c) => c.id === category) ?? categories[2];
  const osBadge = clientInfo.split(" · ")[0] || "";

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gp-feedback-title"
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
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={SPRING_FAST}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setDragActive(false);
              }
            }}
            onDrop={handleDrop}
            className={`relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl border-x border-t bg-[var(--site-surface)] text-[var(--site-ink)] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.5)] transition-colors sm:max-h-[90dvh] sm:max-w-[580px] sm:rounded-xl sm:border ${
              dragActive ? "border-[var(--site-accent)] ring-2 ring-[var(--site-accent)]/25" : "border-[var(--site-border)]"
            }`}
          >
            {/* Mobile Sheet Grabber */}
            <div
              aria-hidden
              className="mx-auto mt-2 h-1 w-9 shrink-0 rounded-full bg-[var(--site-border-strong)]/60 sm:hidden"
            />

            {/* Breadcrumb Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 px-4 pb-2.5 pt-3 sm:px-5 sm:pt-3.5">
              <div className="flex items-center gap-2 text-[12.5px]">
                <LogoMark className="h-4 w-4" />
                <span className="font-medium text-[var(--site-ink-muted)]">GamePanel</span>
                <span aria-hidden className="text-[var(--site-ink-subtle)]">/</span>
                <h2 id="gp-feedback-title" className="font-semibold text-[var(--site-ink)]">
                  {isEn ? "Send Feedback" : "提交反馈"}
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="hidden max-w-[200px] truncate font-mono text-[11px] text-[var(--site-ink-subtle)] sm:inline">
                  {shortPath}
                  {osBadge ? ` · ${osBadge}` : ""}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={isEn ? "Close feedback dialog" : "关闭反馈弹窗"}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--site-ink-muted)] transition-colors hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] sm:h-6 sm:w-6 ${focusRing}`}
                >
                  <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                </button>
              </div>
            </div>

            {submittedTicket ? (
              <div className="border-t border-[var(--site-border-subtle)] px-5 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-center sm:px-6 sm:py-9">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-500">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 text-[17px] font-bold text-[var(--site-ink)]">
                  {isEn ? "Feedback received" : "已收到你的反馈"}
                </h3>
                <p className="mt-1.5 text-[13px] text-[var(--site-ink-muted)]">
                  {isEn
                    ? submittedImagesCount > 0
                      ? `Your feedback and ${submittedImagesCount} screenshot(s) have been submitted.`
                      : "Thank you! We will review your feedback shortly."
                    : submittedImagesCount > 0
                      ? `反馈内容与 ${submittedImagesCount} 张截图已送达，我们会尽快处理。`
                      : "反馈内容已送达，我们会尽快排查并迭代更新。"}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-3 py-1 font-mono text-[12px] text-[var(--site-ink-body)]">
                  <span className="text-[var(--site-ink-subtle)]">{isEn ? "Ticket" : "编号"}</span>
                  <span className="font-semibold text-[var(--site-ink)]">{submittedTicket}</span>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className={`rounded-lg bg-[var(--site-cta-bg)] px-5 py-2 text-[13px] font-semibold text-[var(--site-cta-ink)] transition-opacity hover:opacity-90 ${focusRing}`}
                  >
                    {isEn ? "Done" : "完成"}
                  </button>
                  <a
                    href={isEn ? `${SITE_LINKS.github}/discussions` : "/join"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--site-ink-body)] transition-colors hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)] ${focusRing}`}
                  >
                    <span>{isEn ? "GitHub Discussions" : "加入玩家交流群"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                {/* Underline Category Tabs */}
                <div
                  role="tablist"
                  aria-label={isEn ? "Feedback type" : "反馈类型"}
                  className="flex shrink-0 flex-nowrap items-center gap-4 overflow-x-auto border-b border-[var(--site-border-subtle)] px-4 text-[12.5px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 sm:px-5"
                >
                  {categories.map((item) => {
                    const active = item.id === category;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCategory(item.id)}
                        className={`relative inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 pb-2.5 font-medium transition-colors ${focusRing} ${
                          active
                            ? "text-[var(--site-ink)]"
                            : "text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
                        }`}
                      >
                        <CategoryIcon id={item.id} />
                        <span>{item.label}</span>
                        {active && (
                          <motion.span
                            layoutId="gp-feedback-tab-line"
                            transition={SPRING_FAST}
                            aria-hidden
                            className="absolute inset-x-0 -bottom-px h-0.5 bg-[var(--site-accent)]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Borderless Writing Canvas */}
                <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-3 pt-3.5 sm:px-5 sm:pt-4">
                  <input
                    type="text"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value.slice(0, 80))}
                    placeholder={activeCategory.summaryPlaceholder}
                    aria-label="简短摘要（选填）"
                    className="w-full bg-transparent text-[16px] font-semibold tracking-[-0.01em] text-[var(--site-ink)] outline-none placeholder:font-normal placeholder:text-[var(--site-ink-subtle)]/75 sm:text-[15px]"
                  />

                  <textarea
                    ref={textareaRef}
                    value={content}
                    onChange={(e) => {
                      setContent(e.target.value.slice(0, MAX_CONTENT_LEN));
                      if (error) setError(null);
                    }}
                    rows={4}
                    placeholder={activeCategory.contentPlaceholder}
                    aria-label="详细说明"
                    className="mt-2 w-full resize-none bg-transparent text-[16px] leading-[1.68] text-[var(--site-ink-body)] outline-none placeholder:text-[var(--site-ink-subtle)]/75 sm:text-[13.5px]"
                  />

                  {/* Hidden file input */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  {/* Compact Filmstrip Screenshot Row (zero outer box nesting) */}
                  {images.length > 0 && (
                    <div className="mt-2 grid grid-cols-3 gap-2 sm:gap-2.5">
                      {images.map((img) => {
                        const savedPct =
                          img.originalSize > 0
                            ? Math.round((1 - img.compressedSize / img.originalSize) * 100)
                            : 0;
                        return (
                          <div
                            key={img.id}
                            className="group relative overflow-hidden rounded-lg border border-[var(--site-border)] bg-[var(--site-surface-subtle)]"
                          >
                            <button
                              type="button"
                              onClick={() => setLightboxUrl(img.previewUrl)}
                              aria-label="预览大图"
                              className="relative block h-[62px] w-full overflow-hidden bg-black/20"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={img.previewUrl}
                                alt="反馈截图"
                                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                              />
                              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity group-hover:opacity-100">
                                <ZoomIn className="h-3.5 w-3.5 text-white" />
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => removeImage(img.id)}
                              aria-label="移除截图"
                              className="absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded bg-black/70 text-white transition-colors hover:bg-rose-500 sm:h-4.5 sm:w-4.5"
                            >
                              <X className="h-3 w-3 sm:h-2.5 sm:w-2.5" />
                            </button>
                            <div className="flex items-center justify-between px-2 py-1 font-mono text-[10px] tabular-nums text-[var(--site-ink-muted)]">
                              <span>{formatBytes(img.compressedSize)}</span>
                              {savedPct >= 8 && (
                                <span className="text-emerald-500">-{savedPct}%</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {error && (
                    <p role="alert" className="mt-2 text-[12px] text-rose-500">
                      {error}
                    </p>
                  )}
                </div>

                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="sr-only"
                />

                {/* Single-Row Inline Property Rail (2-row responsive on mobile) */}
                <div className="flex shrink-0 flex-col gap-2.5 border-t border-[var(--site-border-subtle)] bg-[var(--site-surface-subtle)] px-4 py-2.5 text-[12px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3.5 sm:gap-y-2 sm:px-5">
                  <div className="flex items-center gap-3 sm:contents">
                    <button
                      type="button"
                      disabled={compressing || images.length >= MAX_IMAGES}
                      onClick={() => fileInputRef.current?.click()}
                      className={`inline-flex shrink-0 items-center gap-1.5 font-medium text-[var(--site-ink-body)] transition-colors hover:text-[var(--site-accent)] disabled:opacity-45 ${focusRing}`}
                    >
                      {compressing ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--site-accent)]" />
                      ) : (
                        <ImagePlus className="h-3.5 w-3.5" aria-hidden />
                      )}
                      <span>
                        {compressing
                          ? isEn
                            ? "Compressing..."
                            : "压缩中..."
                          : images.length > 0
                            ? isEn
                              ? `Images ${images.length}/${MAX_IMAGES}`
                              : `附件 ${images.length}/${MAX_IMAGES}`
                            : isEn
                              ? "Add screenshot"
                              : "添加截图"}
                      </span>
                    </button>

                    <span aria-hidden className="h-3.5 w-px shrink-0 bg-[var(--site-border)]" />

                    <select
                      value={environment}
                      onChange={(e) => setEnvironment(e.target.value)}
                      aria-label={isEn ? "Environment (optional)" : "运行环境（选填）"}
                      className="min-w-0 bg-transparent text-[13px] font-medium text-[var(--site-ink-body)] outline-none transition-colors hover:text-[var(--site-ink)] sm:text-[12px]"
                    >
                      <option value="">{isEn ? "Env: Unspecified" : "环境：未指定"}</option>
                      {envOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <span aria-hidden className="hidden h-3.5 w-px bg-[var(--site-border)] sm:block" />

                  <div className="flex min-w-0 flex-1 items-center gap-1.5 border-t border-[var(--site-border-subtle)] pt-2 sm:min-w-[140px] sm:border-t-0 sm:pt-0">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--site-ink-subtle)]" aria-hidden />
                    <input
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value.slice(0, 120))}
                      placeholder={
                        isEn
                          ? "Optional contact (Email / GitHub / Discord)"
                          : "选填联系方式（QQ / 微信 / 邮箱）"
                      }
                      aria-label={isEn ? "Contact (optional)" : "联系方式（选填）"}
                      className="min-w-0 flex-1 bg-transparent text-[16px] text-[var(--site-ink)] outline-none placeholder:text-[var(--site-ink-subtle)]/75 sm:text-[12px]"
                    />
                  </div>
                </div>

                {/* Pro Footer */}
                <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[var(--site-border-subtle)] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-3">
                  <a
                    href={`${SITE_LINKS.github}/issues`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] text-[var(--site-ink-muted)] transition-colors hover:text-[var(--site-ink)]"
                  >
                    <span>GitHub Issues</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden />
                  </a>

                  <div className="flex items-center gap-3">
                    <motion.span
                      key={hintShakeKey}
                      animate={hintShakeKey > 0 ? { x: [0, -3, 3, -2, 0] } : undefined}
                      transition={{ duration: 0.24 }}
                      className={`font-mono text-[11.5px] tabular-nums ${
                        trimmedLen > 0 && !isReady
                          ? "font-medium text-amber-500"
                          : "text-[var(--site-ink-subtle)]"
                      }`}
                    >
                      {trimmedLen === 0
                        ? isEn
                          ? `Min ${minContentLen} chars`
                          : `至少 ${minContentLen} 字`
                        : !isReady
                          ? isEn
                            ? `${minContentLen - trimmedLen} more`
                            : `还差 ${minContentLen - trimmedLen} 字`
                          : `${trimmedLen}/${MAX_CONTENT_LEN}`}
                    </motion.span>

                    <button
                      type="submit"
                      disabled={submitting || compressing}
                      className={`inline-flex items-center gap-1.5 rounded-lg bg-[var(--site-cta-bg)] px-4 py-2 text-[12.5px] font-semibold text-[var(--site-cta-ink)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed sm:py-1.5 ${
                        !isReady && !submitting ? "opacity-55" : ""
                      } ${focusRing}`}
                    >
                      {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      <span>
                        {submitting
                          ? isEn
                            ? "Sending..."
                            : "提交中..."
                          : isEn
                            ? "Submit"
                            : "提交反馈"}
                      </span>
                      {!submitting && (
                        <span className="hidden font-mono text-[10px] opacity-65 sm:inline">⌘↵</span>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </motion.div>

          {/* Fullscreen screenshot preview */}
          {lightboxUrl && (
            <div
              onClick={() => setLightboxUrl(null)}
              className="fixed inset-0 z-[110] flex cursor-zoom-out items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxUrl}
                alt="反馈截图大图预览"
                className="max-h-[85dvh] max-w-[90vw] rounded-xl border border-white/15 object-contain shadow-2xl"
              />
            </div>
          )}
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

interface FeedbackButtonProps {
  label?: string;
  defaultCategory?: FeedbackCategory;
  defaultPageLabel?: string;
  variant?: "link" | "outline";
  className?: string;
  locale?: SiteLocale;
}

export function FeedbackButton({
  label = "反馈与纠错",
  defaultCategory = "feature",
  defaultPageLabel,
  variant = "link",
  className = "",
  locale = DEFAULT_LOCALE,
}: FeedbackButtonProps) {
  const [open, setOpen] = useState(false);

  const variantClass =
    variant === "outline"
      ? "inline-flex items-center gap-1.5 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] px-3.5 py-2 text-[13px] font-medium text-[var(--site-ink-body)] transition-colors hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)]"
      : "inline-flex items-center gap-1.5 text-sm text-[var(--site-ink-muted)] transition-colors hover:text-[var(--site-ink)]";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${variantClass} ${focusRing} ${className}`}
      >
        {variant === "outline" && <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden />}
        <span>{label}</span>
      </button>
      <FeedbackModal
        open={open}
        onClose={() => setOpen(false)}
        defaultCategory={defaultCategory}
        defaultPageLabel={defaultPageLabel}
        locale={locale}
      />
    </>
  );
}

export function DocFeedbackBar({
  docTitle,
  locale = DEFAULT_LOCALE,
}: {
  docTitle: string;
  locale?: SiteLocale;
}) {
  const isEn = locale !== DEFAULT_LOCALE;
  const [helpful, setHelpful] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-bg-subtle)] px-4 py-3">
        <span className="text-[13.5px] font-medium text-[var(--docs-ink-body)]">
          {isEn ? "Was this page helpful?" : "这篇文档有帮助吗？"}
        </span>

        <div className="flex items-center gap-2">
          {helpful ? (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-500">
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              <span>{isEn ? "Thanks for your feedback" : "感谢反馈"}</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setHelpful(true)}
              className={`inline-flex items-center gap-1.5 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-bg)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--docs-ink-body)] transition-colors hover:border-[var(--docs-border-strong)] hover:text-[var(--docs-ink)] ${focusRing}`}
            >
              <ThumbsUp className="h-3.5 w-3.5" aria-hidden />
              <span>{isEn ? "Yes" : "有帮助"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className={`inline-flex items-center gap-1.5 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-bg)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--docs-ink-body)] transition-colors hover:border-[var(--docs-border-strong)] hover:text-[var(--docs-ink)] ${focusRing}`}
          >
            <ThumbsDown className="h-3.5 w-3.5" aria-hidden />
            <span>{isEn ? "Report issue" : "反馈问题"}</span>
          </button>
        </div>
      </div>

      <FeedbackModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultCategory="doc"
        defaultPageLabel={docTitle}
        locale={locale}
      />
    </>
  );
}
