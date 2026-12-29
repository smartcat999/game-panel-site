"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import LogoMark from "@/app/components/LogoMark";
import { CommunityModal } from "@/app/components/CommunityModal";
import { DesktopLanguageMenu, MobileLanguageAccordion } from "@/app/components/LanguageSwitcher";
import { SITE_LINKS } from "@/app/lib/catalog";
import { DEFAULT_LOCALE, localizePath, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";
import { getCurrentSiteTheme, setSiteTheme, syncSiteTheme, toggleSiteTheme } from "@/app/lib/theme";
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
  onNavigate,
}: {
  pathname: string;
  locale: SiteLocale;
  layoutPrefix: string;
  reduce: boolean | null;
  onNavigate?: () => void;
}) {
  const t = getMessages(locale);

  return (
    <nav aria-label={t.docs.sidebarAria} className="space-y-6">
      {DOC_NAV_GROUPS.map((group) => (
        <div key={group.id}>
          <div className="mb-2 px-2.5 text-[12px] font-semibold text-[var(--docs-ink-subtle)]">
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
                    className={`relative flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13.5px] leading-[1.45] transition-colors duration-150 ${focusRing} ${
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
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const t = getMessages(locale);

  const { scrollYProgress } = useScroll();
  const readingScaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    syncSiteTheme();
    setTheme(getCurrentSiteTheme());
  }, []);

  useEffect(() => {
    if (drawerOpen) setTheme(getCurrentSiteTheme());
  }, [drawerOpen]);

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

  const homeHref = localizePath("/", locale);
  const docsRootHref = localizePath("/docs", locale);
  const changelogHref = localizePath("/changelog", locale);

  return (
    <div className="docs-root min-h-[100dvh] overflow-x-clip bg-[var(--docs-bg)] text-[var(--docs-ink)] transition-colors duration-200">
      <header className="sticky top-0 z-40 h-14 border-b border-[var(--docs-border)] bg-[var(--docs-bg-header)] backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:gap-3 sm:px-6">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={t.docs.openDrawerAria}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--docs-ink-body)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] active:scale-[0.95] lg:hidden ${focusRing}`}
            >
              {drawerOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
            <Link
              href={homeHref}
              title={t.header.homeTitle}
              className={`inline-flex items-center gap-2 rounded-lg text-[15px] font-semibold tracking-tight text-[var(--docs-ink)] transition-opacity duration-150 hover:opacity-85 ${focusRing}`}
            >
              <LogoMark />
              <span>GamePanel</span>
            </Link>
            <span className="hidden h-4 w-px bg-[var(--docs-border)] sm:block" aria-hidden />
            <nav aria-label={t.docs.siteNavAria} className="hidden items-center gap-1 sm:flex">
              <Link
                href={docsRootHref}
                aria-current="page"
                className={`inline-flex min-w-[54px] items-center justify-center rounded-md bg-[var(--docs-bg-active)] px-2.5 py-1 text-[13.5px] font-semibold text-[var(--docs-accent)] transition-colors duration-150 ${focusRing}`}
              >
                {t.docs.docsNav}
              </Link>
              <Link
                href={changelogHref}
                className={`inline-flex min-w-[88px] items-center justify-center rounded-md px-2.5 py-1 text-[13.5px] font-medium text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] ${focusRing}`}
              >
                {t.docs.changelogNav}
              </Link>
            </nav>
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className={`hidden h-9 w-full max-w-[380px] items-center justify-between gap-2 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-bg-subtle)] px-3 text-[13px] text-[var(--docs-ink-muted)] transition-colors duration-150 hover:border-[var(--docs-border-strong)] hover:text-[var(--docs-ink)] active:scale-[0.99] sm:flex ${focusRing}`}
          >
            <span className="inline-flex min-w-0 items-center gap-2 truncate">
              <Search className="h-3.5 w-3.5 shrink-0 text-[var(--docs-ink-subtle)]" aria-hidden />
              <span className="truncate">{t.docs.searchPlaceholder}</span>
            </span>
            <kbd className="shrink-0 rounded border border-[var(--docs-border)] bg-[var(--docs-bg-kbd)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--docs-ink-subtle)]">
              ⌘K
            </kbd>
          </button>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.docs.searchAria}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--docs-ink-muted)] transition-colors duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] active:scale-[0.95] sm:hidden ${focusRing}`}
            >
              <Search className="h-4 w-4" />
            </button>

            <div className="hidden items-center gap-1.5 sm:flex">
              <DesktopLanguageMenu locale={locale} variant="docs" />

              <button
                type="button"
                onClick={() => setTheme(toggleSiteTheme())}
                aria-label={t.header.themeAria}
                title={t.header.themeAria}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--docs-ink-muted)] transition-[transform,background-color,color] duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] active:scale-[0.92] ${focusRing}`}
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
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--docs-ink-muted)] transition-[transform,background-color,color] duration-150 hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)] active:scale-[0.94] ${focusRing}`}
              >
                <GitHubIcon />
              </a>

              <span aria-hidden className="mx-1 h-4 w-px bg-[var(--docs-border)]" />

              <a
                href={SITE_LINKS.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-8 w-[96px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-[var(--docs-cta-border)] bg-[var(--docs-cta-bg)] px-3 text-[13px] font-medium text-[var(--docs-cta-ink)] transition-[transform,background-color,border-color,color] duration-150 hover:border-[var(--docs-cta-hover-border)] hover:bg-[var(--docs-cta-hover-bg)] hover:text-white active:scale-[0.97] ${focusRing}`}
              >
                {t.header.demo}
              </a>
            </div>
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

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 top-14 z-30 bg-[var(--docs-backdrop)] lg:hidden"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setDrawerOpen(false);
            }}
          >
            <motion.div
              initial={reduce ? false : { x: -24, opacity: 0.9 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? undefined : { x: -24, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full w-[284px] flex-col border-r border-[var(--docs-border-subtle)] bg-[var(--docs-bg)]"
            >
              <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
                <SidebarNav
                  pathname={pathname}
                  locale={locale}
                  layoutPrefix="docs-mobile"
                  reduce={reduce}
                  onNavigate={() => setDrawerOpen(false)}
                />
                <div className="mt-8 space-y-1 border-t border-[var(--docs-border-subtle)] pt-4 text-[13px]">
                  <a
                    href={SITE_LINKS.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mb-2.5 flex items-center justify-center gap-1.5 rounded-lg bg-[#2b3ae8] px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#2432cf] ${focusRing}`}
                  >
                    <span>{t.docs.enterDemo}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                  <Link
                    href={changelogHref}
                    className="block rounded-lg px-2.5 py-1.5 text-[var(--docs-ink-muted)] transition-colors hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)]"
                  >
                    {t.docs.versionChangelog}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      setCommunityOpen(true);
                    }}
                    className="block w-full rounded-lg px-2.5 py-1.5 text-left text-[var(--docs-ink-muted)] transition-colors hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)]"
                  >
                    {t.docs.joinCommunity}
                  </button>
                  <a
                    href={SITE_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[var(--docs-ink-muted)] transition-colors hover:bg-[var(--docs-bg-hover)] hover:text-[var(--docs-ink)]"
                  >
                    <span>{t.header.githubRepo}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </div>

              <div className="shrink-0 space-y-2 border-t border-[var(--docs-border-subtle)] bg-[var(--docs-bg-subtle)] px-4 py-3.5">
                <MobileLanguageAccordion
                  locale={locale}
                  variant="docs"
                  onSelect={() => setDrawerOpen(false)}
                />
                <div className="flex items-center justify-between py-0.5">
                  <span className="text-[13px] font-medium text-[var(--docs-ink-muted)]">
                    {t.header.appearance}
                  </span>
                  <div className="inline-flex rounded-lg border border-[var(--docs-border)] bg-[var(--docs-bg)] p-0.5 text-[12px]">
                    {(["light", "dark"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setTheme(setSiteTheme(mode))}
                        className={`rounded-md px-2.5 py-0.5 font-medium transition-colors ${
                          theme === mode
                            ? "bg-[var(--docs-accent)] text-white"
                            : "text-[var(--docs-ink-muted)]"
                        }`}
                      >
                        {mode === "light" ? t.header.light : t.header.dark}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Three-column body */}
      <div className="mx-auto flex max-w-[1440px] items-start">
        <aside className="sticky top-14 hidden h-[calc(100dvh-56px)] w-[248px] shrink-0 overflow-y-auto border-r border-[var(--docs-border-subtle)] px-4 py-7 lg:block">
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
