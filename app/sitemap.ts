import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { getAllReleases } from "./changelog/_lib/releases";
import { getAllDocSlugs, hasLocalizedDoc } from "./docs/_lib/docs";
import {
  DEFAULT_LOCALE,
  localizePath,
  SITE_ORIGIN,
  SUPPORTED_LOCALES,
  type SiteLocale,
} from "./lib/i18n/config";

const DOCS_ROOT = path.join(process.cwd(), "content", "docs");

function readDocLastModified(slug: string[], locale: SiteLocale): Date {
  if (locale !== DEFAULT_LOCALE) {
    const localizedPath =
      path.join(process.cwd(), "content", "locales", locale, "docs", ...slug) + ".md";
    try {
      return fs.statSync(localizedPath).mtime;
    } catch {
      /* fall through to default doc mtime */
    }
  }
  const filePath = path.join(DOCS_ROOT, ...slug) + ".md";
  try {
    return fs.statSync(filePath).mtime;
  } catch {
    return new Date();
  }
}

function buildSitemapAlternates(basePath: string) {
  const languages: Record<string, string> = {};
  for (const spec of SUPPORTED_LOCALES) {
    languages[spec.hreflang] = `${SITE_ORIGIN}${localizePath(basePath, spec.code)}`;
  }
  return { languages };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const { releases } = getAllReleases();
  const latestReleaseDate = releases[0]?.date ? new Date(releases[0].date) : new Date();
  const now = new Date();

  const localizedCorePages: MetadataRoute.Sitemap = [
    { basePath: "/", lastModified: latestReleaseDate, changeFrequency: "weekly" as const, priority: 1.0 },
    { basePath: "/changelog", lastModified: latestReleaseDate, changeFrequency: "daily" as const, priority: 0.9 },
    { basePath: "/docs", lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 },
  ].flatMap((entry) => {
    const alternates = buildSitemapAlternates(entry.basePath);
    return SUPPORTED_LOCALES.map((spec) => ({
      url: `${SITE_ORIGIN}${localizePath(entry.basePath, spec.code)}`,
      lastModified: entry.lastModified,
      changeFrequency: entry.changeFrequency,
      priority: spec.code === DEFAULT_LOCALE ? entry.priority : Math.max(0.7, entry.priority - 0.1),
      alternates,
    }));
  });

  const zhOnlyRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_ORIGIN}/events`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_ORIGIN}/tools/dst`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_ORIGIN}/tools/dst/events/finders-feast-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_ORIGIN}/tools/server-config`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_ORIGIN}/tools/dst/events/winters-feast-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_ORIGIN}/tools/live2d`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const docRoutes: MetadataRoute.Sitemap = getAllDocSlugs().flatMap((slug) => {
    const basePath = `/docs/${slug.join("/")}`;
    const isGameGuide = slug[0] === "games";
    const alternates = buildSitemapAlternates(basePath);
    return SUPPORTED_LOCALES.map((spec) => ({
      url: `${SITE_ORIGIN}${localizePath(basePath, spec.code)}`,
      lastModified: readDocLastModified(slug, spec.code),
      changeFrequency: "weekly" as const,
      priority:
        spec.code === DEFAULT_LOCALE
          ? isGameGuide
            ? 0.85
            : 0.8
          : hasLocalizedDoc(slug, spec.code)
            ? 0.8
            : 0.6,
      alternates,
    }));
  });

  return [...localizedCorePages, ...zhOnlyRoutes, ...docRoutes];
}
