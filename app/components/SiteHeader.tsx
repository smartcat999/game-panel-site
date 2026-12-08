"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import LogoMark from "./LogoMark";
import { getLiveEvents, SITE_LINKS } from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function GitHubIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const isEvents = pathname.startsWith("/events");
  const liveCount = getLiveEvents().length;

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <div className="relative mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-1.5 rounded-full border border-white/75 bg-white/78 pl-3 pr-2 shadow-[0_8px_30px_-12px_rgba(43,58,232,0.22)] backdrop-blur-xl sm:gap-2 sm:pl-4">
        <Link
          href="/"
          className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full text-[14px] font-semibold tracking-tight text-[#14161F] sm:gap-2.5 sm:text-[15px] ${focusRing}`}
        >
          <LogoMark className="h-6 w-6 sm:h-7 sm:w-7" />
          <span>GamePanel</span>
        </Link>

        {/* Centered dual-channel segmented switch */}
        <nav
          aria-label="主导航"
          className="flex shrink-0 items-center gap-0.5 rounded-full bg-[#EEF2FD] p-1 md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:gap-1"
        >
          <Link
            href="/"
            className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] transition-[background-color,color,box-shadow] duration-200 sm:px-4 sm:text-[13px] ${focusRing} ${
              !isEvents
                ? "bg-white font-semibold text-[#14161F] shadow-[0_2px_6px_rgba(20,22,31,0.08)]"
                : "font-medium text-[#5B6075] hover:text-[#14161F]"
            }`}
          >
            开源项目
          </Link>
          <Link
            href="/events"
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] transition-[background-color,color,box-shadow] duration-200 sm:gap-1.5 sm:px-4 sm:text-[13px] ${focusRing} ${
              isEvents
                ? "bg-white font-semibold text-[#14161F] shadow-[0_2px_6px_rgba(20,22,31,0.08)]"
                : "font-medium text-[#5B6075] hover:text-[#14161F]"
            }`}
          >
            <span>活动与工具</span>
            {liveCount > 0 && (
              <span
                aria-label={`${liveCount} 个进行中活动`}
                className="h-1.5 w-1.5 rounded-full bg-[#2B3AE8]"
              />
            )}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub 开源仓库"
            title="GitHub 开源仓库"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#374151] transition-colors duration-200 hover:bg-[#14161F]/[0.06] hover:text-[#14161F] sm:h-9 sm:w-9 ${focusRing}`}
          >
            <GitHubIcon />
          </a>
          <a
            href={SITE_LINKS.demo}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#14161F]/15 bg-white/90 px-4 text-sm font-medium text-[#14161F] transition-colors duration-200 hover:border-[#14161F]/35 hover:bg-white sm:inline-flex ${focusRing}`}
          >
            <span>在线演示</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#5B6075]" />
          </a>
        </div>
      </div>
    </header>
  );
}
