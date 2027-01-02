"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, SlidersHorizontal } from "lucide-react";
import {
  WinterEventPosters,
  HoloCardsPosterCard,
  OrigamiTheaterPosterCard,
  RadarScriptPosterCard,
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

      {/* Utility strip: Server Config & Hardware Estimator */}
      <Link
        href="/tools/server-config"
        data-umami-event="events-to-server-config"
        className={`mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] px-6 py-5 transition-colors hover:border-[var(--site-accent)]/45 ${focusRing}`}
      >
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--site-accent-soft)] text-[var(--site-accent)]">
            <SlidersHorizontal className="h-4.5 w-4.5" aria-hidden />
          </span>
          <div>
            <div className="text-[15px] font-semibold text-[var(--site-ink)]">
              热门游戏开服配置生成器 & 内存硬件评估
            </div>
            <p className="mt-1 text-[13px] text-[var(--site-ink-muted)]">
              在线生成幻兽帕鲁 PalWorldSettings.ini、七日杀 serverconfig.xml、灵魂面甲启动参数与 Minecraft server.properties，并一键估算开服内存与上行带宽。
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[var(--site-accent)]">
          <span>立即使用</span>
          <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </Link>

      {/* Full-bleed cinema stage + 3 poster cards */}
      {showDst && (
        <div className="mt-8 space-y-6">
          <WinterEventPosters />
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
