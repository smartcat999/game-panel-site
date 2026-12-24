"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  HardDrive,
  Laptop,
  Monitor,
  Puzzle,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { useEffect, useState } from "react";

type StageTab = "network" | "mods" | "backup";
type NetMode = "lan" | "easytier" | "tailscale" | "ipv6";

const SPRING = { type: "spring" as const, stiffness: 540, damping: 38 };
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

const NET_MODES: Record<
  NetMode,
  {
    label: string;
    peerLabel: string;
    latency: string;
    pathLabel: string;
    command: string;
    hint: string;
    speedSec: number;
  }
> = {
  lan: {
    label: "局域网",
    peerLabel: "同 Wi-Fi 好友",
    latency: "1 ms",
    pathLabel: "路由器内网直连",
    command: 'c_connect("192.168.2.8", 10999)',
    hint: "宿舍网或家庭 Wi-Fi 下免装任何工具",
    speedSec: 1.5,
  },
  easytier: {
    label: "EasyTier",
    peerLabel: "异地好友",
    latency: "18 ms",
    pathLabel: "国内 P2P 虚拟组网",
    command: 'c_connect("10.144.0.3", 10999)',
    hint: "自动识别虚拟网卡，自动屏蔽 Clash 干扰",
    speedSec: 2.0,
  },
  tailscale: {
    label: "Tailscale",
    peerLabel: "跨平台好友",
    latency: "24 ms",
    pathLabel: "点对点加密直连",
    command: 'c_connect("100.89.12.4", 10999)',
    hint: "Windows / macOS / Linux 跨平台一键互通",
    speedSec: 2.3,
  },
  ipv6: {
    label: "公网 IPv6",
    peerLabel: "外地宽带好友",
    latency: "12 ms",
    pathLabel: "运营商 IPv6 直连",
    command: 'c_connect("[240e::1]", 10999)',
    hint: "自动补全方括号规范格式，好友免装软件",
    speedSec: 1.8,
  },
};

interface DemoMod {
  id: string;
  name: string;
  source: string;
  game: string;
  size: string;
}

const DEMO_MODS: DemoMod[] = [
  { id: "geo", name: "几何布局 Geometric Placement", source: "Steam 创意工坊", game: "饥荒", size: "1.4 MB" },
  { id: "showme", name: "综合信息显示 Show Me", source: "Steam 创意工坊", game: "饥荒", size: "2.1 MB" },
  { id: "xaero", name: "Xaero 小地图与大地图", source: "Modrinth", game: "Minecraft", size: "3.8 MB" },
  { id: "calamity", name: "灾厄模组 Calamity Mod", source: "Steam 创意工坊", game: "泰拉瑞亚", size: "184 MB" },
];

interface DemoBackup {
  id: string;
  time: string;
  label: string;
  kind: string;
  size: string;
  day: string;
}

const DEMO_BACKUPS: DemoBackup[] = [
  { id: "b1", time: "今天 22:15", label: "打完蜂后手动留档", kind: "手动备份", size: "48.2 MB", day: "第 128 天 · 早秋" },
  { id: "b2", time: "今天 18:00", label: "定时自动快照", kind: "自动快照", size: "46.9 MB", day: "第 116 天 · 盛夏" },
  { id: "b3", time: "昨天 23:30", label: "探索远古洞穴前", kind: "手动备份", size: "41.5 MB", day: "第 94 天 · 晚春" },
];

