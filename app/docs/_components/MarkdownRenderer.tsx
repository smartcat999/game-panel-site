import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import type { MarkdownBlock } from "../_lib/markdown";
import { CodeBlock } from "./CodeBlock";

const INLINE_RE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string): ReactNode[] {
  const parts = text.split(INLINE_RE);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[#14161F]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded-md bg-[#F1F3FA] px-1.5 py-0.5 font-mono text-[0.875em] text-[#1D2440]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const label = linkMatch[1];
      const href = linkMatch[2];
      const isInternal = href.startsWith("/");
      if (isInternal) {
        return (
          <Link
            key={idx}
            href={href}
            className="font-medium text-[#2B3AE8] underline decoration-[#2B3AE8]/30 underline-offset-4 transition-colors hover:decoration-[#2B3AE8]"
          >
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
          className="font-medium text-[#2B3AE8] underline decoration-[#2B3AE8]/30 underline-offset-4 transition-colors hover:decoration-[#2B3AE8]"
        >
          {label}
        </a>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export function MarkdownRenderer({ blocks }: { blocks: MarkdownBlock[] }) {
  return (
    <div className="space-y-4 text-[15px] leading-[1.75] text-[#3D4258]">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "heading":
            if (block.level === 2) {
              return (
                <h2
                  key={block.id}
                  id={block.id}
                  className="scroll-mt-20 border-t border-[#EEF0F7] pt-7 text-[20px] font-bold tracking-[-0.02em] text-[#14161F] first:border-t-0 first:pt-2 [text-wrap:balance]"
                >
                  <a href={`#${block.id}`} className="group inline-flex items-center gap-2">
                    <span>{block.text}</span>
                    <span
                      aria-hidden
                      className="text-base font-normal text-[#B8C0E6] opacity-0 transition-opacity group-hover:opacity-100"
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
                className="scroll-mt-20 pt-3 text-[16px] font-semibold tracking-[-0.01em] text-[#14161F] [text-wrap:balance]"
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
            return <CodeBlock key={idx} lang={block.lang} code={block.code} />;

          case "table":
            return (
              <div key={idx} className="my-5 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-[14px] leading-[1.6]">
                  <thead>
                    <tr className="border-b border-[#DDE2F0] text-[#5B6075]">
                      {block.headers.map((h, hIdx) => (
                        <th key={hIdx} scope="col" className="py-2.5 pr-4 font-semibold first:pl-0">
                          {renderInline(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF0F7]">
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="transition-colors hover:bg-[#FAFBFD]">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 pr-4 align-top first:pl-0 ${
                              cIdx === 0 ? "font-medium text-[#14161F]" : "text-[#3D4258]"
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

          case "list":
            if (block.ordered) {
              return (
                <ol key={idx} className="my-4 space-y-3.5">
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF1FF] text-xs font-semibold tabular-nums text-[#2B3AE8]">
                        {itemIdx + 1}
                      </span>
                      <div className="min-w-0 flex-1 max-w-[64ch]">
                        {item.title && (
                          <div className="font-semibold text-[#14161F]">{item.title}</div>
                        )}
                        <div className={item.title ? "mt-0.5 text-[#3D4258]" : "text-[#3D4258]"}>
                          {renderInline(item.body)}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <ul key={idx} className="my-4 space-y-2.5 pl-1">
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2.5 max-w-[66ch]">
                    <span
                      aria-hidden
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B3AE8]/60"
                    />
                    <div className="min-w-0 flex-1">
                      {item.title ? (
                        <>
                          <strong className="font-semibold text-[#14161F]">{item.title}：</strong>
                          {renderInline(item.body)}
                        </>
                      ) : (
                        renderInline(item.body)
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            );

          case "image":
            return (
              <figure
                key={idx}
                className="my-6 overflow-hidden rounded-xl border border-[#E3E6F2] bg-[#FAFBFD]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  className="block h-auto w-full"
                />
                {block.caption && (
                  <figcaption className="border-t border-[#EEF0F7] px-4 py-2 text-center text-[12.5px] text-[#6B7280]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "callout": {
            const isWarn = block.tone === "warning";
            const Icon = isWarn ? AlertTriangle : block.tone === "tip" ? Lightbulb : Info;
            return (
              <div
                key={idx}
                className={`my-5 flex items-start gap-3 rounded-xl border px-4 py-3.5 text-[14px] leading-[1.65] ${
                  isWarn
                    ? "border-[#FDE6B6] bg-[#FFFBEB] text-[#78350F]"
                    : "border-[#DCE3FF] bg-[#F5F7FD] text-[#283152]"
                }`}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isWarn ? "text-[#D97706]" : "text-[#2B3AE8]"
                  }`}
                  aria-hidden
                />
                <div className="min-w-0 flex-1">
                  <span className="font-semibold">{block.title}：</span>
                  {renderInline(block.body)}
                </div>
              </div>
            );
          }

          case "hr":
            return <hr key={idx} className="my-6 border-[#EEF0F7]" />;

          default:
            return null;
        }
      })}
    </div>
  );
}
