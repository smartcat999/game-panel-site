import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SITE_THEME_INIT_SCRIPT } from "./lib/theme";
import { buildLocaleAlternates, DEFAULT_LOCALE } from "./lib/i18n/config";

export const metadata: Metadata = {
  title: "GamePanel — 开源多人联机游戏服务器面板",
  description:
    "支持 42 款热门联机游戏的开源开服面板，个人电脑双击开房或 NAS / 云服务器一键托管，内置创意工坊模组直装、自动备份与图文文档。",
  keywords: [
    "GamePanel",
    "游戏服务器面板",
    "开源游戏服面板",
    "免费游戏开服软件",
    "多人联机开服",
    "局域网联机工具",
    "幻兽帕鲁开服",
    "饥荒联机版开服",
    "灵魂面甲开服",
    "七日杀开服",
    "僵尸毁灭工程开服",
    "求生之路2开服",
    "雾锁王国开服",
    "泰拉瑞亚联机",
    "Minecraft开服面板",
    "Docker游戏服务器",
    "1Panel游戏服",
  ],
  metadataBase: new URL("https://gamepanel.site"),
  alternates: buildLocaleAlternates("/", DEFAULT_LOCALE),
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://gamepanel.site",
    siteName: "GamePanel",
    title: "GamePanel — 开源多人联机游戏服务器面板",
    description:
      "支持 42 款热门联机游戏的开源开服面板，提供免 Docker 桌面端（Desktop）与 3 容器自托管（Lite），支持创意工坊模组直装与自动备份。",
    images: [
      {
        url: "/docs/screenshots/desktop-overview.png",
        width: 1280,
        height: 800,
        alt: "GamePanel 游戏服务器管理控制台",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GamePanel — 开源多人联机游戏服务器面板",
    description:
      "支持 42 款热门联机游戏的开源开服面板，电脑双击开房或 NAS / 云服务器一键托管。",
    images: ["/docs/screenshots/desktop-overview.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SITE_THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <Script
          src="/u.js"
          data-website-id="41f7b46e-0ed5-419b-a86c-a9c2f060fee4"
          data-domains="gamepanel.site"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
