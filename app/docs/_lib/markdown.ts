export interface TocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

import type { SiteLocale } from "@/app/lib/i18n/config";

export interface ListSubItem {
  title?: string;
  body: string;
}

export interface ListItem extends ListSubItem {
  children?: ListSubItem[];
}

export type CalloutContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: ListSubItem[] };

export type MarkdownBlock =
  | { type: "heading"; level: 2 | 3; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "code"; lang: string; code: string }
  | { type: "list"; ordered: boolean; start?: number; items: ListItem[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "image"; alt: string; src: string; caption?: string }
  | {
      type: "callout";
      tone: "tip" | "note" | "warning";
      title: string;
      hasCustomTitle?: boolean;
      content: CalloutContentBlock[];
    }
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

function splitListItem(raw: string): ListSubItem {
  const boldLead = raw.match(/^\*\*([^*]+)\*\*[：:]\s*(.+)$/);
  if (boldLead) {
    return { title: boldLead[1].trim(), body: boldLead[2].trim() };
  }
  return { body: raw.trim() };
}

function parseCalloutContent(lines: string[]): CalloutContentBlock[] {
  const content: CalloutContentBlock[] = [];
  let idx = 0;
  while (idx < lines.length) {
    const cur = lines[idx].trim();
    if (!cur) {
      idx++;
      continue;
    }
    if (/^[-*]\s+/.test(cur)) {
      const items: ListSubItem[] = [];
      while (idx < lines.length) {
        const line = lines[idx].trim();
        const m = line.match(/^[-*]\s+(.+)$/);
        if (!m) break;
        const itemLines = [m[1]];
        idx++;
        while (
          idx < lines.length &&
          lines[idx].trim() !== "" &&
          !/^[-*]\s+/.test(lines[idx].trim())
        ) {
          itemLines.push(lines[idx].trim());
          idx++;
        }
        items.push(splitListItem(itemLines.join(" ")));
      }
      content.push({ type: "list", items });
      continue;
    }
    const paraLines: string[] = [cur];
    idx++;
    while (
      idx < lines.length &&
      lines[idx].trim() !== "" &&
      !/^[-*]\s+/.test(lines[idx].trim())
    ) {
      paraLines.push(lines[idx].trim());
      idx++;
    }
    content.push({ type: "paragraph", text: paraLines.join(" ") });
  }
  return content;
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
      let hasCustomTitle = false;
      const first = quoteLines[0] || "";
      const marker = first.match(/^\[!(TIP|NOTE|WARNING|IMPORTANT)\]\s*(.*)$/i);
      if (marker) {
        const tag = marker[1].toUpperCase();
        const customMarkerTitle = marker[2]?.trim();
        if (customMarkerTitle) {
          hasCustomTitle = true;
        }
        if (tag === "TIP") {
          tone = "tip";
          title = customMarkerTitle || (isEn ? "Tip" : "提示");
        } else if (tag === "WARNING") {
          tone = "warning";
          title = customMarkerTitle || (isEn ? "Warning" : "注意");
        } else if (tag === "IMPORTANT") {
          tone = "warning";
          title = customMarkerTitle || (isEn ? "Important" : "注意");
        } else {
          tone = "note";
          title = customMarkerTitle || (isEn ? "Note" : "说明");
        }
        quoteLines.shift();
      }
      while (quoteLines.length > 0 && !quoteLines[0].trim()) {
        quoteLines.shift();
      }
      if (!hasCustomTitle && quoteLines.length > 1) {
        const boldHeading = quoteLines[0].trim().match(/^\*\*([^*]+)\*\*[：:]?$/);
        if (boldHeading) {
          title = boldHeading[1].trim();
          hasCustomTitle = true;
          quoteLines.shift();
        }
      }
      blocks.push({
        type: "callout",
        tone,
        title,
        hasCustomTitle,
        content: parseCalloutContent(quoteLines),
      });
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
    const orderedMatch = trimmed.match(/^(\d+)\.\s+(.+)$/);
    const unorderedMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (orderedMatch || unorderedMatch) {
      const ordered = Boolean(orderedMatch);
      const start = orderedMatch ? Number(orderedMatch[1]) : undefined;
      const items: ListItem[] = [];
      while (i < lines.length) {
        const rawLine = lines[i];
        if (/^\s{2,}/.test(rawLine)) break;
        const cur = rawLine.trim();
        const m = ordered ? cur.match(/^\d+\.\s+(.+)$/) : cur.match(/^[-*]\s+(.+)$/);
        if (!m) break;
        const itemLines = [m[1]];
        const children: ListSubItem[] = [];
        i++;
        while (i < lines.length) {
          const nextRaw = lines[i];
          const nextTrim = nextRaw.trim();
          if (
            nextTrim === "" ||
            nextTrim.startsWith("#") ||
            nextTrim.startsWith("```") ||
            nextTrim.startsWith(">") ||
            nextTrim.startsWith("![")
          ) {
            break;
          }
          const subMatch = nextRaw.match(/^\s{2,}[-*]\s+(.+)$/);
          if (subMatch) {
            const subLines = [subMatch[1]];
            i++;
            while (
              i < lines.length &&
              lines[i].trim() !== "" &&
              /^\s{2,}/.test(lines[i]) &&
              !/^\s{2,}[-*]\s+/.test(lines[i]) &&
              !lines[i].trim().startsWith("```") &&
              !lines[i].trim().startsWith(">") &&
              !lines[i].trim().startsWith("#")
            ) {
              subLines.push(lines[i].trim());
              i++;
            }
            children.push(splitListItem(subLines.join(" ")));
            continue;
          }
          if (/^\d+\.\s+/.test(nextTrim) || /^[-*]\s+/.test(nextTrim)) {
            break;
          }
          itemLines.push(nextTrim);
          i++;
        }
        const parsedItem: ListItem = splitListItem(itemLines.join(" "));
        if (children.length > 0) {
          parsedItem.children = children;
        }
        items.push(parsedItem);
      }
      blocks.push({ type: "list", ordered, start, items });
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
