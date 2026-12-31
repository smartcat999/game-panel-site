"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import LogoMark from "@/app/components/LogoMark";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Crosshair,
  ExternalLink,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import type { DayQuest, MapTarget } from "./data";
import { EVENT_CONFIG } from "./data";

interface InteractivePinMapModalProps {
  unlockedDays: DayQuest[];
  selectedDay: number;
  onSelectDay: (day: number) => void;
  onClose: () => void;
}

function getBiomeLabel(x: number, y: number): string {
  if (y < 21) return "上方沙滩";
  if (x < 40 && y < 48) return "左上雪原";
  if (x >= 40 && x < 64 && y < 48) return "中上沼泽";
  if (x >= 64 && y < 40) return "右上林地";
  if (x >= 62 && y >= 40 && y < 74) return "右侧秋林";
  if (x < 54 && y >= 48) return "左下雪地";
  if (x >= 54 && y >= 74) return "右下边缘";
  return "中部交界";
}

function getTargetTitle(target: MapTarget, targetIndex: number): string {
  if (target.kind === "tool") return target.label ?? "先拿工具";
  if (target.label) return `#${targetIndex} ${target.label}`;
  return `#${targetIndex} ${getBiomeLabel(target.x, target.y)}`;
}

export function InteractivePinMapModal({
  unlockedDays,
  selectedDay,
  onSelectDay,
  onClose,
}: InteractivePinMapModalProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dayTrackRef = useRef<HTMLDivElement | null>(null);
  const [vpSize, setVpSize] = useState({ width: 760, height: 620 });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef({
    active: false,
    startDist: 1,
    startZoom: 1,
    startMidX: 0,
    startMidY: 0,
    origPanX: 0,
    origPanY: 0,
  });

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
  });

  const quest = useMemo(
    () => unlockedDays.find((d) => d.day === selectedDay) ?? unlockedDays[unlockedDays.length - 1],
    [unlockedDays, selectedDay]
  );

  const targets = quest.targets;
  const baseSize = useMemo(
    () => Math.max(190, Math.min(vpSize.width, vpSize.height) * 0.94),
    [vpSize.width, vpSize.height]
  );

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => {
      setVpSize({ width: el.clientWidth || 760, height: el.clientHeight || 620 });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const clampPan = useCallback(
    (nx: number, ny: number, z: number) => {
      const limitX = Math.max(40, (baseSize * z - vpSize.width) / 2 + 120);
      const limitY = Math.max(40, (baseSize * z - vpSize.height) / 2 + 120);
      return {
        x: Math.max(-limitX, Math.min(limitX, nx)),
        y: Math.max(-limitY, Math.min(limitY, ny)),
      };
    },
    [baseSize, vpSize.width, vpSize.height]
  );

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setActiveIndex(null);
  }, []);

  const focusTarget = useCallback(
    (index: number, nextZoom = 2.6) => {
      const t = targets[index];
      if (!t) return;
      const z = Math.max(1.8, Math.min(4.2, nextZoom));
      const dx = ((t.x - 50) / 100) * baseSize;
      const dy = ((t.y - 50) / 100) * baseSize;
      setActiveIndex(index);
      setZoom(z);
      setPan(clampPan(-dx * z, -dy * z, z));
    },
    [targets, baseSize, clampPan]
  );

  const handleDaySwitch = useCallback(
    (day: number) => {
      onSelectDay(day);
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setActiveIndex(null);
      setMobileSheetOpen(false);
    },
    [onSelectDay]
  );

  const currentDayPos = useMemo(
    () => unlockedDays.findIndex((d) => d.day === quest.day),
    [unlockedDays, quest.day]
  );

  useEffect(() => {
    const track = dayTrackRef.current;
    if (!track) return;
    const activeBtn = track.querySelector<HTMLElement>(`[data-map-day="${quest.day}"]`);
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [quest.day]);

  const handleDayTrackWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    const el = dayTrackRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  }, []);

  const stepTarget = useCallback(
    (delta: number) => {
      if (!targets.length) return;
      const next =
        activeIndex === null
          ? delta > 0
            ? 0
            : targets.length - 1
          : (activeIndex + delta + targets.length) % targets.length;
      focusTarget(next, Math.max(zoom, 2.5));
    },
    [targets.length, activeIndex, focusTarget, zoom]
  );

  const applyZoom = useCallback(
    (targetZoom: number) => {
      const clamped = Math.max(1, Math.min(4.5, Number(targetZoom.toFixed(2))));
      setZoom((prevZoom) => {
        const ratio = clamped / prevZoom;
        setPan((prevPan) =>
          clamped <= 1.02 ? { x: 0, y: 0 } : clampPan(prevPan.x * ratio, prevPan.y * ratio, clamped)
        );
        return clamped;
      });
    },
    [clampPan]
  );

  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
      applyZoom(zoom * factor);
    },
    [zoom, applyZoom]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest("button")) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointersRef.current.size === 2) {
        const pts = Array.from(pointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        pinchRef.current = {
          active: true,
          startDist: dist,
          startZoom: zoom,
          startMidX: (pts[0].x + pts[1].x) / 2,
          startMidY: (pts[0].y + pts[1].y) / 2,
          origPanX: pan.x,
          origPanY: pan.y,
        };
        dragRef.current.active = false;
        setIsDragging(true);
        return;
      }

      dragRef.current = {
        active: true,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        origPanX: pan.x,
        origPanY: pan.y,
      };
      setIsDragging(true);
    },
    [pan.x, pan.y, zoom]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (pointersRef.current.has(e.pointerId)) {
        pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      if (pinchRef.current.active && pointersRef.current.size === 2) {
        const pts = Array.from(pointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        const nextZoom = Math.max(
          1,
          Math.min(4.5, Number((pinchRef.current.startZoom * (dist / pinchRef.current.startDist)).toFixed(2)))
        );
        const ratio = nextZoom / pinchRef.current.startZoom;
        const dx = midX - pinchRef.current.startMidX;
        const dy = midY - pinchRef.current.startMidY;
        setZoom(nextZoom);
        setPan(
          nextZoom <= 1.02
            ? { x: 0, y: 0 }
            : clampPan(pinchRef.current.origPanX * ratio + dx, pinchRef.current.origPanY * ratio + dy, nextZoom)
        );
        return;
      }

      if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      setPan(clampPan(dragRef.current.origPanX + dx, dragRef.current.origPanY + dy, zoom));
    },
    [clampPan, zoom]
  );

  const endDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      pointersRef.current.delete(e.pointerId);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }

      if (pointersRef.current.size < 2) {
        pinchRef.current.active = false;
      }

      if (pointersRef.current.size === 1) {
        const [remId, remPt] = Array.from(pointersRef.current.entries())[0];
        dragRef.current = {
          active: true,
          pointerId: remId,
          startX: remPt.x,
          startY: remPt.y,
          origPanX: pan.x,
          origPanY: pan.y,
        };
        return;
      }

      dragRef.current.active = false;
      setIsDragging(false);
    },
    [pan.x, pan.y]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") stepTarget(1);
      if (e.key === "ArrowLeft") stepTarget(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, stepTarget]);

  const pinScale = 1 / Math.pow(zoom, 0.72);
  let targetCounter = 0;
  const numberedTargets = targets.map((t, idx) => {
    const displayNum = t.kind === "tool" ? 0 : ++targetCounter;
    return { target: t, idx, displayNum };
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-0 backdrop-blur-md sm:p-3 md:p-5"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 6 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[100dvh] w-full max-w-[1260px] flex-col overflow-hidden rounded-none border-0 bg-[#0c121d] text-[#f3f0e8] shadow-2xl sm:h-[90dvh] sm:rounded-3xl sm:border sm:border-white/15"
      >
        {/* Top Control Bar */}
        <div className="flex shrink-0 items-center justify-between gap-1.5 border-b border-white/10 bg-[#0e1522] px-2.5 py-2 sm:gap-2 sm:px-4 sm:py-2.5">
          <div className="flex min-w-0 flex-1 items-center gap-1">
            <button
              type="button"
              aria-label="前一天"
              disabled={currentDayPos <= 0}
              onClick={() => currentDayPos > 0 && handleDaySwitch(unlockedDays[currentDayPos - 1].day)}
              className="inline-flex h-8 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#cbd5e1] transition hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <div
              ref={dayTrackRef}
              onWheel={handleDayTrackWheel}
              className="no-scrollbar scroll-fade-x flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-0.5"
            >
              {unlockedDays.map((d) => {
                const active = d.day === quest.day;
                return (
                  <button
                    key={d.day}
                    type="button"
                    data-map-day={d.day}
                    aria-current={active ? "page" : undefined}
                    onClick={() => handleDaySwitch(d.day)}
                    className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold whitespace-nowrap transition sm:px-3 ${
                      active
                        ? "bg-[#f0ad42] text-[#110d08] shadow-[0_2px_12px_rgba(240,173,66,0.35)]"
                        : "border border-white/12 bg-white/[0.04] text-[#cfd9e8] hover:border-[#f0ad42] hover:text-white"
                    }`}
                  >
                    {d.rewardImage && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={d.rewardImage} alt={d.reward} className="h-4 w-4 shrink-0 object-contain" />
                    )}
                    <span className="tabular-nums">D{d.day}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="后一天"
              disabled={currentDayPos < 0 || currentDayPos >= unlockedDays.length - 1}
              onClick={() =>
                currentDayPos >= 0 &&
                currentDayPos < unlockedDays.length - 1 &&
                handleDaySwitch(unlockedDays[currentDayPos + 1].day)
              }
              className="inline-flex h-8 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#cbd5e1] transition hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <div className="hidden items-center gap-1 rounded-full border border-white/12 bg-black/30 p-0.5 sm:flex">
              {[
                { label: "全览", value: 1 },
                { label: "2×", value: 2 },
                { label: "3.2×", value: 3.2 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => (preset.value === 1 ? resetView() : applyZoom(preset.value))}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    Math.abs(zoom - preset.value) < 0.25
                      ? "bg-white/18 text-white"
                      : "text-[#9fb0c7] hover:text-white"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => applyZoom(zoom / 1.35)}
              aria-label="缩小地图"
              className="hidden rounded-full border border-white/15 bg-white/[0.04] p-1.5 text-[#cbd5e1] hover:border-white/35 hover:text-white sm:inline-flex"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => applyZoom(zoom * 1.35)}
              aria-label="放大地图"
              className="hidden rounded-full border border-white/15 bg-white/[0.04] p-1.5 text-[#cbd5e1] hover:border-white/35 hover:text-white sm:inline-flex"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={resetView}
              aria-label="重置视角"
              className="hidden rounded-full border border-white/15 bg-white/[0.04] p-1.5 text-[#cbd5e1] hover:border-white/35 hover:text-white sm:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭点位图"
              className="rounded-full border border-white/15 bg-white/[0.06] p-1.5 text-[#cbd5e1] hover:border-white/40 hover:text-white sm:ml-1"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Split Body */}
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          {/* Interactive Zoomable & Pannable Real 4000x4000 Map Canvas */}
          <div
            ref={viewportRef}
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className="relative flex flex-1 touch-none items-center justify-center overflow-hidden bg-[#070b12] select-none cursor-grab active:cursor-grabbing"
          >
            <div
              style={{
                width: baseSize,
                height: baseSize,
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transformOrigin: "center center",
                transition: isDragging ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative shrink-0 overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
            >
              {/* Genuine Stitched 4000x4000 -> 2000x2000 Official Klei Island Map */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={EVENT_CONFIG.fullMapImage}
                alt="饥荒联机版冬日寻宝盛宴完整实景地图"
                draggable={false}
                className="pointer-events-none h-full w-full object-cover"
              />

              {/* Subtle Spawn/Table Reference Anchor at (50%, 50%) */}
              <div
                style={{
                  left: "50%",
                  top: "50%",
                  transform: `translate(-50%, -50%) scale(${pinScale})`,
                }}
                className="pointer-events-none absolute z-10 flex items-center gap-1 rounded-full border border-white/35 bg-black/72 px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap text-[#e2e8f0] backdrop-blur-sm"
              >
                <Compass className="h-3 w-3 text-[#f0ad42]" />
                <span>起点桌子</span>
              </div>

              {/* Exact Verified Per-Day Numbered Pins */}
              {numberedTargets.map(({ target, idx, displayNum }) => {
                const isSelected = activeIndex === idx;
                const isTool = target.kind === "tool";
                return (
                  <button
                    key={`${quest.day}-${idx}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      focusTarget(idx, Math.max(zoom, 2.6));
                    }}
                    style={{
                      left: `${target.x}%`,
                      top: `${target.y}%`,
                      transform: `translate(-50%, -50%) scale(${pinScale})`,
                    }}
                    className={`group absolute flex items-center justify-center transition-colors ${
                      isSelected ? "z-30" : isTool ? "z-25" : "z-20"
                    }`}
                  >
                    {(isSelected || isTool) && (
                      <span
                        className={`pointer-events-none absolute -inset-2.5 animate-ping rounded-full ${
                          isSelected ? "bg-[#38bdf8]/45" : "bg-[#ef4444]/40"
                        }`}
                      />
                    )}

                    {isTool ? (
                      <span
                        className={`relative flex items-center gap-1 rounded-full border-2 px-2.5 py-0.5 text-[11px] font-black whitespace-nowrap shadow-[0_4px_14px_rgba(0,0,0,0.8)] ${
                          isSelected
                            ? "border-white bg-[#38bdf8] text-[#082f49]"
                            : "border-[#fef08a] bg-[#dc2626] text-white"
                        }`}
                      >
                        <span>⛏</span>
                        <span>{target.label ?? "矿镐"}</span>
                      </span>
                    ) : (
                      <span
                        className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-black shadow-[0_4px_14px_rgba(0,0,0,0.85)] transition ${
                          isSelected
                            ? "scale-115 border-white bg-[#38bdf8] text-[#082f49]"
                            : "border-[#fffbeb] bg-[#f59e0b] text-[#111827] group-hover:scale-110 group-hover:bg-[#fbbf24]"
                        }`}
                      >
                        {displayNum}
                      </span>
                    )}

                    {isSelected && (
                      <span className="pointer-events-none absolute top-full mt-1.5 rounded-full border border-white/25 bg-[#08101c]/92 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#e0f2fe] shadow-lg">
                        {getTargetTitle(target, displayNum)} · {target.x.toFixed(0)}%, {target.y.toFixed(0)}%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quiet Corner Zoom/Pan Hint (Desktop) */}
            <div className="pointer-events-none absolute bottom-3 left-3 hidden rounded-full border border-white/12 bg-black/70 px-3 py-1 text-[11px] text-[#cbd5e1] backdrop-blur-md sm:block">
              滚轮缩放 ({Math.round(zoom * 100)}%) · 拖拽平移 · 点击编号自动放大居中
            </div>

            {/* Compact Floating Zoom Controls on Mobile (< sm) so Top Bar stays spacious */}
            <div className="absolute right-2.5 bottom-2.5 z-30 flex items-center gap-1 rounded-full border border-white/15 bg-[#0c121d]/85 p-1 shadow-lg backdrop-blur-md sm:hidden">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  applyZoom(zoom / 1.35);
                }}
                aria-label="缩小地图"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] text-[#e2e8f0] active:bg-white/15"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[38px] text-center text-[10px] font-bold tabular-nums text-[#cbd5e1]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  applyZoom(zoom * 1.35);
                }}
                aria-label="放大地图"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] text-[#e2e8f0] active:bg-white/15"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetView();
                }}
                aria-label="重置视角"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] text-[#e2e8f0] active:bg-white/15"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right Coordinate Navigator Sidebar (Collapsible Clean Bottom Sheet on Mobile) */}
          <aside
            className={`flex w-full shrink-0 flex-col overflow-hidden border-t border-white/10 bg-[#0e1522] transition-[height,max-height] duration-200 md:h-auto md:max-h-none md:w-[310px] md:border-t-0 md:border-l ${
              mobileSheetOpen ? "h-[58dvh] max-h-[520px]" : "h-auto"
            }`}
          >
            <div className="shrink-0 border-b border-white/10 px-3.5 py-2.5 md:p-4">
              <div className="flex items-center gap-2.5 md:gap-3">
                {quest.rewardImage && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#f0ad42]/35 bg-[#171c28] p-1 md:h-12 md:w-12 md:p-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={quest.rewardImage}
                      alt={quest.reward}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-bold text-[#f7cb75] md:text-[11px]">
                    {quest.dateLabel} · 第 {quest.day} 日
                  </div>
                  <div className="truncate font-serif text-base font-black text-white md:text-lg">
                    {quest.reward}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen((prev) => !prev)}
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 text-[11px] font-semibold text-[#e2e8f0] active:bg-white/15 md:hidden"
                >
                  <span>{mobileSheetOpen ? "收起" : "列表与攻略"}</span>
                  {mobileSheetOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
                </button>
              </div>

              {/* Active target subtitle on collapsed mobile so map stays clean & wide */}
              {!mobileSheetOpen && activeIndex !== null && numberedTargets[activeIndex] && (
                <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg bg-[#38bdf8]/12 px-2.5 py-1 text-[11px] text-[#bae6fd] md:hidden">
                  <span className="truncate font-semibold">
                    {getTargetTitle(numberedTargets[activeIndex].target, numberedTargets[activeIndex].displayNum)}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] opacity-85">
                    {numberedTargets[activeIndex].target.x.toFixed(0)}%, {numberedTargets[activeIndex].target.y.toFixed(0)}%
                  </span>
                </div>
              )}

              <p
                className={`mt-2 text-xs leading-5 text-[#9eb0c7] ${
                  mobileSheetOpen ? "block max-h-28 overflow-y-auto pr-1" : "hidden md:block"
                }`}
              >
                {quest.note}
              </p>

              {/* Stepper controls */}
              <div className="mt-2.5 flex items-center gap-2 md:mt-3">
                <button
                  type="button"
                  onClick={() => stepTarget(-1)}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-full border border-white/12 bg-white/[0.04] text-xs font-semibold text-[#e2e8f0] hover:border-[#f0ad42] md:h-8"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>上一个</span>
                </button>
                <span className="min-w-[56px] text-center text-xs font-bold tabular-nums text-[#f7cb75]">
                  {activeIndex === null ? `共 ${targets.length} 处` : `${activeIndex + 1} / ${targets.length}`}
                </span>
                <button
                  type="button"
                  onClick={() => stepTarget(1)}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-full bg-[#f0ad42] text-xs font-bold text-[#110d08] hover:brightness-110 md:h-8"
                >
                  <span>下一个</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Clickable Numbered Coordinate List (Hidden on Mobile until Expanded so Map gets ~70% Viewport!) */}
            <div
              className={`dark-scrollbar min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2.5 md:block md:p-3 ${
                mobileSheetOpen ? "block" : "hidden"
              }`}
            >
              {numberedTargets.map(({ target, idx, displayNum }) => {
                const isSelected = activeIndex === idx;
                const isTool = target.kind === "tool";
                return (
                  <button
                    key={`${quest.day}-list-${idx}`}
                    type="button"
                    onClick={() => {
                      focusTarget(idx, Math.max(zoom, 2.6));
                      setMobileSheetOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl border px-2.5 py-2 text-left text-xs transition md:px-3 ${
                      isSelected
                        ? "border-[#38bdf8] bg-[#38bdf8]/16 text-white"
                        : isTool
                          ? "border-[#ef4444]/45 bg-[#ef4444]/12 text-[#fecaca] hover:border-[#ef4444]"
                          : "border-white/8 bg-white/[0.03] text-[#d5deeb] hover:border-[#f0ad42]/60 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2 font-semibold">
                      <span
                        className={`inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1 text-[11px] font-black ${
                          isSelected
                            ? "bg-[#38bdf8] text-[#082f49]"
                            : isTool
                              ? "bg-[#dc2626] text-white"
                              : "bg-[#f59e0b] text-[#111827]"
                        }`}
                      >
                        {isTool ? "⛏" : displayNum}
                      </span>
                      <span className="truncate">
                        {isTool ? target.label ?? "先拿矿镐" : target.label ?? getBiomeLabel(target.x, target.y)}
                      </span>
                    </span>

                    <span className="ml-2 inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#8fa2bc]">
                      <span>
                        {target.x.toFixed(0)}%, {target.y.toFixed(0)}%
                      </span>
                      <Crosshair className="h-3 w-3 opacity-70" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="shrink-0 space-y-2 border-t border-white/10 px-3.5 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:p-3">
              <div className="flex items-center gap-2">
                <a
                  href={EVENT_CONFIG.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#c93b2b] px-3 text-xs font-bold whitespace-nowrap text-white transition hover:brightness-110"
                >
                  <span>前往官方页</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={EVENT_CONFIG.transactionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="打开科雷官方领奖记录核对皮肤"
                  className="inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3.5 text-xs font-semibold whitespace-nowrap text-[#e2e8f0] transition hover:border-[#f0ad42] hover:text-white"
                >
                  <span>领奖记录</span>
                  <ExternalLink className="h-3 w-3 opacity-75" />
                </a>
              </div>
              <Link
                href="/"
                className={`${mobileSheetOpen ? "flex" : "hidden md:flex"} items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[11px] text-[#9fb0c7] transition hover:border-[#f0ad42]/45 hover:text-[#ffd98f]`}
              >
                <span className="inline-flex items-center gap-1.5 truncate">
                  <LogoMark className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">开源饥荒一键开服面板 · GamePanel</span>
                </span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
              </Link>
            </div>
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}
