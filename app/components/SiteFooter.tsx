import Link from "next/link";
import LogoMark from "./LogoMark";
import { SITE_LINKS } from "@/app/lib/catalog";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#E3E7F4] bg-[#F8FAFF] text-[#5B6075]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm sm:px-6">
        <div className="flex items-center gap-2 font-semibold text-[#14161F]">
          <LogoMark className="h-6 w-6" />
          <span>GamePanel</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Link href={SITE_LINKS.docs} className="transition-colors hover:text-[#14161F]">
            使用文档
          </Link>
          <Link href={SITE_LINKS.changelog} className="transition-colors hover:text-[#14161F]">
            更新日志
          </Link>
          <Link href="/events" className="transition-colors hover:text-[#14161F]">
            玩家活动
          </Link>
          <a
            href={SITE_LINKS.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#14161F]"
          >
            在线演示
          </a>
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#14161F]"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
