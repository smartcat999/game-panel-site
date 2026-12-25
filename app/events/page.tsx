import type { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import EventsCatalogClient from "@/app/components/EventsCatalogClient";

export const metadata: Metadata = {
  title: "活动与工具广场 — GamePanel 开源玩家社区",
  description:
    "GamePanel 开源社区维护的多游戏限时活动专题、全岛交互地图、3D 舞台与免费玩家工具。",
};

export default function EventsPage() {
  return (
    <div
      className="min-h-[100dvh] bg-[var(--site-bg)] text-[var(--site-ink)] transition-colors duration-200"
      style={{
        backgroundImage: "var(--site-hero-glow)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "100% 560px",
      }}
    >
      <SiteHeader />
      <main>
        <EventsCatalogClient />
      </main>
      <SiteFooter />
    </div>
  );
}
