import type { ReactNode } from "react";
import Link from "next/link";
import LogoMark from "@/app/components/LogoMark";
import { DST_PUZZLES_HREF, LATEST_FINDERS_FEAST_HREF, WINTERS_FEAST_HREF } from "../_lib/events";

const events = [
  { id: "finders", href: LATEST_FINDERS_FEAST_HREF, title: "冬日寻宝", short: "寻宝" },
  { id: "winters", href: WINTERS_FEAST_HREF, title: "冬季盛宴", short: "盛宴" },
  { id: "puzzles", href: DST_PUZZLES_HREF, title: "隐藏解密", short: "解密" },
  { id: "theater", href: "/tools/dst", title: "3D 剧场", short: "剧场" },
] as const;

export function WinterEventHeader({
  current,
  children,
  passthrough = false,
}: {
  current: (typeof events)[number]["id"];
  children?: ReactNode;
  passthrough?: boolean;
}) {
  return (
    <header
      className={`${passthrough ? "pointer-events-none" : ""} relative z-20 mx-auto flex min-h-16 w-full max-w-[1360px] items-center justify-between gap-2 px-2.5 py-2 min-[360px]:px-3 sm:px-5 lg:px-8`}
    >
      <nav
        aria-label="饥荒联机版活动导航"
        className="pointer-events-auto flex shrink-0 items-center gap-2.5 min-[360px]:gap-3.5 sm:gap-5"
      >
        <Link
          href="/"
          aria-label="返回 GamePanel 首页"
          title="GamePanel 开源游戏面板 · 返回首页"
          className="flex h-9 shrink-0 items-center gap-1.5 text-sm font-semibold tracking-tight whitespace-nowrap text-[#f5efe4] drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)] transition hover:text-[#ffe094]"
        >
          <LogoMark className="h-[18px] w-[18px] shrink-0" />
          <span className="hidden min-[440px]:inline">GamePanel</span>
        </Link>
        <span aria-hidden className="h-4 w-px shrink-0 bg-white/18" />
        {events.map(({ id, href, title, short }) => (
          <Link
            key={id}
            href={href}
            aria-current={current === id ? "page" : undefined}
            className={`flex h-10 items-center border-b-2 text-xs font-bold whitespace-nowrap drop-shadow-md transition min-[360px]:text-sm sm:font-serif lg:text-[15px] ${
              current === id
                ? "border-[#f7cb75] text-[#f7cb75]"
                : "border-transparent text-[#dde5ef]/90 hover:border-white/40 hover:text-white"
            }`}
          >
            <span className="sm:hidden">{short}</span>
            <span className="hidden sm:inline">{title}</span>
          </Link>
        ))}
      </nav>
      {children}
    </header>
  );
}
