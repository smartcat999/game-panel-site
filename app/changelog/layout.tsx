import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/docs/docs-theme.css";
import { buildLocaleAlternates, DEFAULT_LOCALE } from "@/app/lib/i18n/config";

export const metadata: Metadata = {
  title: "更新日志与下载 — GamePanel",
  description:
    "获取 GamePanel 桌面端与 Lite 开源服务器面板最新版本安装包、国内镜像一键部署命令与完整历史版本变更记录。",
  alternates: buildLocaleAlternates("/changelog", DEFAULT_LOCALE),
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://gamepanel.site/changelog",
    siteName: "GamePanel",
    title: "更新日志与下载 — GamePanel",
    description:
      "获取 GamePanel 桌面端与 Lite 最新版本安装包、国内镜像一键部署命令与完整变更记录。",
  },
};

export default function ChangelogLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
