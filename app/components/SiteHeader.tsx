import Link from "next/link";
import LogoMark from "./LogoMark";
import { SITE_LINKS } from "@/app/lib/catalog";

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
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-2 rounded-full border border-white/75 bg-white/75 pl-3.5 pr-2.5 shadow-[0_8px_30px_-12px_rgba(43,58,232,0.22)] backdrop-blur-xl sm:pl-4">
        <Link
          href="/"
          className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full text-[15px] font-semibold tracking-tight text-[#14161F] sm:gap-2.5 ${focusRing}`}
        >
          <LogoMark />
          <span>GamePanel</span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <Link
            href={SITE_LINKS.docs}
            className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-full px-3 text-[13px] font-medium text-[#374151] transition-colors duration-150 hover:bg-[#14161F]/[0.06] hover:text-[#14161F] ${focusRing}`}
          >
            文档
          </Link>
          <Link
            href={SITE_LINKS.changelog}
            className={`hidden h-8 shrink-0 items-center whitespace-nowrap rounded-full px-3 text-[13px] font-medium text-[#374151] transition-colors duration-150 hover:bg-[#14161F]/[0.06] hover:text-[#14161F] sm:inline-flex ${focusRing}`}
          >
            更新日志
          </Link>
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="click-github"
            aria-label="GitHub 开源仓库"
            title="GitHub 开源仓库"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#374151] transition-colors duration-200 hover:bg-[#14161F]/[0.06] hover:text-[#14161F] ${focusRing}`}
          >
            <GitHubIcon />
          </a>
          <a
            href={SITE_LINKS.demo}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="click-demo"
            className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-full bg-[#14161F] px-3.5 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#2B3AE8] active:scale-[0.97] ${focusRing}`}
          >
            在线演示
          </a>
        </div>
      </div>
    </header>
  );
}
