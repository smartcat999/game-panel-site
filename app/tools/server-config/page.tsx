import type { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import ServerConfigToolClient from "./_components/ServerConfigToolClient";
import { SITE_ORIGIN } from "@/app/lib/i18n/config";

export const metadata: Metadata = {
  title: "热门游戏开服配置生成器 & 内存硬件评估 — GamePanel",
  description:
    "免费在线生成幻兽帕鲁 PalWorldSettings.ini、七日杀 serverconfig.xml、灵魂面甲启动参数与 Minecraft server.properties，实时计算开服内存、CPU、上行带宽与端口清单。",
  keywords: [
    "幻兽帕鲁开服配置生成器",
    "PalWorldSettings.ini 生成器",
    "七日杀 serverconfig.xml 生成器",
    "灵魂面甲开服参数",
    "Minecraft server.properties 生成器",
    "游戏服务器内存计算器",
    "GamePanel",
  ],
  alternates: {
    canonical: `${SITE_ORIGIN}/tools/server-config`,
  },
  openGraph: {
    title: "热门游戏开服配置生成器 & 内存硬件评估 — GamePanel",
    description:
      "可视化生成幻兽帕鲁、七日杀、灵魂面甲、Minecraft 服务端配置文件，实时评估开服内存、CPU 与上行带宽需求。",
    url: `${SITE_ORIGIN}/tools/server-config`,
    type: "website",
  },
};

export default function ServerConfigToolPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "GamePanel 游戏开服配置生成器与硬件评估器",
    url: `${SITE_ORIGIN}/tools/server-config`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  };

  return (
    <div
      className="min-h-[100dvh] bg-[var(--site-bg)] text-[var(--site-ink)] transition-colors duration-200"
      style={{
        backgroundImage: "var(--site-hero-glow)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "100% 560px",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main>
        <ServerConfigToolClient />
      </main>
      <SiteFooter />
    </div>
  );
}
