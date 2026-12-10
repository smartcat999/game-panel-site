"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Brain,
  Flame,
  Hand,
  Image as ImageIcon,
  Layers,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { DstBrandLinks } from "../_components/DstBrandLinks";
import { WilsonLive2DStage, type WilsonLiveParams, type WilsonMode, type WilsonMood } from "./WilsonLive2DStage";

const PAT_LINES = [
  "科学必胜！",
  "嗯…这很符合空气动力学！",
  "发型保住了，谢谢！",
  "心情好多了，可以继续做实验。",
];

const POKE_LINES = [
  "喂！别戳绅士的脸！",
  "等等…那影子刚才是不是动了？！",
  "离我的营火远点！！",
  "这绝对不科学！！",
];

const HEAL_LINES = [
  "啊——温暖的营火最科学了！",
  "暗影退散，理智回来了！",
];

export default function WilsonLive2DPage() {
  const [mode, setMode] = useState<WilsonMode>("live");
  const [sanity, setSanity] = useState<number>(100);
  const [mood, setMood] = useState<WilsonMood>("idle");
  const [paused, setPaused] = useState<boolean>(false);
  const [cleanRecord, setCleanRecord] = useState<boolean>(false);
  const [bgmOn, setBgmOn] = useState<boolean>(false);
  const [patSeq, setPatSeq] = useState<number>(0);
  const [pokeSeq, setPokeSeq] = useState<number>(0);
  const [healSeq, setHealSeq] = useState<number>(0);
  const [speech, setSpeech] = useState<string | null>("移动鼠标看我，点我头顶或猛戳我试试！");
  const [telemetry, setTelemetry] = useState<WilsonLiveParams>({
    angleX: 0,
    angleY: 0,
    eyeX: 0,
    eyeY: 0,
    hairSpring: 0,
    sanity: 100,
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const speechTimerRef = useRef<number | null>(null);

  const showSpeech = useCallback((line: string, durationMs = 2600) => {
    setSpeech(line);
    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
    speechTimerRef.current = window.setTimeout(() => setSpeech(null), durationMs);
  }, []);

  const playSfx = useCallback((kind: "pat" | "poke" | "insane" | "heal") => {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AC();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") void ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (kind === "pat") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (kind === "poke") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.12);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (kind === "insane") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(92, now);
        osc.frequency.linearRampToValueAtTime(64, now + 0.45);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        osc.start(now);
        osc.stop(now + 0.5);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.24);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch {
      // Ignore audio policy errors silently
    }
  }, []);

  const toggleBgm = useCallback(() => {
    if (!bgmRef.current) {
      const el = new Audio("/audio/dst-winter.mp3");
      el.loop = true;
      el.volume = 0.42;
      bgmRef.current = el;
    }
    if (bgmOn) {
      bgmRef.current.pause();
      setBgmOn(false);
    } else {
      void bgmRef.current
        .play()
        .then(() => setBgmOn(true))
        .catch(() => {});
    }
  }, [bgmOn]);

  useEffect(() => {
    return () => {
      if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
      if (bgmRef.current) {
        bgmRef.current.pause();
        bgmRef.current.src = "";
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handlePatHead = useCallback(() => {
    if (mode === "static") setMode("live");
    setPatSeq((n) => n + 1);
    setSanity((s) => Math.min(100, s + 25));
    setMood("happy");
    playSfx("pat");
    showSpeech(PAT_LINES[Math.floor(Math.random() * PAT_LINES.length)]);
  }, [mode, playSfx, showSpeech]);

  const handlePokeFace = useCallback(() => {
    if (mode === "static") setMode("live");
    setPokeSeq((n) => n + 1);
    setSanity((prev) => {
      const next = Math.max(0, prev - 34);
      if (next <= 35) {
        setMood("insane");
        playSfx("insane");
        showSpeech(POKE_LINES[1 + Math.floor(Math.random() * 3)], 3400);
      } else {
        setMood("poked");
        playSfx("poke");
        showSpeech(POKE_LINES[0], 2000);
      }
      return next;
    });
  }, [mode, playSfx, showSpeech]);

  const handleHealFire = useCallback(() => {
    if (mode === "static") setMode("live");
    setHealSeq((n) => n + 1);
    setSanity(100);
    setMood("happy");
    playSfx("heal");
    showSpeech(HEAL_LINES[Math.floor(Math.random() * HEAL_LINES.length)]);
  }, [mode, playSfx, showSpeech]);

  const isInsane = sanity <= 35;

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0a0e17] text-[#f3f0e8]">
      {/* Full-Bleed Live2D Interactive Canvas */}
      <div className="absolute inset-0 z-0">
        <WilsonLive2DStage
          mode={mode}
          sanity={sanity}
          mood={mood}
          paused={paused}
          patSeq={patSeq}
          pokeSeq={pokeSeq}
          healSeq={healSeq}
          speechText={speech}
          onPatHead={handlePatHead}
          onPokeFace={handlePokeFace}
          onClickFire={handleHealFire}
          onParamsSample={mode === "explode" ? setTelemetry : undefined}
        />
      </div>

      {/* Top Navigation Bar (Compact & Hideable for 9:16 Vertical Recording) */}
      {!cleanRecord ? (
        <header className="pointer-events-none relative z-20 mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-2 px-3 sm:px-6">
          <div className="pointer-events-auto flex items-center gap-2">
            <Link
              href="/tools/dst"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-[#0e1420]/78 px-3 text-xs font-semibold text-[#dce4f0] backdrop-blur-md transition hover:border-[#f0ad42] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">折纸剧场</span>
              <span className="sm:hidden">返回</span>
            </Link>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="font-serif text-sm font-black tracking-wide text-[#faf5ea]">
                威尔逊 Live2D 静图复活
              </span>
              <span className="rounded-full border border-[#f0ad42]/35 bg-[#f0ad42]/12 px-2 py-0.5 text-[10.5px] font-bold text-[#f7cb75]">
                11 层实时拆解
              </span>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "继续动画" : "暂停动画"}
              title={paused ? "继续动画" : "暂停动画"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0e1420]/78 text-[#dce4f0] backdrop-blur-md transition hover:border-[#f0ad42] hover:text-white"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={toggleBgm}
              aria-label={bgmOn ? "关闭冬日原声" : "播放冬日原声"}
              title={bgmOn ? "关闭冬日原声" : "播放冬日原声"}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition ${
                bgmOn
                  ? "border-[#f0ad42]/65 bg-[#2a1f12]/85 text-[#f7cb75]"
                  : "border-white/15 bg-[#0e1420]/78 text-[#dce4f0] hover:border-[#f0ad42]"
              }`}
            >
              {bgmOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setCleanRecord(true)}
              title="隐藏顶栏方便手机竖屏录屏"
              className="hidden h-8 items-center gap-1 rounded-full border border-white/15 bg-[#0e1420]/78 px-3 text-[11px] font-semibold text-[#dce4f0] backdrop-blur-md transition hover:border-white/40 sm:inline-flex"
            >
              <span>纯净录屏</span>
            </button>
            <div className="hidden md:block">
              <DstBrandLinks />
            </div>
          </div>
        </header>
      ) : (
        <div className="pointer-events-none relative z-20 flex justify-end p-3">
          <button
            type="button"
            onClick={() => setCleanRecord(false)}
            className="pointer-events-auto rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-semibold text-white/70 backdrop-blur-md hover:text-white"
          >
            退出纯净
          </button>
        </div>
      )}

      {/* Floating DST Sanity Meter + Mode Pill (Zero overlap on 9:16 mobile & desktop!) */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-3 pt-1 sm:px-6">
        <div className="flex w-full items-start justify-between gap-2">
          {/* Before / Live / Explode Status Tag */}
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-bold whitespace-nowrap backdrop-blur-md sm:px-3 sm:text-[11px] ${
              mode === "static"
                ? "border-white/25 bg-black/60 text-[#cbd5e1]"
                : mode === "explode"
                  ? "border-[#7cc6f7]/50 bg-[#0c1d30]/82 text-[#bae6fd]"
                  : isInsane
                    ? "border-purple-400/55 bg-purple-950/75 text-purple-200"
                    : "border-[#f0ad42]/45 bg-[#1b1610]/78 text-[#f7cb75]"
            }`}
          >
            {mode === "static" && "BEFORE · 静态原图"}
            {mode === "explode" && "RIG · 11 层实时拆解"}
            {mode === "live" && (isInsane ? "WARNING · 理智崩溃" : "LIVE2D · 2.5D 物理")}
          </span>

          {/* Classic Don't Starve Brain Sanity Gauge */}
          <div
            className={`flex shrink-0 items-center gap-2 rounded-2xl border px-2.5 py-1.5 backdrop-blur-md transition-colors duration-300 sm:px-3 sm:py-2 ${
              isInsane
                ? "border-purple-400/60 bg-[#1a0b28]/88 text-purple-200 shadow-[0_0_24px_rgba(168,85,247,0.35)]"
                : "border-white/15 bg-[#0e1420]/78 text-[#f3f0e8]"
            }`}
          >
            <Brain className={`h-4 w-4 shrink-0 ${isInsane ? "text-purple-300" : "text-[#f0ad42]"}`} />
            <div className="flex items-center gap-1.5 sm:flex-col sm:items-start sm:gap-0">
              <span className="hidden text-[10px] font-semibold uppercase tracking-wider opacity-70 sm:inline">
                Sanity
              </span>
              <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-12 overflow-hidden rounded-full bg-white/15 sm:w-16">
                  <div
                    className={`h-full rounded-full transition-[width,background-color] duration-300 ${
                      isInsane ? "bg-purple-400" : "bg-[#f0ad42]"
                    }`}
                    style={{ width: `${sanity}%` }}
                  />
                </div>
                <span className="text-[11px] font-extrabold tabular-nums sm:text-xs">{sanity}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Rig Telemetry: compact single-row strip on mobile, floating card on desktop! */}
        {mode === "explode" && (
          <div className="mt-2 w-full rounded-xl border border-[#7cc6f7]/30 bg-[#0a1322]/85 px-3 py-1.5 font-mono text-[10px] text-[#cbd5e1] backdrop-blur-md sm:w-48 sm:rounded-2xl sm:p-3 sm:text-[10.5px]">
            <div className="hidden text-[10px] font-bold tracking-wider text-[#7cc6f7] sm:mb-1.5 sm:block">
              LIVE2D PARAMETERS
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 tabular-nums sm:flex-col sm:items-stretch sm:space-y-1">
              <div className="flex justify-between gap-1.5">
                <span className="text-slate-400">Angle</span>
                <span className="text-amber-300">
                  {telemetry.angleX}°/{telemetry.angleY}°
                </span>
              </div>
              <div className="flex justify-between gap-1.5">
                <span className="text-slate-400">Eye</span>
                <span className="text-sky-300">
                  {telemetry.eyeX},{telemetry.eyeY}
                </span>
              </div>
              <div className="flex justify-between gap-1.5">
                <span className="text-slate-400">Hair</span>
                <span className="text-emerald-300">{telemetry.hairSpring}</span>
              </div>
              <div className="flex justify-between gap-1.5">
                <span className="text-slate-400">San</span>
                <span className={isInsane ? "text-purple-300" : "text-amber-200"}>{telemetry.sanity}%</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Compact Interactive Dock (All 5 buttons fit cleanly on 390px mobile with ZERO overflow!) */}
      <footer className="relative z-20 mx-auto flex w-full max-w-[720px] flex-col items-center gap-2 px-2 pb-4 sm:px-3 sm:pb-6">
        <div
          role="toolbar"
          aria-label="威尔逊 Live2D 交互控制栏"
          className="inline-flex max-w-full items-center gap-1 rounded-2xl border border-white/14 bg-[#0d1320]/88 p-1 shadow-[0_18px_40px_rgba(0,0,0,0.52)] backdrop-blur-xl sm:p-1.5"
        >
          <button
            type="button"
            onClick={() => setMode((m) => (m === "static" ? "live" : "static"))}
            data-umami-event="dst-live-toggle-static"
            className={`inline-flex h-9 shrink-0 items-center gap-1 rounded-xl px-2 text-[11px] font-bold whitespace-nowrap transition sm:gap-1.5 sm:px-3 sm:text-xs ${
              mode === "static"
                ? "bg-white text-[#0f172a]"
                : "text-[#cbd5e1] hover:bg-white/10 hover:text-white"
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{mode === "static" ? "复活" : "原图"}</span>
          </button>

          <button
            type="button"
            onClick={handlePatHead}
            data-umami-event="dst-live-pat"
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl bg-[#f0ad42]/16 px-2 text-[11px] font-bold whitespace-nowrap text-[#f7cb75] transition hover:bg-[#f0ad42] hover:text-[#161006] sm:gap-1.5 sm:px-3 sm:text-xs"
          >
            <Hand className="h-3.5 w-3.5 shrink-0" />
            <span>摸头</span>
          </button>

          <button
            type="button"
            onClick={handlePokeFace}
            data-umami-event="dst-live-poke"
            className={`inline-flex h-9 shrink-0 items-center gap-1 rounded-xl px-2 text-[11px] font-bold whitespace-nowrap transition sm:gap-1.5 sm:px-3 sm:text-xs ${
              isInsane
                ? "bg-purple-500 text-white shadow-[0_0_16px_rgba(168,85,247,0.45)]"
                : "bg-rose-500/18 text-rose-200 hover:bg-rose-500 hover:text-white"
            }`}
          >
            <Zap className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">掉 San</span>
            <span className="hidden sm:inline">戳脸掉 San</span>
          </button>

          {sanity < 100 && (
            <button
              type="button"
              onClick={handleHealFire}
              data-umami-event="dst-live-heal"
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl bg-amber-500 px-2 text-[11px] font-extrabold whitespace-nowrap text-[#161006] shadow-[0_4px_14px_rgba(245,158,11,0.35)] transition hover:brightness-110 sm:gap-1.5 sm:px-3 sm:text-xs"
            >
              <Flame className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">回 San</span>
              <span className="hidden sm:inline">烤火回 San</span>
            </button>
          )}

          <span aria-hidden className="mx-0.5 hidden h-5 w-px shrink-0 bg-white/12 sm:inline-block" />

          <button
            type="button"
            onClick={() => setMode((m) => (m === "explode" ? "live" : "explode"))}
            data-umami-event="dst-live-explode"
            className={`inline-flex h-9 shrink-0 items-center gap-1 rounded-xl px-2 text-[11px] font-bold whitespace-nowrap transition sm:gap-1.5 sm:px-3 sm:text-xs ${
              mode === "explode"
                ? "bg-[#38bdf8] text-[#082032]"
                : "text-[#bae6fd] hover:bg-sky-400/15 hover:text-white"
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">拆层</span>
            <span className="hidden sm:inline">拆层透视</span>
          </button>
        </div>

        {!cleanRecord && (
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-[#94a3b8]">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-[#f0ad42]" />
              直接点头顶摸头 · 猛戳脸颊 3 下召唤暗影手 · 点左侧营火回 San
            </span>
            <Link
              href="/tools/dst/events/finders-feast-2026"
              className="font-semibold text-[#f7cb75] underline-offset-2 hover:underline"
            >
              冬日寻宝 4K 点位图 →
            </Link>
          </div>
        )}
      </footer>
    </div>
  );
}
