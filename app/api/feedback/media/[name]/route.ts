import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getSiteConfig } from "@/app/lib/config";

export const runtime = "nodejs";

const SAFE_NAME_RE = /^[a-zA-Z0-9_-]{8,64}\.(webp|png|jpg|gif)$/;

const MIME_BY_EXT: Record<string, string> = {
  webp: "image/webp",
  png: "image/png",
  jpg: "image/jpeg",
  gif: "image/gif",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  if (!SAFE_NAME_RE.test(name)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const storageDir = getSiteConfig().feedback.attachments.storageDir;
  const fullPath = path.join(storageDir, path.basename(name));
  if (!fs.existsSync(fullPath)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const ext = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
  const data = fs.readFileSync(fullPath);

  return new NextResponse(new Uint8Array(data), {
    status: 200,
    headers: {
      "Content-Type": MIME_BY_EXT[ext] || "application/octet-stream",
      "Content-Length": String(data.length),
      "Content-Disposition": "inline",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
