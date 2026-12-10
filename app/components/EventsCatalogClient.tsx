"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  FeastHeroPosterCard,
  HoloCardsPosterCard,
  OrigamiTheaterPosterCard,
  RadarScriptPosterCard,
} from "./EventShowcaseCards";
import { getGameFilters } from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export default function EventsCatalogClient() {
  const gameFilters = getGameFilters();
  const [selectedGame, setSelectedGame] = useState<string>("all");

  const showDst = selectedGame === "all" || selectedGame === "dst";

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-28">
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

      {/* Full-bleed editorial poster gallery (zero plain white SaaS boxes) */}
      {showDst && (
        <div className="mt-8 space-y-5">
          <FeastHeroPosterCard />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <HoloCardsPosterCard />
            <OrigamiTheaterPosterCard />
            <RadarScriptPosterCard />
          </div>
        </div>
      )}
    </div>
  );
}
