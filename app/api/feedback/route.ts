import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getSiteConfig } from "@/app/lib/config";

export const runtime = "nodejs";

type FeedbackCategory = "event" | "bug" | "feature" | "doc";

interface CategoryMeta {
  label: string;
  template: "orange" | "red" | "blue" | "turquoise";
  ghLabel: string;
}

interface SavedAttachment {
  name: string;
  url: string;
  mime: string;
  size: number;
  buffer: Buffer;
  feishuImageKey?: string;
}

const CATEGORY_MAP: Record<FeedbackCategory, CategoryMeta> = {
  event: { label: "活动纠错", template: "orange", ghLabel: "event" },
  bug: { label: "Bug 报错", template: "red", ghLabel: "bug" },
  feature: { label: "功能建议", template: "blue", ghLabel: "enhancement" },
  doc: { label: "文档问题", template: "turquoise", ghLabel: "documentation" },
};

const rateBuckets = new Map<string, number[]>();
let lastCleanupMs = 0;
let cachedFeishuToken: { token: string; expiresAt: number; appId: string } | null = null;

function getClientIP(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string, maxRequests: number, windowSeconds: number): boolean {
  const windowMs = windowSeconds * 1000;
  const now = Date.now();
  if (rateBuckets.size > 1000) {
    for (const [key, times] of rateBuckets.entries()) {
      const fresh = times.filter((t) => now - t < windowMs);
      if (fresh.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, fresh);
    }
  }
  const history = (rateBuckets.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (history.length >= maxRequests) {
    rateBuckets.set(ip, history);
    return false;
  }
  history.push(now);
  rateBuckets.set(ip, history);
  return true;
}

function sanitizeLine(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
}

function makeTicketId(): string {
  return `GP-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

function detectImageFormat(buf: Buffer): { ext: "webp" | "png" | "jpg" | "gif"; mime: string } | null {
  if (buf.length < 12) return null;
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") {
    return { ext: "webp", mime: "image/webp" };
  }
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { ext: "png", mime: "image/png" };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: "jpg", mime: "image/jpeg" };
  }
  if (buf.subarray(0, 4).toString("ascii") === "GIF8") {
    return { ext: "gif", mime: "image/gif" };
  }
  return null;
}

function resolvePublicBaseUrl(request: Request, configuredBaseUrl: string): string {
  if (configuredBaseUrl) return configuredBaseUrl;
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "http";
  const host = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() || request.headers.get("host")?.trim();
  if (host) return `${proto}://${host}`;
  return "";
}

function appendLocalFeedbackRecord(
  storageDir: string,
  record: Record<string, unknown>
): boolean {
  try {
    const dataRoot = path.dirname(storageDir);
    fs.mkdirSync(dataRoot, { recursive: true });
    const archiveFile = path.join(dataRoot, "feedback-records.jsonl");
    fs.appendFileSync(archiveFile, `${JSON.stringify(record)}\n`, "utf8");
    return true;
  } catch (err) {
    console.error("[feedback] local archive write error:", err);
    return false;
  }
}

function maybeCleanupExpiredFiles(storageDir: string, retentionDays: number): void {
  const now = Date.now();
  if (now - lastCleanupMs < 60 * 60 * 1000) return;
  lastCleanupMs = now;
  const cutoff = now - retentionDays * 24 * 60 * 60 * 1000;
  try {
    if (!fs.existsSync(storageDir)) return;
    for (const entry of fs.readdirSync(storageDir)) {
      const fullPath = path.join(storageDir, entry);
      const stat = fs.statSync(fullPath);
      if (stat.isFile() && stat.mtimeMs < cutoff) {
        fs.unlinkSync(fullPath);
      }
    }
  } catch (err) {
    console.error("[feedback] cleanup error:", err);
  }
}

async function getFeishuTenantToken(appId: string, appSecret: string): Promise<string | null> {
  if (!appId || !appSecret) return null;
  if (cachedFeishuToken && cachedFeishuToken.appId === appId && Date.now() < cachedFeishuToken.expiresAt) {
    return cachedFeishuToken.token;
  }
  try {
    const res = await fetch("https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ app_id: appId, app_secret: appSecret }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { code?: number; tenant_access_token?: string; expire?: number };
    if (json.code !== 0 || !json.tenant_access_token) return null;
    const ttlMs = Math.max(60, (json.expire ?? 7200) - 180) * 1000;
    cachedFeishuToken = {
      token: json.tenant_access_token,
      expiresAt: Date.now() + ttlMs,
      appId,
    };
    return json.tenant_access_token;
  } catch (err) {
    console.error("[feedback] feishu token error:", err);
    return null;
  }
}

async function uploadImageToFeishu(
  token: string,
  attachment: SavedAttachment
): Promise<string | undefined> {
  try {
    const form = new FormData();
    form.set("image_type", "message");
    const bytes = new Uint8Array(attachment.buffer);
    form.set("image", new Blob([bytes], { type: attachment.mime }), attachment.name);
    const res = await fetch("https://open.feishu.cn/open-apis/im/v1/images", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: form,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return undefined;
    const json = (await res.json()) as { code?: number; data?: { image_key?: string } };
    if (json.code === 0 && json.data?.image_key) {
      return json.data.image_key;
    }
    return undefined;
  } catch (err) {
    console.error("[feedback] feishu image upload error:", err);
    return undefined;
  }
}

async function createGitHubIssue(params: {
  token: string;
  repo: string;
  ticketId: string;
  meta: CategoryMeta;
  summary: string;
  content: string;
  contact: string;
  environment: string;
  clientInfo: string;
  pageUrl: string;
  attachments: SavedAttachment[];
}): Promise<{ number: number; url: string } | null> {
  if (!params.token) return null;

  const firstLine = params.summary || params.content.split(/\r?\n/)[0]?.trim() || params.content;
  const titleSummary = firstLine.length > 52 ? `${firstLine.slice(0, 52)}...` : firstLine;
  const bodyLines = [
    `> 官网零登录反馈自动归档 · 编号 \`${params.ticketId}\``,
    "",
    `- **分类**：${params.meta.label}`,
    `- **来源页面**：${params.pageUrl || "未提供"}`,
    ...(params.environment ? [`- **使用环境**：${params.environment}`] : []),
    ...(params.clientInfo ? [`- **客户端**：${params.clientInfo}`] : []),
    `- **联系方式**：${params.contact || "未留"}`,
    "",
    "### 详细内容",
    "",
    params.content,
  ];

  if (params.attachments.length > 0) {
    bodyLines.push("", "### 截图附件", "");
    params.attachments.forEach((att, idx) => {
      bodyLines.push(`![截图 ${idx + 1}](${att.url})`);
    });
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${params.repo}/issues`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${params.token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
        "User-Agent": "gamepanel-site-feedback",
      },
      body: JSON.stringify({
        title: `[${params.meta.label}] ${titleSummary}`,
        body: bodyLines.join("\n"),
        labels: ["from-site", params.meta.ghLabel],
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      console.error("[feedback] github issue failed:", res.status);
      return null;
    }
    const json = (await res.json()) as { number?: number; html_url?: string };
    if (typeof json.number === "number" && typeof json.html_url === "string") {
      return { number: json.number, url: json.html_url };
    }
    return null;
  } catch (err) {
    console.error("[feedback] github issue error:", err);
    return null;
  }
}

async function sendFeishuCard(params: {
  webhookUrl: string;
  secret: string;
  ticketId: string;
  meta: CategoryMeta;
  summary: string;
  content: string;
  contact: string;
  environment: string;
  clientInfo: string;
  pageUrl: string;
  attachments: SavedAttachment[];
  issue: { number: number; url: string } | null;
}): Promise<boolean> {
  if (!params.webhookUrl) return false;

  const timestamp = String(Math.floor(Date.now() / 1000));
  const signPayload: Record<string, string> = {};
  if (params.secret) {
    const stringToSign = `${timestamp}\n${params.secret}`;
    signPayload.timestamp = timestamp;
    signPayload.sign = crypto.createHmac("sha256", stringToSign).digest("base64");
  }

  const timeText = new Date().toLocaleString("zh-CN", {
    timeZone: "Asia/Shanghai",
    hour12: false,
  });

  const fields = [
    { is_short: true, text: { tag: "lark_md", content: `**反馈类型**\n${params.meta.label}` } },
    { is_short: true, text: { tag: "lark_md", content: `**反馈编号**\n\`${params.ticketId}\`` } },
    { is_short: true, text: { tag: "lark_md", content: `**来源页面**\n${params.pageUrl || "官网"}` } },
    { is_short: true, text: { tag: "lark_md", content: `**联系方式**\n${params.contact || "未填写"}` } },
  ];
  if (params.environment || params.clientInfo) {
    fields.push({
      is_short: false,
      text: {
        tag: "lark_md",
        content: `**环境信息**\n${[params.environment, params.clientInfo].filter(Boolean).join(" · ")}`,
      },
    });
  }

  const detailBlock = params.summary
    ? `**摘要**：${params.summary}\n\n**详细说明**\n${params.content}`
    : `**详细说明**\n${params.content}`;

  const elements: Record<string, unknown>[] = [
    { tag: "div", fields },
    { tag: "hr" },
    {
      tag: "div",
      text: { tag: "lark_md", content: detailBlock },
    },
  ];

  // Embed native Feishu images if uploaded via appId/appSecret, otherwise attach clickable links
  const embedded = params.attachments.filter((a) => Boolean(a.feishuImageKey));
  for (let i = 0; i < embedded.length; i++) {
    elements.push({
      tag: "img",
      img_key: embedded[i].feishuImageKey,
      alt: { tag: "plain_text", content: `用户截图 ${i + 1}` },
      mode: "fit_horizontal",
      preview: true,
    });
  }

  const linkOnly = params.attachments.filter((a) => !a.feishuImageKey);
  if (linkOnly.length > 0) {
    const linksText = linkOnly
      .map((att, idx) => `[查看截图 ${idx + 1} (${Math.round(att.size / 1024)}KB)](${att.url})`)
      .join("  ·  ");
    elements.push({
      tag: "div",
      text: { tag: "lark_md", content: `**截图附件**\n${linksText}` },
    });
  }

  if (params.issue) {
    elements.push({
      tag: "action",
      actions: [
        {
          tag: "button",
          text: { tag: "plain_text", content: `查看 GitHub Issue #${params.issue.number}` },
          type: "primary",
          url: params.issue.url,
        },
      ],
    });
  }

  elements.push({
    tag: "note",
    elements: [{ tag: "plain_text", content: `gamepanel.site · ${timeText} (CST)` }],
  });

  try {
    const res = await fetch(params.webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...signPayload,
        msg_type: "interactive",
        card: {
          config: { wide_screen_mode: true },
          header: {
            template: params.meta.template,
            title: {
              tag: "plain_text",
              content: `[${params.meta.label}] 官网新反馈 · ${params.ticketId}`,
            },
          },
          elements,
        },
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      console.error("[feedback] feishu webhook http error:", res.status);
      return false;
    }
    const json = (await res.json().catch(() => ({}))) as { code?: number; StatusCode?: number };
    const ok =
      (json.code === undefined || json.code === 0) &&
      (json.StatusCode === undefined || json.StatusCode === 0);
    if (!ok) console.error("[feedback] feishu webhook rejected:", json);
    return ok;
  } catch (err) {
    console.error("[feedback] feishu webhook error:", err);
    return false;
  }
}

async function parsePayload(request: Request): Promise<{
  category: string;
  summary: string;
  content: string;
  contact: string;
  environment: string;
  clientInfo: string;
  pageUrl: string;
  website: string;
  files: File[];
} | null> {
  const ct = request.headers.get("content-type") || "";
  if (ct.includes("multipart/form-data")) {
    try {
      const form = await request.formData();
      const getStr = (k: string) => {
        const v = form.get(k);
        return typeof v === "string" ? v : "";
      };
      const files = form
        .getAll("images")
        .filter((v): v is File => v instanceof File && v.size > 0);
      return {
        category: getStr("category"),
        summary: getStr("summary"),
        content: getStr("content"),
        contact: getStr("contact"),
        environment: getStr("environment"),
        clientInfo: getStr("clientInfo"),
        pageUrl: getStr("pageUrl"),
        website: getStr("website"),
        files,
      };
    } catch {
      return null;
    }
  }

  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const obj = parsed as Record<string, unknown>;
    const getStr = (k: string) => (typeof obj[k] === "string" ? obj[k] : "");
    return {
      category: getStr("category"),
      summary: getStr("summary"),
      content: getStr("content"),
      contact: getStr("contact"),
      environment: getStr("environment"),
      clientInfo: getStr("clientInfo"),
      pageUrl: getStr("pageUrl"),
      website: getStr("website"),
      files: [],
    };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const cfg = getSiteConfig();
  const { feedback } = cfg;
  if (!feedback.enabled) {
    return NextResponse.json({ ok: false, error: "反馈通道已临时关闭。" }, { status: 503 });
  }

  const ip = getClientIP(request);
  if (!checkRateLimit(ip, feedback.rateLimit.maxRequests, feedback.rateLimit.windowSeconds)) {
    return NextResponse.json(
      { ok: false, error: "提交太频繁了，请稍等几分钟后再试。" },
      { status: 429 }
    );
  }

  const payload = await parsePayload(request);
  if (!payload) {
    return NextResponse.json({ ok: false, error: "请求格式不正确。" }, { status: 400 });
  }

  // Silent honeypot
  if (payload.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      ticketId: makeTicketId(),
      feishuSent: false,
      issueNumber: null,
      attachmentCount: 0,
    });
  }

  const rawCategory = payload.category.trim();
  if (!(rawCategory in CATEGORY_MAP)) {
    return NextResponse.json({ ok: false, error: "请选择有效的反馈类型。" }, { status: 400 });
  }
  const category = rawCategory as FeedbackCategory;
  const meta = CATEGORY_MAP[category];

  const content = payload.content.trim();
  const minLen = payload.files.length > 0 ? 2 : 4;
  if (content.length < minLen || content.length > 3000) {
    return NextResponse.json(
      { ok: false, error: `详细说明需在 ${minLen} 到 3000 字之间。` },
      { status: 400 }
    );
  }

  if (payload.files.length > feedback.attachments.maxFiles) {
    return NextResponse.json(
      { ok: false, error: `单次最多上传 ${feedback.attachments.maxFiles} 张截图。` },
      { status: 400 }
    );
  }

  const ticketId = makeTicketId();
  const maxBytes = feedback.attachments.maxFileSizeKB * 1024;
  const baseUrl = resolvePublicBaseUrl(request, cfg.site.publicBaseUrl);
  const attachments: SavedAttachment[] = [];

  if (payload.files.length > 0) {
    fs.mkdirSync(feedback.attachments.storageDir, { recursive: true });
    maybeCleanupExpiredFiles(feedback.attachments.storageDir, feedback.attachments.retentionDays);

    for (const file of payload.files) {
      if (file.size > maxBytes) {
        return NextResponse.json(
          {
            ok: false,
            error: `单张图片压缩后仍超过 ${Math.round(feedback.attachments.maxFileSizeKB / 1024 * 10) / 10} MB 限制。`,
          },
          { status: 400 }
        );
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      const detected = detectImageFormat(buffer);
      if (!detected) {
        return NextResponse.json(
          { ok: false, error: "仅支持 PNG / JPG / WebP / GIF 格式图片。" },
          { status: 400 }
        );
      }
      const fileName = `${ticketId.toLowerCase()}-${crypto.randomBytes(6).toString("hex")}.${detected.ext}`;
      const targetPath = path.join(feedback.attachments.storageDir, fileName);
      fs.writeFileSync(targetPath, buffer);

      attachments.push({
        name: fileName,
        url: `${baseUrl}/api/feedback/media/${fileName}`,
        mime: detected.mime,
        size: buffer.length,
        buffer,
      });
    }

    // Optional native Feishu image upload when appId + appSecret are configured
    if (feedback.feishu.appId && feedback.feishu.appSecret) {
      const token = await getFeishuTenantToken(feedback.feishu.appId, feedback.feishu.appSecret);
      if (token) {
        await Promise.all(
          attachments.map(async (att) => {
            att.feishuImageKey = await uploadImageToFeishu(token, att);
          })
        );
      }
    }
  }

  const summary = sanitizeLine(payload.summary, 80);
  const contact = sanitizeLine(payload.contact, 120);
  const environment = sanitizeLine(payload.environment, 64);
  const clientInfo = sanitizeLine(payload.clientInfo, 96);
  const pageUrl = sanitizeLine(payload.pageUrl, 240);

  const issue = await createGitHubIssue({
    token: feedback.github.token,
    repo: feedback.github.repo,
    ticketId,
    meta,
    summary,
    content,
    contact,
    environment,
    clientInfo,
    pageUrl,
    attachments,
  });

  const feishuSent = await sendFeishuCard({
    webhookUrl: feedback.feishu.webhookUrl,
    secret: feedback.feishu.secret,
    ticketId,
    meta,
    summary,
    content,
    contact,
    environment,
    clientInfo,
    pageUrl,
    attachments,
    issue,
  });

  const savedLocally = appendLocalFeedbackRecord(feedback.attachments.storageDir, {
    ticketId,
    createdAt: new Date().toISOString(),
    category,
    categoryLabel: meta.label,
    summary,
    content,
    contact,
    environment,
    clientInfo,
    pageUrl,
    attachments: attachments.map((a) => ({ name: a.name, url: a.url, size: a.size })),
    feishuSent,
    issueNumber: issue?.number ?? null,
    issueUrl: issue?.url ?? null,
  });

  console.info(
    JSON.stringify({
      event: "site.feedback.received",
      ticketId,
      category,
      pageUrl,
      environment,
      hasContact: contact.length > 0,
      attachmentCount: attachments.length,
      savedLocally,
      feishuSent,
      issueNumber: issue?.number ?? null,
    })
  );

  return NextResponse.json({
    ok: true,
    ticketId,
    feishuSent,
    issueNumber: issue?.number ?? null,
    attachmentCount: attachments.length,
    attachments: attachments.map((a) => ({ name: a.name, url: a.url, size: a.size })),
  });
}
