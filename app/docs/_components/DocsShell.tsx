"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import LogoMark from "@/app/components/LogoMark";
import { SITE_LINKS } from "@/app/lib/catalog";
import type { SearchDocEntry } from "../_lib/docs";
import { DOC_NAV_GROUPS, docHref } from "../_lib/nav";
import { DocsSearchModal } from "./DocsSearchModal";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3AE8] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function SidebarNav({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="文档目录" className="space-y-6">
      {DOC_NAV_GROUPS.map((group) => (
        <div key={group.id}>
          <div className="mb-2 px-2.5 text-[12px] font-semibold text-[#6B7280]">
            {group.title}
          </div>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const href = docHref(item.slug);
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13.5px] leading-[1.45] transition-colors ${focusRing} ${
                      active
                        ? "bg-[#EEF1FF] font-semibold text-[#2B3AE8]"
                        : "font-medium text-[#3D4258] hover:bg-[#F5F7FD] hover:text-[#14161F]"
                    }`}
                  >
                    {active && (
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B3AE8]"
                      />
                    )}
                    <span className="truncate">{item.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsShell({
  searchDocs,
  children,
}: {
  searchDocs: SearchDocEntry[];
  children: ReactNode;
}) {
  const pathname = usePathname() || "/docs";
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-[100dvh] bg-white text-[#14161F]">
      {/* Sticky 56px Option A Header */}
      <header className="sticky top-0 z-40 h-14 border-b border-[#E3E6F2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="打开文档目录"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#3D4258] hover:bg-[#F5F7FD] lg:hidden ${focusRing}`}
            >
              {drawerOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
            <Link
              href="/docs"
              className={`inline-flex items-center gap-2 rounded-lg text-[15px] font-semibold tracking-tight text-[#14161F] ${focusRing}`}
            >
              <LogoMark />
              <span>GamePanel</span>
            </Link>
            <span className="text-[#CBD2E6]" aria-hidden>
              /
            </span>
            <Link
              href="/docs"
              className="text-[14px] font-medium text-[#5B6075] transition-colors hover:text-[#14161F]"
            >
              文档
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className={`hidden h-9 w-full max-w-[380px] items-center justify-between gap-2 rounded-lg border border-[#E3E6F2] bg-[#F5F7FD] px-3 text-[13px] text-[#5B6075] transition-colors hover:border-[#B8C0E6] hover:bg-white sm:flex ${focusRing}`}
          >
            <span className="inline-flex min-w-0 items-center gap-2 truncate">
              <Search className="h-3.5 w-3.5 shrink-0 text-[#6B7280]" aria-hidden />
              <span className="truncate">搜索文档、游戏攻略或联机问题...</span>
            </span>
            <kbd className="shrink-0 rounded border border-[#DDE2F0] bg-white px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#6B7280]">
              ⌘K
            </kbd>
          </button>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="搜索文档"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5B6075] hover:bg-[#F5F7FD] sm:hidden ${focusRing}`}
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              href="/"
              className={`hidden text-[13.5px] font-medium text-[#5B6075] transition-colors hover:text-[#14161F] md:inline ${focusRing} rounded`}
            >
              返回官网
            </Link>
            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden text-[13.5px] font-medium text-[#5B6075] transition-colors hover:text-[#14161F] sm:inline ${focusRing} rounded`}
            >
              GitHub
            </a>
            <a
              href={SITE_LINKS.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-8 items-center rounded-lg bg-[#14161F] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#2B3AE8] ${focusRing}`}
            >
              在线演示
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 top-14 z-30 bg-[#14161F]/30 lg:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="h-full w-[272px] overflow-y-auto border-r border-[#EEF0F7] bg-white px-4 py-6">
            <SidebarNav pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
            <div className="mt-8 border-t border-[#EEF0F7] pt-4 text-[13px]">
              <Link href="/" className="block py-1.5 text-[#5B6075] hover:text-[#14161F]">
                返回官网首页
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Three-column body */}
      <div className="mx-auto flex max-w-[1440px] items-start">
        <aside className="sticky top-14 hidden h-[calc(100dvh-56px)] w-[248px] shrink-0 overflow-y-auto border-r border-[#EEF0F7] px-4 py-7 lg:block">
          <SidebarNav pathname={pathname} />
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>

      <DocsSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        docs={searchDocs}
      />
    </div>
  );
}
