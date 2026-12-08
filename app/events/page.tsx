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
    <div className="min-h-[100dvh] bg-[linear-gradient(180deg,#DCE5FF_0%,#F5F7FD_320px,#F5F7FD_100%)] text-[#14161F]">
      <SiteHeader />
      <main>
        <EventsCatalogClient />
      </main>
      <SiteFooter />
    </div>
  );
}
