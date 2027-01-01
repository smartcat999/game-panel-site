"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Flame,
  Gift,
  Grid3X3,
  Info,
  Lock,
  Package,
  RotateCcw,
  Sparkles,
  Terminal,
  Undo2,
} from "lucide-react";
import {
  CHEST_ITEM_CATALOG,
  CYCLUM_STEPS,
  CYCLUM_URL,
  DEFAULT_CHEST_SLOTS,
  METHEUS_URL,
  PERMANENT_BONUS_LINKS,
} from "./data";
import {
  INITIAL_GUESS,
  TOTAL_PERMUTATIONS,
  VALID_HITS,
  filterCandidates,
  getLockedSlots,
  pickNextGuess,
  type Perm,
  type SolverStep,
} from "./solver";

type TabId = "cyclum" | "metheus" | "chest";

const STORAGE_CYCLUM_KEY = "gp_dst_cyclum_checked_v1";
const CIRCLED_NUMS = ["", "①", "②", "③", "④", "⑤", "⑥"] as const;

export function PuzzlesClient() {
  const [activeTab, setActiveTab] = useState<TabId>("cyclum");
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Metheus Phase 2 Solver state
  const [history, setHistory] = useState<SolverStep[]>([]);
  const [solved, setSolved] = useState<boolean>(false);

  // Metheus Phase 3 Chest configurator state
  const [chestSlots, setChestSlots] = useState<{ itemId: string; count: number }[]>(
    () => DEFAULT_CHEST_SLOTS.map((s) => ({ ...s }))
  );
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number>(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_CYCLUM_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>;
        if (parsed && typeof parsed === "object") setCheckedSteps(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleCyclumStep = useCallback((id: string) => {
    setCheckedSteps((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(STORAGE_CYCLUM_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const resetCyclum = useCallback(() => {
    setCheckedSteps({});
    try {
      window.localStorage.removeItem(STORAGE_CYCLUM_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const copyText = useCallback(async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((cur) => (cur === key ? null : cur));
    }, 1800);
  }, []);

  // Derived Metheus solver state
  const candidates = useMemo(() => filterCandidates(history), [history]);
  const currentGuess: Perm | null = useMemo(() => {
    if (solved && history.length > 0) return history[history.length - 1].guess;
    if (history.length === 0) return INITIAL_GUESS;
    return pickNextGuess(candidates, history);
  }, [candidates, history, solved]);

  const lockedSlots = useMemo(() => getLockedSlots(candidates), [candidates]);
  const isUniqueSolved = solved || candidates.length === 1;
  const isConflict = !solved && candidates.length === 0;

  const submitHits = useCallback(
    (hits: number) => {
      if (!currentGuess || solved || isConflict) return;
      if (hits === 6) {
        setHistory((prev) => [...prev, { guess: currentGuess, hits: 6, remainingAfter: 1 }]);
        setSolved(true);
        return;
      }
      const nextHistBase = [...history, { guess: currentGuess, hits }];
      const nextCands = filterCandidates(nextHistBase);
      setHistory((prev) => [
        ...prev,
        { guess: currentGuess, hits, remainingAfter: nextCands.length },
      ]);
    },
    [currentGuess, history, isConflict, solved]
  );

  const undoStep = useCallback(() => {
    setSolved(false);
    setHistory((prev) => prev.slice(0, -1));
  }, []);

  const resetSolver = useCallback(() => {
    setSolved(false);
    setHistory([]);
  }, []);

  // Derived chest item lookup & console snippet
  const itemById = useMemo(() => {
    const map = new Map<string, (typeof CHEST_ITEM_CATALOG)[number]>();
    for (const item of CHEST_ITEM_CATALOG) map.set(item.id, item);
    return map;
  }, []);

  const updateChestSlot = useCallback(
    (idx: number, patch: Partial<{ itemId: string; count: number }>) => {
      setChestSlots((prev) =>
        prev.map((slot, i) => {
          if (i !== idx) return slot;
          const nextItemId = patch.itemId ?? slot.itemId;
          const meta = itemById.get(nextItemId);
          const nextCount = meta?.fixedCount
            ? meta.fixedCount
            : Math.min(6, Math.max(1, patch.count ?? slot.count));
          return { itemId: nextItemId, count: nextCount };
        })
      );
    },
    [itemById]
  );

  const consoleCommands = useMemo(() => {
    const giveLines = chestSlots.map((slot, i) => {
      const meta = itemById.get(slot.itemId);
      const prefab = meta?.prefab ?? slot.itemId;
      return `c_give("${prefab}", ${slot.count}) -- 格${i + 1}: ${meta?.name ?? prefab}`;
    });
    return [
      "-- 1. 开启无敌并传送到洞穴远古宝箱（或直接原地生成一个）",
      "c_godmode()",
      'c_gonext("sacred_chest")',
      '-- 若未开洞穴可直接原地生成：c_spawn("sacred_chest", 1)',
      "",
      "-- 2. 生成 6 格对应材料（按 3x2 顺序放入后关闭宝箱）",
      ...giveLines,
    ].join("\n");
  }, [chestSlots, itemById]);

  const cyclumDoneCount = useMemo(
    () => CYCLUM_STEPS.filter((s) => checkedSteps[s.id]).length,
    [checkedSteps]
  );

  const selectedSlot = chestSlots[selectedSlotIdx] ?? chestSlots[0];
  const selectedSlotMeta = itemById.get(selectedSlot.itemId);

  return (
    <main className="relative mx-auto w-full max-w-[1120px] px-4 pb-20 pt-4 sm:px-6 lg:px-8">
      {/* Torchlit Ancient Ruins Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#e6be78]/25 bg-[#150f0b]/92 p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] sm:p-7">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(232,164,60,0.28)_0%,rgba(232,164,60,0)_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-72 rounded-full bg-[radial-gradient(circle,rgba(168,124,230,0.16)_0%,rgba(168,124,230,0)_72%)]"
        />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e6be78]/30 bg-[#251a11]/85 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#f3cf88]">
              <Flame className="h-3.5 w-3.5 text-[#f09b38]" />
              <span>饥荒联机版 · 永久常驻隐藏解谜</span>
            </div>
            <h1 className="mt-3 font-serif text-2xl font-black tracking-wide text-[#fff6e3] sm:text-3xl lg:text-[34px]">
              循回 & 远古双解密中文助手
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#cbbba2] sm:text-[15px]">
              官方长期开放的两大隐藏网页谜题（支持 Steam / WeGame / Epic / 主机），免费解锁{" "}
              <strong className="font-semibold text-[#ffe09a]">悲惨火把</strong>、
              <strong className="font-semibold text-[#ffe09a]">远古手杖</strong> 与{" "}
              <strong className="font-semibold text-[#ffe09a]">远古国王箱子</strong> 3 件专属皮肤。
            </p>
          </div>

          {/* Direct Official Portal Shortcuts */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={CYCLUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#e6be78]/40 bg-[#2a1d12] px-4 text-xs font-bold text-[#ffe6b0] transition hover:border-[#f3cf88] hover:bg-[#382617] sm:text-sm"
            >
              <Flame className="h-4 w-4 text-[#f09b38]" />
              <span>Cyclum 官网</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
            </a>
            <a
              href={METHEUS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#d4572a] px-4 text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(212,87,42,0.7)] transition hover:brightness-110 sm:text-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>Metheus 官网</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-90" />
            </a>
          </div>
        </div>

        {/* 3-Step Segmented Tabs */}
        <div
          role="tablist"
          aria-label="选择解密阶段"
          className="relative z-10 mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-[#e6be78]/18 bg-black/35 p-1.5"
        >
          {[
            { id: "cyclum" as const, icon: Flame, title: "① 循回解密", sub: "单人 · 悲惨火把" },
            { id: "metheus" as const, icon: Grid3X3, title: "② 远古棋盘", sub: "双人 · 6 格求解器" },
            { id: "chest" as const, icon: Package, title: "③ 远古宝箱", sub: "手杖 & 箱子指令" },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2.5 text-center transition sm:flex-row sm:gap-2.5 sm:px-4 sm:py-3 sm:text-left ${
                  active
                    ? "bg-[#2e2014] text-[#fff6e0] ring-1 ring-[#f3cf88]/70 shadow-[0_6px_18px_rgba(0,0,0,0.4)]"
                    : "text-[#b6a68c] hover:bg-white/5 hover:text-[#f5ecd9]"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#f3cf88]" : "opacity-70"}`} />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold sm:text-sm">{tab.title}</div>
                  <div className="hidden truncate text-[11px] text-[#baa98f] sm:block">{tab.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          TAB 1: CYCLUM PUZZLE (Tragic Torch · Solo 3-min Checklist)
         ===================================================================== */}
      {activeTab === "cyclum" && (
        <section className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6be78]/20 bg-[#17110c]/90 px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2c1e12] text-[#f3cf88] ring-1 ring-[#e6be78]/30">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#fff4de]">
                  前置必做：循回漫画解密（解锁「悲惨火把」）
                </div>
                <div className="text-xs text-[#b8a78c]">
                  单人 3 分钟完成，已完成{" "}
                  <span className="font-mono font-bold text-[#f3cf88]">
                    {cyclumDoneCount} / {CYCLUM_STEPS.length}
                  </span>{" "}
                  步（勾选自动保存）
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {cyclumDoneCount > 0 && (
                <button
                  type="button"
                  onClick={resetCyclum}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 px-2.5 text-xs text-[#cbbba2] transition hover:border-white/30 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>重置进度</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveTab("metheus")}
                className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#e6a43c]/20 px-3 text-xs font-bold text-[#ffd98a] ring-1 ring-[#e6a43c]/40 transition hover:bg-[#e6a43c]/30"
              >
                <span>已拿到火把，去解远古</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {CYCLUM_STEPS.map((step) => {
              const done = Boolean(checkedSteps[step.id]);
              return (
                <div
                  key={step.id}
                  className={`group rounded-2xl border p-4 transition sm:p-5 ${
                    done
                      ? "border-emerald-500/35 bg-emerald-950/20"
                      : "border-[#e6be78]/18 bg-[#17110c]/90 hover:border-[#e6be78]/38"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleCyclumStep(step.id)}
                      aria-label={`标记步骤 ${step.stepNo} 为${done ? "未完成" : "已完成"}`}
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
                        done
                          ? "border-emerald-400 bg-emerald-500 text-[#0c1a12]"
                          : "border-[#e6be78]/40 bg-black/30 text-transparent hover:border-[#f3cf88]"
                      }`}
                    >
                      <Check className="h-4 w-4 stroke-[3]" />
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#e6a43c]">
                          STEP {step.stepNo}
                        </span>
                        <h3
                          className={`text-sm font-bold sm:text-[15px] ${
                            done ? "text-[#b6d6c3] line-through opacity-80" : "text-[#fff5e2]"
                          }`}
                        >
                          {step.title}
                        </h3>
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-[#cbbba2] sm:text-[13px]">
                        {step.detail}
                      </p>

                      {step.code && (
                        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#e6be78]/30 bg-black/45 px-3 py-2">
                          <code className="truncate font-mono text-sm font-bold tracking-wider text-[#ffd87d]">
                            {step.code}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyText(step.id, step.code!)}
                            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-[#e6a43c] px-2.5 text-xs font-bold text-[#181009] transition hover:brightness-110"
                          >
                            {copiedKey === step.id ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>已复制</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>复制密语</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {step.tip && (
                        <div className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-[#241910]/85 px-2.5 py-2 text-[11.5px] leading-relaxed text-[#e6c58a]">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e6a43c]" />
                          <span>{step.tip}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB 2: METHEUS PHASE 2 SOLVER (Exact Knuth Minimax over 720 perms)
         ===================================================================== */}
      {activeTab === "metheus" && (
        <section className="mt-6 space-y-5">
          {/* Concise Two-Player Sync Rule */}
          <div className="rounded-2xl border border-[#e6be78]/22 bg-[#17110c]/92 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5">
                <h2 className="text-base font-bold text-[#fff5e2] sm:text-lg">
                  双人 6 格符文棋盘 · 精确求解器
                </h2>
                <p className="text-xs leading-relaxed text-[#cbbba2] sm:text-[13px]">
                  两位玩家登录后，把各自页面顶部显示的 6 个符文{" "}
                  <strong className="text-[#ffe09a]">从左到右统一编号为 ① ② ③ ④ ⑤ ⑥</strong>
                  （无需互相发图）。每轮按下方推荐位置把对应编号符文放进 3×2 格子并一起点提交，再点本轮底部亮起的{" "}
                  <strong className="text-[#ffe09a]">黄灯数量</strong>，算法经 720 种全排列验证，平均{" "}
                  <strong className="text-[#ffe09a]">5～6 步</strong> 锁定唯一解。
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={undoStep}
                  disabled={history.length === 0}
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/15 px-3 text-xs font-semibold text-[#e6d8c0] transition hover:border-white/30 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Undo2 className="h-3.5 w-3.5" />
                  <span>撤回一步</span>
                </button>
                <button
                  type="button"
                  onClick={resetSolver}
                  disabled={history.length === 0}
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/15 px-3 text-xs font-semibold text-[#e6d8c0] transition hover:border-white/30 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>重新开始</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left 7 cols: Interactive 3x2 Board + Yellow-Light Buttons */}
            <div className="rounded-3xl border border-[#e6be78]/25 bg-[#16100b]/95 p-5 shadow-xl lg:col-span-7 sm:p-6">
              {/* Status Pill Row */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#2a1d12] px-3 py-1 font-mono text-xs font-bold text-[#f3cf88] ring-1 ring-[#e6be78]/35">
                    {solved ? `第 ${history.length} 轮已通关` : `第 ${history.length + 1} 轮推荐摆放`}
                  </span>
                  {!isConflict && (
                    <span className="text-xs text-[#b8a78c]">
                      剩余可能：
                      <strong className="ml-1 font-mono text-[#fff4de]">
                        {solved ? 1 : candidates.length}
                      </strong>{" "}
                      / {TOTAL_PERMUTATIONS}
                    </span>
                  )}
                </div>

                {isUniqueSolved && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300 ring-1 ring-emerald-400/40">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>唯一解已锁定</span>
                  </span>
                )}
              </div>

              {/* Conflict Banner */}
              {isConflict ? (
                <div className="rounded-2xl border border-rose-500/40 bg-rose-950/35 p-5 text-center">
                  <div className="text-base font-bold text-rose-200">
                    没有符合当前黄灯记录的排列（可能某一步数错或点错了黄灯数）
                  </div>
                  <p className="mt-1.5 text-xs text-rose-200/80">
                    请检查两位玩家是否严格把各自顶部符文按从左到右 ①~⑥ 同步摆放，可点击下方撤回上一步重试。
                  </p>
                  <div className="mt-4 flex justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={undoStep}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-rose-500 px-4 text-xs font-bold text-white transition hover:brightness-110"
                    >
                      <Undo2 className="h-4 w-4" />
                      <span>撤回上一步</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetSolver}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/20 px-4 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>清空重来</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* 3 x 2 Ancient Stone Slot Grid */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    {(currentGuess ?? INITIAL_GUESS).map((sym, idx) => {
                      const isLocked = solved || lockedSlots[idx] !== null;
                      return (
                        <div
                          key={idx}
                          className={`relative flex flex-col items-center justify-center rounded-2xl border py-5 transition sm:py-6 ${
                            isLocked
                              ? "border-emerald-400/55 bg-[radial-gradient(circle_at_50%_30%,rgba(16,185,129,0.22),rgba(20,16,12,0.92))]"
                              : "border-[#e6be78]/30 bg-[radial-gradient(circle_at_50%_30%,rgba(230,164,60,0.14),rgba(20,15,11,0.92))]"
                          }`}
                        >
                          <span className="absolute left-2.5 top-2 font-mono text-[10px] font-semibold text-[#a8967c]">
                            格 {idx + 1}
                          </span>
                          {isLocked && (
                            <span className="absolute right-2 top-2 inline-flex items-center gap-0.5 rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                              <Lock className="h-2.5 w-2.5" />
                              <span>锁</span>
                            </span>
                          )}
                          <div
                            className={`font-serif text-4xl font-black sm:text-5xl ${
                              isLocked ? "text-emerald-300" : "text-[#ffd87d]"
                            }`}
                          >
                            {CIRCLED_NUMS[sym]}
                          </div>
                          <div className="mt-1 text-[11px] text-[#baa88e]">顶部第 {sym} 个</div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Action Area: Solved CTA or Yellow Light Hit Buttons */}
                  {solved ? (
                    <div className="mt-5 rounded-2xl border border-emerald-400/40 bg-emerald-950/30 p-4 text-center">
                      <div className="text-sm font-bold text-emerald-200">
                        全部 6 盏黄灯点亮！第二阶段已通关，记下网页最终显示的 6 格物品与数量
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab("chest")}
                        className="mt-3 inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-500 px-5 text-xs font-bold text-[#08170f] transition hover:brightness-110 sm:text-sm"
                      >
                        <span>前往第 ③ 步 · 远古宝箱摆法与指令</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="mt-5">
                      <div className="mb-2.5 flex items-center justify-between text-xs text-[#cbbba2]">
                        <span>
                          {candidates.length === 1
                            ? "已锁定唯一答案！按上图提交后点「6 盏全亮」："
                            : "双方按上图放好并点提交，然后点本轮亮起的黄灯数量："}
                        </span>
                        <span className="hidden text-[11px] text-[#9b8a72] sm:inline">
                          注：6 格排列不可能只亮 5 盏
                        </span>
                      </div>

                      <div className="grid grid-cols-6 gap-2">
                        {VALID_HITS.map((hits) => (
                          <button
                            key={hits}
                            type="button"
                            onClick={() => submitHits(hits)}
                            className={`flex h-12 flex-col items-center justify-center rounded-xl border font-mono text-base font-black transition active:scale-95 ${
                              hits === 6
                                ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500 hover:text-[#08170f]"
                                : "border-[#e6be78]/35 bg-[#251a11] text-[#ffe19b] hover:border-[#f3cf88] hover:bg-[#e6a43c] hover:text-[#181009]"
                            }`}
                          >
                            <span>{hits}</span>
                            <span className="text-[10px] font-sans font-semibold opacity-80">
                              {hits === 6 ? "全亮" : "盏灯"}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Right 5 cols: History Log + Practical Tips */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="flex-1 rounded-3xl border border-[#e6be78]/20 bg-[#16100b]/90 p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-sm font-bold text-[#fff4de]">推理记录</span>
                  <span className="font-mono text-xs text-[#a8967c]">{history.length} 步</span>
                </div>

                {history.length === 0 ? (
                  <div className="py-10 text-center text-xs leading-relaxed text-[#9f8f77]">
                    尚无记录。请先按左侧推荐摆放
                    <div className="mt-1 font-mono text-sm font-bold text-[#e6c58a]">
                      ① ② ③ / ④ ⑤ ⑥
                    </div>
                    双方同时提交后，点一下亮起的黄灯数量即可。
                  </div>
                ) : (
                  <ol className="mt-3 space-y-2">
                    {history.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between rounded-xl border border-white/8 bg-black/30 px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-[#a8967c]">#{i + 1}</span>
                          <span className="font-mono font-bold tracking-wider text-[#f5e4c2]">
                            {step.guess.slice(0, 3).map((n) => CIRCLED_NUMS[n]).join("")}
                            <span className="mx-1 text-white/30">|</span>
                            {step.guess.slice(3, 6).map((n) => CIRCLED_NUMS[n]).join("")}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                              step.hits === 6
                                ? "bg-emerald-500/20 text-emerald-300"
                                : "bg-[#e6a43c]/20 text-[#ffd87d]"
                            }`}
                          >
                            {step.hits} 亮灯
                          </span>
                          <span className="font-mono text-[11px] text-[#9b8a72]">
                            余 {step.remainingAfter}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div className="rounded-2xl border border-[#e6be78]/20 bg-[#1c140d]/90 p-4 text-xs leading-relaxed text-[#cbbba2]">
                <div className="mb-1.5 font-bold text-[#ffe09a]">双人配对避坑贴士</div>
                <ul className="space-y-1.5 pl-4 list-disc">
                  <li>网页打不开是一片漆黑？说明该账号尚未完成第 ① 步「循回解密」拿到悲惨火把。</li>
                  <li>没有朋友一起？已通关的好友仍可登录帮你配对，或自己用无痕窗口登第二个拥有饥荒的账号双开。</li>
                  <li>提交有冷却倒计时，等两人都摆完再同时点蓝色提交按钮，别抢点导致不同步。</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB 3: METHEUS PHASE 3 (Sacred Chest Configurator + Lua Console)
         ===================================================================== */}
      {activeTab === "chest" && (
        <section className="mt-6 space-y-5">
          <div className="rounded-2xl border border-[#e6be78]/22 bg-[#17110c]/92 p-4 sm:p-5">
            <h2 className="text-base font-bold text-[#fff5e2] sm:text-lg">
              远古宝箱（sacred_chest）6 格配置与控制台指令生成
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#cbbba2] sm:text-[13px]">
              网页第二阶段通关后会显示你和队友专属的{" "}
              <strong className="text-[#ffe09a]">3×2 物品与数量组合</strong>
              （包含步行手杖×1、活体小动物×1、铥矿、噩梦燃料、随机宝石与随机植物）。在下方点选你解出的 6 格内容，即可一键生成单机/自建服控制台指令，或在生存档带齐材料前往洞穴远古区摆放。
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left: Interactive 3x2 Sacred Chest Grid + Item Picker */}
            <div className="rounded-3xl border border-[#e6be78]/25 bg-[#16100b]/95 p-5 lg:col-span-7">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-bold text-[#fff4de]">
                  点击任意格子修改物品与数量（对应宝箱 6 格）
                </span>
                <button
                  type="button"
                  onClick={() => setChestSlots(DEFAULT_CHEST_SLOTS.map((s) => ({ ...s })))}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 px-2.5 text-xs text-[#cbbba2] hover:border-white/30 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>默认示例</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {chestSlots.map((slot, idx) => {
                  const meta = itemById.get(slot.itemId);
                  const active = idx === selectedSlotIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedSlotIdx(idx)}
                      className={`relative flex flex-col items-start rounded-2xl border p-3 text-left transition sm:p-3.5 ${
                        active
                          ? "border-[#f3cf88] bg-[#2a1d12] ring-1 ring-[#f3cf88]/60"
                          : "border-white/12 bg-black/35 hover:border-[#e6be78]/40"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold text-[#a8967c]">
                          格 {idx + 1}
                        </span>
                        <span
                          className="rounded-full px-1.5 py-0.5 font-mono text-[11px] font-black"
                          style={{
                            backgroundColor: `${meta?.accent ?? "#e6a43c"}26`,
                            color: meta?.accent ?? "#ffd87d",
                          }}
                        >
                          ×{slot.count}
                        </span>
                      </div>
                      <div className="mt-2 truncate text-xs font-bold text-[#fff5e2] sm:text-sm">
                        {meta?.name ?? slot.itemId}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-[#9c8b73]">
                        {meta?.prefab}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Editor for Selected Slot */}
              <div className="mt-4 rounded-2xl border border-[#e6be78]/20 bg-black/35 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#ffe09a]">
                    正在编辑：第 {selectedSlotIdx + 1} 格
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-[#b8a78c]">数量：</span>
                    {[1, 2, 3, 4, 5, 6].map((n) => {
                      const disabled = Boolean(selectedSlotMeta?.fixedCount && n !== selectedSlotMeta.fixedCount);
                      const isCur = selectedSlot.count === n;
                      return (
                        <button
                          key={n}
                          type="button"
                          disabled={disabled}
                          onClick={() => updateChestSlot(selectedSlotIdx, { count: n })}
                          className={`h-7 w-7 rounded-lg font-mono text-xs font-bold transition ${
                            isCur
                              ? "bg-[#e6a43c] text-[#181009]"
                              : disabled
                                ? "cursor-not-allowed bg-white/5 text-white/20"
                                : "bg-white/10 text-[#f5ecd9] hover:bg-white/20"
                          }`}
                        >
                          {n}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {CHEST_ITEM_CATALOG.map((item) => {
                    const isPicked = selectedSlot.itemId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updateChestSlot(selectedSlotIdx, { itemId: item.id })}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                          isPicked
                            ? "border-[#f3cf88] bg-[#e6a43c]/20 text-[#fff6e0]"
                            : "border-white/10 bg-white/5 text-[#cbbba2] hover:border-white/25 hover:text-white"
                        }`}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: item.accent }}
                        />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Console Command Generator + In-Game Trigger Checklist */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="rounded-3xl border border-[#e6be78]/25 bg-[#16100b]/95 p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#fff4de]">
                    <Terminal className="h-4 w-4 text-[#f3cf88]" />
                    <span>控制台快捷指令</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText("chest_lua", consoleCommands)}
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#e6a43c] px-3 text-xs font-bold text-[#181009] transition hover:brightness-110"
                  >
                    {copiedKey === "chest_lua" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>复制全部</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-black/55 p-3.5 font-mono text-[11.5px] leading-relaxed text-[#f5dfb3]">
                  {consoleCommands}
                </pre>
              </div>

              <div className="rounded-2xl border border-[#e6be78]/20 bg-[#1c140d]/90 p-4 text-xs leading-relaxed text-[#cbbba2]">
                <div className="mb-2 font-bold text-[#ffe09a]">游戏内触发领奖 3 个必看条件</div>
                <ol className="space-y-1.5 pl-4 list-decimal">
                  <li>
                    <strong className="text-[#fff4de]">两位解谜玩家必须同时在远古宝箱旁边</strong>
                    （视野范围内），缺一人无法触发。
                  </li>
                  <li>
                    严格按网页给出的 <strong className="text-[#fff4de]">3×2 格子位置与准确数量</strong> 放好后，关闭宝箱盖子。
                  </li>
                  <li>
                    宝箱剧烈晃动约 5 秒并弹出{" "}
                    <strong className="text-[#ffd87d]">「你们的存在已经被察觉」</strong>{" "}
                    即宣告成功，重登游戏即可收到「远古手杖」与「远古国王箱子」皮肤！
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Compact Evergreen 0-Cost Klei Bonus Strip */}
      <section className="mt-8 rounded-3xl border border-[#e6be78]/18 bg-[#150f0b]/88 p-5">
        <div className="mb-3.5 flex items-center gap-2">
          <Gift className="h-4 w-4 text-[#f3cf88]" />
          <h2 className="text-sm font-bold tracking-wide text-[#fff4de]">
            顺手带走：官方常驻免费点数与 0 点数皮肤
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PERMANENT_BONUS_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 p-3.5 transition hover:border-[#e6be78]/45 hover:bg-[#23180f]"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-bold text-[#fff5e2] group-hover:text-[#ffd87d]">
                    {item.title}
                  </span>
                  <span className="shrink-0 rounded-full bg-[#e6a43c]/20 px-2 py-0.5 text-[10.5px] font-bold text-[#ffd87d]">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-[#a9987e]">{item.subtitle}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#b8a78c] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ffd87d]" />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
