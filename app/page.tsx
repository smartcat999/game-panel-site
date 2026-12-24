import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import HomeHeroIsland from "./components/HomeHeroIsland";
import HeroSeasonalCanvas from "./components/HeroSeasonalCanvas";
import HeroLaunchPanel from "./components/HeroLaunchPanel";
import InteractiveProductStage from "./components/InteractiveProductStage";
import GameShowcaseGrid from "./components/GameShowcaseGrid";
import DomesticFinaleSection from "./components/DomesticFinaleSection";
import { WinterEventPosters } from "./components/EventShowcaseCards";
import { getAllReleases } from "./changelog/_lib/releases";
import { getAnnouncementMeta, getLiveEvents } from "./lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export default function HomePage() {
  const announcement = getAnnouncementMeta();
  const liveEvents = getLiveEvents();
  const { latestDesktop, latestLite } = getAllReleases();

  const desktopVersion = latestDesktop?.version || "v0.2.1";
  const liteVersion = latestLite?.version || "v2.2.1";
  const windowsUrl =
    latestDesktop?.windowsUrl ||
    "https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-windows-amd64.exe";
  const macosUrl =
    latestDesktop?.macosUrl ||
    "https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-darwin-arm64.dmg";

  return (
    <div className="min-h-[100dvh] bg-[#F5F7FD] text-[#14161F] antialiased">
      <SiteHeader />

      <main>
        {/* Act 1: Full-width Header + Alive 3D Voxel Hero */}
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#C9D4FF_0%,#DCE3FF_45%,#F5F7FD_100%)]">
          <HeroSeasonalCanvas />
          <div className="mx-auto grid min-h-[100dvh] max-w-[1240px] grid-cols-1 items-center gap-4 px-6 pb-10 pt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-20">
            <HeroLaunchPanel
              announcement={announcement}
              desktopVersion={desktopVersion}
              liteVersion={liteVersion}
              windowsUrl={windowsUrl}
              macosUrl={macosUrl}
            />

            <div className="relative h-[440px] sm:h-[540px] lg:h-[700px] lg:-mr-10 [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]">
              <HomeHeroIsland />
            </div>
          </div>
        </section>

        {/* Live Seasonal Events */}
        {liveEvents.length > 0 && (
          <section className="mx-auto max-w-[1240px] px-6 pb-20 pt-2">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">当季活动</h2>
              <Link
                href="/events"
                className={`inline-flex items-center gap-1 text-sm font-semibold text-[#2B3AE8] transition-colors hover:text-[#1D2AC2] ${focusRing}`}
              >
                <span>全部活动与工具</span>
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>

            <WinterEventPosters />
          </section>
        )}

        {/* Act 2: Interactive Live Product Playground */}
        <InteractiveProductStage />

        {/* Act 3: 41-Game Depth Showcase */}
        <GameShowcaseGrid />

        {/* Act 4: Full-Bleed Deep Cobalt Space Finale */}
        <DomesticFinaleSection windowsUrl={windowsUrl} />
      </main>

      <SiteFooter />
    </div>
  );
}
