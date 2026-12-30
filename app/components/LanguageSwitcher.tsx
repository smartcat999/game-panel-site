"use client";

import { usePathname, useRouter } from "next/navigation";
import { Check, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  SUPPORTED_LOCALES,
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

export function LanguageToggle({
  locale,
  variant = "site",
}: {
  locale: SiteLocale;
  variant?: "site" | "docs";
}) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const t = getMessages(locale);

  const isDocs = variant === "docs";
  const focusCls = isDocs
    ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--docs-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--docs-ring-offset)]"
    : "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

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

  // <= 2 locales: 1-click direct switch (zero popover, zero animation lag)
  if (SUPPORTED_LOCALES.length <= 2) {
    const nextSpec = SUPPORTED_LOCALES.find((s) => s.code !== locale) ?? SUPPORTED_LOCALES[0];
    const switchLabel =
      nextSpec.code === "en" ? "Switch to English" : `切换为${nextSpec.label}`;

    return (
      <button
        type="button"
        onClick={() => selectLocale(nextSpec.code)}
        aria-label={switchLabel}
        title={switchLabel}
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-[transform,background-color,color] duration-150 active:scale-[0.94] ${focusCls} ${
          isDocs
            ? "text-[var(--docs-ink-muted)] hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)]"
            : "text-[var(--site-ink-muted)] hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)]"
        }`}
      >
        <Languages className="h-[17px] w-[17px]" aria-hidden />
      </button>
    );
  }

  // >= 3 locales: lightweight pure-CSS dropdown menu
  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.header.langAria}
        title={t.header.langAria}
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-[transform,background-color,color] duration-150 active:scale-[0.94] ${focusCls} ${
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

      {open && (
        <div
          role="menu"
          aria-label={t.header.langAria}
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
                className={`flex h-8 w-full items-center justify-between rounded-lg px-2.5 text-[13px] transition-colors duration-150 ${focusCls} ${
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
        </div>
      )}
    </div>
  );
}

export const DesktopLanguageMenu = LanguageToggle;
