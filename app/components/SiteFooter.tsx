import Link from "next/link";
import LogoMark from "./LogoMark";
import { FeedbackButton } from "./FeedbackModal";
import { CommunityButton } from "./CommunityModal";
import { SiteThemeButton } from "./SiteThemeButton";
import { SITE_LINKS } from "@/app/lib/catalog";
import { DEFAULT_LOCALE, localizePath, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";

export default function SiteFooter({ locale = DEFAULT_LOCALE }: { locale?: SiteLocale }) {
  const t = getMessages(locale);

  return (
    <footer className="border-t border-[var(--site-border-subtle)] bg-[var(--site-bg)] text-[var(--site-ink-muted)] transition-colors duration-200">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm sm:px-6">
        <div className="flex items-center gap-2 font-semibold text-[var(--site-ink)]">
          <LogoMark className="h-6 w-6" />
          <span>GamePanel</span>
        </div>
        <div className="flex flex-wrap items-center gap-5 sm:gap-6">
          <Link
            href={localizePath("/changelog", locale)}
            className="transition-colors hover:text-[var(--site-ink)] sm:hidden"
          >
            {t.footer.changelog}
          </Link>
          {locale === DEFAULT_LOCALE && (
            <Link
              href="/events"
              className="transition-colors hover:text-[var(--site-ink)] md:hidden"
            >
              {t.footer.events}
            </Link>
          )}
          <CommunityButton label={t.footer.community} locale={locale} />
          <FeedbackButton label={t.footer.feedback} defaultCategory="feature" locale={locale} />
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--site-ink)]"
          >
            {t.footer.github}
          </a>
          <SiteThemeButton ariaLabel={t.header.themeAria} className="sm:hidden" />
        </div>
      </div>
    </footer>
  );
}
