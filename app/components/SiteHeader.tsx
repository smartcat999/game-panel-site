"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowRight, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";
import { DesktopLanguageMenu, MobileLanguageAccordion } from "./LanguageSwitcher";
import { SITE_LINKS } from "@/app/lib/catalog";
import { DEFAULT_LOCALE, localizePath, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";
import { getCurrentSiteTheme, setSiteTheme, toggleSiteTheme } from "@/app/lib/theme";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

function GitHubIcon({ className = "h-[17px] w-[17px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function SiteHeader({ locale = DEFAULT_LOCALE }: { locale?: SiteLocale }) {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const t = getMessages(locale);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 20;
    if (next !== scrolled) setScrolled(next);
  });

  useEffect(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      setTheme(getCurrentSiteTheme());
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const homeHref = localizePath("/", locale);
  const docsHref = localizePath("/docs", locale);
  const changelogHref = localizePath("/changelog", locale);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled || mobileOpen
            ? "border-b border-[var(--site-border-subtle)] bg-[var(--site-header-scrolled)] shadow-[0_6px_24px_-18px_rgba(4,8,20,0.28)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href={homeHref}
            title={t.header.homeTitle}
            className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg text-[15.5px] font-semibold tracking-tight text-[var(--site-ink)] transition-opacity duration-150 hover:opacity-80 ${focusRing}`}
          >
            <LogoMark />
            <span>GamePanel</span>
          </Link>

          {/* Desktop nav & uniform 3-icon utility group */}
          <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
            <Link
              href={docsHref}
              className={`inline-flex h-8 min-w-[58px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-2.5 text-[13.5px] font-medium text-[var(--site-ink-body)] transition-colors duration-150 hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] ${focusRing}`}
            >
              {t.header.docs}
            </Link>
            <Link
              href={changelogHref}
              className={`inline-flex h-8 min-w-[92px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-2.5 text-[13.5px] font-medium text-[var(--site-ink-body)] transition-colors duration-150 hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] ${focusRing}`}
            >
              {t.header.changelog}
            </Link>
            {locale === DEFAULT_LOCALE && (
              <Link
                href="/events"
                className={`hidden h-8 min-w-[80px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-2.5 text-[13.5px] font-medium text-[var(--site-ink-body)] transition-colors duration-150 hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] md:inline-flex ${focusRing}`}
              >
                {t.header.events}
              </Link>
            )}

            <span aria-hidden className="mx-1 h-4 w-px bg-[var(--site-border)]" />

            <DesktopLanguageMenu locale={locale} variant="site" />

            <button
              type="button"
              onClick={() => setTheme(toggleSiteTheme())}
              aria-label={t.header.themeAria}
              title={t.header.themeAria}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--site-ink-muted)] transition-[transform,background-color,color] duration-150 hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] active:scale-[0.92] ${focusRing}`}
            >
              <Moon className="docs-theme-icon-moon h-[17px] w-[17px]" aria-hidden />
              <Sun className="docs-theme-icon-sun h-[17px] w-[17px]" aria-hidden />
            </button>

            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="click-github"
              aria-label={t.header.githubAria}
              title={t.header.githubAria}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--site-ink-muted)] transition-colors duration-150 hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] active:scale-[0.95] ${focusRing}`}
            >
              <GitHubIcon />
            </a>

            <a
              href={SITE_LINKS.demo}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="click-demo"
              className={`ml-1 inline-flex h-8 w-[96px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[var(--site-cta-bg)] px-3 text-[13px] font-medium text-[var(--site-cta-ink)] transition-[transform,background-color] duration-150 hover:bg-[#3545F5] active:scale-[0.97] ${focusRing}`}
            >
              {t.header.demo}
            </a>
          </div>

          {/* Mobile (<640px): clean Logo + Primary CTA + Menu trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:hidden">
            <a
              href={SITE_LINKS.demo}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="click-demo"
              className={`inline-flex h-8 w-[78px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[var(--site-cta-bg)] px-2.5 text-[12.5px] font-medium text-[var(--site-cta-ink)] transition-colors duration-150 hover:bg-[#3545F5] ${focusRing}`}
            >
              {t.header.demoShort}
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.header.closeMenu : t.header.openMenu}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--site-ink)] transition-colors duration-150 hover:bg-[var(--site-surface-hover)] active:scale-[0.94] ${focusRing} ${
                mobileOpen ? "bg-[var(--site-surface-hover)]" : ""
              }`}
            >
              {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 top-16 z-30 bg-black/35 backdrop-blur-[2px] sm:hidden"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setMobileOpen(false);
            }}
          >
            <motion.div
              initial={reduce ? false : { y: -12, opacity: 0.92 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? undefined : { y: -10, opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="border-b border-[var(--site-border)] bg-[var(--site-surface)] px-4 pb-5 pt-3 shadow-[0_24px_48px_-16px_rgba(4,8,20,0.45)]"
            >
              <nav className="space-y-1">
                {[
                  { href: docsHref, label: t.header.docs },
                  { href: changelogHref, label: t.header.changelog },
                  ...(locale === DEFAULT_LOCALE ? [{ href: "/events", label: t.header.events }] : []),
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex h-11 items-center justify-between rounded-xl px-3 text-[15px] font-medium text-[var(--site-ink)] transition-colors hover:bg-[var(--site-surface-hover)] ${focusRing}`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-[var(--site-ink-subtle)]" aria-hidden />
                  </Link>
                ))}
              </nav>

              <div className="my-3 h-px bg-[var(--site-border-subtle)]" />

              <div className="space-y-2 px-1">
                <MobileLanguageAccordion
                  locale={locale}
                  variant="site"
                  onSelect={() => setMobileOpen(false)}
                />

                <div className="flex items-center justify-between py-1">
                  <span className="text-[13px] font-medium text-[var(--site-ink-muted)]">
                    {t.header.appearance}
                  </span>
                  <div className="inline-flex rounded-lg border border-[var(--site-border)] bg-[var(--site-surface-subtle)] p-0.5 text-[12px]">
                    {(["light", "dark"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setTheme(setSiteTheme(mode))}
                        className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                          theme === mode
                            ? "bg-[var(--site-accent)] text-white"
                            : "text-[var(--site-ink-muted)]"
                        }`}
                      >
                        {mode === "light" ? t.header.light : t.header.dark}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className={`mt-3 flex h-10 items-center justify-between rounded-xl border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-3 text-[13px] font-medium text-[var(--site-ink-body)] transition-colors hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)] ${focusRing}`}
              >
                <span className="inline-flex items-center gap-2">
                  <GitHubIcon className="h-4 w-4" />
                  <span>{t.header.githubRepo}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--site-ink-subtle)]" aria-hidden />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
