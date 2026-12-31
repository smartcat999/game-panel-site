"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import LogoMark from "@/app/components/LogoMark";
import { CommunityModal } from "@/app/components/CommunityModal";
import { LanguageToggle } from "@/app/components/LanguageSwitcher";
import { SITE_LINKS } from "@/app/lib/catalog";
import { DEFAULT_LOCALE, localizePath, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";
import { syncSiteTheme, toggleSiteTheme } from "@/app/lib/theme";
import type { SearchDocEntry } from "../_lib/docs";
import { DOC_NAV_GROUPS, docHref } from "../_lib/nav";
import { DocsSearchModal } from "./DocsSearchModal";

const SPRING = { type: "spring" as const, stiffness: 540, damping: 38 };

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--docs-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--docs-ring-offset)]";

function GitHubIcon({ className = "h-[17px] w-[17px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function SidebarNav({
  pathname,
  locale,
  layoutPrefix,
  reduce,
  mobile = false,
  onNavigate,
}: {
  pathname: string;
  locale: SiteLocale;
  layoutPrefix: string;
  reduce: boolean | null;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const t = getMessages(locale);

  return (
    <nav aria-label={t.docs.sidebarAria} className="space-y-5">
      {DOC_NAV_GROUPS.map((group) => (
        <div key={group.id}>
          <div className="mb-1.5 px-2.5 text-[12px] font-semibold text-[var(--docs-ink-subtle)]">
            {t.docs.navGroups[group.id] || group.title}
          </div>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const slugKey = item.slug.join("/");
              const href = docHref(item.slug, locale);
              const active = pathname === href;
              const label = t.docs.navItems[slugKey] || item.title;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex items-center gap-2 rounded-lg px-2.5 ${
                      mobile ? "py-2 text-[14px]" : "py-1.5 text-[13.5px]"
                    } leading-[1.45] transition-colors duration-150 ${focusRing} ${
                      active
                        ? "font-semibold text-[var(--docs-accent)]"
                        : "font-medium text-[var(--docs-ink-body)] hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${layoutPrefix}-active`}
                        transition={reduce ? { duration: 0 } : SPRING}
                        aria-hidden
                        className="absolute inset-0 rounded-lg bg-[var(--docs-bg-active)]"
                      />
                    )}
                    {active && (
                      <span
                        aria-hidden
                        className="relative z-10 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--docs-accent)]"
                      />
                    )}
                    <span className="relative z-10 truncate">{label}</span>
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
  locale = DEFAULT_LOCALE,
  children,
}: {
  searchDocs: SearchDocEntry[];
  locale?: SiteLocale;
  children: ReactNode;
}) {
  const pathname = usePathname() || localizePath("/docs", locale);
  const reduce = useReducedMotion();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const t = getMessages(locale);

  const { scrollYProgress } = useScroll();
  const readingScaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    syncSiteTheme();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const homeHref = localizePath("/", locale);
  const docsRootHref = localizePath("/docs", locale);
  const changelogHref = localizePath("/changelog", locale);

  return (
    <div className="docs-root min-h-[100dvh] overflow-x-clip bg-[var(--docs-bg)] text-[var(--docs-ink)] transition-colors duration-200">
      <header className="sticky top-0 z-40 h-14 border-b border-[var(--docs-border)] bg-[var(--docs-bg-header)] backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Menu (mobile/tablet) + Brand + unified left-anchored navigation */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
              aria-label={t.docs.openDrawerAria}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--docs-ink-body)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] active:scale-[0.95] lg:hidden ${focusRing} ${
                drawerOpen ? "bg-[var(--docs-bg-hover)] text-[var(--docs-ink)]" : ""
              }`}
            >
              {drawerOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>

            <Link
              href={homeHref}
              title={t.header.homeTitle}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg text-[15px] font-semibold tracking-tight text-[var(--docs-ink)] transition-opacity duration-150 hover:opacity-80 sm:gap-2.5 sm:text-[15.5px] ${focusRing}`}
            >
              <LogoMark className="h-6 w-6 sm:h-7 sm:w-7" />
              <span>GamePanel</span>
            </Link>

            <span
              className="mx-1 hidden h-4 w-px bg-[var(--docs-border)] sm:block"
              aria-hidden
            />

            <nav aria-label={t.docs.siteNavAria} className="hidden items-center gap-1 sm:flex">
              <Link
                href={docsRootHref}
                aria-current="page"
                className={`inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[var(--docs-bg-active)] px-2.5 text-[13.5px] font-semibold text-[var(--docs-accent)] transition-colors duration-150 ${focusRing}`}
              >
                {t.docs.docsNav}
              </Link>
              <Link
                href={changelogHref}
                className={`inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-2.5 text-[13.5px] font-medium text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] ${focusRing}`}
              >
                {t.docs.changelogNav}
              </Link>
              {locale === DEFAULT_LOCALE && (
                <Link
                  href="/events"
                  className={`hidden h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-2.5 text-[13.5px] font-medium text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] md:inline-flex ${focusRing}`}
                >
                  {t.header.events}
                </Link>
              )}
            </nav>
          </div>

          {/* Center: Docs Search (desktop) */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className={`hidden h-9 w-full max-w-[340px] items-center justify-between gap-2 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-bg-subtle)] px-3 text-[13px] text-[var(--docs-ink-muted)] transition-colors duration-150 hover:border-[var(--docs-border-strong)] hover:text-[var(--docs-ink)] active:scale-[0.99] sm:flex ${focusRing}`}
          >
            <span className="inline-flex min-w-0 items-center gap-2 truncate">
              <Search className="h-3.5 w-3.5 shrink-0 text-[var(--docs-ink-subtle)]" aria-hidden />
              <span className="truncate">{t.docs.searchPlaceholder}</span>
            </span>
            <kbd className="shrink-0 rounded border border-[var(--docs-border)] bg-[var(--docs-bg-kbd)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--docs-ink-subtle)]">
              ⌘K
            </kbd>
          </button>

          {/* Right: Desktop 3-icon toolbar + unified CTA; Mobile Option A reading 3-icon bar */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.docs.searchAria}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] active:scale-[0.95] sm:hidden ${focusRing}`}
            >
              <Search className="h-[17px] w-[17px]" aria-hidden />
            </button>

            <LanguageToggle locale={locale} variant="docs" />

            <button
              type="button"
              onClick={() => toggleSiteTheme()}
              aria-label={t.header.themeAria}
              title={t.header.themeAria}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--docs-ink-muted)] transition-[transform,background-color,color] duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] active:scale-[0.92] ${focusRing}`}
            >
              <Moon className="docs-theme-icon-moon h-[17px] w-[17px]" aria-hidden />
              <Sun className="docs-theme-icon-sun h-[17px] w-[17px]" aria-hidden />
            </button>

            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.header.githubAria}
              title={t.header.githubAria}
              className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--docs-ink-muted)] transition-[transform,background-color,color] duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] active:scale-[0.94] sm:inline-flex ${focusRing}`}
            >
              <GitHubIcon />
            </a>

            <a
              href={SITE_LINKS.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`ml-1.5 hidden h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#2B3AE8] px-3.5 text-[13px] font-medium text-white transition-[transform,background-color] duration-150 hover:bg-[#2330C8] active:scale-[0.97] sm:inline-flex ${focusRing}`}
            >
              {t.header.demo}
            </a>
          </div>
        </div>

        {!reduce && (
          <motion.div
            aria-hidden
            style={{ scaleX: readingScaleX, transformOrigin: "0% 50%" }}
            className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--docs-accent)]"
          />
        )}
      </header>

      {/* Mobile / Tablet Docs Sidebar Drawer: pure doc tree + minimal 48px single-row footer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 top-14 z-30 bg-[var(--docs-backdrop)] lg:hidden"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setDrawerOpen(false);
            }}
          >
            <motion.div
              initial={reduce ? false : { x: -20, opacity: 0.94 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? undefined : { x: -20, opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full w-[284px] max-w-[82vw] flex-col border-r border-[var(--docs-border-subtle)] bg-[var(--docs-bg)] shadow-[12px_0_32px_-16px_rgba(4,8,20,0.32)]"
            >
              <div className="min-h-0 flex-1 overflow-y-auto px-3.5 py-5">
                <SidebarNav
                  pathname={pathname}
                  locale={locale}
                  layoutPrefix="docs-mobile"
                  reduce={reduce}
                  mobile
                  onNavigate={() => setDrawerOpen(false)}
                />
              </div>

              {/* Single-row 48px quiet footer (language & theme already 1-tap in top bar) */}
              <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-t border-[var(--docs-border-subtle)] bg-[var(--docs-bg-subtle)] px-3">
                <div className="flex min-w-0 items-center gap-1">
                  <Link
                    href={changelogHref}
                    onClick={() => setDrawerOpen(false)}
                    className={`whitespace-nowrap rounded-md px-2 py-1 text-[12.5px] font-medium text-[var(--docs-ink-muted)] transition-colors hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] ${focusRing}`}
                  >
                    {t.docs.changelogNav}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      setCommunityOpen(true);
                    }}
                    className={`whitespace-nowrap rounded-md px-2 py-1 text-[12.5px] font-medium text-[var(--docs-ink-muted)] transition-colors hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] ${focusRing}`}
                  >
                    {t.footer.community}
                  </button>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <a
                    href={SITE_LINKS.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-7 items-center gap-0.5 whitespace-nowrap rounded-md bg-[var(--docs-bg-active)] px-2 text-[12px] font-semibold text-[var(--docs-accent)] transition-opacity hover:opacity-85 ${focusRing}`}
                  >
                    <span>{t.header.demoShort}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden />
                  </a>
                  <a
                    href={SITE_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.header.githubAria}
                    title={t.header.githubAria}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--docs-ink-muted)] transition-colors hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] ${focusRing}`}
                  >
                    <GitHubIcon className="h-[16px] w-[16px]" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Three-column body aligned flush with unified 1280px header */}
      <div className="mx-auto flex max-w-[1280px] items-start">
        <aside className="docs-sidebar-scroll sticky top-14 hidden h-[calc(100dvh-56px)] w-[248px] shrink-0 overflow-y-auto border-r border-[var(--docs-border-subtle)] px-4 py-7 lg:block">
          <SidebarNav pathname={pathname} locale={locale} layoutPrefix="docs-desktop" reduce={reduce} />
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>

      <DocsSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        docs={searchDocs}
        locale={locale}
      />

      <CommunityModal
        open={communityOpen}
        onClose={() => setCommunityOpen(false)}
        locale={locale}
      />
    </div>
  );
}
