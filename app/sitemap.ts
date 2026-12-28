import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { getAllReleases } from "./changelog/_lib/releases";
import { getAllDocSlugs } from "./docs/_lib/docs";

const SITE_URL = "https://gamepanel.site";
const DOCS_ROOT = path.join(process.cwd(), "content", "docs");

function readDocLastModified(slug: string[]): Date {
  const filePath = path.join(DOCS_ROOT, ...slug) + ".md";
  try {
    return fs.statSync(filePath).mtime;
  } catch {
    return new Date();
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const { releases } = getAllReleases();
  const latestReleaseDate = releases[0]?.date ? new Date(releases[0].date) : new Date();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: latestReleaseDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/changelog`,
      lastModified: latestReleaseDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/docs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/events`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/tools/dst`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/tools/dst/events/finders-feast-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/tools/dst/events/winters-feast-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/tools/live2d`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const docRoutes: MetadataRoute.Sitemap = getAllDocSlugs().map((slug) => ({
    url: `${SITE_URL}/docs/${slug.join("/")}`,
    lastModified: readDocLastModified(slug),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...docRoutes];
}
