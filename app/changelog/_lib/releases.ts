import fs from "node:fs";
import path from "node:path";
import { parseMarkdown, type MarkdownBlock } from "@/app/docs/_lib/markdown";

export type ReleaseProduct = "desktop" | "lite";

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

function compareSemverDesc(a: string, b: string): number {
  const pa = a.replace(/^v/i, "").split(".").map((n) => Number.parseInt(n, 10) || 0);
  const pb = b.replace(/^v/i, "").split(".").map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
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

export function loadProductReleases(product: ReleaseProduct): ReleaseEntry[] {
  const dir = path.join(RELEASES_ROOT, product);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  const entries: ReleaseEntry[] = files.map((file): ReleaseEntry => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { meta, body } = parseFrontmatter(raw);
    const version = meta.version || file.replace(/\.md$/, "");
    const parsed = parseMarkdown(body);
    return {
      id: `${product}-${version}`,
      product,
      version,
      date: meta.date || "",
      title: meta.title || version,
      summary: meta.summary || "",
      isLatestForProduct: false,
      windowsUrl: meta.windowsUrl || undefined,
      macosUrl: meta.macosUrl || undefined,
      sha256Url: meta.sha256Url || undefined,
      upgradeCommand: meta.upgradeCommand || undefined,
      githubUrl: meta.githubUrl || undefined,
      rawBody: body.trim(),
      highlights: extractHighlights(body),
      blocks: parsed.blocks,
    };
  });

  entries.sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return compareSemverDesc(a.version, b.version);
  });

  if (entries.length > 0) {
    entries[0].isLatestForProduct = true;
  }
  return entries;
}

export function getAllReleases(): {
  releases: ReleaseEntry[];
  latestDesktop: ReleaseEntry | null;
  latestLite: ReleaseEntry | null;
  liteArchive: ArchivedRelease[];
} {
  const desktop = loadProductReleases("desktop");
  const lite = loadProductReleases("lite");
  const releases = [...desktop, ...lite].sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    if (a.product !== b.product) return a.product === "desktop" ? -1 : 1;
    return compareSemverDesc(a.version, b.version);
  });

  let liteArchive: ArchivedRelease[] = [];
  const archiveFile = path.join(RELEASES_ROOT, "lite", "archive-v0.2.json");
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
