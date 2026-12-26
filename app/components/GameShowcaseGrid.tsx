"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { useMemo, useState, type MouseEvent } from "react";
import { FEATURED_GAMES, SITE_LINKS, type FeaturedGamePoster } from "@/app/lib/catalog";
import {
  ALL_SUPPORTED_GAMES,
  SUPPORTED_GAME_CATEGORIES,
  type GameCategory,
} from "@/app/lib/supportedGames";

const SPRING = { type: "spring" as const, stiffness: 540, damping: 38 };
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

function restingPose(colIdx: number): { ry: number; rz: number; ty: number } {
  switch (colIdx) {
    case 0:
      return { ry: 9, rz: -1.4, ty: 8 };
    case 1:
      return { ry: 4.5, rz: -0.6, ty: 3 };
    case 2:
      return { ry: 0, rz: 0, ty: 0 };
    case 3:
      return { ry: -4.5, rz: 0.6, ty: 3 };
    default:
      return { ry: -9, rz: 1.4, ty: 8 };
  }
}

function DepthGameCard({
  game,
  idx,
  reduce,
}: {
  game: FeaturedGamePoster;
  idx: number;
  reduce: boolean | null;
}) {
  const colIdx = idx % 5;
  const rest = restingPose(colIdx);
  const href = game.docHref || SITE_LINKS.docs;

  const [hover, setHover] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
    });
  }

  function handleLeave() {
    setHover(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
  }

  const transformStyle = reduce
    ? undefined
    : hover
      ? `perspective(1000px) translateY(-10px) scale(1.035) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) rotateZ(0deg)`
      : `perspective(1000px) translateY(${rest.ty}px) rotateY(${rest.ry}deg) rotateZ(${rest.rz}deg)`;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.42,
        delay: reduce ? 0 : Math.min(colIdx * 0.05, 0.22),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`snap-start ${hover ? "relative z-20" : "relative z-10"}`}
    >
      <Link
        href={href}
        onMouseEnter={() => setHover(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: transformStyle,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className={`group block rounded-2xl border bg-[var(--site-bezel-bg)] p-1.5 transition-[transform,box-shadow,border-color] duration-300 ease-out ${focusRing} ${
          hover
            ? "border-[var(--site-border-strong)] shadow-[0_24px_46px_-18px_rgba(43,58,232,0.34),0_8px_20px_-10px_rgba(4,8,20,0.28)]"
            : "border-[var(--site-bezel-border)] shadow-[0_14px_30px_-18px_rgba(4,8,20,0.28)]"
        }`}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-[12px] bg-[#1D2542]">
          <Image
            src={game.cover}
            alt={game.name}
            fill
            sizes="(min-width: 1024px) 240px, (min-width: 640px) 42vw, 45vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />

          {!reduce && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: hover ? 1 : 0,
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.06) 36%, transparent 70%)`,
              }}
            />
          )}

          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_44%,rgba(10,12,24,0.86)_100%)]" />

          <div className="absolute inset-x-0 bottom-0 p-2.5 text-white sm:p-3.5">
            <div className="mb-2 hidden items-center gap-1.5 rounded-md border border-white/15 bg-[#0C0F1A]/65 px-2 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-md sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>开箱即玩</span>
            </div>
            <div className="truncate text-[14px] font-bold leading-snug tracking-tight sm:text-[16px]">
              {game.name}
            </div>
            <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-white/75 sm:text-[12px]">
              <span className="truncate">{game.tag}</span>
              {game.docHref && (
                <span className="hidden items-center gap-0.5 font-medium text-[#A5B4FC] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex">
                  教程
                  <ArrowRight className="h-3 w-3" aria-hidden />
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function GameShowcaseGrid() {
  const reduce = useReducedMotion();
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [showAllInTab, setShowAllInTab] = useState(false);
  const [category, setCategory] = useState<GameCategory>("all");
  const [query, setQuery] = useState("");

  const hasQuery = query.trim().length > 0;
  const isFiltering = hasQuery || category !== "all";
  const showFullList = catalogOpen || isFiltering;

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_SUPPORTED_GAMES.filter((g) => {
      if (category !== "all" && g.category !== category) return false;
      if (!q) return true;
      return g.name.toLowerCase().includes(q) || g.enName.toLowerCase().includes(q);
    });
  }, [category, query]);

  const INITIAL_ALL_LIMIT = 20;
  const shouldClampAll = category === "all" && !hasQuery && !showAllInTab;
  const visibleGames = shouldClampAll
    ? filteredGames.slice(0, INITIAL_ALL_LIMIT)
    : filteredGames;
  const remainingCount = filteredGames.length - visibleGames.length;

  return (
    <section id="games" className="relative scroll-mt-24 overflow-x-clip pb-24 pt-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(180deg,transparent_0%,#000_18%,#000_82%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--site-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--site-grid-line) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--site-ink)] sm:text-4xl">
              41 款热门游戏，开箱即玩
            </h2>
            <p className="mt-2 text-[15px] text-[var(--site-ink-muted)]">
              31 款内置 Modrinth 与创意工坊一键模组，另支持任意自定义 Docker 镜像
            </p>
          </div>

          <div className="relative w-full sm:w-[272px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--site-ink-subtle)]"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim().length > 0) setCatalogOpen(true);
              }}
              placeholder="搜游戏名，如 饥荒 / 帕鲁 / 七日杀..."
              aria-label="搜索支持的游戏"
              className={`h-9 w-full rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] pl-9 pr-3 text-[13.5px] text-[var(--site-ink)] placeholder:text-[var(--site-ink-subtle)] transition-colors focus:border-[var(--site-accent)] ${focusRing}`}
            />
          </div>
        </motion.div>

        {/* Keep featured covers permanently mounted so tab bar never jumps vertically */}
        <div className="-mx-5 mt-6 grid snap-x snap-mandatory auto-cols-[45%] grid-flow-col gap-3 overflow-x-auto px-5 pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 sm:auto-cols-[42%] sm:gap-5 sm:pb-6 sm:pt-3 lg:mx-0 lg:grid-flow-row lg:grid-cols-5 lg:gap-x-5 lg:gap-y-7 lg:overflow-visible lg:px-0">
          {FEATURED_GAMES.map((game, idx) => (
            <DepthGameCard key={game.id} game={game} idx={idx} reduce={reduce} />
          ))}
        </div>

        <div className="mt-4">
          <div className="flex flex-col sm:min-h-[44px] sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-3 sm:border-b sm:border-[var(--site-border-subtle)] sm:pb-2.5">
            <div
              role="tablist"
              aria-label="按游戏类型筛选"
              className="-mx-5 flex flex-nowrap items-center gap-5 overflow-x-auto border-b border-[var(--site-border-subtle)] px-5 pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:border-b-0 sm:px-0 sm:pb-0"
            >
              {SUPPORTED_GAME_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setCategory(cat.id);
                      setShowAllInTab(false);
                      setCatalogOpen(true);
                    }}
                    className={`relative shrink-0 whitespace-nowrap pb-1 text-[13.5px] transition-colors duration-150 ${focusRing} ${
                      active
                        ? "font-semibold text-[var(--site-ink)]"
                        : "font-medium text-[var(--site-ink-muted)] hover:text-[var(--site-ink)]"
                    }`}
                  >
                    <span>{cat.label}</span>
                    {active && (
                      <motion.span
                        layoutId="games-cat-line"
                        transition={reduce ? { duration: 0 } : SPRING}
                        aria-hidden
                        className="absolute inset-x-0 -bottom-[11px] h-0.5 bg-[var(--site-accent)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 flex h-7 w-full items-center justify-between gap-3 sm:mt-0 sm:w-auto sm:justify-end">
              {showFullList ? (
                <span className="text-[12.5px] tabular-nums text-[var(--site-ink-subtle)]">
                  共 {filteredGames.length} 款
                </span>
              ) : (
                <span className="text-[12.5px] text-[var(--site-ink-subtle)] sm:hidden">
                  全部支持清单
                </span>
              )}
              {isFiltering ? (
                <button
                  type="button"
                  onClick={() => {
                    setCategory("all");
                    setQuery("");
                    setShowAllInTab(false);
                  }}
                  className={`inline-flex h-7 items-center rounded-lg px-2.5 text-[13px] font-medium text-[var(--site-ink-muted)] transition-colors hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] ${focusRing}`}
                >
                  重置筛选
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setCatalogOpen((v) => !v);
                    setShowAllInTab(false);
                  }}
                  aria-expanded={showFullList}
                  className={`inline-flex h-7 items-center gap-1.5 rounded-lg px-2 text-[13px] font-semibold text-[var(--site-accent)] transition-colors hover:bg-[var(--site-accent-soft)] sm:px-2.5 ${focusRing}`}
                >
                  <span>{showFullList ? "收起完整清单" : "展开全部 41 款支持清单"}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${showFullList ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
              )}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {showFullList && (
              <motion.div
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="min-h-[320px] pt-4 sm:min-h-[404px] sm:pt-5"
              >
                {filteredGames.length === 0 ? (
                  <div className="flex min-h-[280px] items-center justify-center text-center text-[14px] text-[var(--site-ink-muted)]">
                    暂未找到「{query}」，也可以在 Lite 面板中直接通过「自定义容器镜像」运行任意专用服务端。
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-2 sm:gap-2.5 md:grid-cols-3 lg:grid-cols-4">
                      {visibleGames.map((game) => {
                        const inner = (
                          <div className="flex items-center justify-between gap-1.5 rounded-xl border border-[var(--site-border-subtle)] bg-[var(--site-surface)] px-2.5 py-2 transition-colors duration-150 hover:border-[var(--site-border-strong)] hover:bg-[var(--site-surface-subtle)] sm:gap-2 sm:px-3.5 sm:py-2.5">
                            <div className="min-w-0">
                              <div className="truncate text-[12.5px] font-semibold text-[var(--site-ink)] sm:text-[13.5px]">
                                {game.name}
                              </div>
                              <div className="hidden truncate text-[11.5px] text-[var(--site-ink-subtle)] sm:block">
                                {game.enName}
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                              {game.hasMods && (
                                <span className="rounded bg-[var(--site-accent-soft)] px-1 py-0.5 text-[10px] font-medium text-[var(--site-accent)] sm:px-1.5 sm:text-[11px]">
                                  模组
                                </span>
                              )}
                              {game.docHref && (
                                <ArrowRight className="h-3 w-3 text-[var(--site-accent)] sm:h-3.5 sm:w-3.5" aria-hidden />
                              )}
                            </div>
                          </div>
                        );

                        return game.docHref ? (
                          <Link key={game.id} href={game.docHref} className={focusRing}>
                            {inner}
                          </Link>
                        ) : (
                          <div key={game.id}>{inner}</div>
                        );
                      })}
                    </div>

                    {remainingCount > 0 && (
                      <div className="mt-4 flex justify-center">
                        <button
                          type="button"
                          onClick={() => setShowAllInTab(true)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] px-4 py-1.5 text-[13px] font-medium text-[var(--site-ink-body)] transition-colors hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)] ${focusRing}`}
                        >
                          <span>显示其余 {remainingCount} 款游戏</span>
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      </div>
                    )}
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
