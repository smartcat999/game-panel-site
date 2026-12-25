import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LoadedDoc } from "../_lib/docs";
import { getPrevNextDocs, githubEditUrl } from "../_lib/nav";
import { DocsToc } from "./DocsToc";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { DocFeedbackBar } from "@/app/components/FeedbackModal";

export function DocArticleView({ doc }: { doc: LoadedDoc }) {
  const { prev, next } = getPrevNextDocs(doc.slug);

  return (
    <div className="flex items-start justify-center gap-10 px-5 py-8 sm:px-10 lg:py-10">
      <article className="min-w-0 w-full max-w-[720px]">
        <div className="mb-3 flex items-center gap-1.5 text-[13px] font-medium text-[var(--docs-ink-subtle)]">
          <span>{doc.groupTitle}</span>
          <span aria-hidden>/</span>
          <span className="text-[var(--docs-ink-body)]">{doc.title}</span>
        </div>

        <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--docs-ink)] sm:text-[32px] [text-wrap:balance]">
          {doc.title}
        </h1>

        {doc.description && (
          <p className="mt-3 max-w-[65ch] text-[15.5px] leading-[1.7] text-[var(--docs-ink-muted)] [text-wrap:pretty]">
            {doc.description}
          </p>
        )}

        <div className="mt-7">
          <MarkdownRenderer blocks={doc.blocks} />
        </div>

        <DocFeedbackBar docTitle={doc.title} />

        {(prev || next) && (
          <nav
            aria-label="上下篇文档"
            className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--docs-border-subtle)] pt-6 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={prev.href}
                className="group flex flex-col rounded-xl border border-[var(--docs-border)] px-4 py-3.5 transition-colors duration-150 hover:border-[var(--docs-border-strong)] hover:bg-[var(--docs-bg-subtle)]"
              >
                <span className="inline-flex items-center gap-1 text-xs text-[var(--docs-ink-subtle)]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                  <span>上一篇</span>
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
                  <span>下一篇</span>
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

      <DocsToc items={doc.toc} editUrl={githubEditUrl(doc.slug)} />
    </div>
  );
}
