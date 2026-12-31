import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import type { MarkdownBlock } from "../_lib/markdown";
import { DEFAULT_LOCALE, type SiteLocale } from "@/app/lib/i18n/config";
import { CodeBlock } from "./CodeBlock";

const INLINE_RE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string, variant: "default" | "callout" = "default"): ReactNode[] {
  const parts = text.split(INLINE_RE);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong
          key={idx}
          className={variant === "callout" ? "font-semibold" : "font-semibold text-[var(--docs-ink)]"}
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className={
            variant === "callout"
              ? "rounded-md bg-[var(--docs-callout-code-bg)] px-1.5 py-0.5 font-mono text-[0.875em] text-[var(--docs-callout-code-ink)]"
              : "rounded-md bg-[var(--docs-bg-code-inline)] px-1.5 py-0.5 font-mono text-[0.875em] text-[var(--docs-ink-code)]"
          }
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const label = linkMatch[1];
      const href = linkMatch[2];
      const isHash = href.startsWith("#");
      const isInternal = href.startsWith("/");
      const linkClass =
        "font-medium text-[var(--docs-accent)] underline decoration-[var(--docs-accent-soft)] underline-offset-4 transition-colors duration-150 hover:decoration-[var(--docs-accent)]";
      if (isHash) {
        return (
          <a key={idx} href={href} className={linkClass}>
            {label}
          </a>
        );
      }
      if (isInternal) {
        return (
          <Link key={idx} href={href} className={linkClass}>
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {label}
        </a>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export function MarkdownRenderer({
  blocks,
  locale = DEFAULT_LOCALE,
}: {
  blocks: MarkdownBlock[];
  locale?: SiteLocale;
}) {
  const colon = locale === "en" ? ": " : "：";
  return (
    <div className="space-y-4 text-[15px] leading-[1.75] text-[var(--docs-ink-body)]">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "heading":
            if (block.level === 2) {
              return (
                <h2
                  key={block.id}
                  id={block.id}
                  className="scroll-mt-20 border-t border-[var(--docs-border-subtle)] pt-7 text-[20px] font-bold tracking-[-0.02em] text-[var(--docs-ink)] first:border-t-0 first:pt-2 [text-wrap:balance]"
                >
                  <a href={`#${block.id}`} className="group inline-flex items-center gap-2">
                    <span>{block.text}</span>
                    <span
                      aria-hidden
                      className="text-base font-normal text-[var(--docs-border-strong)] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                    >
                      #
                    </span>
                  </a>
                </h2>
              );
            }
            return (
              <h3
                key={block.id}
                id={block.id}
                className="scroll-mt-20 pt-3 text-[16px] font-semibold tracking-[-0.01em] text-[var(--docs-ink)] [text-wrap:balance]"
              >
                {block.text}
              </h3>
            );

          case "paragraph":
            return (
              <p key={idx} className="max-w-[68ch] [text-wrap:pretty]">
                {renderInline(block.text)}
              </p>
            );

          case "code":
            return <CodeBlock key={idx} lang={block.lang} code={block.code} locale={locale} />;

          case "table":
            return (
              <div key={idx} className="my-5 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-[14px] leading-[1.6]">
                  <thead>
                    <tr className="border-b border-[var(--docs-border)] text-[var(--docs-ink-muted)]">
                      {block.headers.map((h, hIdx) => (
                        <th key={hIdx} scope="col" className="py-2.5 pr-4 font-semibold first:pl-0">
                          {renderInline(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--docs-border-subtle)]">
                    {block.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="transition-colors duration-150 hover:bg-[var(--docs-bg-table-hover)]"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 pr-4 align-top first:pl-0 ${
                              cIdx === 0
                                ? "font-medium text-[var(--docs-ink)]"
                                : "text-[var(--docs-ink-body)]"
                            }`}
                          >
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case "list": {
            const renderChildren = (children?: Array<{ title?: string; body: string }>) =>
              children && children.length > 0 ? (
                <ul className="mt-2 space-y-1.5 pl-0.5">
                  {children.map((sub, subIdx) => (
                    <li key={subIdx} className="flex items-start gap-2 text-[14.5px] leading-[1.7]">
                      <span
                        aria-hidden
                        className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full border border-[var(--docs-accent-bullet)]"
                      />
                      <div className="min-w-0 flex-1">
                        {sub.title ? (
                          <>
                            <strong className="font-semibold text-[var(--docs-ink)]">
                              {sub.title}
                              {colon}
                            </strong>
                            {renderInline(sub.body)}
                          </>
                        ) : (
                          renderInline(sub.body)
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null;

            if (block.ordered) {
              const startNum = block.start ?? 1;
              return (
                <ol key={idx} start={startNum} className="my-4 space-y-3.5">
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--docs-bg-active)] text-xs font-semibold tabular-nums text-[var(--docs-accent)]">
                        {startNum + itemIdx}
                      </span>
                      <div className="min-w-0 flex-1 max-w-[64ch]">
                        {item.title && (
                          <div className="font-semibold text-[var(--docs-ink)]">{item.title}</div>
                        )}
                        <div className={item.title ? "mt-0.5 text-[var(--docs-ink-body)]" : "text-[var(--docs-ink-body)]"}>
                          {renderInline(item.body)}
                        </div>
                        {renderChildren(item.children)}
                      </div>
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <ul key={idx} className="my-4 space-y-2.5 pl-1">
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex max-w-[66ch] items-start gap-2.5">
                    <span
                      aria-hidden
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--docs-accent-bullet)]"
                    />
                    <div className="min-w-0 flex-1">
                      {item.title ? (
                        <>
                          <strong className="font-semibold text-[var(--docs-ink)]">
                            {item.title}
                            {colon}
                          </strong>
                          {renderInline(item.body)}
                        </>
                      ) : (
                        renderInline(item.body)
                      )}
                      {renderChildren(item.children)}
                    </div>
                  </li>
                ))}
              </ul>
            );
          }

          case "image":
            return (
              <figure
                key={idx}
                className="my-6 overflow-hidden rounded-xl border border-[var(--docs-border)] bg-[var(--docs-bg-figure)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  className="docs-figure-img block h-auto w-full"
                />
                {block.caption && (
                  <figcaption className="border-t border-[var(--docs-border-subtle)] px-4 py-2 text-center text-[12.5px] text-[var(--docs-ink-subtle)]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "callout": {
            const isWarn = block.tone === "warning";
            const Icon = isWarn ? AlertTriangle : block.tone === "tip" ? Lightbulb : Info;
            const isCompact =
              !block.hasCustomTitle &&
              block.content.length === 1 &&
              block.content[0].type === "paragraph";
            const toneStyle = isWarn
              ? "border-[var(--docs-callout-warn-border)] bg-[var(--docs-callout-warn-bg)] text-[var(--docs-callout-warn-ink)] [--docs-callout-code-bg:var(--docs-callout-warn-code-bg)] [--docs-callout-code-ink:var(--docs-callout-warn-ink)]"
              : "border-[var(--docs-callout-info-border)] bg-[var(--docs-callout-info-bg)] text-[var(--docs-callout-info-ink)] [--docs-callout-code-bg:var(--docs-callout-info-code-bg)] [--docs-callout-code-ink:var(--docs-callout-info-ink)]";

            return (
              <div
                key={idx}
                className={`my-5 flex items-start gap-3 rounded-xl border px-4 py-3.5 text-[14px] leading-[1.68] ${toneStyle}`}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isWarn ? "text-[var(--docs-callout-warn-icon)]" : "text-[var(--docs-accent)]"
                  }`}
                  aria-hidden
                />
                {isCompact && block.content[0].type === "paragraph" ? (
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold">
                      {renderInline(block.title, "callout")}
                      {colon}
                    </span>
                    {renderInline(block.content[0].text, "callout")}
                  </div>
                ) : (
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="font-semibold leading-snug">
                      {renderInline(block.title, "callout")}
                    </div>
                    {block.content.map((part, pIdx) =>
                      part.type === "paragraph" ? (
                        <p key={pIdx} className="leading-[1.7] opacity-95">
                          {renderInline(part.text, "callout")}
                        </p>
                      ) : (
                        <ul key={pIdx} className="space-y-1.5 pt-0.5">
                          {part.items.map((item, liIdx) => (
                            <li key={liIdx} className="flex items-start gap-2 leading-[1.65]">
                              <span
                                aria-hidden
                                className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-50"
                              />
                              <div className="min-w-0 flex-1">
                                {item.title ? (
                                  <>
                                    <strong className="font-semibold">
                                      {item.title}
                                      {colon}
                                    </strong>
                                    {renderInline(item.body, "callout")}
                                  </>
                                ) : (
                                  renderInline(item.body, "callout")
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      ),
                    )}
                  </div>
                )}
              </div>
            );
          }

          case "hr":
            return <hr key={idx} className="my-6 border-[var(--docs-border-subtle)]" />;

          default:
            return null;
        }
      })}
    </div>
  );
}
