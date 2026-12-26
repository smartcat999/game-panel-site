import Link from "next/link";
import LogoMark from "./LogoMark";
import { FeedbackButton } from "./FeedbackModal";
import { CommunityButton } from "./CommunityModal";
import { SITE_LINKS } from "@/app/lib/catalog";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--site-border-subtle)] bg-[var(--site-bg)] text-[var(--site-ink-muted)] transition-colors duration-200">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm sm:px-6">
        <div className="flex items-center gap-2 font-semibold text-[var(--site-ink)]">
          <LogoMark className="h-6 w-6" />
          <span>GamePanel</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Link href={SITE_LINKS.docs} className="transition-colors hover:text-[var(--site-ink)]">
            使用文档
          </Link>
          <Link
            href={SITE_LINKS.changelog}
            className="transition-colors hover:text-[var(--site-ink)]"
          >
            更新日志
          </Link>
          <Link href="/events" className="transition-colors hover:text-[var(--site-ink)]">
            玩家活动
          </Link>
          <FeedbackButton label="反馈与纠错" defaultCategory="feature" />
          <CommunityButton label="交流群" />
          <a
            href={SITE_LINKS.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--site-ink)]"
          >
            在线演示
          </a>
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--site-ink)]"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
