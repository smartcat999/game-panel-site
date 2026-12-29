export interface TocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

import type { SiteLocale } from "@/app/lib/i18n/config";

export type MarkdownBlock =
  | { type: "heading"; level: 2 | 3; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "code"; lang: string; code: string }
  | { type: "list"; ordered: boolean; items: Array<{ title?: string; body: string }> }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "image"; alt: string; src: string; caption?: string }
  | { type: "callout"; tone: "tip" | "note" | "warning"; title: string; body: string }
  | { type: "hr" };

export interface ParsedMarkdown {
  title: string;
  description: string;
  blocks: MarkdownBlock[];
  toc: TocEntry[];
  plainText: string;
}

export function slugifyHeading(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[`*_~()[\]{}<>'".,!?:;\\/|+、，。？！：；（）【】《》“”‘’·]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "section";
}

function parseFrontmatter(src: string): { meta: Record<string, string>; body: string } {
  const normalized = src.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { meta: {}, body: normalized };
  }
  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { meta: {}, body: normalized };
  }
  const rawMeta = normalized.slice(4, endIdx);
  const meta: Record<string, string> = {};
  for (const line of rawMeta.split("\n")) {
    const colon = line.indexOf(":");
    if (colon <= 0) continue;
    const key = line.slice(0, colon).trim();
    const val = line
      .slice(colon + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    meta[key] = val;
  }
  return { meta, body: normalized.slice(endIdx + 5) };
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const t = line.trim();
  return t.includes("|") && /^\|?[\s:-]+(\|[\s:-]+)+\|?$/.test(t);
}

function splitListItem(raw: string): { title?: string; body: string } {
  const boldLead = raw.match(/^\*\*([^*]+)\*\*[：:]\s*(.+)$/);
  if (boldLead) {
    return { title: boldLead[1].trim(), body: boldLead[2].trim() };
  }
  return { body: raw.trim() };
}

export function parseMarkdown(source: string, locale: SiteLocale = "zh"): ParsedMarkdown {
  const { meta, body } = parseFrontmatter(source);
  const lines = body.split("\n");
  const blocks: MarkdownBlock[] = [];
  const toc: TocEntry[] = [];
  const usedIds = new Map<string, number>();

  const uniqueId = (text: string) => {
    const base = slugifyHeading(text);
    const count = usedIds.get(base) ?? 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed === "---" || trimmed === "***") {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim() || "text";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: "code", lang, code: codeLines.join("\n").replace(/\n+$/, "") });
      continue;
    }

    // Headings (## or ###)
    const headingMatch = trimmed.match(/^(#{2,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 2 | 3;
      const text = headingMatch[2].trim();
      const id = uniqueId(text);
      toc.push({ id, text, level });
      blocks.push({ type: "heading", level, id, text });
      i++;
      continue;
    }

    // Standalone image: ![alt](/path) or ![alt](/path "caption")
    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)$/);
    if (imageMatch) {
      blocks.push({
        type: "image",
        alt: imageMatch[1].trim(),
        src: imageMatch[2].trim(),
        caption: imageMatch[3]?.trim() || imageMatch[1].trim() || undefined,
      });
      i++;
      continue;
    }

    // Callout / blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      let tone: "tip" | "note" | "warning" = "note";
      const isEn = locale === "en";
      let title = isEn ? "Tip" : "提示";
      const first = quoteLines[0] || "";
      const marker = first.match(/^\[!(TIP|NOTE|WARNING|IMPORTANT)\]\s*(.*)$/i);
      if (marker) {
        const tag = marker[1].toUpperCase();
        if (tag === "TIP") {
          tone = "tip";
          title = marker[2]?.trim() || (isEn ? "Tip" : "提示");
        } else if (tag === "WARNING") {
          tone = "warning";
          title = marker[2]?.trim() || (isEn ? "Warning" : "注意");
        } else if (tag === "IMPORTANT") {
          tone = "warning";
          title = marker[2]?.trim() || (isEn ? "Important" : "注意");
        } else {
          tone = "note";
          title = marker[2]?.trim() || (isEn ? "Note" : "说明");
        }
        quoteLines.shift();
      }
      blocks.push({ type: "callout", tone, title, body: quoteLines.join(" ").trim() });
      continue;
    }

    // Markdown table
    if (trimmed.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = parseTableRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|") && !lines[i].trim().startsWith("#")) {
        rows.push(parseTableRow(lines[i]));
        i++;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    // Ordered or unordered list
    const orderedMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    const unorderedMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (orderedMatch || unorderedMatch) {
      const ordered = Boolean(orderedMatch);
      const items: Array<{ title?: string; body: string }> = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        const m = ordered ? cur.match(/^\d+\.\s+(.+)$/) : cur.match(/^[-*]\s+(.+)$/);
        if (!m) break;
        const itemLines = [m[1]];
        i++;
        while (
          i < lines.length &&
          lines[i].trim() !== "" &&
          !/^\d+\.\s+/.test(lines[i].trim()) &&
          !/^[-*]\s+/.test(lines[i].trim()) &&
          !lines[i].trim().startsWith("#") &&
          !lines[i].trim().startsWith("```") &&
          !lines[i].trim().startsWith(">")
        ) {
          itemLines.push(lines[i].trim());
          i++;
        }
        items.push(splitListItem(itemLines.join(" ")));
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }

    // Paragraph
    const paraLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("![") &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !(lines[i].trim().includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: "paragraph", text: paraLines.join(" ") });
  }

  const plainText = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*`|[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return {
    title: meta.title || (locale === "en" ? "GamePanel Docs" : "GamePanel 文档"),
    description: meta.description || "",
    blocks,
    toc,
    plainText,
  };
}
