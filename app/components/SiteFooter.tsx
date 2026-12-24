import Link from "next/link";
import LogoMark from "./LogoMark";
import { SITE_LINKS } from "@/app/lib/catalog";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0C0F1A] text-[#929EB8]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm">
        <div className="flex items-center gap-2 font-semibold text-[#E8ECF8]">
          <LogoMark className="h-6 w-6" />
          <span>GamePanel</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Link href={SITE_LINKS.docs} className="transition-colors hover:text-white">
            使用文档
          </Link>
          <Link href={SITE_LINKS.changelog} className="transition-colors hover:text-white">
            更新日志
          </Link>
          <Link href="/events" className="transition-colors hover:text-white">
            玩家活动
          </Link>
          <a
            href={SITE_LINKS.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            在线演示
          </a>
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
