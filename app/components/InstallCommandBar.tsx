"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE_LINKS } from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export default function InstallCommandBar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.installCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-8 flex max-w-[520px] items-center gap-2 rounded-full border border-white/80 bg-white/90 py-2 pl-5 pr-2 shadow-[0_14px_30px_-18px_rgba(43,58,232,0.45)] backdrop-blur-md">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-[13px] text-[#14161F]">
        {SITE_LINKS.installCommand}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="复制一键安装命令"
        className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#2B3AE8] px-5 text-sm font-semibold text-white transition-[transform,background-color] duration-150 hover:bg-[#2230D0] active:scale-[0.98] ${focusRing}`}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" />
            <span>已复制</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            <span>复制命令</span>
          </>
        )}
      </button>
    </div>
  );
}
