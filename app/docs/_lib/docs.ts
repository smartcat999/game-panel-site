import fs from "node:fs";
import path from "node:path";
import { DEFAULT_LOCALE, type SiteLocale } from "@/app/lib/i18n/config";
import { parseMarkdown, type ParsedMarkdown } from "./markdown";
import { DEFAULT_DOC_SLUG, docHref, flatDocNavItems } from "./nav";

export interface LoadedDoc extends ParsedMarkdown {
  slug: string[];
  href: string;
  groupTitle: string;
  isFallbackLocale: boolean;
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

function readDocFile(slug: string[], locale: SiteLocale = DEFAULT_LOCALE): { raw: string; isFallbackLocale: boolean } | null {
  if (locale !== DEFAULT_LOCALE) {
    const localizedPath = path.join(process.cwd(), "content", "locales", locale, "docs", ...slug) + ".md";
    if (fs.existsSync(localizedPath)) {
      return { raw: fs.readFileSync(localizedPath, "utf8"), isFallbackLocale: false };
    }
  }
  const filePath = path.join(DOCS_ROOT, ...slug) + ".md";
  if (!fs.existsSync(filePath)) return null;
  return { raw: fs.readFileSync(filePath, "utf8"), isFallbackLocale: locale !== DEFAULT_LOCALE };
}

export function hasLocalizedDoc(slug: string[], locale: SiteLocale): boolean {
  if (locale === DEFAULT_LOCALE) {
    return fs.existsSync(path.join(DOCS_ROOT, ...slug) + ".md");
  }
  return fs.existsSync(path.join(process.cwd(), "content", "locales", locale, "docs", ...slug) + ".md");
}

export function getDocBySlug(slug: string[], locale: SiteLocale = DEFAULT_LOCALE): LoadedDoc | null {
  const nav = flatDocNavItems(locale).find((item) => item.slug.join("/") === slug.join("/"));
  if (!nav) return null;
  const loaded = readDocFile(slug, locale);
  if (!loaded) return null;
  const parsed = parseMarkdown(loaded.raw, loaded.isFallbackLocale ? DEFAULT_LOCALE : locale);
  return {
    ...parsed,
    slug,
    href: nav.href,
    groupTitle: nav.groupTitle,
    isFallbackLocale: loaded.isFallbackLocale,
  };
}

export function getDefaultDoc(locale: SiteLocale = DEFAULT_LOCALE): LoadedDoc | null {
  return getDocBySlug(DEFAULT_DOC_SLUG, locale);
}

export function getAllDocSlugs(): string[][] {
  return flatDocNavItems(DEFAULT_LOCALE)
    .map((item) => item.slug)
    .filter((slug) => readDocFile(slug, DEFAULT_LOCALE) !== null);
}

export function getDocsSearchIndex(locale: SiteLocale = DEFAULT_LOCALE): SearchDocEntry[] {
  const entries: SearchDocEntry[] = [];
  for (const item of flatDocNavItems(locale)) {
    const loaded = readDocFile(item.slug, locale);
    if (!loaded) continue;
    const parsed = parseMarkdown(loaded.raw, loaded.isFallbackLocale ? DEFAULT_LOCALE : locale);
    entries.push({
      slug: item.slug,
      href: docHref(item.slug, locale),
      title: loaded.isFallbackLocale ? item.title : parsed.title,
      description: parsed.description,
      groupTitle: item.groupTitle,
      headings: parsed.toc.map((t) => t.text),
      excerpt: parsed.plainText.slice(0, 600),
    });
  }
  return entries;
}
