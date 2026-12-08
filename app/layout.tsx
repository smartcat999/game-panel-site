import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GamePanel — 开源多人联机游戏服务器面板",
  description:
    "现代化、声明式、开箱即用的开源游戏服务器管理面板。内置 33+ 款主流多人联机游戏模板、创意工坊直装、自动存档备份与玩家社区活动工具。",
  metadataBase: new URL("https://gamepanel.site"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
