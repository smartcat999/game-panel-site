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
    <div className="mt-8 flex max-w-[540px] items-center gap-2 rounded-full border border-white/80 bg-white/90 py-1.5 pl-4 pr-1.5 shadow-[0_12px_28px_-18px_rgba(43,58,232,0.4)] backdrop-blur-md">
      <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto [mask-image:linear-gradient(to_right,#000_90%,transparent)]">
        <code className="block whitespace-nowrap py-1 pr-6 text-[13px] leading-normal text-[#14161F]">
          {SITE_LINKS.installCommand}
        </code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "已复制安装命令" : "复制一键安装命令"}
        title={copied ? "已复制" : "复制安装命令"}
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-150 active:scale-[0.95] ${focusRing} ${
          copied
            ? "bg-[#1D6F42] text-white"
            : "bg-[#2B3AE8] text-white hover:bg-[#2230D0]"
        }`}
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  );
}
