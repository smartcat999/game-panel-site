"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, FileText, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchDocEntry } from "../_lib/docs";
import { DEFAULT_LOCALE, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";

export function DocsSearchModal({
  open,
  onClose,
  docs,
  locale = DEFAULT_LOCALE,
}: {
  open: boolean;
  onClose: () => void;
  docs: SearchDocEntry[];
  locale?: SiteLocale;
}) {
  const t = getMessages(locale);
  const router = useRouter();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIdx(0);
    const id = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return docs.slice(0, 8);
    return docs
      .map((doc) => {
        const titleHit = doc.title.toLowerCase().includes(q) ? 10 : 0;
        const groupHit = doc.groupTitle.toLowerCase().includes(q) ? 4 : 0;
        const headingHit = doc.headings.some((h) => h.toLowerCase().includes(q)) ? 6 : 0;
        const descHit = doc.description.toLowerCase().includes(q) ? 5 : 0;
        const bodyHit = doc.excerpt.toLowerCase().includes(q) ? 2 : 0;
        const score = titleHit + groupHit + headingHit + descHit + bodyHit;
        return { doc, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.doc);
  }, [docs, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (results.length > 0 ? (i + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => (results.length > 0 ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === "Enter" && results[activeIdx]) {
        e.preventDefault();
        router.push(results[activeIdx].href);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, activeIdx, router, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.docs.searchAria}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--docs-backdrop)] px-4 pt-[12vh] backdrop-blur-xs"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-[var(--docs-border)] bg-[var(--docs-bg-modal)] shadow-[0_24px_64px_rgba(4,8,20,0.32)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--docs-border-subtle)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--docs-ink-subtle)]" aria-hidden />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.docs.searchModalPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-[14px] text-[var(--docs-ink)] placeholder:text-[var(--docs-ink-subtle)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.docs.closeSearchAria}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--docs-ink-subtle)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] active:scale-[0.94]"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-[var(--docs-ink-subtle)]">
                  {t.docs.noResultsPrefix}
                  {query}
                  {t.docs.noResultsSuffix}
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {results.map((doc, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <li key={doc.href}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={() => {
                            router.push(doc.href);
                            onClose();
                          }}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ${
                            active ? "bg-[var(--docs-bg-active)]" : "hover:bg-[var(--docs-bg-hover)]"
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <FileText
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                active ? "text-[var(--docs-accent)]" : "text-[var(--docs-ink-subtle)]"
                              }`}
                              aria-hidden
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`truncate text-[13.5px] font-medium ${
                                    active ? "text-[var(--docs-accent)]" : "text-[var(--docs-ink)]"
                                  }`}
                                >
                                  {doc.title}
                                </span>
                                <span className="shrink-0 text-[11.5px] text-[var(--docs-ink-subtle)]">
                                  {doc.groupTitle}
                                </span>
                              </div>
                              {doc.description && (
                                <p className="mt-0.5 truncate text-xs text-[var(--docs-ink-muted)]">
                                  {doc.description}
                                </p>
                              )}
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                              active ? "translate-x-0 text-[var(--docs-accent)]" : "-translate-x-1 text-transparent"
                            }`}
                            aria-hidden
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--docs-border-subtle)] bg-[var(--docs-bg-modal-footer)] px-4 py-2 text-[11.5px] text-[var(--docs-ink-subtle)]">
              <span>{locale === "en" ? "↑↓ Navigate · Enter to open" : "↑↓ 选择 · Enter 打开"}</span>
              <span>{locale === "en" ? "Esc to close" : "Esc 关闭"}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
