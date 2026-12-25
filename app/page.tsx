import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import HeroEditorialStage from "./components/HeroEditorialStage";
import GameShowcaseGrid from "./components/GameShowcaseGrid";
import QuickStartClosing from "./components/QuickStartClosing";
import { WinterEventPosters } from "./components/EventShowcaseCards";
import { FeedbackButton } from "./components/FeedbackModal";
import { getAllReleases } from "./changelog/_lib/releases";
import { getAnnouncementMeta, getLiveEvents } from "./lib/catalog";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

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
    <div className="min-h-[100dvh] bg-[var(--site-bg)] text-[var(--site-ink)] antialiased transition-colors duration-200">
      <SiteHeader />

      <main>
        <HeroEditorialStage
          announcement={announcement}
          desktopVersion={desktopVersion}
          liteVersion={liteVersion}
          windowsUrl={windowsUrl}
          macosUrl={macosUrl}
        />

        {liveEvents.length > 0 && (
          <section className="mx-auto max-w-[1240px] px-5 pb-20 pt-2 sm:px-6">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--site-ink)] sm:text-4xl">
                当季活动
              </h2>
              <div className="flex items-center gap-4">
                <FeedbackButton
                  label="活动纠错"
                  defaultCategory="event"
                  defaultPageLabel="首页 · 当季活动"
                />
                <span aria-hidden className="h-3.5 w-px bg-[var(--site-border)]" />
                <Link
                  href="/events"
                  className={`inline-flex items-center gap-1 text-sm font-semibold text-[var(--site-accent)] transition-colors hover:underline ${focusRing}`}
                >
                  <span>全部活动与工具</span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>

            <WinterEventPosters />
          </section>
        )}

        <GameShowcaseGrid />

        <QuickStartClosing
          desktopVersion={desktopVersion}
          liteVersion={liteVersion}
          windowsUrl={windowsUrl}
          macosUrl={macosUrl}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
