"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { DstBrandLinks } from "../dst/_components/DstBrandLinks";
import { CHARACTER_CARDS, HOLO_FINISHES, type HoloFinish } from "./cards";
import { Holo25DCard } from "./Holo25DCard";
import { Moc3CardCanvas } from "./Moc3CardCanvas";

const TOTAL_SLIDES = CHARACTER_CARDS.length + 1; // 18 official DST 2.5D holo cards + 1 .moc3 slot

export default function Live2DGalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [finish, setFinish] = useState<HoloFinish>(CHARACTER_CARDS[0].defaultFinish);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [hideChrome, setHideChrome] = useState<boolean>(false);
  const [binderOpen, setBinderOpen] = useState<boolean>(false);
  const [paused, setPaused] = useState<boolean>(false);
  const [bgmOn, setBgmOn] = useState<boolean>(false);
  const [gyroOn, setGyroOn] = useState<boolean>(false);
  const [quoteIdx, setQuoteIdx] = useState<number>(0);
  const [moc3Source, setMoc3Source] = useState<string | File[] | null>(null);
  const [moc3Name, setMoc3Name] = useState<string>("自定义 Live2D");

  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const dockTrackRef = useRef<HTMLDivElement | null>(null);
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const isMoc3Slot = activeIndex === CHARACTER_CARDS.length;
  const activeCard = isMoc3Slot ? null : CHARACTER_CARDS[activeIndex];
  const activeAccent = activeCard ? activeCard.accent : "#f0ad42";

  const currentQuote = activeCard
    ? activeCard.quotes[quoteIdx % activeCard.quotes.length]
    : moc3Source
      ? "移动光标追踪视线，轻点角色触发动作与表情"
      : "拖入本地模型文件夹或粘贴 .model3.json 即可体验";

  const applySlide = useCallback((nextIdx: number) => {
    setActiveIndex(nextIdx);
    setQuoteIdx(0);
    if (nextIdx < CHARACTER_CARDS.length) {
      setFinish(CHARACTER_CARDS[nextIdx].defaultFinish);
    }
  }, []);

  // Support optional deep-link ?c=wanda or ?c=wendy
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("c")?.toLowerCase();
    if (!slug) return;
    if (slug === "moc3") {
      applySlide(CHARACTER_CARDS.length);
      return;
    }
    const idx = CHARACTER_CARDS.findIndex((c) => c.id === slug);
    if (idx >= 0) applySlide(idx);
  }, [applySlide]);

  // Smoothly auto-center active character pill in bottom dock
  useEffect(() => {
    const activeBtn = dockTrackRef.current?.querySelector<HTMLElement>(`[data-card-idx="${activeIndex}"]`);
    activeBtn?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [activeIndex]);

  const goPrev = useCallback(() => {
    applySlide((activeIndex - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  }, [activeIndex, applySlide]);

  const goNext = useCallback(() => {
    applySlide((activeIndex + 1) % TOTAL_SLIDES);
  }, [activeIndex, applySlide]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "Escape") {
        setBinderOpen(false);
        setHideChrome(false);
        setFullscreen(false);
        return;
      }
      if (binderOpen) return;
      if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [binderOpen, goPrev, goNext]);

  // Pointer tilt feeding Holo25DCard
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      pointerRef.current.active = true;
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Optional Mobile Gyroscope Tilt
  useEffect(() => {
    if (!gyroOn) return;
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
      pointerRef.current.active = true;
    };
    window.addEventListener("deviceorientation", onOrient);
    return () => window.removeEventListener("deviceorientation", onOrient);
  }, [gyroOn]);

  const enableGyro = async () => {
    if (gyroOn) {
      setGyroOn(false);
      pointerRef.current.active = false;
      return;
    }
    try {
      const DOE = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
      if (typeof DOE?.requestPermission === "function") {
        const res = await DOE.requestPermission();
        if (res === "granted") setGyroOn(true);
      } else {
        setGyroOn(true);
      }
    } catch {
      setGyroOn(false);
    }
  };

  // Atmospheric BGM synced to active character
  const toggleBgm = useCallback(() => {
    const src = activeCard?.bgm || "/audio/dst-winter.mp3";
    if (!bgmRef.current) {
      const el = new Audio(src);
      el.loop = true;
      el.volume = 0.4;
      bgmRef.current = el;
    }
    if (bgmOn) {
      bgmRef.current.pause();
      setBgmOn(false);
    } else {
      if (!bgmRef.current.src.endsWith(src)) bgmRef.current.src = src;
      void bgmRef.current
        .play()
        .then(() => setBgmOn(true))
        .catch(() => {});
    }
  }, [activeCard, bgmOn]);

  useEffect(() => {
    if (!bgmOn || !bgmRef.current || !activeCard) return;
    if (!bgmRef.current.src.endsWith(activeCard.bgm)) {
      bgmRef.current.src = activeCard.bgm;
      void bgmRef.current.play().catch(() => {});
    }
  }, [activeCard, bgmOn]);

  useEffect(() => {
    return () => {
      if (bgmRef.current) {
        bgmRef.current.pause();
        bgmRef.current.src = "";
      }
    };
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (fullscreen || binderOpen) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (fullscreen || binderOpen || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 56) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#070a11] text-[#f5f2eb] select-none"
    >
      {/* Dynamic Ambient Halo */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: activeCard
            ? `radial-gradient(circle at 50% 42%, ${activeCard.accentSoft} 0%, rgba(10,14,24,0.92) 55%, #060910 100%)`
            : "radial-gradient(circle at 50% 42%, rgba(240,173,66,0.16) 0%, rgba(10,14,24,0.92) 56%, #060910 100%)",
        }}
      />

      {/* FULLSCREEN DYNAMIC WALLPAPER LAYER */}
      {fullscreen && (
        <div className="fixed inset-0 z-30 bg-[#060910]">
          {activeCard ? (
            <Holo25DCard
              card={activeCard}
              finish={finish}
              paused={paused}
              fullscreen
              quote={currentQuote}
              quoteKey={`${activeCard.id}-${quoteIdx}`}
              pointerRef={pointerRef}
              onTapCard={() => setQuoteIdx((n) => n + 1)}
            />
          ) : (
            <Moc3CardCanvas
              modelSource={moc3Source}
              onSelectFiles={setMoc3Source}
              onSelectUrl={setMoc3Source}
              onModelReady={(info) => setMoc3Name(info.name)}
            />
          )}

          {hideChrome ? (
            <button
              type="button"
              onClick={() => setHideChrome(false)}
              aria-label="显示控制栏"
              className="fixed top-4 right-4 z-40 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 text-[11px] font-semibold text-white/75 backdrop-blur-md hover:bg-black/70 hover:text-white"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>显示界面</span>
            </button>
          ) : (
            <>
              <div className="pointer-events-none fixed top-5 left-5 z-40">
                <span
                  className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold backdrop-blur-md"
                  style={{
                    borderColor: `${activeAccent}66`,
                    backgroundColor: "rgba(8,12,21,0.72)",
                    color: activeAccent,
                  }}
                >
                  {activeCard ? `${activeCard.gameTag} · ${activeCard.rarity}` : "LIVE2D · 自定义模型"}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-black text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)] sm:text-3xl">
                  {activeCard ? `${activeCard.name} · ${activeCard.title}` : moc3Name}
                </h2>
                <p className="mt-1 max-w-[30ch] text-xs text-white/80 drop-shadow">“{currentQuote}”</p>
              </div>

              <div className="fixed right-0 bottom-5 left-0 z-40 flex justify-center px-3">
                <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-[#0a0f1c]/82 p-1.5 shadow-2xl backdrop-blur-xl">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="上一张角色卡"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {activeCard &&
                    HOLO_FINISHES.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFinish(opt.id)}
                        className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-bold transition ${
                          finish === opt.id
                            ? "bg-white/18 text-white ring-1 ring-white/35"
                            : "text-white/70 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: opt.swatch }} />
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="下一张角色卡"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span aria-hidden className="mx-0.5 h-5 w-px bg-white/15" />
                  <button
                    type="button"
                    onClick={() => setHideChrome(true)}
                    className="inline-flex h-9 items-center gap-1 rounded-xl px-2.5 text-xs font-semibold text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">纯净壁纸</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHideChrome(false);
                      setFullscreen(false);
                    }}
                    className="inline-flex h-9 items-center gap-1 rounded-xl bg-white/14 px-3 text-xs font-bold text-white hover:bg-white/22"
                  >
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>返回卡片</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* 1. HEADER */}
      <header className="relative z-20 mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-2 px-3 sm:px-6">
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/events"
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-white/14 bg-[#0d1322]/75 px-2.5 text-xs font-semibold whitespace-nowrap text-[#dce4f0] backdrop-blur-md transition hover:border-white/35 hover:text-white sm:h-9 sm:gap-1.5 sm:px-3"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">活动与工具</span>
            <span className="sm:hidden">返回</span>
          </Link>
          <span className="font-serif text-sm font-black tracking-wide whitespace-nowrap text-[#faf5ea] sm:text-base">
            <span className="sm:hidden">3D 镭射卡</span>
            <span className="hidden sm:inline">饥荒 3D 镭射典藏卡</span>
          </span>
          <span className="hidden rounded-full border border-white/12 bg-white/[0.06] px-2 py-0.5 text-[10.5px] font-bold tabular-nums text-[#cbd5e1] md:inline">
            {isMoc3Slot ? ".MOC3" : `${activeIndex + 1} / ${CHARACTER_CARDS.length}`}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => void enableGyro()}
            title="开启手机陀螺仪体感反光"
            aria-label={gyroOn ? "关闭体感反光" : "开启体感反光"}
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition sm:hidden ${
              gyroOn
                ? "border-[#f0ad42] bg-[#f0ad42]/20 text-[#f7cb75]"
                : "border-white/14 bg-[#0d1322]/75 text-[#dce4f0]"
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "继续动态效果" : "暂停动态效果"}
            title={paused ? "继续动态效果" : "暂停动态效果"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/14 bg-[#0d1322]/75 text-[#dce4f0] backdrop-blur-md transition hover:border-white/40 hover:text-white"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={toggleBgm}
            aria-label={bgmOn ? "关闭背景音乐" : "播放背景音乐"}
            title={bgmOn ? "关闭背景音乐" : "播放背景音乐"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/14 bg-[#0d1322]/75 text-[#dce4f0] backdrop-blur-md transition hover:border-white/40 hover:text-white"
            style={bgmOn ? { borderColor: `${activeAccent}88`, color: activeAccent } : undefined}
          >
            {bgmOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            data-umami-event="live2d-enter-fullscreen"
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-white/14 bg-[#0d1322]/75 px-2.5 text-xs font-semibold whitespace-nowrap text-[#e2e8f0] backdrop-blur-md transition hover:border-white/40 hover:text-white sm:gap-1.5 sm:px-3"
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">全屏</span>
            <span className="hidden sm:inline">全屏壁纸</span>
          </button>
          <div className="hidden md:block">
            <DstBrandLinks />
          </div>
        </div>
      </header>

      {/* 2. CENTER 2.5D POP-OUT HOLOGRAPHIC CARD STAGE */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-1 items-center justify-center px-5 py-3 sm:px-8">
        <button
          type="button"
          onClick={goPrev}
          aria-label="上一张角色卡"
          className="mr-8 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/14 bg-[#0d1322]/70 text-white/80 backdrop-blur-md transition hover:scale-105 hover:border-white/40 hover:text-white md:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {!fullscreen &&
          (activeCard ? (
            <Holo25DCard
              key={activeCard.id}
              card={activeCard}
              finish={finish}
              paused={paused}
              fullscreen={false}
              quote={currentQuote}
              quoteKey={`${activeCard.id}-${quoteIdx}`}
              pointerRef={pointerRef}
              onTapCard={() => setQuoteIdx((n) => n + 1)}
            />
          ) : (
            <div className="relative aspect-[3/4] w-[min(84vw,356px)] shrink-0 overflow-hidden rounded-[26px] border border-white/15 bg-[#0b101b] shadow-2xl sm:w-[388px] lg:w-[min(410px,51vh)]">
              <Moc3CardCanvas
                modelSource={moc3Source}
                onSelectFiles={setMoc3Source}
                onSelectUrl={setMoc3Source}
                onModelReady={(info) => setMoc3Name(info.name)}
              />
              {moc3Source && (
                <button
                  type="button"
                  onClick={() => setMoc3Source(null)}
                  className="absolute top-4 right-4 inline-flex h-7 items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2.5 text-[10.5px] font-semibold text-white/85 backdrop-blur-md hover:bg-black/80"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>换模型</span>
                </button>
              )}
            </div>
          ))}

        <button
          type="button"
          onClick={goNext}
          aria-label="下一张角色卡"
          className="ml-8 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/14 bg-[#0d1322]/70 text-white/80 backdrop-blur-md transition hover:scale-105 hover:border-white/40 hover:text-white md:inline-flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </main>

      {/* 3. BOTTOM DECK: 4 VIRAL HOLO FINISHES + SCALABLE 18-CHARACTER SINGLE-LINE DOCK + BINDER */}
      <footer className="relative z-20 mx-auto flex w-full max-w-[1040px] flex-col items-center gap-2.5 px-3 pb-4 sm:pb-6">
        {/* 4 Community-Viral Laser Foil Finish Pills */}
        {activeCard && (
          <div
            role="radiogroup"
            aria-label="切换镭射卡面工艺"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/12 bg-[#0b111f]/82 px-1.5 py-1 backdrop-blur-xl sm:gap-1.5 sm:px-2"
          >
            <span className="hidden items-center gap-1 pr-1 pl-1.5 text-[10.5px] font-semibold text-[#94a3b8] sm:inline-flex">
              <Sparkles className="h-3 w-3 text-[#f0ad42]" />
              卡面工艺
            </span>
            {HOLO_FINISHES.map((opt) => {
              const active = finish === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setFinish(opt.id)}
                  data-umami-event={`holo-finish-${opt.id}`}
                  className={`inline-flex h-7 items-center gap-1.5 rounded-full px-2 text-[11px] font-bold transition sm:px-2.5 ${
                    active
                      ? "bg-white/16 text-white ring-1 ring-white/35"
                      : "text-white/65 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full shadow-sm" style={{ background: opt.swatch }} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Scalable Single-Line 18-Survivor Horizontal Dock + Binder Button */}
        <div
          role="navigation"
          aria-label="切换全 18 位饥荒典藏角色卡"
          className="inline-flex h-[52px] max-w-full items-center gap-1 rounded-2xl border border-white/14 bg-[#0c1220]/86 px-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.52)] backdrop-blur-xl sm:gap-1.5 sm:px-2"
        >
          <button
            type="button"
            onClick={goPrev}
            aria-label="上一位角色"
            title="上一位角色 (←)"
            className="inline-flex h-9 w-8 shrink-0 items-center justify-center rounded-xl text-[#cbd5e1] transition hover:bg-white/10 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={dockTrackRef}
            role="tablist"
            className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CHARACTER_CARDS.map((c, idx) => {
              const selected = activeIndex === idx;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  data-card-idx={idx}
                  aria-selected={selected}
                  title={`${c.name} · ${c.title}`}
                  onClick={() => applySlide(idx)}
                  className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-2 text-xs font-bold whitespace-nowrap transition sm:px-2.5 ${
                    selected ? "bg-white/16 text-white" : "text-white/60 hover:bg-white/8 hover:text-white"
                  }`}
                  style={selected ? { boxShadow: `inset 0 0 0 1px ${c.accent}99` } : undefined}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.portrait} alt={c.name} className="h-6 w-5 shrink-0 object-contain" />
                  <span>{c.name}</span>
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              data-card-idx={CHARACTER_CARDS.length}
              aria-selected={isMoc3Slot}
              onClick={() => applySlide(CHARACTER_CARDS.length)}
              className={`inline-flex h-9 shrink-0 items-center gap-1 rounded-xl px-2.5 text-xs font-bold whitespace-nowrap transition ${
                isMoc3Slot ? "bg-[#f0ad42] text-[#161006]" : "text-[#f7cb75] hover:bg-[#f0ad42]/15"
              }`}
            >
              <Upload className="h-3.5 w-3.5 shrink-0" />
              <span>导入 .moc3</span>
            </button>
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="下一位角色"
            title="下一位角色 (→)"
            className="inline-flex h-9 w-8 shrink-0 items-center justify-center rounded-xl text-[#cbd5e1] transition hover:bg-white/10 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <span aria-hidden className="mx-0.5 h-5 w-px shrink-0 bg-white/12" />

          <button
            type="button"
            onClick={() => setBinderOpen(true)}
            title="打开 18 位角色卡册总览"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-white/14 bg-white/[0.06] px-2.5 text-xs font-bold tabular-nums whitespace-nowrap text-[#e2e8f2] transition hover:border-[#f0ad42]/70 hover:bg-white/12 hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5 shrink-0 text-[#f0ad42]" />
            <span>{CHARACTER_CARDS.length}</span>
          </button>
        </div>
      </footer>

      {/* 4. COLLECTOR CARD BINDER MODAL (Quick 1-Click Jump Across All 18 DST Survivors!) */}
      <AnimatePresence>
        {binderOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBinderOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0c111d] p-5 text-[#f3f0e8] shadow-2xl sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h2 className="font-serif text-lg font-black">饥荒全 18 位幸存者 · 3D 镭射典藏卡册</h2>
                  <p className="mt-0.5 text-xs text-[#94a3b8]">点选任意角色立刻展开 2.5D 立体镭射卡</p>
                </div>
                <button
                  type="button"
                  onClick={() => setBinderOpen(false)}
                  aria-label="关闭卡册"
                  className="rounded-full border border-white/15 p-1.5 text-[#9aa8be] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {CHARACTER_CARDS.map((c, idx) => {
                  const selected = activeIndex === idx;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        applySlide(idx);
                        setBinderOpen(false);
                      }}
                      className={`group flex flex-col items-center rounded-2xl border p-2.5 text-center transition hover:-translate-y-0.5 ${
                        selected
                          ? "border-[#f0ad42] bg-[#f0ad42]/16"
                          : "border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.07]"
                      }`}
                    >
                      <div className="flex h-20 w-full items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={c.portrait}
                          alt={c.name}
                          className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 text-xs font-extrabold text-white">{c.name}</span>
                      <span className="mt-0.5 line-clamp-1 text-[10px] text-[#94a3b8]">{c.title}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
