"use client";

import Link from "next/link";
import LogoMark from "@/app/components/LogoMark";
import { SITE_LINKS } from "@/app/lib/catalog";

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/**
 * Clean, capsule-free floating brand links mirroring the borderless title on the left.
 */
export function DstBrandLinks() {
  return (
    <div className="pointer-events-auto flex shrink-0 items-center gap-2.5 text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)] sm:gap-3.5">
      <Link
        href="/docs/games/dst"
        data-umami-event="dst-header-to-guide"
        className="text-[12.5px] font-medium whitespace-nowrap text-white/85 transition-opacity hover:text-white hover:underline"
      >
        饥荒开服
      </Link>
      <span aria-hidden className="h-3 w-px bg-white/25" />
      <Link
        href="/"
        data-umami-event="dst-header-to-home"
        aria-label="GamePanel 开源项目官网"
        title="GamePanel 开源项目官网"
        className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-tight whitespace-nowrap opacity-90 transition-opacity hover:opacity-100"
      >
        <LogoMark className="h-[18px] w-[18px] shrink-0 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">GamePanel</span>
      </Link>
      <a
        href={SITE_LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event="dst-header-to-github"
        aria-label="GitHub 开源仓库"
        title="GitHub"
        className="inline-flex items-center justify-center opacity-80 transition-opacity hover:opacity-100"
      >
        <GitHubIcon className="h-[18px] w-[18px] sm:h-4 sm:w-4" />
      </a>
    </div>
  );
}
