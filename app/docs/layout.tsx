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

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var saved = localStorage.getItem("gp-docs-theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-docs-theme", theme);
  } catch (e) {}
})();
`;

export default function DocsLayout({ children }: { children: ReactNode }) {
  const searchDocs = getDocsSearchIndex();
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <DocsShell searchDocs={searchDocs}>{children}</DocsShell>
    </>
  );
}
