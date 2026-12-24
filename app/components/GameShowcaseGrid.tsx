"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FEATURED_GAMES, SITE_LINKS } from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F7FD]";

export default function GameShowcaseGrid() {
  const reduce = useReducedMotion();

  return (
    <section id="games" className="mx-auto max-w-[1240px] scroll-mt-24 px-6 pb-24 pt-2">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-baseline justify-between gap-4"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#14161F] sm:text-4xl">
            内置 41 款热门联机游戏
          </h2>
          <p className="mt-2 text-[15px] text-[#5B6075]">
            涵盖 31 款一键模组 / 创意工坊支持与全中文可视化参数设置
          </p>
        </div>
        <Link
          href={SITE_LINKS.docs}
          className={`inline-flex items-center gap-1 text-sm font-semibold text-[#2B3AE8] transition-colors hover:text-[#1D2AC2] ${focusRing}`}
        >
          <span>查看热门游戏开服教程</span>
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </motion.div>

      <div className="-mx-6 mt-9 grid snap-x snap-mandatory auto-cols-[72%] grid-flow-col gap-4 overflow-x-auto px-6 pb-4 sm:auto-cols-[42%] lg:mx-0 lg:grid-flow-row lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {FEATURED_GAMES.map((game, idx) => {
          const href = game.docHref || SITE_LINKS.docs;
          return (
            <motion.div
              key={game.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.38,
                delay: reduce ? 0 : Math.min(idx * 0.04, 0.28),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="snap-start"
            >
              <Link
                href={href}
                className={`group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-[#DCE3F5] bg-[#DCE3FF] text-left shadow-[0_10px_24px_-18px_rgba(20,22,31,0.35)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#2B3AE8]/50 hover:shadow-[0_20px_38px_-18px_rgba(43,58,232,0.35)] ${focusRing}`}
              >
                <Image
                  src={game.cover}
                  alt={game.name}
                  fill
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 42vw, 72vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(10,12,24,0.84)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="text-[17px] font-bold leading-snug">{game.name}</div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-xs text-white/80">
                    <span>{game.tag}</span>
                    {game.docHref && (
                      <span className="inline-flex items-center gap-0.5 font-medium text-[#A5B4FC] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        教程
                        <ArrowRight className="h-3 w-3" aria-hidden />
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
