"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import DstWinterDiorama from "./DstWinterDiorama";
import {
  EVENT_CATALOG,
  getGameFilters,
  getLiveEvents,
  type CatalogEntry,
} from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function EntryLink({
  item,
  primary = false,
}: {
  item: CatalogEntry;
  primary?: boolean;
}) {
  const cls = primary
    ? `inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#2B3AE8] px-7 py-3.5 text-sm font-semibold text-white transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#2230D0] active:scale-[0.98] ${focusRing}`
    : `inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#2B3AE8] transition-colors hover:text-[#1D2AC2] ${focusRing}`;

  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>
        <span>{item.actionLabel}</span>
        <ArrowUpRight className="h-4 w-4" />
      </a>
    );
  }
  return (
    <Link href={item.href} className={cls}>
      <span>{item.actionLabel}</span>
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export default function EventsCatalogClient() {
  const liveEvents = getLiveEvents();
  const gameFilters = getGameFilters();
  const [selectedGame, setSelectedGame] = useState<string>("all");

  const visibleLive =
    selectedGame === "all"
      ? liveEvents
      : liveEvents.filter((item) => item.gameId === selectedGame);

  const spotlightIds = new Set(visibleLive.map((item) => item.id));
  const otherTools = EVENT_CATALOG.filter(
    (item) =>
      !spotlightIds.has(item.id) &&
      (selectedGame === "all" || item.gameId === selectedGame),
  );

  return (
    <div className="mx-auto max-w-[1160px] px-6 pb-24 pt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href="/"
            className={`mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#5B6075] transition-colors hover:text-[#14161F] ${focusRing}`}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>返回首页</span>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-[#14161F] sm:text-4xl">
            玩家活动与工具
          </h1>
        </div>

        {gameFilters.length > 0 && (
          <div
            role="tablist"
            aria-label="按游戏筛选"
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#E8EEFF] p-1"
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
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${focusRing} ${
                    active ? "bg-white text-[#2B3AE8]" : "text-[#49506A] hover:text-[#14161F]"
                  }`}
                >
                  {gf.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Active Event Spotlight (1 -> full hero row; 2+ -> 2-column grid) */}
      {visibleLive.length === 1 && (
        <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-[24px] border border-[#DCE3FB] bg-white p-6 sm:p-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
          <div>
            <p className="text-sm font-semibold text-[#2B3AE8]">{visibleLive[0].gameName}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14161F] sm:text-3xl">
              {visibleLive[0].title}
            </h2>
            <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-[#5B6075]">
              {visibleLive[0].summary}
            </p>
            <div className="mt-7">
              <EntryLink item={visibleLive[0]} primary />
            </div>
          </div>
          <DstWinterDiorama />
        </div>
      )}

      {visibleLive.length > 1 && (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleLive.map((ev) => (
            <article
              key={ev.id}
              className="flex flex-col justify-between rounded-[24px] border border-[#DCE3FB] bg-white p-7"
            >
              <div>
                <p className="text-sm font-semibold text-[#2B3AE8]">{ev.gameName}</p>
                <h2 className="mt-2 text-xl font-bold text-[#14161F]">{ev.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5B6075]">{ev.summary}</p>
              </div>
              <div className="mt-6">
                <EntryLink item={ev} primary />
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Companion Evergreen Tools & Scripts (zero duplication, zero fake vaporware) */}
      {otherTools.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {otherTools.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[20px] border border-[#E3E6F2] bg-white p-6 transition-colors hover:border-[#C5D0F8]"
            >
              <div>
                <p className="text-xs font-semibold text-[#5B6075]">{item.gameName}</p>
                <h2 className="mt-1.5 text-lg font-bold text-[#14161F]">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5B6075]">{item.summary}</p>
              </div>
              <div className="mt-5">
                <EntryLink item={item} />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
