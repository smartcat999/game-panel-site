import Link from "next/link";
import LogoMark from "./LogoMark";
import { SITE_LINKS } from "@/app/lib/catalog";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#E3E6F2] bg-white/60">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-6 py-10 text-sm text-[#5B6075] sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5 text-[#14161F]">
          <LogoMark className="h-6 w-6" />
          <span className="font-semibold">GamePanel</span>
          <span className="text-xs text-[#5B6075]">· Apache-2.0 Open Source</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#14161F]"
          >
            GitHub
          </a>
          <a
            href={SITE_LINKS.deployDocs}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#14161F]"
          >
            部署文档
          </a>
          <a
            href={SITE_LINKS.gameGuides}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#14161F]"
          >
            开服指南
          </a>
          <a
            href={SITE_LINKS.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#14161F]"
          >
            在线演示
          </a>
          <Link href="/events" className="transition-colors hover:text-[#14161F]">
            活动与工具
          </Link>
        </div>
      </div>
    </footer>
  );
}
