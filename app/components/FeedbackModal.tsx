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
  CheckCircle2,
  ImagePlus,
  Loader2,
  MessageSquarePlus,
  ThumbsDown,
  ThumbsUp,
  X,
  ZoomIn,
} from "lucide-react";
import { SITE_LINKS } from "@/app/lib/catalog";
import {
  compressFeedbackImage,
  formatBytes,
  type CompressedImage,
} from "@/app/lib/imageCompress";

export type FeedbackCategory = "event" | "bug" | "feature" | "doc";

interface CategoryOption {
  id: FeedbackCategory;
  label: string;
  placeholder: string;
}

const CATEGORIES: CategoryOption[] = [
  {
    id: "event",
    label: "活动纠错",
    placeholder: "例如：寻宝点位位置偏移、奖励图标不对，或希望补充其他游戏活动...",
  },
  {
    id: "bug",
    label: "Bug 报错",
    placeholder: "请描述复现步骤与具体报错提示，可直接 Ctrl+V 粘贴报错截图...",
  },
  {
    id: "feature",
    label: "功能建议",
    placeholder: "例如：希望支持某款新游戏、联机体验优化或文档补充内容...",
  },
  {
    id: "doc",
    label: "文档问题",
    placeholder: "例如：哪一步命令失效、截图过时，或某个联机步骤看不明白...",
  },
];

const ENV_PRESETS = ["桌面版 Windows", "桌面版 macOS", "Docker Lite", "官网 / 活动页"];
const MAX_IMAGES = 3;
const MAX_CONTENT_LEN = 3000;

const SPRING_FAST = { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.75 };

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-surface)]";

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
}

