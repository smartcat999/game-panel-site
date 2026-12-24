"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CodeBlock({ lang, code }: { lang: string; code: string }) {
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
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-[#C5CCE3] transition-colors duration-150 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--docs-accent)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden />
              <span className="text-[#34D399]">已复制</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden />
              <span>复制</span>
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
