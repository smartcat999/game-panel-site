import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LoadedDoc } from "../_lib/docs";
import { getPrevNextDocs, githubEditUrl } from "../_lib/nav";
import { DocsToc } from "./DocsToc";
import { MarkdownRenderer } from "./MarkdownRenderer";

export function DocArticleView({ doc }: { doc: LoadedDoc }) {
  const { prev, next } = getPrevNextDocs(doc.slug);

  return (
    <div className="flex items-start justify-center gap-10 px-5 py-8 sm:px-10 lg:py-10">
      <article className="min-w-0 w-full max-w-[720px]">
        <div className="mb-3 flex items-center gap-1.5 text-[13px] font-medium text-[#6B7280]">
          <span>{doc.groupTitle}</span>
          <span aria-hidden>/</span>
          <span className="text-[#3D4258]">{doc.title}</span>
        </div>

        <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.025em] text-[#14161F] sm:text-[32px] [text-wrap:balance]">
          {doc.title}
        </h1>

        {doc.description && (
          <p className="mt-3 max-w-[65ch] text-[15.5px] leading-[1.7] text-[#5B6075] [text-wrap:pretty]">
            {doc.description}
          </p>
        )}

        <div className="mt-7">
          <MarkdownRenderer blocks={doc.blocks} />
        </div>

        {(prev || next) && (
          <nav
            aria-label="上下篇文档"
            className="mt-12 grid grid-cols-1 gap-3 border-t border-[#EEF0F7] pt-6 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={prev.href}
                className="group flex flex-col rounded-xl border border-[#E3E6F2] px-4 py-3.5 transition-colors hover:border-[#B8C0E6] hover:bg-[#FAFBFD]"
              >
                <span className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                  <span>上一篇</span>
                </span>
                <span className="mt-1 text-[14px] font-semibold text-[#14161F] group-hover:text-[#2B3AE8]">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={next.href}
                className="group flex flex-col items-end rounded-xl border border-[#E3E6F2] px-4 py-3.5 text-right transition-colors hover:border-[#B8C0E6] hover:bg-[#FAFBFD]"
              >
                <span className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
                  <span>下一篇</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="mt-1 text-[14px] font-semibold text-[#14161F] group-hover:text-[#2B3AE8]">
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
