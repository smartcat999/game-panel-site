"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  WinterEventPosters,
  HoloCardsPosterCard,
  OrigamiTheaterPosterCard,
  RadarScriptPosterCard,
  SecretPuzzlesPosterCard,
} from "./EventShowcaseCards";
import { FeedbackButton } from "./FeedbackModal";
import { getGameFilters } from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

export default function EventsCatalogClient() {
  const gameFilters = getGameFilters();
  const [selectedGame, setSelectedGame] = useState<string>("all");

  const showDst = selectedGame === "all" || selectedGame === "dst";

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-28 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href="/"
            className={`mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--site-ink-muted)] transition-colors hover:text-[var(--site-ink)] ${focusRing}`}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>返回首页</span>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--site-ink)] sm:text-4xl">
            玩家活动与工具
          </h1>
          <p className="mt-2 text-[14px] text-[var(--site-ink-muted)]">
            限时活动专题、全岛交互地图与免费玩家工具，发现信息变动可随时一键纠错。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {gameFilters.length > 0 && (
            <div
              role="tablist"
              aria-label="按游戏筛选"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface-subtle)] p-1"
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
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${focusRing} ${
                      active
                        ? "bg-[var(--site-surface)] text-[var(--site-accent)] shadow-xs ring-1 ring-[var(--site-border)]"
                        : "text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
                    }`}
                  >
                    {gf.name}
                  </button>
                );
              })}
            </div>
          )}

          <FeedbackButton
            label="活动纠错 / 反馈"
            defaultCategory="event"
            defaultPageLabel="玩家活动与工具"
            variant="outline"
          />
        </div>
      </div>

      {/* Full-bleed cinema stage + 3 poster cards */}
      {showDst && (
        <div className="mt-8 space-y-6">
          <WinterEventPosters />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <SecretPuzzlesPosterCard />
            <HoloCardsPosterCard />
            <OrigamiTheaterPosterCard />
            <RadarScriptPosterCard />
          </div>
        </div>
      )}
    </div>
  );
}
