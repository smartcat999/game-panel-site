import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { LATEST_FINDERS_FEAST_HREF, WINTERS_FEAST_HREF } from "../_lib/events";

const events = [
  { id: "finders", href: LATEST_FINDERS_FEAST_HREF, title: "冬日寻宝盛宴", short: "寻宝地图", active: "border-[#f7cb75] text-[#f7cb75]" },
  { id: "winters", href: WINTERS_FEAST_HREF, title: "2026 冬季盛宴", short: "冬季盛宴", active: "border-[#9cd9ef] text-[#9cd9ef]" },
] as const;

export function WinterEventHeader({ current, children, onInvite }: {
  current: (typeof events)[number]["id"];
  children: ReactNode;
  onInvite?: () => void;
}) {
  return (
    <header className="relative z-20 mx-auto flex min-h-16 w-full max-w-[1360px] items-center justify-between gap-1 px-2 py-2 min-[360px]:px-3 sm:px-5 lg:px-8">
      <nav aria-label="冬季活动" className="flex shrink-0 items-center gap-2 min-[360px]:gap-3 sm:gap-5">
        <Link
          href="/tools/dst"
          aria-label="返回活动时间线"
          className="flex size-8 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#0e1420]/75 text-xs font-semibold text-[#dce4f0] hover:border-white/40 sm:w-auto sm:px-3"
        >
          <ArrowLeft className="size-4" />
          <span className="hidden sm:inline">活动时间线</span>
        </Link>
        {events.map(({ id, href, title, short, active }) => id === "winters" && onInvite ? (
          <button type="button" key={id} onClick={onInvite} aria-haspopup="dialog"
            className="flex h-10 cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-bold text-[#dde5ef] hover:text-[#9cd9ef] min-[360px]:text-sm sm:font-serif lg:text-base">
            <Mail size={16} className="hidden sm:block" />
            <span className="sm:hidden">冬季请柬</span>
            <span className="hidden sm:inline">冬季盛宴请柬</span>
          </button>
        ) : (
          <Link
            key={id}
            href={href}
            aria-current={current === id ? "page" : undefined}
            className={`flex h-10 items-center border-b-2 text-xs font-bold whitespace-nowrap drop-shadow-md min-[360px]:text-sm sm:font-serif lg:text-base ${
              current === id ? active : "border-transparent text-[#dde5ef] hover:border-white/40 hover:text-white"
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
