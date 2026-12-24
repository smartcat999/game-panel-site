"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { FEATURED_GAMES, SITE_LINKS, type FeaturedGamePoster } from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F7FD]";

/** Resting 3D perspective fan per column index (0..4) for 5-col desktop rows */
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
        delay: reduce ? 0 : Math.min(colIdx * 0.055, 0.24),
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
        className={`group block rounded-2xl border bg-white p-1.5 transition-[transform,box-shadow,border-color] duration-300 ease-out ${focusRing} ${
          hover
            ? "border-[#B8C4F6] shadow-[0_24px_46px_-18px_rgba(43,58,232,0.34),0_8px_20px_-10px_rgba(20,22,31,0.18)]"
            : "border-[#E3E7F5] shadow-[0_14px_30px_-18px_rgba(20,22,31,0.24)]"
        }`}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-[12px] bg-[#DCE3FF]">
          <Image
            src={game.cover}
            alt={game.name}
            fill
            sizes="(min-width: 1024px) 240px, (min-width: 640px) 42vw, 72vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />

          {/* Dynamic cursor-reactive specular glass sheen */}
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

          {/* Subtle dark vignette for legibility */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_44%,rgba(10,12,24,0.86)_100%)]" />

          {/* Bottom overlay with ready status & title */}
          <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0C0F1A]/65 px-2 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>开箱即玩</span>
            </div>
            <div className="text-[16px] font-bold leading-snug tracking-tight">{game.name}</div>
            <div className="mt-0.5 flex items-center justify-between gap-2 text-[12px] text-white/75">
              <span>{game.tag}</span>
              {game.docHref && (
                <span className="inline-flex items-center gap-0.5 font-medium text-[#A5B4FC] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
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

  return (
    <section
      id="games"
      className="relative scroll-mt-24 overflow-x-clip pb-28 pt-10"
    >
      {/* Subtle architectural grid backdrop matching the visual concept */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(180deg,transparent_0%,#000_18%,#000_82%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(43,58,232,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(43,58,232,0.06) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-baseline justify-between gap-4"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#14161F] sm:text-4xl">
              41 款热门游戏，开箱即玩
            </h2>
            <p className="mt-2 text-[15px] text-[#5B6075]">
              31 款内置 Modrinth 与创意工坊一键模组，全中文可视化参数设置
            </p>
          </div>
          <Link
            href={SITE_LINKS.docs}
            className={`inline-flex items-center gap-1 text-sm font-semibold text-[#2B3AE8] transition-colors hover:text-[#1D2AC2] ${focusRing}`}
          >
            <span>查看开服教程</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </motion.div>

        <div className="-mx-6 mt-10 grid snap-x snap-mandatory auto-cols-[72%] grid-flow-col gap-5 overflow-x-auto px-6 pb-8 pt-3 sm:auto-cols-[42%] lg:mx-0 lg:grid-flow-row lg:grid-cols-5 lg:gap-x-5 lg:gap-y-7 lg:overflow-visible lg:px-0">
          {FEATURED_GAMES.map((game, idx) => (
            <DepthGameCard key={game.id} game={game} idx={idx} reduce={reduce} />
          ))}
        </div>
      </div>
    </section>
  );
}
