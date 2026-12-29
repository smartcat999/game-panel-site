"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { DEFAULT_LOCALE, type SiteLocale } from "@/app/lib/i18n/config";

export function CodeBlock({
  lang,
  code,
  locale = DEFAULT_LOCALE,
}: {
  lang: string;
  code: string;
  locale?: SiteLocale;
}) {
  const isEn = locale === "en";
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard denial */
    }
  }

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[var(--docs-border-code)] bg-[var(--docs-bg-code-block)]">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2 text-xs text-[#9AA2BC]">
        <span className="font-mono">{lang}</span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-[#C5CCE3] transition-[transform,background-color,color] duration-150 hover:bg-white/[0.08] hover:text-white active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--docs-accent)]"
        >
          {copied ? (
            <motion.span
              key="copied"
              initial={reduce ? false : { scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 600, damping: 28 }}
              className="inline-flex items-center gap-1.5 text-[#34D399]"
            >
              <Check className="h-3.5 w-3.5" aria-hidden />
              <span>{isEn ? "Copied" : "已复制"}</span>
            </motion.span>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden />
              <span>{isEn ? "Copy" : "复制"}</span>
            </>
          )}
        </button>
      </div>
      <pre className="dark-scrollbar overflow-x-auto px-4 py-3.5 font-mono text-[13.5px] leading-[1.65] text-[#EEF1FA]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
