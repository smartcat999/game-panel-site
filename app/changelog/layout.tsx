import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/docs/docs-theme.css";

export const metadata: Metadata = {
  title: "更新日志与下载 — GamePanel",
  description:
    "获取 GamePanel 桌面端与 Lite 开源服务器面板最新版本安装包、国内镜像一键部署命令与完整历史版本变更记录。",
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

export default function ChangelogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      {children}
    </>
  );
}
