"use client";

import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  SUPPORTED_LOCALES,
  getLocaleSpec,
  switchPathnameLocale,
  type SiteLocale,
} from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";

function persistLocaleCookie(locale: SiteLocale) {
  try {
    document.cookie = `gp_locale=${locale}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    /* ignore */
  }
}

export function DesktopLanguageMenu({
  locale,
  variant = "site",
}: {
  locale: SiteLocale;
  variant?: "site" | "docs";
}) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const t = getMessages(locale);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function selectLocale(next: SiteLocale) {
    setOpen(false);
    if (next === locale) return;
    persistLocaleCookie(next);
    router.push(switchPathnameLocale(pathname, next), { scroll: false });
  }

  const isDocs = variant === "docs";
  const btnCls = isDocs
    ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--docs-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--docs-ring-offset)]"
    : "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.header.langAria}
        title={t.header.langAria}
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-[transform,background-color,color] duration-150 active:scale-[0.94] ${btnCls} ${
          isDocs
            ? open
              ? "bg-[var(--docs-bg-active)] text-[var(--docs-accent)]"
              : "text-[var(--docs-ink-muted)] hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)]"
            : open
              ? "bg-[var(--site-accent-soft)] text-[var(--site-accent)]"
              : "text-[var(--site-ink-muted)] hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)]"
        }`}
      >
        <Languages className="h-[17px] w-[17px]" aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label={t.header.langAria}
            initial={reduce ? false : { opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -3, scale: 0.97 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute right-0 top-10 z-50 w-[156px] rounded-xl border p-1.5 shadow-[0_18px_40px_-14px_rgba(4,8,20,0.32)] ${
              isDocs
                ? "border-[var(--docs-border)] bg-[var(--docs-bg-modal)]"
                : "border-[var(--site-border)] bg-[var(--site-surface)]"
            }`}
          >
            {SUPPORTED_LOCALES.map((spec) => {
              const active = spec.code === locale;
              return (
                <button
                  key={spec.code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => selectLocale(spec.code)}
                  className={`flex h-8 w-full items-center justify-between rounded-lg px-2.5 text-[13px] transition-colors duration-150 ${btnCls} ${
                    isDocs
                      ? active
                        ? "bg-[var(--docs-bg-active)] font-semibold text-[var(--docs-accent)]"
                        : "font-medium text-[var(--docs-ink-body)] hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)]"
                      : active
                        ? "bg-[var(--site-accent-soft)] font-semibold text-[var(--site-accent)]"
                        : "font-medium text-[var(--site-ink-body)] hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)]"
                  }`}
                >
                  <span>{spec.label}</span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MobileLanguageAccordion({
  locale,
  variant = "site",
  onSelect,
}: {
  locale: SiteLocale;
  variant?: "site" | "docs";
  onSelect?: () => void;
}) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const current = getLocaleSpec(locale);
  const t = getMessages(locale);
  const isDocs = variant === "docs";

  function handleSelect(next: SiteLocale) {
    setExpanded(false);
    onSelect?.();
    if (next === locale) return;
    persistLocaleCookie(next);
    router.push(switchPathnameLocale(pathname, next), { scroll: false });
  }

  return (
    <div>
      <div className="flex items-center justify-between py-1">
        <span
          className={`text-[13px] font-medium ${
            isDocs ? "text-[var(--docs-ink-muted)]" : "text-[var(--site-ink-muted)]"
          }`}
        >
          {t.header.language}
        </span>
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[12.5px] font-medium transition-colors duration-150 ${
            isDocs
              ? expanded
                ? "border-[var(--docs-accent)] bg-[var(--docs-bg-active)] text-[var(--docs-accent)]"
                : "border-[var(--docs-border)] bg-[var(--docs-bg-subtle)] text-[var(--docs-ink)]"
              : expanded
                ? "border-[var(--site-accent)] bg-[var(--site-accent-soft)] text-[var(--site-accent)]"
                : "border-[var(--site-border)] bg-[var(--site-surface-subtle)] text-[var(--site-ink)]"
          }`}
        >
          <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>{current.label}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-150 ${expanded ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>
      </div>

      {expanded && (
        <div
          className={`mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl border p-1.5 ${
            isDocs
              ? "border-[var(--docs-border-subtle)] bg-[var(--docs-bg-subtle)]"
              : "border-[var(--site-border-subtle)] bg-[var(--site-surface-subtle)]"
          }`}
        >
          {SUPPORTED_LOCALES.map((spec) => {
            const active = spec.code === locale;
            return (
              <button
                key={spec.code}
                type="button"
                onClick={() => handleSelect(spec.code)}
                className={`flex h-8 items-center justify-between rounded-lg px-2.5 text-[12.5px] transition-colors ${
                  isDocs
                    ? active
                      ? "bg-[var(--docs-bg-active)] font-semibold text-[var(--docs-accent)]"
                      : "font-medium text-[var(--docs-ink-body)] hover:bg-[var(--docs-bg-hover)]"
                    : active
                      ? "bg-[var(--site-accent)] font-semibold text-white"
                      : "font-medium text-[var(--site-ink-body)] hover:bg-[var(--site-surface-hover)]"
                }`}
              >
                <span className="truncate">{spec.label}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
