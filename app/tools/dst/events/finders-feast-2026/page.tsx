"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  ExternalLink,
  Gift,
  Lock,
  Radar,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { RewardCalendar } from "../../_components/EventPaper";
import { WinterEventHeader } from "../../_components/WinterEventHeader";
import { DAY_QUESTS, EVENT_CONFIG, KLEI_LINKS } from "./data";
import { FindersFeast3D } from "./FindersFeast3D";
import { InteractivePinMapModal } from "./InteractivePinMapModal";
import styles from "./rewards.module.css";

type ModalKind = null | "annotated" | "calendar" | "vault" | "radar";

function parseFeastUrl(search: string): { day: number; modal: ModalKind } {
  const params = new URLSearchParams(search);
  const rawDay = Number.parseInt(params.get("day") ?? "", 10);
  const day =
    Number.isFinite(rawDay) && rawDay >= 1 && rawDay <= EVENT_CONFIG.unlockedDays
      ? rawDay
      : EVENT_CONFIG.latestDay;

  const view = params.get("view")?.toLowerCase();
  const panel = params.get("panel")?.toLowerCase();
  let modal: ModalKind = null;
  if (view === "map" || panel === "map") modal = "annotated";
  else if (panel === "calendar" || panel === "vault" || panel === "radar") modal = panel;

  return { day, modal };
}

