import { NextResponse, type NextRequest } from "next/server";
import { loadProductReleases } from "@/app/changelog/_lib/releases";
import { buildReleaseChangelogUrl, resolveReleaseLocale } from "../_locale";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function stripV(v: string): string {
  return v.replace(/^v/i, "").trim();
}

export async function GET(request: NextRequest) {
  const locale = resolveReleaseLocale(request);
  const releases = loadProductReleases("desktop", locale);
  const latest = releases[0];
  if (!latest) {
    return NextResponse.json({ error: "no desktop releases found" }, { status: 404 });
  }

  const windowsUrl =
    latest.windowsUrl ||
    "https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-windows-amd64.exe";
  const macosUrl =
    latest.macosUrl ||
    "https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-darwin-arm64.dmg";

  return NextResponse.json(
    {
      product: "desktop",
      locale,
      version: stripV(latest.version),
      tag: latest.version,
      title: latest.title,
      summary: latest.summary,
      publishedAt: latest.date,
      downloadUrl: windowsUrl,
      sha256Url: latest.sha256Url || "https://gamepanel.site/downloads/desktop/latest/SHA256SUMS.txt",
      changelogUrl: buildReleaseChangelogUrl(latest.id, locale),
      assets: {
        "windows/amd64": windowsUrl,
        "darwin/arm64": macosUrl,
        "darwin/amd64": macosUrl,
      },
      ...(latest.macosZipUrl
        ? {
            otaAssets: {
              "windows/amd64": windowsUrl,
              "darwin/arm64": latest.macosZipUrl,
              "darwin/amd64": latest.macosZipUrl,
            },
          }
        : {}),
      highlights: latest.highlights,
      releaseNotes: latest.rawBody,
      recent: releases.slice(0, 6).map((item) => ({
        version: stripV(item.version),
        tag: item.version,
        date: item.date,
        title: item.title,
        summary: item.summary,
        highlights: item.highlights,
        releaseNotes: item.rawBody,
      })),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
        "Access-Control-Allow-Origin": "*",
        Vary: "Accept-Language",
      },
    }
  );
}
