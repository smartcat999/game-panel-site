"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { SITE_LINKS } from "@/app/lib/catalog";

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
    <div className="mt-7 max-w-[560px]">
      <div className="flex items-center gap-2 rounded-2xl border border-[#DCE3FB] bg-white/90 p-2 pl-3.5 shadow-[0_12px_32px_-20px_rgba(43,58,232,0.35)] backdrop-blur-md">
        <Terminal className="h-4 w-4 shrink-0 text-[#2B3AE8]" aria-hidden="true" />
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-[12.5px] text-[#14161F] sm:text-[13px]">
          {SITE_LINKS.installCommand}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="复制一键安装命令"
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-xl bg-[#EEF2FF] px-3 text-xs font-semibold text-[#2B3AE8] transition-colors hover:bg-[#E1E8FF]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>已复制</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>复制</span>
            </>
          )}
        </button>
      </div>
      <p className="mt-2.5 text-xs text-[#5B6075]">
        在线演示只读账号：<code className="rounded bg-white/80 px-1.5 py-0.5 text-[#14161F]">{SITE_LINKS.demoUser}</code> /{" "}
        <code className="rounded bg-white/80 px-1.5 py-0.5 text-[#14161F]">{SITE_LINKS.demoPass}</code>
        {" · "}底座约 600 MiB 内存，内置阿里云公共镜像加速
      </p>
    </div>
  );
}
