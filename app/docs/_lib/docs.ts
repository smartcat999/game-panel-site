import fs from "node:fs";
import path from "node:path";
import { parseMarkdown, type ParsedMarkdown } from "./markdown";
import { DEFAULT_DOC_SLUG, docHref, flatDocNavItems } from "./nav";

export interface LoadedDoc extends ParsedMarkdown {
  slug: string[];
  href: string;
  groupTitle: string;
}

export interface SearchDocEntry {
  slug: string[];
  href: string;
  title: string;
  description: string;
  groupTitle: string;
  headings: string[];
  excerpt: string;
}

const DOCS_ROOT = path.join(process.cwd(), "content", "docs");

function readDocFile(slug: string[]): string | null {
  const filePath = path.join(DOCS_ROOT, ...slug) + ".md";
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf8");
}

export function getDocBySlug(slug: string[]): LoadedDoc | null {
  const nav = flatDocNavItems().find((item) => item.slug.join("/") === slug.join("/"));
  if (!nav) return null;
  const raw = readDocFile(slug);
  if (!raw) return null;
  const parsed = parseMarkdown(raw);
  return {
    ...parsed,
    slug,
    href: nav.href,
    groupTitle: nav.groupTitle,
  };
}

export function getDefaultDoc(): LoadedDoc | null {
  return getDocBySlug(DEFAULT_DOC_SLUG);
}

export function getAllDocSlugs(): string[][] {
  return flatDocNavItems()
    .map((item) => item.slug)
    .filter((slug) => readDocFile(slug) !== null);
}

export function getDocsSearchIndex(): SearchDocEntry[] {
  const entries: SearchDocEntry[] = [];
  for (const item of flatDocNavItems()) {
    const raw = readDocFile(item.slug);
    if (!raw) continue;
    const parsed = parseMarkdown(raw);
    entries.push({
      slug: item.slug,
      href: docHref(item.slug),
      title: parsed.title,
      description: parsed.description,
      groupTitle: item.groupTitle,
      headings: parsed.toc.map((t) => t.text),
      excerpt: parsed.plainText.slice(0, 600),
    });
  }
  return entries;
}
