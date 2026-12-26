import { NextResponse } from "next/server";
import { getSiteConfig } from "@/app/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const { community } = getSiteConfig();
  const target =
    (community.enabled && (community.qq.joinUrl || community.feishu.joinUrl)) || "";

  if (!target) {
    return NextResponse.redirect(new URL("/", request.url), {
      status: 302,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return NextResponse.redirect(target, {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
}
