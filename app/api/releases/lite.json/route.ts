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
  const releases = loadProductReleases("lite", locale);
  const latest = releases[0];
  if (!latest) {
    return NextResponse.json({ error: "no lite releases found" }, { status: 404 });
  }

  return NextResponse.json(
    {
      product: "lite",
      locale,
      version: stripV(latest.version),
      tag: latest.version,
      imageTag: latest.version,
      title: latest.title,
      summary: latest.summary,
      publishedAt: latest.date,
      upgradeCommand:
        latest.upgradeCommand ||
        `GP_IMAGE_TAG=${latest.version} docker compose pull && docker compose up -d`,
      installScriptCommand: "curl -fsSL https://gamepanel.site/install.sh | bash",
      changelogUrl: buildReleaseChangelogUrl(latest.id, locale),
      githubUrl: latest.githubUrl || "https://github.com/smartcat999/game-panel-lite/releases",
      highlights: latest.highlights,
      releaseNotes: latest.rawBody,
      recent: releases.slice(0, 6).map((item) => ({
        version: stripV(item.version),
        tag: item.version,
        date: item.date,
        title: item.title,
        summary: item.summary,
        upgradeCommand: item.upgradeCommand || "",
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
