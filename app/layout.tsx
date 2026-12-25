import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SITE_THEME_INIT_SCRIPT } from "./lib/theme";

export const metadata: Metadata = {
  title: "GamePanel — 开源多人联机游戏服务器面板",
  description:
    "支持 41 款热门联机游戏的开源开服面板，个人电脑双击开房或 NAS / 云服务器一键托管，内置创意工坊模组直装、自动备份与图文文档。",
  metadataBase: new URL("https://gamepanel.site"),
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
