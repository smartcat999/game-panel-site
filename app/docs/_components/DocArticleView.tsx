import Link from "next/link";
import { ArrowLeft, ArrowRight, Download, Globe } from "lucide-react";
import type { LoadedDoc } from "../_lib/docs";
import { getPrevNextDocs, githubEditUrl } from "../_lib/nav";
import { DocsToc } from "./DocsToc";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { DocFeedbackBar } from "@/app/components/FeedbackModal";
import { DEFAULT_LOCALE, localizePath, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";

export function DocArticleView({
  doc,
  locale = DEFAULT_LOCALE,
}: {
  doc: LoadedDoc;
  locale?: SiteLocale;
}) {
  const { prev, next } = getPrevNextDocs(doc.slug, locale);
  const t = getMessages(locale);

  return (
    <div className="flex items-start justify-center gap-10 px-5 py-8 sm:px-10 lg:py-10">
      <article className="min-w-0 w-full max-w-[720px]">
        <div className="mb-3 flex items-center gap-1.5 text-[12.5px] font-medium tracking-[0.01em] text-[var(--docs-ink-subtle)]">
          <span>{doc.groupTitle}</span>
          <span aria-hidden className="opacity-60">/</span>
          <span className="text-[var(--docs-ink-muted)]">{doc.title}</span>
        </div>

        {doc.isFallbackLocale && t.docs.fallbackBannerTitle && (
          <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-bg-subtle)] px-4 py-3 text-[13px] leading-[1.6] text-[var(--docs-ink-muted)]">
            <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[var(--docs-accent)]" aria-hidden />
            <div>
              <strong className="font-semibold text-[var(--docs-ink)]">
                {t.docs.fallbackBannerTitle}:
              </strong>{" "}
              {t.docs.fallbackBannerBody}
            </div>
          </div>
        )}

        <header className="mb-7 border-b border-[var(--docs-border-subtle)] pb-6">
          <h1 className="text-[28px] font-semibold leading-[1.28] tracking-[-0.02em] text-[var(--docs-ink)] sm:text-[30px]">
            {doc.title}
          </h1>

          {doc.description && (
            <p className="mt-2.5 text-[15px] leading-[1.75] text-[var(--docs-ink-muted)]">
              {doc.description}
            </p>
          )}
        </header>

        <div>
          <MarkdownRenderer
            blocks={doc.blocks}
            locale={doc.isFallbackLocale ? DEFAULT_LOCALE : locale}
          />
        </div>

        {doc.slug[0] === "games" && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--docs-border-subtle)] pt-5 text-[13.5px]">
            <span className="text-[var(--docs-ink-muted)]">
              {locale === DEFAULT_LOCALE
                ? `想快速启动 ${doc.title} 专服？桌面端双击开房、自带模组安装与公网联机。`
                : `Ready to host ${doc.title}? Launch in minutes with GamePanel Desktop.`}
            </span>
            <Link
              href={localizePath("/changelog", locale)}
              data-umami-event="doc-to-desktop-download"
              data-umami-event-game={doc.slug[1] || "game"}
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[var(--docs-accent)] transition-opacity hover:underline"
            >
              <Download className="h-3.5 w-3.5" aria-hidden />
              <span>{locale === DEFAULT_LOCALE ? "免费下载桌面端" : "Download Desktop"}</span>
            </Link>
          </div>
        )}

        <DocFeedbackBar docTitle={doc.title} locale={locale} />

        {(prev || next) && (
          <nav
            aria-label={t.docs.prevNextAria}
            className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--docs-border-subtle)] pt-6 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={prev.href}
                className="group flex flex-col rounded-xl border border-[var(--docs-border)] px-4 py-3.5 transition-colors duration-150 hover:border-[var(--docs-border-strong)] hover:bg-[var(--docs-bg-subtle)]"
              >
                <span className="inline-flex items-center gap-1 text-xs text-[var(--docs-ink-subtle)]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                  <span>{t.docs.prevDoc}</span>
                </span>
                <span className="mt-1 text-[14px] font-semibold text-[var(--docs-ink)] group-hover:text-[var(--docs-accent)]">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={next.href}
                className="group flex flex-col items-end rounded-xl border border-[var(--docs-border)] px-4 py-3.5 text-right transition-colors duration-150 hover:border-[var(--docs-border-strong)] hover:bg-[var(--docs-bg-subtle)]"
              >
                <span className="inline-flex items-center gap-1 text-xs text-[var(--docs-ink-subtle)]">
                  <span>{t.docs.nextDoc}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="mt-1 text-[14px] font-semibold text-[var(--docs-ink)] group-hover:text-[var(--docs-accent)]">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </article>

      <DocsToc items={doc.toc} editUrl={githubEditUrl(doc.slug, locale, !doc.isFallbackLocale)} locale={locale} />
    </div>
  );
}
