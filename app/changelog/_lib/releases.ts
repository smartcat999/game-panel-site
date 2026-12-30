import fs from "node:fs";
import path from "node:path";
import { parseMarkdown, type MarkdownBlock } from "@/app/docs/_lib/markdown";
import { DEFAULT_LOCALE, type SiteLocale } from "@/app/lib/i18n/config";
import { compareAllReleases, compareProductReleases, type ReleaseProductKind } from "./sort";

export type ReleaseProduct = ReleaseProductKind;

export interface ReleaseEntry {
  id: string;
  product: ReleaseProduct;
  version: string;
  date: string;
  title: string;
  summary: string;
  isLatestForProduct: boolean;
  windowsUrl?: string;
  macosUrl?: string;
  macosZipUrl?: string;
  sha256Url?: string;
  upgradeCommand?: string;
  githubUrl?: string;
  rawBody: string;
  highlights: string[];
  blocks: MarkdownBlock[];
}

export interface ArchivedRelease {
  version: string;
  date: string;
  summary: string;
  githubUrl: string;
}

const RELEASES_ROOT = path.join(process.cwd(), "content", "releases");

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    if (key) meta[key] = val;
  }
  return { meta, body: match[2] };
}

function extractHighlights(body: string): string[] {
  const out: string[] = [];
  for (const rawLine of body.split(/\r?\n/)) {
    const m = rawLine.trim().match(/^-\s+(.+)$/);
    if (!m) continue;
    const clean = m[1].replace(/\*\*/g, "").trim();
    if (clean) out.push(clean);
    if (out.length >= 8) break;
  }
  return out;
}

function readLocalizedReleaseOverlay(
  product: ReleaseProduct,
  file: string,
  locale: SiteLocale,
): { meta: Record<string, string>; body: string } | null {
  if (locale === DEFAULT_LOCALE) return null;
  const localizedFile = path.join(
    process.cwd(),
    "content",
    "locales",
    locale,
    "releases",
    product,
    file,
  );
  if (!fs.existsSync(localizedFile)) return null;
  return parseFrontmatter(fs.readFileSync(localizedFile, "utf8"));
}

export function loadProductReleases(
  product: ReleaseProduct,
  locale: SiteLocale = DEFAULT_LOCALE,
): ReleaseEntry[] {
  const dir = path.join(RELEASES_ROOT, product);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  const entries: ReleaseEntry[] = files.map((file): ReleaseEntry => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { meta, body } = parseFrontmatter(raw);
    const overlay = readLocalizedReleaseOverlay(product, file, locale);
    const effectiveTitle = overlay?.meta.title || meta.title || file.replace(/\.md$/, "");
    const effectiveSummary = overlay?.meta.summary ?? meta.summary ?? "";
    const effectiveBody = overlay && overlay.body.trim().length > 0 ? overlay.body : body;

    const version = meta.version || file.replace(/\.md$/, "");
    const parsed = parseMarkdown(effectiveBody, locale);
    return {
      id: `${product}-${version}`,
      product,
      version,
      date: meta.date || "",
      title: effectiveTitle,
      summary: effectiveSummary,
      isLatestForProduct: false,
      windowsUrl: meta.windowsUrl || undefined,
      macosUrl: meta.macosUrl || undefined,
      macosZipUrl: meta.macosZipUrl || undefined,
      sha256Url: meta.sha256Url || undefined,
      upgradeCommand: meta.upgradeCommand || undefined,
      githubUrl: meta.githubUrl || undefined,
      rawBody: effectiveBody.trim(),
      highlights: extractHighlights(effectiveBody),
      blocks: parsed.blocks,
    };
  });

  entries.sort(compareProductReleases);

  if (entries.length > 0) {
    entries[0].isLatestForProduct = true;
  }
  return entries;
}

export function getAllReleases(locale: SiteLocale = DEFAULT_LOCALE): {
  releases: ReleaseEntry[];
  latestDesktop: ReleaseEntry | null;
  latestLite: ReleaseEntry | null;
  liteArchive: ArchivedRelease[];
} {
  const desktop = loadProductReleases("desktop", locale);
  const lite = loadProductReleases("lite", locale);
  const releases = [...desktop, ...lite].sort(compareAllReleases);

  let liteArchive: ArchivedRelease[] = [];
  const localizedArchive =
    locale !== DEFAULT_LOCALE
      ? path.join(process.cwd(), "content", "locales", locale, "releases", "lite", "archive-v0.2.json")
      : null;
  const archiveFile =
    localizedArchive && fs.existsSync(localizedArchive)
      ? localizedArchive
      : path.join(RELEASES_ROOT, "lite", "archive-v0.2.json");

  if (fs.existsSync(archiveFile)) {
    const raw = JSON.parse(fs.readFileSync(archiveFile, "utf8")) as Array<{
      version: string;
      date: string;
      summary: string;
    }>;
    liteArchive = raw.map((item) => ({
      ...item,
      githubUrl: `https://github.com/smartcat999/game-panel-lite/releases/tag/${item.version}`,
    }));
  }

  return {
    releases,
    latestDesktop: desktop[0] ?? null,
    latestLite: lite[0] ?? null,
    liteArchive,
  };
}