function NetworkPlayground({ reduce }: { reduce: boolean | null }) {
  const [net, setNet] = useState<NetMode>("easytier");
  const [portOpen, setPortOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const cfg = NET_MODES[net];

  async function copyCmd() {
    try {
      await navigator.clipboard.writeText(cfg.command);
    } catch {
      /* ignore */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Interactive Room Controls */}
      <div className="flex flex-col justify-between rounded-xl border border-[#E5E9F6] bg-white p-5 sm:p-6 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-[#EEF1FA] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[15px] font-semibold text-[#14161F]">饥荒联机版 · 运行中</span>
            </div>
            <span className="font-mono text-[12.5px] font-medium tabular-nums text-[#5B6075]">
              4 / 6 在线
            </span>
          </div>

          <div className="mt-5">
            <div className="text-[12.5px] font-medium text-[#5B6075]">
              点选联机网络（自动识别本机网卡）
            </div>
            <div
              role="radiogroup"
              aria-label="演示联机网络模式"
              className="mt-2.5 grid grid-cols-2 gap-1 rounded-lg border border-[#E3E6F2] bg-[#F5F7FD] p-1 sm:grid-cols-4"
            >
              {(Object.keys(NET_MODES) as NetMode[]).map((key) => {
                const active = net === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setNet(key)}
                    className={`relative rounded-md px-2 py-1.5 text-[12.5px] font-semibold transition-colors duration-150 ${focusRing} ${
                      active ? "text-[#2B3AE8]" : "text-[#5B6075] hover:text-[#14161F]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="demo-net-active"
                        transition={reduce ? { duration: 0 } : SPRING}
                        aria-hidden
                        className="absolute inset-0 rounded-md bg-white shadow-[0_1px_3px_rgba(20,22,31,0.08)]"
                      />
                    )}
                    <span className="relative z-10">{NET_MODES[key].label}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[12.5px] text-[#6B7280]">{cfg.hint}</p>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => setPortOpen((v) => !v)}
              className={`inline-flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-[13px] font-semibold transition-colors duration-200 active:scale-[0.99] ${focusRing} ${
                portOpen
                  ? "border-emerald-200 bg-emerald-50/80 text-emerald-700"
                  : "border-amber-200 bg-amber-50/90 text-amber-800 hover:bg-amber-100/70"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {portOpen ? (
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden />
                ) : (
                  <ShieldAlert className="h-4 w-4 text-amber-600" aria-hidden />
                )}
                <span>{portOpen ? "Windows 防火墙已放行 (10999)" : "检测到端口未放行，点击一键放行"}</span>
              </span>
              <span className="text-[11.5px] font-medium opacity-75">
                {portOpen ? "点击重置" : "放行端口"}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#232940] bg-[#141827] px-3.5 py-2.5">
            <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12.5px] text-[#EEF1FA]">
              {cfg.command}
            </code>
            <button
              type="button"
              onClick={() => void copyCmd()}
              className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[12px] font-medium transition-colors duration-150 active:scale-[0.95] ${focusRing} ${
                copied ? "text-emerald-400" : "text-[#C5CCE3] hover:bg-white/10 hover:text-white"
              }`}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "已复制" : "复制"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right Live Animated SVG Topology */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE3F7] bg-[#F5F8FF] p-5 sm:p-6 lg:col-span-7">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: "radial-gradient(#C5D0F2 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative z-10 flex items-center justify-between text-[12.5px] font-medium text-[#5B6075]">
          <span className="inline-flex items-center gap-1.5">
            <Wifi className="h-3.5 w-3.5 text-[#2B3AE8]" aria-hidden />
            <span>实时联机路径演示</span>
          </span>
          <span className="font-mono tabular-nums text-[#2B3AE8]">
            {cfg.latency} · {cfg.pathLabel}
          </span>
        </div>

        <div className="relative z-10 my-6 flex items-center justify-between gap-2 sm:px-4">
          {/* Host Node */}
          <div className="flex w-[112px] shrink-0 flex-col items-center text-center sm:w-[132px]">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#D4DCF5] bg-white shadow-[0_8px_20px_-12px_rgba(43,58,232,0.35)]">
              <Monitor className="h-6 w-6 text-[#2B3AE8]" aria-hidden />
            </div>
            <div className="mt-2.5 text-[13px] font-semibold text-[#14161F]">房主电脑</div>
            <div className="mt-0.5 text-[11.5px] text-[#6B7280]">GamePanel 桌面版</div>
          </div>

          {/* Animated SVG Curved Pulse Path */}
          <div className="relative min-w-0 flex-1">
            <svg
              viewBox="0 0 280 96"
              fill="none"
              className="h-24 w-full overflow-visible"
              aria-hidden
            >
              <defs>
                <linearGradient id="gpArcGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#2B3AE8" />
                  <stop offset="50%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor={portOpen ? "#10B981" : "#06B6D4"} />
                </linearGradient>
              </defs>

              <path
                d="M 8 66 Q 140 8 272 66"
                stroke="#D4DCF5"
                strokeWidth="2.5"
                strokeDasharray="5 5"
              />
              <motion.path
                key={`${net}-${portOpen}`}
                d="M 8 66 Q 140 8 272 66"
                stroke="url(#gpArcGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={reduce ? false : { pathLength: 0.2, opacity: 0.6 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />

              {!reduce && (
                <>
                  <circle r="4.5" fill="#2B3AE8">
                    <animateMotion
                      dur={`${cfg.speedSec}s`}
                      repeatCount="indefinite"
                      path="M 8 66 Q 140 8 272 66"
                    />
                  </circle>
                  <circle r="3.5" fill={portOpen ? "#10B981" : "#38BDF8"} opacity="0.85">
                    <animateMotion
                      dur={`${cfg.speedSec}s`}
                      begin={`${cfg.speedSec / 2}s`}
                      repeatCount="indefinite"
                      path="M 8 66 Q 140 8 272 66"
                    />
                  </circle>
                </>
              )}
            </svg>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
              <motion.div
                key={`${net}-${portOpen ? "open" : "locked"}`}
                initial={reduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2 rounded-md border border-[#DCE3F7] bg-white px-2.5 py-1 text-[12px] font-medium text-[#14161F] shadow-xs"
              >
                <span
                  className={`h-2 w-2 rounded-full ${portOpen ? "bg-emerald-500" : "bg-[#2B3AE8]"}`}
                />
                <span className="font-mono tabular-nums">{cfg.latency}</span>
                <span className="text-[#5B6075]">{portOpen ? "已放行 · 可直连" : cfg.pathLabel}</span>
              </motion.div>
            </div>
          </div>

          {/* Friend Node */}
          <div className="flex w-[112px] shrink-0 flex-col items-center text-center sm:w-[132px]">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#D4DCF5] bg-white shadow-[0_8px_20px_-12px_rgba(43,58,232,0.35)]">
              <Laptop className="h-6 w-6 text-[#14161F]" aria-hidden />
            </div>
            <div className="mt-2.5 text-[13px] font-semibold text-[#14161F]">{cfg.peerLabel}</div>
            <div className="mt-0.5 text-[11.5px] text-[#6B7280]">粘贴地址即进服</div>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F8] pt-3.5 text-[12.5px] text-[#5B6075]">
          <span>提示：点击左侧不同网络或「放行端口」按钮查看实时变化</span>
          <Link
            href="/docs/networking/mesh-vpn"
            className="inline-flex items-center gap-1 font-semibold text-[#2B3AE8] hover:underline"
          >
            <span>查看异地联机教程</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

function ModsPlayground({ reduce }: { reduce: boolean | null }) {
  const [installed, setInstalled] = useState<string[]>(["geo"]);
  const [installingId, setInstallingId] = useState<string | null>(null);

  function toggleInstall(id: string) {
    if (installingId) return;
    if (installed.includes(id)) {
      setInstalled((prev) => prev.filter((x) => x !== id));
      return;
    }
    setInstallingId(id);
    window.setTimeout(() => {
      setInstalled((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setInstallingId(null);
    }, 520);
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-[#E5E9F6] bg-white p-5 sm:p-6 lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[#EEF1FA] pb-3.5">
          <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[#14161F]">
            <Puzzle className="h-4 w-4 text-[#2B3AE8]" aria-hidden />
            <span>模组与创意工坊直装演示</span>
          </div>
          <span className="text-[12px] text-[#6B7280]">31 款游戏内置模组源</span>
        </div>

        <div className="mt-3 divide-y divide-[#EEF1FA]">
          {DEMO_MODS.map((mod) => {
            const isDone = installed.includes(mod.id);
            const isBusy = installingId === mod.id;
            return (
              <div key={mod.id} className="relative flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="truncate text-[14px] font-semibold text-[#14161F]">{mod.name}</div>
                  <div className="mt-0.5 text-[12px] text-[#6B7280]">
                    {mod.game} · {mod.source} · {mod.size}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleInstall(mod.id)}
                  disabled={Boolean(installingId) && !isBusy}
                  className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-semibold transition-colors duration-150 active:scale-[0.97] ${focusRing} ${
                    isDone
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/70"
                      : isBusy
                        ? "border-[#CBD4F5] bg-[#EEF1FF] text-[#2B3AE8]"
                        : "border-[#DCE3F2] bg-white text-[#14161F] hover:border-[#2B3AE8] hover:text-[#2B3AE8]"
                  }`}
                >
                  {isDone ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden />
                      <span>已启用</span>
                    </>
                  ) : isBusy ? (
                    <span>安装中...</span>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" aria-hidden />
                      <span>一键安装</span>
                    </>
                  )}
                </button>

                {isBusy && !reduce && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#2B3AE8]"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-[#DCE3F7] bg-[#F5F8FF] p-5 sm:p-6 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between text-[13.5px] font-semibold text-[#14161F]">
            <span>房间已加载模组</span>
            <span className="font-mono text-[12.5px] tabular-nums text-[#2B3AE8]">
              {installed.length} / {DEMO_MODS.length}
            </span>
          </div>
          <p className="mt-1 text-[12.5px] text-[#5B6075]">
            安装后自动写入加载配置，朋友进服自动同步清单。
          </p>

          <div className="mt-4 space-y-2">
            <AnimatePresence initial={false}>
              {installed.map((id) => {
                const mod = DEMO_MODS.find((m) => m.id === id);
                if (!mod) return null;
                return (
                  <motion.div
                    key={id}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between rounded-lg border border-[#DCE3F7] bg-white px-3.5 py-2.5 text-[13px]"
                  >
                    <span className="truncate font-medium text-[#14161F]">{mod.name}</span>
                    <span className="ml-2 shrink-0 text-[11.5px] font-medium text-emerald-600">
                      已写入配置
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {installed.length === 0 && (
              <div className="rounded-lg border border-dashed border-[#CBD4F0] px-4 py-6 text-center text-[13px] text-[#6B7280]">
                点击左侧任意模组的「一键安装」试试效果
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F8] pt-3.5 text-[12.5px] text-[#5B6075]">
          <span className="font-mono text-[12px]">modoverrides.lua · 已自动同步</span>
          <Link
            href="/docs/games/minecraft"
            className="inline-flex items-center gap-1 font-semibold text-[#2B3AE8] hover:underline"
          >
            <span>模组教程</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

function BackupPlayground({ reduce }: { reduce: boolean | null }) {
  const [selectedId, setSelectedId] = useState(DEMO_BACKUPS[0].id);
  const [restoreStep, setRestoreStep] = useState<number>(0);

  useEffect(() => {
    if (restoreStep === 0 || restoreStep >= 4) return;
    const timer = window.setTimeout(() => setRestoreStep((s) => s + 1), 480);
    return () => window.clearTimeout(timer);
  }, [restoreStep]);

  const activeBackup = DEMO_BACKUPS.find((b) => b.id === selectedId) ?? DEMO_BACKUPS[0];
  const steps = ["安全停服存盘", "保护当前现场快照", "还原目标世界存档", "恢复完成，可立即启动"];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-[#E5E9F6] bg-white p-5 sm:p-6 lg:col-span-5">
        <div className="flex items-center gap-2 border-b border-[#EEF1FA] pb-3.5 text-[14.5px] font-semibold text-[#14161F]">
          <HardDrive className="h-4 w-4 text-[#2B3AE8]" aria-hidden />
          <span>存档时光轴（点击切换节点）</span>
        </div>

        <div className="mt-4 space-y-2">
          {DEMO_BACKUPS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setRestoreStep(0);
                }}
                className={`relative flex w-full flex-col rounded-lg border px-3.5 py-3 text-left transition-colors duration-150 ${focusRing} ${
                  active
                    ? "border-[#B8C4F6] bg-[#F4F7FF]"
                    : "border-[#EEF1FA] bg-white hover:border-[#DCE3F5] hover:bg-[#FAFBFD]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-semibold text-[#14161F]">{item.label}</span>
                  <span className="font-mono text-[11.5px] tabular-nums text-[#6B7280]">
                    {item.size}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-[12px] text-[#5B6075]">
                  <span className="font-mono tabular-nums">{item.time}</span>
                  <span aria-hidden>·</span>
                  <span>{item.kind}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-[#DCE3F7] bg-[#F5F8FF] p-5 sm:p-6 lg:col-span-7">
        <div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeBackup.id}
              initial={reduce ? false : { opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl border border-[#DCE3F7] bg-white p-5 shadow-[0_10px_28px_-18px_rgba(43,58,232,0.28)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-mono text-[12px] tabular-nums text-[#2B3AE8]">
                    {activeBackup.time} · {activeBackup.day}
                  </div>
                  <h3 className="mt-1 text-[17px] font-bold text-[#14161F]">{activeBackup.label}</h3>
                  <p className="mt-1 text-[13px] text-[#5B6075]">
                    归档体积 {activeBackup.size} · 支持桌面版与 Lite 服务器双向导入恢复
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setRestoreStep(1)}
                  disabled={restoreStep > 0 && restoreStep < 4}
                  className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-[13px] font-semibold transition-colors duration-150 active:scale-[0.97] ${focusRing} ${
                    restoreStep === 4
                      ? "bg-emerald-600 text-white"
                      : "bg-[#2B3AE8] text-white hover:bg-[#2230D0]"
                  }`}
                >
                  {restoreStep === 4 ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden />
                      <span>已安全还原</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                      <span>{restoreStep > 0 ? "回档执行中..." : "模拟安全回档"}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#EEF1FA] pt-4 sm:grid-cols-4">
                {steps.map((label, idx) => {
                  const done = restoreStep > idx;
                  const active = restoreStep === idx + 1;
                  return (
                    <div
                      key={label}
                      className={`rounded-lg border px-2.5 py-2 text-[12px] transition-colors duration-200 ${
                        done
                          ? "border-emerald-200 bg-emerald-50/70 font-medium text-emerald-700"
                          : active
                            ? "border-[#B8C4F6] bg-[#EEF1FF] font-medium text-[#2B3AE8]"
                            : "border-[#EEF1FA] bg-[#FAFBFD] text-[#6B7280]"
                      }`}
                    >
                      <div className="font-mono text-[11px] opacity-75">0{idx + 1}</div>
                      <div className="mt-0.5 leading-snug">{label}</div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F8] pt-3.5 text-[12.5px] text-[#5B6075]">
          <span>回档前自动备份当前状态，误操作也不会丢失世界进度</span>
          <Link
            href="/docs/operations/saves-backup"
            className="inline-flex items-center gap-1 font-semibold text-[#2B3AE8] hover:underline"
          >
            <span>存档与迁移指南</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function InteractiveProductStage() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<StageTab>("network");

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-[1240px] px-6 pb-24 pt-2"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E1E6F5] pb-0">
        <div className="pb-4">
          <h2 className="text-3xl font-bold tracking-tight text-[#14161F] sm:text-4xl">
            亲手点一点，感受开服有多顺
          </h2>
        </div>

        <div role="tablist" aria-label="交互功能体验" className="flex items-center gap-6">
          {(
            [
              { id: "network", label: "联机拓扑" },
              { id: "mods", label: "一键装模组" },
              { id: "backup", label: "时光轴回档" },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative pb-4 text-[14.5px] transition-colors duration-150 ${focusRing} ${
                  active ? "font-semibold text-[#14161F]" : "font-medium text-[#5B6075] hover:text-[#14161F]"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="playground-underline"
                    transition={reduce ? { duration: 0 } : SPRING}
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#2B3AE8]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-[#DCE3F5] bg-white/80 p-4 shadow-[0_20px_50px_-30px_rgba(43,58,232,0.22)] backdrop-blur-sm sm:p-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {tab === "network" && <NetworkPlayground reduce={reduce} />}
            {tab === "mods" && <ModsPlayground reduce={reduce} />}
            {tab === "backup" && <BackupPlayground reduce={reduce} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
