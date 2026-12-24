import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DocsShell } from "./_components/DocsShell";
import { getDocsSearchIndex } from "./_lib/docs";

export const metadata: Metadata = {
  title: {
    default: "使用文档 — GamePanel",
    template: "%s — GamePanel 文档",
  },
  description:
    "GamePanel 桌面端与 Lite 开源服务器面板使用文档：3 分钟开房、局域网与 Tailscale 等免费异地组网联机、热门游戏开服攻略与代理排错。",
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  const searchDocs = getDocsSearchIndex();
  return <DocsShell searchDocs={searchDocs}>{children}</DocsShell>;
}
