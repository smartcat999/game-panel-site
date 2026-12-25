import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./docs-theme.css";
import { DocsShell } from "./_components/DocsShell";
import { getDocsSearchIndex } from "./_lib/docs";

export const metadata: Metadata = {
  title: {
    default: "使用文档 — GamePanel",
    template: "%s — GamePanel 文档",
  },
  description:
    "GamePanel 桌面端与 Lite 开源服务器面板使用文档：电脑开房、局域网与免费异地组网联机、热门游戏开服教程与代理排错。",
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  const searchDocs = getDocsSearchIndex();
  return <DocsShell searchDocs={searchDocs}>{children}</DocsShell>;
}
