import type { NextRequest } from "next/server";
import { DEFAULT_LOCALE, SITE_ORIGIN, localizePath, type SiteLocale } from "@/app/lib/i18n/config";

export function resolveReleaseLocale(request: NextRequest): SiteLocale {
  const explicit =
    request.nextUrl.searchParams.get("lang") ||
    request.nextUrl.searchParams.get("locale") ||
    "";
  if (explicit.trim()) {
    return explicit.trim().toLowerCase().startsWith("en") ? "en" : DEFAULT_LOCALE;
  }
  const accept = (request.headers.get("accept-language") || "").trim().toLowerCase();
  if (!accept) return DEFAULT_LOCALE;
  // Inspect first preferred language tag (e.g. "en-US,en;q=0.9,zh-CN;q=0.8").
  const primary = accept.split(",")[0]?.split(";")[0]?.trim() || "";
  if (primary.startsWith("en")) return "en";
  return DEFAULT_LOCALE;
}

export function buildReleaseChangelogUrl(releaseId: string, locale: SiteLocale): string {
  return `${SITE_ORIGIN}${localizePath("/changelog", locale)}#${releaseId}`;
}
