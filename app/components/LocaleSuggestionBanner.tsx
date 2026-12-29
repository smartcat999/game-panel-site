"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Languages, X } from "lucide-react";
import { useEffect, useState } from "react";

const DISMISS_KEY = "gp_locale_hint_dismissed";

function hasLocaleCookie(): boolean {
  try {
    return document.cookie.split(";").some((c) => c.trim().startsWith("gp_locale="));
  } catch {
    return false;
  }
}

function setLocaleCookie(locale: string) {
  try {
    document.cookie = `gp_locale=${locale}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    /* ignore */
  }
}

export default function LocaleSuggestionBanner() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (hasLocaleCookie()) return;
      if (window.sessionStorage.getItem(DISMISS_KEY) === "1") return;
      const lang = (navigator.language || "").toLowerCase();
      if (lang && !lang.startsWith("zh")) {
        setVisible(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  function handleSwitch() {
    setLocaleCookie("en");
    setVisible(false);
    router.push("/en");
  }

  function handleDismiss() {
    setLocaleCookie("zh");
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Language suggestion"
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)]/95 px-3.5 py-2.5 text-[13px] text-[var(--site-ink)] shadow-[0_18px_42px_-14px_rgba(4,8,20,0.45)] backdrop-blur-md"
        >
          <Languages className="h-4 w-4 shrink-0 text-[var(--site-accent)]" aria-hidden />
          <span className="truncate font-medium">English version available</span>
          <button
            type="button"
            onClick={handleSwitch}
            className="shrink-0 rounded-lg bg-[#2B3AE8] px-2.5 py-1 text-[12px] font-semibold text-white transition-colors hover:bg-[#3545F5]"
          >
            Switch
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss language suggestion"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[var(--site-ink-muted)] transition-colors hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
