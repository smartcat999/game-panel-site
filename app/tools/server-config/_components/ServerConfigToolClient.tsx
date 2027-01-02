"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Check, Copy, Download, RotateCcw } from "lucide-react";
import {
  DEFAULT_CONFIG_STATE,
  defaultPortForGame,
  estimateHardware,
  GAME_TOOL_LIST,
  generateConfigOutput,
  type GameConfigState,
  type GameToolId,
} from "../_lib/generators";

const fieldClass =
  "w-full rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] px-3 py-2 text-[13.5px] text-[var(--site-ink)] transition-colors focus:border-[var(--site-accent)] focus:outline-none";

const labelClass = "mb-1.5 block text-[12.5px] font-medium text-[var(--site-ink-secondary)]";

export default function ServerConfigToolClient() {
  const [game, setGame] = useState<GameToolId>("palworld");
  const [cfg, setCfg] = useState<GameConfigState>(DEFAULT_CONFIG_STATE);
  const [copied, setCopied] = useState(false);

  const meta = useMemo(
    () => GAME_TOOL_LIST.find((g) => g.id === game) ?? GAME_TOOL_LIST[0],
    [game]
  );
  const estimate = useMemo(() => estimateHardware(game, cfg), [game, cfg]);
  const output = useMemo(() => generateConfigOutput(game, cfg), [game, cfg]);

  function switchGame(next: GameToolId) {
    setGame(next);
    setCfg((prev) => ({ ...prev, port: defaultPortForGame(next) }));
    setCopied(false);
  }

  function updateField<K extends keyof GameConfigState>(key: K, value: GameConfigState[K]) {
    setCfg((prev) => ({ ...prev, [key]: value }));
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  }

  function handleDownload() {
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = meta.fileName;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-28 sm:px-6">
      <div className="mb-8">
        <Link
          href="/events"
          className="mb-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--site-ink-muted)] transition-colors hover:text-[var(--site-ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          <span>返回活动与工具</span>
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--site-ink)] sm:text-3xl">
          热门游戏开服配置生成器 & 硬件评估
        </h1>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[var(--site-ink-muted)]">
          可视化生成幻兽帕鲁、七日杀、灵魂面甲与 Minecraft 标准服务端配置文件，同步估算本机与独立宿主机所需的内存、CPU、上行带宽与端口清单。
        </p>
      </div>

      {/* Game switcher: clean underline tabs, zero capsule stacking */}
      <div
        role="tablist"
        aria-label="选择游戏"
        className="mb-8 flex flex-wrap gap-6 border-b border-[var(--site-border)]"
      >
        {GAME_TOOL_LIST.map((item) => {
          const active = item.id === game;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-umami-event="tool-config-switch-game"
              data-umami-event-game={item.id}
              onClick={() => switchGame(item.id)}
              className={`-mb-px border-b-2 pb-3 text-[14px] font-semibold transition-colors ${
                active
                  ? "border-[var(--site-accent)] text-[var(--site-accent)]"
                  : "border-transparent text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
              }`}
            >
              {item.name}
              <span className="ml-1.5 text-[12px] font-normal opacity-65">{item.englishName}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Structured configuration form */}
        <section className="rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6 lg:col-span-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--site-border)] pb-4">
            <h2 className="text-[15px] font-semibold text-[var(--site-ink)]">基础与玩法参数</h2>
            <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
              {meta.presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCfg((prev) => ({ ...prev, ...p.apply }))}
                  className="font-medium text-[var(--site-accent)] transition-opacity hover:underline"
                >
                  {p.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCfg({ ...DEFAULT_CONFIG_STATE, port: defaultPortForGame(game) })}
                className="inline-flex items-center gap-1 text-[var(--site-ink-muted)] transition-colors hover:text-[var(--site-ink)]"
                title="恢复默认参数"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                <span>重置</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass}>房间 / 服务器名称</label>
              <input
                type="text"
                value={cfg.serverName}
                onChange={(e) => updateField("serverName", e.target.value)}
                className={fieldClass}
              />
            </div>

            <div>
              <label className={labelClass}>进服密码（留空不设密码）</label>
              <input
                type="text"
                value={cfg.password}
                placeholder="选填"
                onChange={(e) => updateField("password", e.target.value)}
                className={fieldClass}
              />
            </div>

            <div>
              <label className={labelClass}>预计同时在线人数</label>
              <input
                type="number"
                min={1}
                max={64}
                value={cfg.maxPlayers}
                onChange={(e) => updateField("maxPlayers", Math.max(1, Number(e.target.value) || 1))}
                className={`${fieldClass} font-mono tabular-nums`}
              />
            </div>

            <div>
              <label className={labelClass}>主游戏端口</label>
              <input
                type="number"
                min={1024}
                max={65535}
                value={cfg.port}
                onChange={(e) => updateField("port", Number(e.target.value) || defaultPortForGame(game))}
                className={`${fieldClass} font-mono tabular-nums`}
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[var(--site-ink)]">
                <input
                  type="checkbox"
                  checked={cfg.modHeavy}
                  onChange={(e) => updateField("modHeavy", e.target.checked)}
                  className="h-4 w-4 rounded border-[var(--site-border)] accent-[var(--site-accent)]"
                />
                <span>安装较多模组 / 整合包（影响内存评估）</span>
              </label>
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--site-border)] pt-5">
            {game === "palworld" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>经验倍率 (ExpRate)</label>
                  <input
                    type="number"
                    step="0.5"
                    min={0.1}
                    max={20}
                    value={cfg.palExpRate}
                    onChange={(e) => updateField("palExpRate", Number(e.target.value) || 1)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>捕获倍率 (PalCaptureRate)</label>
                  <input
                    type="number"
                    step="0.5"
                    min={0.5}
                    max={5}
                    value={cfg.palCaptureRate}
                    onChange={(e) => updateField("palCaptureRate", Number(e.target.value) || 1)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>采集倍率 (CollectionDropRate)</label>
                  <input
                    type="number"
                    step="0.5"
                    min={0.5}
                    max={10}
                    value={cfg.palDropRate}
                    onChange={(e) => updateField("palDropRate", Number(e.target.value) || 1)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>巨大蛋孵化时间（小时）</label>
                  <input
                    type="number"
                    step="1"
                    min={0}
                    max={72}
                    value={cfg.palEggHours}
                    onChange={(e) => updateField("palEggHours", Math.max(0, Number(e.target.value) || 0))}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>死亡惩罚 (DeathPenalty)</label>
                  <select
                    value={cfg.palDeathPenalty}
                    onChange={(e) => updateField("palDeathPenalty", e.target.value as GameConfigState["palDeathPenalty"])}
                    className={fieldClass}
                  >
                    <option value="None">不掉落 (None)</option>
                    <option value="Item">仅掉背包物品 (Item)</option>
                    <option value="ItemAndEquipment">掉物品和装备 (ItemAndEquipment)</option>
                    <option value="All">全掉落含帕鲁 (All)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>最大据点数量 (BaseCampMaxNum)</label>
                  <input
                    type="number"
                    min={16}
                    max={512}
                    value={cfg.palBaseCampMax}
                    onChange={(e) => updateField("palBaseCampMax", Number(e.target.value) || 128)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[var(--site-ink)]">
                  <input
                    type="checkbox"
                    checked={cfg.palInvader}
                    onChange={(e) => updateField("palInvader", e.target.checked)}
                    className="h-4 w-4 accent-[var(--site-accent)]"
                  />
                  <span>开启据点袭击事件</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[var(--site-ink)]">
                  <input
                    type="checkbox"
                    checked={cfg.palPvP}
                    onChange={(e) => updateField("palPvP", e.target.checked)}
                    className="h-4 w-4 accent-[var(--site-accent)]"
                  />
                  <span>允许玩家间伤害 (PvP)</span>
                </label>
              </div>
            )}

            {game === "seven-days-to-die" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>游戏难度 (0-5)</label>
                  <select
                    value={cfg.sdDifficulty}
                    onChange={(e) => updateField("sdDifficulty", Number(e.target.value))}
                    className={fieldClass}
                  >
                    <option value={0}>0 · 拾荒者（最简单）</option>
                    <option value={1}>1 · 冒险者</option>
                    <option value={2}>2 · 流浪者（默认）</option>
                    <option value={3}>3 · 战士</option>
                    <option value={4}>4 · 生存专家</option>
                    <option value={5}>5 · 疯狂</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>24 小时现实分钟数</label>
                  <input
                    type="number"
                    min={10}
                    max={120}
                    value={cfg.sdDayLength}
                    onChange={(e) => updateField("sdDayLength", Number(e.target.value) || 60)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>经验倍率 (%)</label>
                  <input
                    type="number"
                    step={25}
                    min={25}
                    max={300}
                    value={cfg.sdXpMultiplier}
                    onChange={(e) => updateField("sdXpMultiplier", Number(e.target.value) || 100)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>搜刮物资丰度 (%)</label>
                  <input
                    type="number"
                    step={25}
                    min={25}
                    max={300}
                    value={cfg.sdLootAbundance}
                    onChange={(e) => updateField("sdLootAbundance", Number(e.target.value) || 100)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>血月间隔天数 (0 关闭)</label>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={cfg.sdBloodMoonFreq}
                    onChange={(e) => updateField("sdBloodMoonFreq", Math.max(0, Number(e.target.value) || 0))}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>血月单人最大同屏僵尸</label>
                  <input
                    type="number"
                    min={4}
                    max={64}
                    value={cfg.sdBloodMoonCount}
                    onChange={(e) => updateField("sdBloodMoonCount", Number(e.target.value) || 8)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>死亡掉落规则</label>
                  <select
                    value={cfg.sdDropOnDeath}
                    onChange={(e) => updateField("sdDropOnDeath", Number(e.target.value))}
                    className={fieldClass}
                  >
                    <option value={0}>0 · 不掉落</option>
                    <option value={1}>1 · 全部掉落</option>
                    <option value={2}>2 · 仅掉快捷栏</option>
                    <option value={3}>3 · 仅掉背包</option>
                  </select>
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[var(--site-ink)]">
                    <input
                      type="checkbox"
                      checked={cfg.sdEacEnabled}
                      onChange={(e) => updateField("sdEacEnabled", e.target.checked)}
                      className="h-4 w-4 accent-[var(--site-accent)]"
                    />
                    <span>开启 EAC 反作弊（装 Mod 建议关闭）</span>
                  </label>
                </div>
              </div>
            )}

            {game === "soulmask" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Steam 查询端口 (QueryPort)</label>
                  <input
                    type="number"
                    min={1024}
                    max={65535}
                    value={cfg.smQueryPort}
                    onChange={(e) => updateField("smQueryPort", Number(e.target.value) || 27015)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>GM 管理员密码 (-adminpsw)</label>
                  <input
                    type="text"
                    value={cfg.smAdminPassword}
                    placeholder="选填"
                    onChange={(e) => updateField("smAdminPassword", e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>自动存档间隔（分钟）</label>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    value={cfg.smSaveMinutes}
                    onChange={(e) => updateField("smSaveMinutes", Number(e.target.value) || 10)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>自动备份间隔（分钟）</label>
                  <input
                    type="number"
                    min={5}
                    max={360}
                    value={cfg.smBackupMinutes}
                    onChange={(e) => updateField("smBackupMinutes", Number(e.target.value) || 30)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>玩法倍率倾向</label>
                  <select
                    value={cfg.smPreset}
                    onChange={(e) => updateField("smPreset", e.target.value as GameConfigState["smPreset"])}
                    className={fieldClass}
                  >
                    <option value="casual">好友休闲开荒（建议 2x 经验采集）</option>
                    <option value="standard">官方标准生存（1x 原汁原味）</option>
                    <option value="boosted">高倍爽玩（3x 经验采集与加速制造）</option>
                  </select>
                </div>
              </div>
            )}

            {game === "minecraft" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>游戏模式 (gamemode)</label>
                  <select
                    value={cfg.mcGamemode}
                    onChange={(e) => updateField("mcGamemode", e.target.value as GameConfigState["mcGamemode"])}
                    className={fieldClass}
                  >
                    <option value="survival">生存 (survival)</option>
                    <option value="creative">创造 (creative)</option>
                    <option value="adventure">冒险 (adventure)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>世界难度 (difficulty)</label>
                  <select
                    value={cfg.mcDifficulty}
                    onChange={(e) => updateField("mcDifficulty", e.target.value as GameConfigState["mcDifficulty"])}
                    className={fieldClass}
                  >
                    <option value="peaceful">和平 (peaceful)</option>
                    <option value="easy">简单 (easy)</option>
                    <option value="normal">普通 (normal)</option>
                    <option value="hard">困难 (hard)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>视距区块 (view-distance)</label>
                  <input
                    type="number"
                    min={4}
                    max={24}
                    value={cfg.mcViewDistance}
                    onChange={(e) => updateField("mcViewDistance", Number(e.target.value) || 10)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>模拟距离 (simulation-distance)</label>
                  <input
                    type="number"
                    min={4}
                    max={16}
                    value={cfg.mcSimDistance}
                    onChange={(e) => updateField("mcSimDistance", Number(e.target.value) || 8)}
                    className={`${fieldClass} font-mono tabular-nums`}
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[var(--site-ink)]">
                  <input
                    type="checkbox"
                    checked={cfg.mcOnlineMode}
                    onChange={(e) => updateField("mcOnlineMode", e.target.checked)}
                    className="h-4 w-4 accent-[var(--site-accent)]"
                  />
                  <span>正版验证 (online-mode)</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[var(--site-ink)]">
                  <input
                    type="checkbox"
                    checked={cfg.mcPvp}
                    onChange={(e) => updateField("mcPvp", e.target.checked)}
                    className="h-4 w-4 accent-[var(--site-accent)]"
                  />
                  <span>允许 PvP 伤害</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[var(--site-ink)]">
                  <input
                    type="checkbox"
                    checked={cfg.mcWhitelist}
                    onChange={(e) => updateField("mcWhitelist", e.target.checked)}
                    className="h-4 w-4 accent-[var(--site-accent)]"
                  />
                  <span>启用白名单 (white-list)</span>
                </label>
              </div>
            )}
          </div>
        </section>

        {/* Right: Hardware estimate + generated config preview */}
        <section className="space-y-6 lg:sticky lg:top-24 lg:col-span-6">
          <div className="rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6">
            <h2 className="text-[15px] font-semibold text-[var(--site-ink)]">
              实时硬件与网络评估（{cfg.maxPlayers} 人{cfg.modHeavy ? " · 含 Mod" : ""}）
            </h2>

            <dl className="mt-4 grid grid-cols-2 gap-4 border-y border-[var(--site-border)] py-4 sm:grid-cols-4">
              <div>
                <dt className="text-[12px] text-[var(--site-ink-muted)]">独立服内存</dt>
                <dd className="mt-1 font-mono text-[18px] font-bold tabular-nums text-[var(--site-ink)]">
                  {estimate.dedicatedRamGB} GB
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--site-ink-muted)]">本机同玩内存</dt>
                <dd className="mt-1 font-mono text-[18px] font-bold tabular-nums text-[var(--site-accent)]">
                  {estimate.cohostRamGB} GB
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--site-ink-muted)]">建议 CPU</dt>
                <dd className="mt-1 font-mono text-[18px] font-bold tabular-nums text-[var(--site-ink)]">
                  {estimate.cpuCores} 核+
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--site-ink-muted)]">预计上行带宽</dt>
                <dd className="mt-1 font-mono text-[18px] font-bold tabular-nums text-[var(--site-ink)]">
                  {estimate.uploadMbps} Mbps
                </dd>
              </div>
            </dl>

            <div className="mt-3.5 space-y-1.5 text-[12.5px] leading-relaxed text-[var(--site-ink-muted)]">
              <p>
                <span className="font-medium text-[var(--site-ink)]">需放行端口：</span>
                <span className="font-mono text-[var(--site-ink)]">{meta.portsSummary(cfg)}</span>
              </p>
              <p>{estimate.memoryNote}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-mono text-[14px] font-semibold text-[var(--site-ink)]">
                  {meta.fileName}
                </h2>
                <p className="mt-0.5 truncate text-[12px] text-[var(--site-ink-muted)]">
                  放置路径：{meta.filePathHint}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-umami-event="tool-config-copy"
                  data-umami-event-game={game}
                  onClick={() => void handleCopy()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--site-border)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--site-ink)] transition-colors hover:border-[var(--site-accent)]/50 hover:text-[var(--site-accent)]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "已复制" : "复制"}</span>
                </button>
                <button
                  type="button"
                  data-umami-event="tool-config-download"
                  data-umami-event-game={game}
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--site-accent)] px-3.5 py-1.5 text-[12.5px] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden />
                  <span>下载文件</span>
                </button>
              </div>
            </div>

            <pre className="mt-4 max-h-[340px] overflow-auto rounded-xl border border-[var(--site-border)] bg-[var(--site-surface-subtle)] p-4 font-mono text-[12px] leading-relaxed text-[var(--site-ink)]">
              <code>{output}</code>
            </pre>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--site-border)] pt-4 text-[13px]">
              <span className="text-[var(--site-ink-muted)]">
                不想手动改配置文件和折腾公网端口映射？
              </span>
              <div className="flex flex-wrap items-center gap-4 font-semibold">
                <Link
                  href={meta.docHref}
                  data-umami-event="tool-config-to-guide"
                  data-umami-event-game={game}
                  className="inline-flex items-center gap-1 text-[var(--site-ink)] transition-colors hover:text-[var(--site-accent)] hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden />
                  <span>{meta.name}开服教程</span>
                </Link>
                <Link
                  href="/changelog"
                  data-umami-event="tool-config-to-desktop"
                  data-umami-event-game={game}
                  className="inline-flex items-center gap-1 text-[var(--site-accent)] hover:underline"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden />
                  <span>免费下载桌面端</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
