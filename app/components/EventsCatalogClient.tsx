"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import DstWinterDiorama from "./DstWinterDiorama";
import {
  EVENT_CATALOG,
  getGameFilters,
  getLiveEvents,
  SITE_LINKS,
  type CatalogEntry,
} from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function statusMeta(status: CatalogEntry["status"]) {
  switch (status) {
    case "live":
      return { label: "进行中", cls: "bg-[#E8EEFF] text-[#2B3AE8]" };
    case "evergreen":
      return { label: "常驻开源", cls: "bg-[#EEF6F0] text-[#1D6F42]" };
    case "upcoming":
      return { label: "规划中 · 欢迎 PR", cls: "bg-[#F1F3F9] text-[#5B6075]" };
    case "archived":
      return { label: "往期归档", cls: "bg-[#F1F3F9] text-[#5B6075]" };
  }
}

function EntryAction({
  href,
  external,
  label,
  primary = false,
}: {
  href: string;
  external?: boolean;
  label: string;
  primary?: boolean;
}) {
  const cls = primary
    ? `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2B3AE8] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(43,58,232,0.85)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#2230D0] ${focusRing}`
    : `inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#2B3AE8] transition-colors hover:text-[#1D2AC2] ${focusRing}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4" />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export default function EventsCatalogClient() {
  const liveEvents = getLiveEvents();
  const gameFilters = getGameFilters();
  const [selectedGame, setSelectedGame] = useState<string>("all");

  const filteredItems =
    selectedGame === "all"
      ? EVENT_CATALOG
      : EVENT_CATALOG.filter((item) => item.gameId === selectedGame);

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-28 sm:pt-32">
      {/* Page Title */}
      <div className="max-w-2xl">
        <p className="text-xs font-bold tracking-[0.1em] text-[#2B3AE8]">
          OPEN-SOURCE COMMUNITY EVENTS & TOOLS
        </p>
        <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#14161F] sm:text-5xl">
          开源玩家活动与社区工具
        </h1>
        <p className="mt-3.5 text-base leading-relaxed text-[#5B6075]">
          由 GamePanel 开源社区持续维护的多游戏活动专题、交互地图与辅助脚本。全部免费开源、免登录即用，并支持持续扩展更多游戏。
        </p>
      </div>

      {/* Live Events Spotlight: 1 event -> full editorial card; 2+ events -> balanced multi-column grid */}
      {liveEvents.length > 0 && (
        <section aria-label="正在进行的活动" className="mt-10">
          <div className="mb-4 flex items-center gap-2 text-xs font-bold tracking-wide text-[#5B6075]">
            <span className="h-2 w-2 rounded-full bg-[#2B3AE8]" />
            <span>当季进行中（{liveEvents.length}）</span>
          </div>

          {liveEvents.length === 1 ? (
            <div className="overflow-hidden rounded-[28px] border border-[#DCE3FB] bg-[linear-gradient(135deg,#FFFFFF_0%,#F3F6FF_100%)] p-6 shadow-[0_24px_60px_-42px_rgba(43,58,232,0.28)] sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#E8EEFF] px-3 py-1 text-xs font-bold text-[#2B3AE8]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {liveEvents[0].gameName} · {liveEvents[0].periodLabel}
                    </span>
                  </span>
                  <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#14161F] sm:text-3xl">
                    {liveEvents[0].title}
                  </h2>
                  <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[#5B6075]">
                    {liveEvents[0].summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {liveEvents[0].highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-[#DCE3FB] bg-white/85 px-3 py-1 text-xs font-medium text-[#49506A]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <EntryAction
                      href={liveEvents[0].href}
                      external={liveEvents[0].external}
                      label="进入活动专题"
                      primary
                    />
                    {liveEvents[0].secondaryHref && liveEvents[0].secondaryLabel && (
                      <EntryAction
                        href={liveEvents[0].secondaryHref}
                        label={liveEvents[0].secondaryLabel}
                      />
                    )}
                  </div>
                </div>
                <div>
                  <DstWinterDiorama />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {liveEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#DCE3FB] bg-[linear-gradient(135deg,#FFFFFF_0%,#F3F6FF_100%)] p-6"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EEFF] px-3 py-1 text-xs font-bold text-[#2B3AE8]">
                      {ev.gameName} · {ev.periodLabel}
                    </span>
                    <h2 className="mt-3.5 text-xl font-bold text-[#14161F]">{ev.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B6075]">{ev.summary}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-4">
                    <EntryAction href={ev.href} external={ev.external} label="进入专题" primary />
                    {ev.secondaryHref && ev.secondaryLabel && (
                      <EntryAction href={ev.secondaryHref} label={ev.secondaryLabel} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Multi-Game Filterable Directory */}
      <section aria-label="全部游戏活动与开源工具" className="mt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="text-xl font-bold tracking-tight text-[#14161F]">按游戏浏览全部专题与工具</h2>
          <div
            role="tablist"
            aria-label="按游戏筛选"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#E8EEFF] p-1 sm:rounded-full"
          >
            {gameFilters.map((gf) => {
              const active = selectedGame === gf.id;
              return (
                <button
                  key={gf.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGame(gf.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${focusRing} ${
                    active
                      ? "bg-white text-[#2B3AE8] shadow-[0_2px_6px_rgba(43,58,232,0.18)]"
                      : "text-[#49506A] hover:text-[#14161F]"
                  }`}
                >
                  <span>{gf.name}</span>
                  <span className="tabular-nums opacity-65">{gf.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const st = statusMeta(item.status);
            const actionLabel =
              item.status === "upcoming"
                ? "在 GitHub 参与共建"
                : item.kind === "script"
                  ? "安装油猴脚本"
                  : "立即打开";

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[22px] border border-[#E3E6F2] bg-white p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#CAD4FA] hover:shadow-[0_14px_32px_-20px_rgba(43,58,232,0.28)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#5B6075]">{item.gameName}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${st.cls}`}>
                      {st.label}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[17px] font-bold leading-snug text-[#14161F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6075]">{item.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-lg bg-[#F5F7FD] px-2.5 py-1 text-[11px] font-medium text-[#5B6075]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#EEF1FA] pt-4">
                  <span className="text-xs text-[#7A8098]">{item.periodLabel}</span>
                  <EntryAction href={item.href} external={item.external} label={actionLabel} />
                </div>
              </article>
            );
          })}
        </div>

        {/* Open-source callout for contributing new game tools */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-[#DCE3FB] bg-white/85 px-7 py-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-bold text-[#14161F]">
              希望支持更多游戏活动或工具？
            </h3>
            <p className="mt-1 text-sm text-[#5B6075]">
              所有专题与面板代码均采用 Apache-2.0 协议开源，欢迎提 Issue 或 PR 一起共建玩家社区。
            </p>
          </div>
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DCE3FB] bg-[#F5F7FD] px-5 py-2.5 text-sm font-semibold text-[#14161F] transition-colors hover:border-[#2B3AE8]/40 hover:bg-white ${focusRing}`}
          >
            <span>前往 GitHub 仓库</span>
            <ArrowUpRight className="h-4 w-4 text-[#2B3AE8]" />
          </a>
        </div>
      </section>
    </div>
  );
}
