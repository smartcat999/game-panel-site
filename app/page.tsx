import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import InstallCommandBar from "./components/InstallCommandBar";
import HomeHeroIsland from "./components/HomeHeroIsland";
import DstWinterDiorama from "./components/DstWinterDiorama";
import {
  FEATURED_GAMES,
  getAnnouncementMeta,
  getLiveEvents,
  SITE_LINKS,
} from "./lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export default function HomePage() {
  const announcement = getAnnouncementMeta();
  const liveEvents = getLiveEvents();
  const liveEvent = liveEvents[0];

  return (
    <div className="min-h-[100dvh] bg-[#F5F7FD] text-[#14161F] antialiased">
      <SiteHeader />

      <main>
        {/* ------------------------------------------------------------ hero */}
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#C9D4FF_0%,#DCE3FF_45%,#F5F7FD_100%)]">
          <div className="mx-auto grid min-h-[100dvh] max-w-[1240px] grid-cols-1 items-center gap-4 px-6 pb-10 pt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-20">
            <div className="relative z-10 max-w-[520px]">
              {announcement && (
                <Link
                  href={announcement.href}
                  className={`mb-6 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-3.5 py-1.5 text-[13px] font-semibold text-[#14161F] backdrop-blur-md transition-colors hover:bg-white ${focusRing}`}
                >
                  <span className="h-2 w-2 rounded-full bg-[#2B3AE8]" />
                  <span>{announcement.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#2B3AE8]" />
                </Link>
              )}

              <h1 className="text-[44px] font-bold leading-[1.1] tracking-tight sm:text-[56px] lg:text-[64px]">
                开一台游戏服，
                <br />
                只要十秒
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#3D4258]">
                33 款联机游戏开源自托管，创意工坊直装，存档自动备份。
              </p>

              <InstallCommandBar />
            </div>

            <div className="relative h-[440px] sm:h-[540px] lg:h-[700px] lg:-mr-10 [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]">
              <HomeHeroIsland />
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- events (front-and-center right below Hero) */}
        {liveEvent && (
          <section className="mx-auto max-w-[1240px] px-6 pb-20 pt-2">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">当季活动</h2>
              <Link
                href="/events"
                className={`inline-flex items-center gap-1 text-sm font-semibold text-[#2B3AE8] transition-colors hover:text-[#1D2AC2] ${focusRing}`}
              >
                <span>全部活动与工具</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {liveEvents.length === 1 ? (
              <Link
                href={liveEvent.href}
                className={`group grid grid-cols-1 items-center gap-8 rounded-[24px] border border-[#DCE3FB] bg-white p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#BAC8FA] hover:shadow-[0_18px_40px_-28px_rgba(43,58,232,0.35)] sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 ${focusRing}`}
              >
                <div>
                  <p className="text-sm font-semibold text-[#2B3AE8]">{liveEvent.gameName}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#14161F] sm:text-3xl">
                    {liveEvent.title}
                  </h3>
                  <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-[#5B6075]">
                    {liveEvent.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B3AE8]">
                    <span>{liveEvent.actionLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
                <DstWinterDiorama compact />
              </Link>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {liveEvents.map((ev) => (
                  <Link
                    key={ev.id}
                    href={ev.href}
                    className={`group flex flex-col justify-between rounded-[24px] border border-[#DCE3FB] bg-white p-7 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#BAC8FA] ${focusRing}`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#2B3AE8]">{ev.gameName}</p>
                      <h3 className="mt-2 text-xl font-bold text-[#14161F]">{ev.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5B6075]">{ev.summary}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B3AE8]">
                      <span>{ev.actionLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ----------------------------------------------------------- games */}
        <section id="games" className="mx-auto max-w-[1240px] scroll-mt-24 px-6 pb-24 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">内置 33 款热门游戏</h2>
            <a
              href={SITE_LINKS.gameGuides}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 text-sm font-semibold text-[#2B3AE8] transition-colors hover:text-[#1D2AC2] ${focusRing}`}
            >
              <span>全部支持清单</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="-mx-6 mt-10 grid snap-x snap-mandatory auto-cols-[72%] grid-flow-col gap-5 overflow-x-auto px-6 pb-4 sm:auto-cols-[42%] lg:mx-0 lg:grid-flow-row lg:grid-cols-5 lg:overflow-visible lg:px-0">
            {FEATURED_GAMES.map((game) => (
              <a
                key={game.id}
                href={SITE_LINKS.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative aspect-[3/4] snap-start overflow-hidden rounded-[24px] bg-[#DCE3FF] text-left transition-transform duration-300 hover:-translate-y-1 ${focusRing}`}
              >
                <Image
                  src={game.cover}
                  alt={game.name}
                  fill
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 42vw, 72vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(10,12,24,0.78)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="text-lg font-bold">{game.name}</div>
                  <div className="mt-0.5 text-xs text-white/80">{game.tag}</div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* -------------------------------------------------------- features */}
        <section className="mx-auto max-w-[1240px] px-6 pb-24">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">开完服，剩下的交给我们</h2>

          <div className="mt-10 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
            <article className="relative flex min-h-[400px] flex-col overflow-hidden rounded-[24px] bg-[#CDDAFD] lg:col-span-7 lg:row-span-2">
              <div className="relative z-10 p-8 sm:p-10">
                <h3 className="text-2xl font-bold sm:text-[28px]">存档自动备份，误删也能找回</h3>
                <p className="mt-3 max-w-[38ch] text-base leading-relaxed text-[#3D4258]">
                  内嵌对象存储一键备份与回档，饥荒主世界与洞穴自动同步落盘。
                </p>
              </div>
              <div className="relative mt-auto h-[280px] sm:h-[360px]">
                <Image
                  src="/landing/features/backup.jpg"
                  alt="打开的宝箱与漂浮存档方块"
                  fill
                  sizes="(min-width: 1024px) 680px, 100vw"
                  className="object-cover object-[50%_60%]"
                />
              </div>
            </article>

            <article className="relative flex items-center gap-6 overflow-hidden rounded-[24px] bg-[#C9D7FA] p-6 sm:p-8 lg:col-span-5">
              <div className="relative h-28 w-28 shrink-0 sm:h-32 sm:w-32">
                <Image
                  src="/landing/features/console.jpg"
                  alt="浏览器终端与配置面板"
                  fill
                  sizes="144px"
                  className="scale-[1.35] object-cover [mask-image:radial-gradient(closest-side,#000_62%,transparent)]"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold">浏览器直接管服</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#3D4258]">
                  实时控制台、可视化改配置、创意工坊免 Key 直装。
                </p>
              </div>
            </article>

            <article className="relative flex items-center gap-6 overflow-hidden rounded-[24px] bg-[#B3C5F1] p-6 sm:p-8 lg:col-span-5">
              <div className="relative h-28 w-28 shrink-0 sm:h-32 sm:w-32">
                <Image
                  src="/landing/features/connect.jpg"
                  alt="光桥相连的联机岛屿"
                  fill
                  sizes="144px"
                  className="scale-[1.25] object-cover [mask-image:radial-gradient(closest-side,#000_62%,transparent)]"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold">专属链接，好友直连</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#2E3450]">
                  一键生成联机邀请卡片，复制地址就能进服。
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
