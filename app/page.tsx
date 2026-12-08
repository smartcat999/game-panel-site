import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Box,
  HardDriveDownload,
  Puzzle,
} from "lucide-react";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import InstallCommandBar from "./components/InstallCommandBar";
import HomeHeroIsland from "./components/HomeHeroIsland";
import {
  getAnnouncementMeta,
  getLiveEvents,
  SITE_LINKS,
  SUPPORTED_GAME_GROUPS,
} from "./lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

const PILLARS = [
  {
    icon: Box,
    title: "33+ 款游戏声明式模板",
    desc: "内置 Minecraft、幻兽帕鲁、饥荒联机版、泰拉瑞亚、CS2、腐蚀等 33 款主流游戏与 8 款 Wine 专服，并支持任意自定义容器镜像。",
  },
  {
    icon: Puzzle,
    title: "22 款多源模组与工坊直装",
    desc: "原生对接 Steam 创意工坊（免 Key 粘贴链接即可）、Modrinth、Thunderstore、Oxide、Factorio Mod Portal，内容寻址缓存秒级分发。",
  },
  {
    icon: HardDriveDownload,
    title: "内嵌 S3 自动备份与双分片保护",
    desc: "内置 SeaweedFS 对象存储一键备份与回档；饥荒主世界 + 洞穴备份前自动执行 c_save() 并确认落盘，防止回档损坏世界。",
  },
  {
    icon: Blocks,
    title: "Go 1.26 + Next.js 15 轻量底座",
    desc: "类 Kubernetes 声明式控制平面 + Docker 隔离运行时，全套底座约 600 MiB 内存，国内服务器直连阿里云公共镜像高速部署。",
  },
];

export default function HomePage() {
  const announcement = getAnnouncementMeta();
  const liveCount = getLiveEvents().length;

  return (
    <div className="min-h-[100dvh] bg-[#F5F7FD] text-[#14161F]">
      <SiteHeader />

      {/* ------------------------------------------------------------ hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#C9D4FF_0%,#E3EAFF_48%,#F5F7FD_100%)] pb-14 pt-28 sm:pt-32">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 px-6 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-6">
          <div className="min-w-0">
            {announcement && (
              <Link
                href={announcement.href}
                className={`mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#2B3AE8]/18 bg-white/85 py-1.5 pl-2 pr-3.5 text-[13px] shadow-[0_6px_22px_-12px_rgba(43,58,232,0.3)] backdrop-blur-md transition-[border-color,background-color] hover:border-[#2B3AE8]/40 hover:bg-white ${focusRing}`}
              >
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-bold text-[#2B3AE8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2B3AE8]" />
                  <span>{announcement.badge}</span>
                </span>
                <span className="truncate font-medium text-[#49506A]">{announcement.label}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#2B3AE8]" />
              </Link>
            )}

            <h1 className="text-[42px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#14161F] sm:text-[56px]">
              开源游戏服面板，
              <br />
              一条命令开跑
            </h1>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#49506A] sm:text-[17px]">
              GamePanel Lite 是面向个人服主与联机团队的开源容器化游戏管理面板。内置可视化参数表单、创意工坊直装、Web 终端与自动存档备份。
            </p>

            <InstallCommandBar />

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full bg-[#2B3AE8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(43,58,232,0.85)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#2230D0] ${focusRing}`}
              >
                <span>GitHub 开源仓库</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_LINKS.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full border border-[#14161F]/15 bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#14161F] backdrop-blur-md transition-colors hover:border-[#14161F]/35 hover:bg-white ${focusRing}`}
              >
                <span>打开在线演示</span>
                <ArrowUpRight className="h-4 w-4 text-[#5B6075]" />
              </a>
            </div>
          </div>

          <div className="h-[360px] w-full sm:h-[460px] lg:h-[520px]">
            <HomeHeroIsland />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- real demo preview */}
      <section className="mx-auto max-w-[1240px] px-6 py-16">
        <div className="overflow-hidden rounded-[28px] border border-[#DCE3FB] bg-white p-3 shadow-[0_24px_60px_-42px_rgba(43,58,232,0.28)] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 sm:px-3 sm:pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E3E6F2]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E3E6F2]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E3E6F2]" />
              <span className="ml-2 text-xs font-medium text-[#5B6075]">
                GamePanel Lite {SITE_LINKS.version} · 泰拉瑞亚模组服从预热到备份实操预览
              </span>
            </div>
            <a
              href={SITE_LINKS.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B3AE8] hover:text-[#1D2AC2]"
            >
              <span>访问 dev.gamepanel.site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <a
            href={SITE_LINKS.demoVideo}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-[20px] border border-[#E7EBF7] bg-[#F5F7FD]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/demo-cover.jpg"
              alt="GamePanel Lite 控制台实机界面预览"
              className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.01]"
            />
          </a>
        </div>

        {/* 4 Engineering Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[22px] border border-[#E3E6F2] bg-white p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#2B3AE8]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#14161F]">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5B6075]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------- supported games */}
      <section id="games" className="mx-auto max-w-[1240px] px-6 py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#14161F]">
              内置 33+ 款主流多人联机游戏
            </h2>
            <p className="mt-2 text-base text-[#5B6075]">
              每款均由单个声明式 YAML 清单维护，预装服务端、中文配置表单与推荐规格，欢迎通过 PR 扩展新游戏。
            </p>
          </div>
          <a
            href={SITE_LINKS.gameGuides}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#2B3AE8] hover:text-[#1D2AC2]"
          >
            <span>查看完整游戏清单与指南</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {SUPPORTED_GAME_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-[24px] border border-[#E3E6F2] bg-white p-6"
            >
              <h3 className="text-sm font-bold tracking-wide text-[#2B3AE8]">{group.category}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#32374A]">
                {group.games.map((g) => (
                  <li key={g} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9C5F8]" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ----------------------------------------- understated community events band */}
      <section className="mx-auto max-w-[1240px] px-6 pb-20 pt-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-[#DCE3FB] bg-[linear-gradient(135deg,#FFFFFF_0%,#EEF2FF_100%)] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-bold tracking-[0.08em] text-[#2B3AE8]">
              COMMUNITY EVENTS & TOOLS
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14161F]">
              探索开源玩家活动与社区工具广场
            </h2>
            <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#5B6075]">
              除了游戏服面板，我们也持续为联机玩家打造免费的限时活动地图、3D 互动专题与实用配置脚本
              {liveCount > 0 ? `（当前有 ${liveCount} 项活动正在进行）` : ""}。
            </p>
          </div>
          <Link
            href="/events"
            className={`inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2B3AE8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(43,58,232,0.85)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#2230D0] ${focusRing}`}
          >
            <span>进入活动与工具广场</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