function buildFeastUrl(pathname: string, day: number, modal: ModalKind): string {
  const params = new URLSearchParams();
  if (modal === "annotated") {
    params.set("day", String(day));
    params.set("view", "map");
  } else if (modal !== null) {
    if (day !== EVENT_CONFIG.latestDay) params.set("day", String(day));
    params.set("panel", modal);
  } else if (day !== EVENT_CONFIG.latestDay) {
    params.set("day", String(day));
  }
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

export default function FindersFeastSubPage() {
  const [selectedDay, setSelectedDay] = useState<number>(EVENT_CONFIG.latestDay);
  const [modal, setModal] = useState<ModalKind>(null);
  const [bgmMuted, setBgmMuted] = useState<boolean>(false);
  const [bgmPlaying, setBgmPlaying] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mutedRef = useRef<boolean>(false);
  const dockTrackRef = useRef<HTMLDivElement | null>(null);
  const dayRef = useRef<number>(EVENT_CONFIG.latestDay);
  const modalRef = useRef<ModalKind>(null);

  // Sync URL query params (?day=26, ?view=map, ?panel=radar|vault|calendar) on mount & browser back/forward
  useEffect(() => {
    const applyFromLocation = () => {
      const parsed = parseFeastUrl(window.location.search);
      dayRef.current = parsed.day;
      modalRef.current = parsed.modal;
      setSelectedDay(parsed.day);
      setModal(parsed.modal);
    };
    applyFromLocation();
    window.addEventListener("popstate", applyFromLocation);
    return () => window.removeEventListener("popstate", applyFromLocation);
  }, []);

  const selectDay = useCallback((next: number | ((prev: number) => number)) => {
    const resolved = typeof next === "function" ? next(dayRef.current) : next;
    const clamped = Math.max(1, Math.min(EVENT_CONFIG.unlockedDays, resolved));
    dayRef.current = clamped;
    setSelectedDay(clamped);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", buildFeastUrl(window.location.pathname, clamped, modalRef.current));
    }
  }, []);

  const openModal = useCallback((nextModal: Exclude<ModalKind, null>) => {
    modalRef.current = nextModal;
    setModal(nextModal);
    if (typeof window !== "undefined") {
      window.history.pushState(
        { modal: nextModal },
        "",
        buildFeastUrl(window.location.pathname, dayRef.current, nextModal)
      );
    }
  }, []);

  const closeModal = useCallback(() => {
    modalRef.current = null;
    setModal(null);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", buildFeastUrl(window.location.pathname, dayRef.current, null));
    }
  }, []);

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const el = new Audio(EVENT_CONFIG.bgmUrl);
      el.loop = true;
      el.volume = 0.52;
      el.preload = "auto";
      audioRef.current = el;
    }
    return audioRef.current;
  }, []);

  const unlockBgm = useCallback(() => {
    if (mutedRef.current) return;
    const el = ensureAudio();
    if (!el.paused) return;
    void el
      .play()
      .then(() => setBgmPlaying(true))
      .catch(() => {});
  }, [ensureAudio]);

  const toggleBgm = useCallback(() => {
    const el = ensureAudio();
    if (!mutedRef.current && !el.paused) {
      mutedRef.current = true;
      setBgmMuted(true);
      setBgmPlaying(false);
      el.pause();
    } else {
      mutedRef.current = false;
      setBgmMuted(false);
      void el
        .play()
        .then(() => setBgmPlaying(true))
        .catch(() => {});
    }
  }, [ensureAudio]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  const currentQuest = useMemo(
    () => DAY_QUESTS[selectedDay - 1] ?? DAY_QUESTS[EVENT_CONFIG.latestDay - 1],
    [selectedDay]
  );

  const unlockedDays = useMemo(() => DAY_QUESTS.slice(0, EVENT_CONFIG.unlockedDays), []);

  useEffect(() => {
    const track = dockTrackRef.current;
    const activeBtn = track?.querySelector<HTMLElement>(`[data-dock-day="${selectedDay}"]`);
    if (!track || !activeBtn) return;
    track.scrollTo({
      left: activeBtn.offsetLeft + (activeBtn.offsetWidth - track.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [selectedDay]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modal !== null) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft") {
        selectDay((d) => Math.max(1, d - 1));
      } else if (e.key === "ArrowRight") {
        selectDay((d) => Math.min(EVENT_CONFIG.unlockedDays, d + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modal, selectDay]);

  return (
    <div
      onPointerDown={unlockBgm}
      className={`${styles.page} relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip bg-[#0b1019] text-[#f3f0e8]`}
    >
      {/* Standalone 3D Official Klei Winter Diorama (Zero placeholder geometry!) */}
      <FindersFeast3D activeDay={selectedDay} onSelectDay={selectDay} />

      {/* Soft readability edge scrim */}
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,16,25,0.68) 0%, transparent 22%, transparent 66%, rgba(11,16,25,0.88) 100%)",
        }}
      />

      <WinterEventHeader current="finders">
        <div className="flex shrink-0 items-center gap-1 text-xs min-[360px]:gap-1.5 sm:gap-2">
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={toggleBgm}
            aria-label={bgmMuted ? "开启活动原声 BGM" : bgmPlaying ? "静音活动 BGM" : "播放活动原声 BGM"}
            title={bgmMuted ? "开启活动原声 BGM" : bgmPlaying ? "静音活动 BGM" : "播放活动原声 BGM"}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition ${
              bgmMuted
                ? "border-white/15 bg-[#0e1420]/60 text-[#7d8da6] hover:text-white"
                : bgmPlaying
                  ? "border-[#f0ad42]/65 bg-[#2a1f12]/85 text-[#f7cb75] shadow-[0_0_12px_rgba(240,173,66,0.28)] hover:bg-[#f0ad42] hover:text-[#100d09]"
                  : "border-white/15 bg-[#0e1420]/75 text-[#dce4f0] hover:border-[#f0ad42] hover:text-[#f7cb75]"
            }`}
          >
            {bgmMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => openModal("vault")}
            className="hidden h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#0e1420]/75 px-3.5 font-semibold whitespace-nowrap text-[#dce4f0] backdrop-blur-md transition hover:border-white/40 sm:inline-flex"
          >
            <Gift className="h-3.5 w-3.5 shrink-0 text-[#f0ad42]" />
            <span className="md:hidden">福利</span>
            <span className="hidden md:inline">额外福利</span>
          </button>
          <button
            type="button"
            onClick={() => openModal("radar")}
            data-umami-event="open-feast-radar"
            className="hidden h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#0e1420]/75 px-3.5 font-semibold whitespace-nowrap text-[#dce4f0] backdrop-blur-md transition hover:border-white/40 sm:inline-flex"
          >
            <Radar className="h-3.5 w-3.5 shrink-0 text-[#7cc6f7]" />
            <span className="hidden md:inline">雷达脚本</span>
            <span className="md:hidden">雷达</span>
          </button>
          <button
            type="button"
            popoverTarget="feast-more"
            aria-label="更多入口"
            className="grid size-8 place-items-center rounded-full border border-white/15 bg-[#0e1420]/75 text-[#dce4f0] backdrop-blur-md transition hover:border-white/40 hover:text-white sm:size-9 lg:hidden"
          >
            <Ellipsis className="size-4 sm:size-5" />
          </button>
          <div id="feast-more" popover="auto" className="fixed inset-auto top-14 right-3 m-0 w-48 rounded-2xl border border-white/15 bg-[#101724]/95 p-2 text-white shadow-2xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => {
                (document.getElementById("feast-more") as HTMLElement & { hidePopover?: () => void })?.hidePopover?.();
                openModal("vault");
              }}
              className="flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3 text-left text-xs font-semibold text-[#eef3fb] transition hover:bg-white/8 sm:hidden"
            >
              <Gift className="size-4 shrink-0 text-[#f0ad42]" />
              <span>额外福利点数</span>
            </button>
            <button
              type="button"
              onClick={() => {
                (document.getElementById("feast-more") as HTMLElement & { hidePopover?: () => void })?.hidePopover?.();
                openModal("radar");
              }}
              className="flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3 text-left text-xs font-semibold text-[#eef3fb] transition hover:bg-white/8 sm:hidden"
            >
              <Radar className="size-4 shrink-0 text-[#7cc6f7]" />
              <span>电脑雷达脚本</span>
            </button>
            <Link href="/tools/live2d" className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-xs font-semibold text-[#eef3fb] transition hover:bg-white/8">
              <Sparkles className="size-4 shrink-0 text-[#c084fc]" />
              <span>角色镭射卡</span>
            </Link>
            <Link href="/" className="mt-1 flex min-h-10 items-center gap-2.5 border-t border-white/10 px-3 pt-1 text-xs font-semibold text-[#cbd5e1] transition hover:text-white">
              <span>返回 GamePanel 首页</span>
            </Link>
          </div>
          <Link
            href="/tools/live2d"
            data-umami-event="open-holo-cards-from-feast"
            title="全 18 位饥荒角色立体镭射典藏卡"
            className="hidden shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#0e1420]/75 px-3.5 py-1.5 font-semibold whitespace-nowrap text-[#dce4f0] backdrop-blur-md transition hover:border-[#f0ad42]/70 hover:text-white lg:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c084fc]" />
            <span>镭射卡</span>
          </Link>
        </div>
      </WinterEventHeader>

      {/* 2. FOCUSED FLOATING QUEST CARD (Real Klei Sprite + Real Annotated Map + Single Official CTA, Zero Claim State!) */}
      <main className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1360px] flex-1 items-end justify-center px-3 pb-2.5 md:items-center md:justify-end md:px-10 md:pb-0">
        <div className="pointer-events-auto w-full max-w-[412px] rounded-2xl border border-white/15 bg-[#0c111b]/88 p-3.5 shadow-2xl backdrop-blur-xl sm:rounded-3xl md:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-[#f0ad42]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#f7cb75] md:px-3 md:py-1 md:text-xs">
                {currentQuest.dateLabel} · 第 {currentQuest.day} 日
              </span>
              <h1 className="mt-1 text-balance font-serif text-xl font-black text-[#faf5ea] sm:text-2xl md:mt-1.5 md:text-3xl">
                {currentQuest.reward}
              </h1>
            </div>

            {currentQuest.rewardImage && (
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-[#f0ad42]/35 bg-gradient-to-b from-[#201912] to-[#111520] p-1.5 shadow-[0_8px_24px_rgba(240,173,66,0.18)] sm:size-16 md:size-20 md:p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentQuest.rewardImage}
                  alt={currentQuest.reward}
                  className="size-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
                />
              </div>
            )}
          </div>

          <p className="mt-1.5 line-clamp-2 text-pretty text-xs leading-5 font-medium text-[#dce5f2] sm:text-sm md:mt-2 md:line-clamp-none md:min-h-10 md:font-semibold">
            {currentQuest.target}
          </p>

          {/* Clickable Live 1:1 Pin-Overlaid Island Mini-Map Preview */}
          {currentQuest.status === "unlocked" && (
            <button
              type="button"
              onClick={() => openModal("annotated")}
              data-umami-event="open-feast-pinmap"
              className="group mt-2.5 flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-2 text-left transition hover:border-[#f0ad42]/45 sm:mt-3 sm:gap-4 sm:border-0 sm:bg-transparent sm:p-0"
            >
              <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-black sm:w-[40%] sm:max-w-36 sm:rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={EVENT_CONFIG.fullMapImage}
                  alt={`第 ${currentQuest.day} 日全图点位预览`}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                {currentQuest.targets.map((t, idx) => (
                  <span
                    key={idx}
                    style={{ left: `${t.x}%`, top: `${t.y}%` }}
                    className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/80 shadow ${
                      t.kind === "tool"
                        ? "h-2.5 w-2.5 bg-[#ef4444] ring-2 ring-[#fef08a]/80"
                        : "h-2 w-2 bg-[#f59e0b]"
                    }`}
                  />
                ))}
              </div>

              <div className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-[#faf5ea]">4K 全岛点位图</span>
                <span className="mt-0.5 block text-xs text-[#b5c3d8]">已标出 {currentQuest.targets.length} 处点位 · 支持双指缩放</span>
                <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#f7cb75] group-hover:underline sm:mt-3 sm:text-sm">
                  点击展开全图 <ChevronRight className="size-4" />
                </span>
              </div>
            </button>
          )}

          {/* Official Event CTA + Direct Klei Transactions Verification */}
          <div className="mt-3 flex items-center gap-2">
            {currentQuest.status === "unlocked" ? (
              <>
                <a
                  href={EVENT_CONFIG.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="click-klei-official"
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#c93b2b] px-4 text-xs font-bold whitespace-nowrap text-white shadow-[0_8px_22px_rgba(201,59,43,0.4)] transition hover:brightness-110"
                >
                  <span>前往官方页</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={EVENT_CONFIG.transactionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="打开科雷官方领奖记录核对皮肤"
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 text-xs font-semibold whitespace-nowrap text-[#e2e8f0] transition hover:border-[#f0ad42] hover:text-white"
                >
                  <span>领奖记录</span>
                  <ExternalLink className="h-3 w-3 opacity-75" />
                </a>
              </>
            ) : (
              <span className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 text-xs text-[#8f9db3]">
                <Lock className="h-3.5 w-3.5" />
                待科雷官方解锁
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11.5px] text-[#9fb0c7]">
            <span>和朋友联机开饥荒专服？</span>
            <div className="flex items-center gap-2.5 font-medium">
              <Link
                href="/docs/games/dst"
                data-umami-event="feast-to-dst-guide"
                className="text-[#f7cb75] transition hover:underline"
              >
                3 分钟开服教程
              </Link>
              <span aria-hidden className="text-white/25">·</span>
              <Link
                href="/"
                data-umami-event="feast-to-home"
                className="text-[#e2e8f0] transition hover:text-white hover:underline"
              >
                下载免费面板
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* 3. SINGLE-LINE FLOATING DAY DOCK (Scales cleanly to 31 days without wrapping) */}
      <footer className="relative z-20 mx-auto flex w-full max-w-[1360px] justify-center px-3 pb-4 sm:px-5 md:px-10 lg:pb-8">
        <div
          role="navigation"
          aria-label="每日活动切换"
          className="inline-flex h-[54px] max-w-full items-center gap-1 rounded-2xl border border-white/12 bg-[#0c111b]/80 px-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.48)] backdrop-blur-xl sm:gap-1.5 sm:px-2.5"
        >
          <button
            type="button"
            aria-label="上一天"
            title="上一天 (←)"
            disabled={selectedDay <= 1}
            onClick={() => selectDay((d) => Math.max(1, d - 1))}
            className="hidden h-9 w-8 shrink-0 items-center justify-center rounded-xl text-[#cbd5e1] transition-[background-color,color,opacity] duration-150 hover:bg-white/8 hover:text-white disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={dockTrackRef}
            className="relative flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {unlockedDays.map((q) => {
              const active = q.day === selectedDay;
              return (
                <button
                  key={q.day}
                  type="button"
                  data-dock-day={q.day}
                  aria-current={active ? "page" : undefined}
                  title={`第 ${q.day} 日 · ${q.reward}`}
                  onClick={() => selectDay(q.day)}
                  className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 ${
                    active
                      ? "bg-[#f0ad42] px-3 text-[#161006] shadow-[0_4px_16px_rgba(240,173,66,0.32)]"
                      : "px-2.5 text-[#9fb0c7] hover:bg-white/8 hover:text-white"
                  }`}
                >
                  {q.rewardImage && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={q.rewardImage}
                      alt={q.reward}
                      className={`h-5 w-5 shrink-0 object-contain transition-opacity duration-150 ${
                        active ? "opacity-100" : "opacity-85"
                      }`}
                    />
                  )}
                  <span className="tabular-nums">D{q.day}</span>
                  {active && <span className="hidden font-extrabold sm:inline">{q.reward}</span>}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="下一天"
            title="下一天 (→)"
            disabled={selectedDay >= EVENT_CONFIG.unlockedDays}
            onClick={() => selectDay((d) => Math.min(EVENT_CONFIG.unlockedDays, d + 1))}
            className="hidden h-9 w-8 shrink-0 items-center justify-center rounded-xl text-[#cbd5e1] transition-[background-color,color,opacity] duration-150 hover:bg-white/8 hover:text-white disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <span aria-hidden className="mx-0.5 h-5 w-px shrink-0 bg-white/12 sm:mx-1" />

          <button
            type="button"
            onClick={() => openModal("calendar")}
            aria-haspopup="dialog"
            aria-label="打开奖励日历"
            title="打开奖励日历"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.06] px-2.5 text-xs font-bold tabular-nums whitespace-nowrap text-[#e2e8f2] transition-[border-color,background-color,color] duration-150 hover:border-[#f0ad42]/70 hover:bg-white/10 hover:text-white sm:px-3"
          >
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#f0ad42]" />
            <span>
              {EVENT_CONFIG.unlockedDays}/{EVENT_CONFIG.totalDays}
            </span>
          </button>
        </div>
      </footer>

      {modal === "calendar" && (
        <RewardCalendar year={2026} month={12} days={DAY_QUESTS} selectedDay={selectedDay}
          onSelect={selectDay} onClose={closeModal} />
      )}

      <AnimatePresence>
        {modal === "annotated" && (
          <InteractivePinMapModal
            unlockedDays={unlockedDays}
            selectedDay={selectedDay}
            onSelectDay={selectDay}
            onClose={closeModal}
          />
        )}

        {(modal === "vault" || modal === "radar") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0e1420] p-6 text-[#f3f0e8] shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <h2 className="text-lg font-bold text-[#fff3d6]">
                  {modal === "vault" && "免费点数与福利"}
                  {modal === "radar" && `PC 端自动同步高亮脚本 v${EVENT_CONFIG.radarVersion}`}
                </h2>
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-full p-1.5 text-[#9aa8be] transition hover:bg-white/8 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {modal === "vault" && (
                <div className="divide-y divide-white/8">
                  {KLEI_LINKS.filter((l) => l.id !== "feast").map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3.5 text-sm text-[#e4ebf5] transition hover:text-[#ffd98f]"
                    >
                      <span>{item.title}</span>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold tabular-nums text-[#f5c469]">
                        <span>{item.tag}</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-70 transition group-hover:opacity-100" />
                      </span>
                    </a>
                  ))}
                </div>
              )}

              {modal === "radar" && (
                <div className="space-y-4">
                  <p className="text-xs leading-6 text-[#b3c0d4]">
                    v{EVENT_CONFIG.radarVersion} 零权限自动同步版（<code className="rounded bg-black/50 px-1.5 py-0.5">@grant none</code>）：
                    内置 <strong className="text-[#f7cb75]">D1 – D{EVENT_CONFIG.latestDay}</strong> 坐标并在后台只读热拉每日最新规则 JSON，
                    <strong className="text-[#f7cb75]">安装一次自动同步至第 31 天</strong>，后续无需每天重装脚本；点击地图元素后高亮不消失，不读取科雷账号信息。
                  </p>
                  <ol className="space-y-1.5 text-xs text-[#98a6bc]">
                    <li>1. 安装 Tampermonkey 或 Violentmonkey 浏览器扩展</li>
                    <li>2. 点击下方按钮安装或覆盖升级至 v{EVENT_CONFIG.radarVersion}（后续新天数自动热更新）</li>
                    <li>3. 刷新 findersfeast.klei.com，自动亮起当日目标并支持「定位」逐个直达，点「↻」可手动拉取最新规则</li>
                  </ol>
                  <a
                    href={EVENT_CONFIG.radarScriptUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-full bg-[#f0ad42] px-5 text-xs font-bold text-[#100d09] hover:brightness-110"
                  >
                    安装 / 升级至 v{EVENT_CONFIG.radarVersion}
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiet non-official Klei fan-creation attribution */}
      <div className="pointer-events-none fixed right-3 bottom-2 z-20 hidden text-[10px] tracking-wide text-[#94a3b8]/55 lg:block">
        非官方玩家攻略页 · 活动素材版权归 Klei Entertainment 所有
      </div>
    </div>
  );
}
