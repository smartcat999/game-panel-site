"use client";

import { motion, useReducedMotion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import type { TocEntry } from "../_lib/markdown";

import { DEFAULT_LOCALE, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";

const SPRING = { type: "spring" as const, stiffness: 520, damping: 38 };

export function DocsToc({
  items,
  editUrl,
  locale = DEFAULT_LOCALE,
}: {
  items: TocEntry[];
  editUrl: string;
  locale?: SiteLocale;
}) {
  const t = getMessages(locale);
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(items[0]?.id || "");

  useEffect(() => {
    if (items.length === 0) return;
    setActiveId(items[0].id);

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-76px 0px -68% 0px", threshold: 0 },
    );

    for (const el of headings) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden w-[216px] shrink-0 xl:block">
      <div className="sticky top-[80px] max-h-[calc(100dvh-100px)] overflow-y-auto pr-2">
        {items.length > 0 && (
          <div>
            <div className="mb-3 text-[12px] font-semibold text-[var(--docs-ink)]">{t.docs.tocTitle}</div>
            <nav aria-label={t.docs.tocTitle} className="relative border-l border-[var(--docs-border-subtle)]">
              <ul className="space-y-1.5">
                {items.map((item) => {
                  const active = activeId === item.id;
                  return (
                    <li key={item.id} className="relative">
                      {active && (
                        <motion.span
                          layoutId="docs-toc-active"
                          transition={reduce ? { duration: 0 } : SPRING}
                          aria-hidden
                          className="absolute -left-px bottom-0 top-0 w-[2px] rounded-full bg-[var(--docs-accent)]"
                        />
                      )}
                      <a
                        href={`#${item.id}`}
                        onClick={() => setActiveId(item.id)}
                        className={`block py-0.5 text-[13px] leading-[1.45] transition-colors duration-150 ${
                          item.level === 3 ? "pl-5" : "pl-3.5"
                        } ${
                          active
                            ? "font-medium text-[var(--docs-accent)]"
                            : "text-[var(--docs-ink-muted)] hover:text-[var(--docs-ink)]"
                        }`}
                      >
                        {item.text}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        )}

        <div className="mt-7 border-t border-[var(--docs-border-subtle)] pt-4">
          <a
            href={editUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--docs-ink-muted)] transition-colors duration-150 hover:text-[var(--docs-accent)]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            <span>{t.docs.editOnGithub}</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
