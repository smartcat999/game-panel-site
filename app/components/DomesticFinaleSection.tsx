"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download, Server } from "lucide-react";
import { SITE_LINKS } from "@/app/lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B8DFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0F1A]";

export default function DomesticFinaleSection({ windowsUrl }: { windowsUrl: string }) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0C0F1A] py-20 text-[#E8ECF8] sm:py-24">
      {/* Restrained cobalt radial aurora */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/2 h-[420px] w-[520px] -translate-y-1/2 rounded-full bg-[#2B3AE8]/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[280px] w-[360px] rounded-full bg-[#38BDF8]/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        {/* Left Glowing Domestic Acceleration Topology */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121728]/90 p-6 sm:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage: "radial-gradient(rgba(123,141,255,0.45) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-xl border border-white/[0.1] bg-[#171E34]/90 p-3.5">
                <div className="text-[11.5px] font-medium text-[#7B8DFF]">官网同域直链</div>
                <div className="mt-1 font-mono text-[13px] font-semibold text-white">
                  gamepanel.site
                </div>
                <div className="mt-1 text-[12px] text-[#929EB8]">安装包与安装脚本国内直下</div>
              </div>

              <div className="rounded-xl border border-white/[0.1] bg-[#171E34]/90 p-3.5">
                <div className="text-[11.5px] font-medium text-[#38BDF8]">国内容器镜像</div>
                <div className="mt-1 font-mono text-[13px] font-semibold text-white">
                  阿里云杭州仓库
                </div>
                <div className="mt-1 text-[12px] text-[#929EB8]">41 款游戏镜像免代理拉取</div>
              </div>
            </div>

            {/* Animated light connector */}
            <div className="relative z-10 my-4 flex justify-center">
              <svg viewBox="0 0 320 56" fill="none" className="h-14 w-full max-w-[320px]" aria-hidden>
                <path d="M 64 4 C 64 34, 160 22, 160 52" stroke="rgba(123,141,255,0.35)" strokeWidth="2" />
                <path d="M 256 4 C 256 34, 160 22, 160 52" stroke="rgba(56,189,248,0.35)" strokeWidth="2" />
                {!reduce && (
                  <>
                    <circle r="3.5" fill="#7B8DFF">
                      <animateMotion dur="2s" repeatCount="indefinite" path="M 64 4 C 64 34, 160 22, 160 52" />
                    </circle>
                    <circle r="3.5" fill="#38BDF8">
                      <animateMotion dur="2.2s" begin="0.6s" repeatCount="indefinite" path="M 256 4 C 256 34, 160 22, 160 52" />
                    </circle>
                  </>
                )}
              </svg>
            </div>

            {/* Destination Host Card */}
            <div className="relative z-10 flex items-center justify-between gap-4 rounded-xl border border-[#7B8DFF]/35 bg-[#192240]/95 p-4 shadow-[0_0_32px_-12px_rgba(43,58,232,0.55)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2B3AE8] text-white">
                  <Server className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <div className="text-[14.5px] font-semibold text-white">你的电脑 / NAS / 云服务器</div>
                  <div className="mt-0.5 text-[12px] text-[#9BA7C4]">
                    开源可控 · 所有游戏进程与世界存档归你自己所有
                  </div>
                </div>
              </div>
              <span className="hidden shrink-0 font-mono text-[12px] font-semibold text-emerald-400 sm:inline">
                开箱即用
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Copy & Finale Actions */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: reduce ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <h2 className="text-3xl font-bold leading-[1.2] tracking-[-0.025em] text-white sm:text-[40px]">
            为国内玩家打造，
            <br />
            下载与开服都不卡顿
          </h2>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.7] text-[#9BA7C4]">
            桌面端安装包官网直下，服务器镜像默认走国内节点；代码与存档完全留在你自己的设备上，附带完整的局域网、异地组网与热门游戏图文教程。
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={windowsUrl}
              className={`inline-flex h-11 items-center gap-2 rounded-lg bg-[#2B3AE8] px-5 text-[14px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(43,58,232,0.85)] transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#3B4BF5] active:translate-y-0 active:scale-[0.98] ${focusRing}`}
            >
              <Download className="h-4 w-4" aria-hidden />
              <span>立即下载桌面版</span>
            </a>
            <Link
              href={SITE_LINKS.docs}
              className={`inline-flex h-11 items-center gap-1.5 rounded-lg border border-white/[0.16] bg-white/[0.04] px-5 text-[14px] font-semibold text-[#E8ECF8] transition-[transform,background-color,border-color] duration-150 hover:border-white/30 hover:bg-white/[0.08] active:scale-[0.98] ${focusRing}`}
            >
              <span>浏览图文文档</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
