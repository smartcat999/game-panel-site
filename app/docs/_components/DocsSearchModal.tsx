"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, FileText, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchDocEntry } from "../_lib/docs";

export function DocsSearchModal({
  open,
  onClose,
  docs,
}: {
  open: boolean;
  onClose: () => void;
  docs: SearchDocEntry[];
}) {
  const router = useRouter();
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

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="搜索文档"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#14161F]/40 px-4 pt-[12vh] backdrop-blur-xs"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-[#E3E6F2] bg-white shadow-[0_24px_64px_rgba(20,22,31,0.18)]">
        <div className="flex items-center gap-3 border-b border-[#EEF0F7] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#6B7280]" aria-hidden />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索文档、联机方式、游戏攻略或报错..."
            className="min-w-0 flex-1 bg-transparent text-[14px] text-[#14161F] placeholder:text-[#6B7280] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭搜索"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#6B7280] hover:bg-[#F5F7FD] hover:text-[#14161F]"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#6B7280]">
              没有找到与「{query}」匹配的文档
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
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active ? "bg-[#EEF1FF]" : "hover:bg-[#F5F7FD]"
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-2.5">
                        <FileText
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            active ? "text-[#2B3AE8]" : "text-[#8A90A6]"
                          }`}
                          aria-hidden
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className={`truncate text-[13.5px] font-medium ${
                                active ? "text-[#2B3AE8]" : "text-[#14161F]"
                              }`}
                            >
                              {doc.title}
                            </span>
                            <span className="shrink-0 text-[11.5px] text-[#8A90A6]">
                              {doc.groupTitle}
                            </span>
                          </div>
                          {doc.description && (
                            <p className="mt-0.5 truncate text-xs text-[#5B6075]">
                              {doc.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 ${
                          active ? "text-[#2B3AE8]" : "text-transparent"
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

        <div className="flex items-center justify-between border-t border-[#EEF0F7] bg-[#FAFBFD] px-4 py-2 text-[11.5px] text-[#6B7280]">
          <span>↑↓ 选择 · Enter 打开</span>
          <span>Esc 关闭</span>
        </div>
      </div>
    </div>
  );
}