export function FeedbackModal({
  open,
  onClose,
  defaultCategory = "feature",
  defaultPageLabel,
}: FeedbackModalProps) {
  const [mounted, setMounted] = useState(false);
  const [category, setCategory] = useState<FeedbackCategory>(defaultCategory);
  const [environment, setEnvironment] = useState("");
  const [content, setContent] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [pagePath, setPagePath] = useState("");
  const [clientInfo, setClientInfo] = useState("");
  const [images, setImages] = useState<CompressedImage[]>([]);
  const [compressing, setCompressing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [submittedImagesCount, setSubmittedImagesCount] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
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
      setPagePath(defaultPageLabel ? `${path} (${defaultPageLabel})` : path);
      setClientInfo(detectClientSummary());
    }
  }, [open, defaultCategory, defaultPageLabel]);

  const addImageFiles = useCallback(async (fileList: File[]) => {
    const incoming = fileList.filter((f) => f.type.startsWith("image/"));
    if (incoming.length === 0) {
      setError("请选择 PNG / JPG / WebP 格式的图片。");
      return;
    }
    const available = MAX_IMAGES - imagesRef.current.length;
    if (available <= 0) {
      setError(`最多可附带 ${MAX_IMAGES} 张截图。`);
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
        setError(`已添加前 ${available} 张，单次反馈最多附带 ${MAX_IMAGES} 张截图。`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "图片处理失败，请换一张重试。");
    } finally {
      setCompressing(false);
    }
  }, []);

  const removeImage = useCallback((id: string) => {
    setImages((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  // Keyboard Escape + global Ctrl/Cmd+V screenshot paste while modal is open
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxUrl) setLightboxUrl(null);
        else onClose();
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
  }, [open, lightboxUrl, onClose, addImageFiles]);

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

  const activeCategory = CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[2];

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      const trimmed = content.trim();
      if (trimmed.length < 4) {
        setError("请至少填写 4 个字，方便我们快速定位问题。");
        return;
      }
      setSubmitting(true);
      setError(null);
      try {
        const formData = new FormData();
        formData.set("category", category);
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
          setError(data.error || "发送失败，请稍后重试。");
          return;
        }
        setSubmittedTicket(data.ticketId || "GP-OK");
        setSubmittedImagesCount(data.attachmentCount ?? images.length);
        setContent("");
        setContact("");
        setEnvironment("");
        for (const img of images) URL.revokeObjectURL(img.previewUrl);
        setImages([]);
      } catch {
        setError("网络请求失败，请检查网络连接后重试。");
      } finally {
        setSubmitting(false);
      }
    },
    [category, content, contact, environment, pagePath, clientInfo, website, images]
  );

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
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
            className="relative z-10 flex max-h-[90dvh] w-full max-w-[540px] flex-col overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] text-[var(--site-ink)] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.45)]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--site-border-subtle)] px-6 py-4">
              <div>
                <h2
                  id="gp-feedback-title"
                  className="text-[17px] font-bold tracking-[-0.015em] text-[var(--site-ink)]"
                >
                  提交反馈与纠错
                </h2>
                <p className="mt-0.5 text-[12.5px] text-[var(--site-ink-muted)]">
                  无需登录，支持粘贴截图并自动压缩，提交后直达维护者飞书
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭反馈弹窗"
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--site-ink-muted)] transition-colors hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] ${focusRing}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedTicket ? (
              <div className="px-6 py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-500">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-[18px] font-bold text-[var(--site-ink)]">
                  已收到你的反馈
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--site-ink-muted)]">
                  {submittedImagesCount > 0
                    ? `反馈文字与 ${submittedImagesCount} 张截图已同步推送给维护者，我们会尽快排查更新。`
                    : "消息已实时推送给维护者，我们会尽快排查并迭代更新。"}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-3 py-1.5 font-mono text-[12.5px] text-[var(--site-ink-body)]">
                  <span className="text-[var(--site-ink-subtle)]">反馈编号</span>
                  <span className="font-semibold text-[var(--site-ink)]">{submittedTicket}</span>
                </div>
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={onClose}
                    className={`rounded-xl bg-[var(--site-cta-bg)] px-5 py-2.5 text-[13.5px] font-semibold text-[var(--site-cta-ink)] transition-opacity hover:opacity-90 ${focusRing}`}
                  >
                    完成并返回
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto px-6 py-5">
                {/* Category segmented control */}
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-semibold text-[var(--site-ink-body)]">
                    反馈类型
                  </label>
                  <div
                    role="radiogroup"
                    aria-label="反馈类型"
                    className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface-subtle)] p-1 sm:grid-cols-4"
                  >
                    {CATEGORIES.map((item) => {
                      const active = item.id === category;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setCategory(item.id)}
                          className={`relative rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${focusRing} ${
                            active
                              ? "text-[var(--site-ink)]"
                              : "text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="gp-feedback-cat-active"
                              transition={SPRING_FAST}
                              className="absolute inset-0 rounded-lg bg-[var(--site-surface)] shadow-xs ring-1 ring-[var(--site-border)]"
                            />
                          )}
                          <span className="relative z-10">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick environment chips for Bug reports */}
                {category === "bug" && (
                  <div>
                    <label className="mb-1.5 block text-[12.5px] font-semibold text-[var(--site-ink-body)]">
                      使用环境 <span className="font-normal text-[var(--site-ink-subtle)]">（选填，点选即可）</span>
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {ENV_PRESETS.map((preset) => {
                        const selected = environment === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setEnvironment(selected ? "" : preset)}
                            className={`rounded-lg border px-2.5 py-1 text-[12px] font-medium transition-colors ${focusRing} ${
                              selected
                                ? "border-[var(--site-accent)] bg-[var(--site-accent-soft)] text-[var(--site-accent)]"
                                : "border-[var(--site-border)] bg-[var(--site-surface-subtle)] text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
                            }`}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Details */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="gp-feedback-content"
                      className="text-[12.5px] font-semibold text-[var(--site-ink-body)]"
                    >
                      详细说明 <span className="text-rose-500">*</span>
                    </label>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--site-ink-subtle)]">
                      {content.length}/{MAX_CONTENT_LEN}
                    </span>
                  </div>
                  <textarea
                    id="gp-feedback-content"
                    value={content}
                    onChange={(e) => {
                      setContent(e.target.value.slice(0, MAX_CONTENT_LEN));
                      if (error) setError(null);
                    }}
                    rows={4}
                    placeholder={activeCategory.placeholder}
                    className={`w-full resize-none rounded-xl border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[var(--site-ink)] placeholder:text-[var(--site-ink-subtle)] transition-colors focus:border-[var(--site-accent)] focus:bg-[var(--site-surface)] ${focusRing}`}
                  />
                </div>

                {/* Screenshot uploader with auto-compression & Ctrl+V paste */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[12.5px] font-semibold text-[var(--site-ink-body)]">
                      截图附件{" "}
                      <span className="font-normal text-[var(--site-ink-subtle)]">
                        （选填，最多 {MAX_IMAGES} 张，大图自动压缩）
                      </span>
                    </span>
                    {compressing && (
                      <span className="inline-flex items-center gap-1 text-[11.5px] text-[var(--site-accent)]">
                        <Loader2 className="h-3 w-3 animate-spin" />
                        <span>压缩中...</span>
                      </span>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    className={`rounded-xl border border-dashed p-3 transition-colors ${
                      dragActive
                        ? "border-[var(--site-accent)] bg-[var(--site-accent-soft)]"
                        : "border-[var(--site-border)] bg-[var(--site-surface-subtle)]"
                    }`}
                  >
                    {images.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={compressing}
                        className={`flex w-full items-center justify-center gap-2.5 rounded-lg py-2.5 text-[13px] text-[var(--site-ink-muted)] transition-colors hover:text-[var(--site-ink)] ${focusRing}`}
                      >
                        <ImagePlus className="h-4 w-4 text-[var(--site-accent)]" aria-hidden />
                        <span>点击上传、拖拽图片，或直接按 Ctrl/Cmd+V 粘贴截图</span>
                      </button>
                    ) : (
                      <div className="grid grid-cols-3 gap-2.5">
                        {images.map((img) => {
                          const saved = img.compressedSize < img.originalSize * 0.92;
                          return (
                            <div
                              key={img.id}
                              className="group relative overflow-hidden rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)]"
                            >
                              <button
                                type="button"
                                onClick={() => setLightboxUrl(img.previewUrl)}
                                aria-label="预览大图"
                                className="relative block aspect-[16/10] w-full overflow-hidden bg-black/20"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={img.previewUrl}
                                  alt="已添加的反馈截图"
                                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                />
                                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity group-hover:opacity-100">
                                  <ZoomIn className="h-4 w-4 text-white" />
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => removeImage(img.id)}
                                aria-label="移除截图"
                                className="absolute right-1 top-1 inline-flex h-5 w-5 items-center justify-center rounded-md bg-black/70 text-white transition-colors hover:bg-rose-500"
                              >
                                <X className="h-3 w-3" />
                              </button>
                              <div className="truncate px-1.5 py-1 font-mono text-[10px] tabular-nums text-[var(--site-ink-subtle)]">
                                {saved
                                  ? `${formatBytes(img.originalSize)}→${formatBytes(img.compressedSize)}`
                                  : formatBytes(img.compressedSize)}
                              </div>
                            </div>
                          );
                        })}

                        {images.length < MAX_IMAGES && (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={compressing}
                            className={`flex aspect-[16/10] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-[var(--site-border)] text-[11.5px] text-[var(--site-ink-muted)] transition-colors hover:border-[var(--site-accent)] hover:text-[var(--site-ink)] ${focusRing}`}
                          >
                            <ImagePlus className="h-4 w-4" aria-hidden />
                            <span>添加 ({images.length}/{MAX_IMAGES})</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Optional contact */}
                <div>
                  <label
                    htmlFor="gp-feedback-contact"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[var(--site-ink-body)]"
                  >
                    联系方式 <span className="font-normal text-[var(--site-ink-subtle)]">（选填，方便修好后告知）</span>
                  </label>
                  <input
                    id="gp-feedback-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value.slice(0, 120))}
                    placeholder="QQ / 微信 / 邮箱"
                    className={`w-full rounded-xl border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-3.5 py-2 text-[13.5px] text-[var(--site-ink)] placeholder:text-[var(--site-ink-subtle)] transition-colors focus:border-[var(--site-accent)] focus:bg-[var(--site-surface)] ${focusRing}`}
                  />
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

                {(pagePath || clientInfo) && (
                  <p className="truncate font-mono text-[11px] text-[var(--site-ink-subtle)]">
                    来源：{pagePath || "/"}
                    {clientInfo ? ` · ${clientInfo}` : ""}
                  </p>
                )}

                {error && (
                  <p role="alert" className="rounded-lg bg-rose-500/10 px-3 py-2 text-[12.5px] text-rose-500">
                    {error}
                  </p>
                )}

                {/* Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--site-border-subtle)] pt-4">
                  <a
                    href={`${SITE_LINKS.github}/issues`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12.5px] text-[var(--site-ink-muted)] transition-colors hover:text-[var(--site-ink)]"
                  >
                    <span>前往 GitHub Issues</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className={`rounded-xl px-3.5 py-2 text-[13px] font-medium text-[var(--site-ink-muted)] transition-colors hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] ${focusRing}`}
                    >
                      取消
                    </button>
                    <button
                      type="submit"
                      disabled={submitting || compressing || content.trim().length < 4}
                      className={`inline-flex items-center gap-1.5 rounded-xl bg-[var(--site-cta-bg)] px-4 py-2 text-[13px] font-semibold text-[var(--site-cta-ink)] transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 ${focusRing}`}
                    >
                      {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      <span>{submitting ? "发送中..." : "发送反馈"}</span>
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
              className="fixed inset-0 z-[110] flex cursor-zoom-out items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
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
}

export function FeedbackButton({
  label = "反馈与纠错",
  defaultCategory = "feature",
  defaultPageLabel,
  variant = "link",
  className = "",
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
      />
    </>
  );
}

export function DocFeedbackBar({ docTitle }: { docTitle: string }) {
  const [helpful, setHelpful] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-bg-subtle)] px-4 py-3">
        <span className="text-[13.5px] font-medium text-[var(--docs-ink-body)]">
          这篇文档有帮助吗？
        </span>

        <div className="flex items-center gap-2">
          {helpful ? (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-500">
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              <span>感谢反馈</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setHelpful(true)}
              className={`inline-flex items-center gap-1.5 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-bg)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--docs-ink-body)] transition-colors hover:border-[var(--docs-border-strong)] hover:text-[var(--docs-ink)] ${focusRing}`}
            >
              <ThumbsUp className="h-3.5 w-3.5" aria-hidden />
              <span>有帮助</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className={`inline-flex items-center gap-1.5 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-bg)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--docs-ink-body)] transition-colors hover:border-[var(--docs-border-strong)] hover:text-[var(--docs-ink)] ${focusRing}`}
          >
            <ThumbsDown className="h-3.5 w-3.5" aria-hidden />
            <span>反馈问题</span>
          </button>
        </div>
      </div>

      <FeedbackModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultCategory="doc"
        defaultPageLabel={docTitle}
      />
    </>
  );
}
