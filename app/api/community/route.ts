import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { getSiteConfig } from "@/app/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const qrCache = new Map<string, string>();

async function buildQrDataUrl(url: string): Promise<string> {
  if (!url) return "";
  const cached = qrCache.get(url);
  if (cached) return cached;
  try {
    const svg = await QRCode.toString(url, {
      type: "svg",
      width: 240,
      margin: 2,
      errorCorrectionLevel: "M",
      color: {
        dark: "#14161f",
        light: "#ffffff",
      },
    });
    const dataUrl = `data:image/svg+xml;base64,${Buffer.from(svg, "utf8").toString("base64")}`;
    if (qrCache.size > 32) qrCache.clear();
    qrCache.set(url, dataUrl);
    return dataUrl;
  } catch (err) {
    console.error("[community] qr generation failed:", err);
    return "";
  }
}

export async function GET() {
  const { community } = getSiteConfig();
  const qqActive = community.enabled && Boolean(community.qq.joinUrl || community.qq.number);
  const feishuActive = community.enabled && Boolean(community.feishu.joinUrl);

  const [qqQr, feishuQr] = await Promise.all([
    qqActive && community.qq.joinUrl ? buildQrDataUrl(community.qq.joinUrl) : Promise.resolve(""),
    feishuActive ? buildQrDataUrl(community.feishu.joinUrl) : Promise.resolve(""),
  ]);

  return NextResponse.json(
    {
      enabled: community.enabled && (qqActive || feishuActive),
      qq: qqActive
        ? {
            name: community.qq.name || "GamePanel 玩家交流群",
            number: community.qq.number,
            joinUrl: community.qq.joinUrl,
            note: community.qq.note,
            qrDataUrl: qqQr,
          }
        : null,
      feishu: feishuActive
        ? {
            name: community.feishu.name || "GamePanel 飞书交流群",
            joinUrl: community.feishu.joinUrl,
            note: community.feishu.note,
            qrDataUrl: feishuQr,
          }
        : null,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
