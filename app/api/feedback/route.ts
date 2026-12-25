import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getSiteConfig } from "@/app/lib/config";

export const runtime = "nodejs";

type FeedbackCategory = "event" | "bug" | "feature" | "doc";

interface CategoryMeta {
  label: string;
  template: "orange" | "red" | "blue" | "turquoise";
  ghLabel: string;
}

const CATEGORY_MAP: Record<FeedbackCategory, CategoryMeta> = {
  event: { label: "活动纠错", template: "orange", ghLabel: "event" },
  bug: { label: "Bug 报错", template: "red", ghLabel: "bug" },
  feature: { label: "功能建议", template: "blue", ghLabel: "enhancement" },
  doc: { label: "文档问题", template: "turquoise", ghLabel: "documentation" },
};

const rateBuckets = new Map<string, number[]>();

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

async function createGitHubIssue(params: {
  token: string;
  repo: string;
  ticketId: string;
  meta: CategoryMeta;
  content: string;
  contact: string;
  pageUrl: string;
}): Promise<{ number: number; url: string } | null> {
  if (!params.token) return null;

  const firstLine = params.content.split(/\r?\n/)[0]?.trim() || params.content;
  const titleSummary = firstLine.length > 52 ? `${firstLine.slice(0, 52)}...` : firstLine;
  const bodyLines = [
    `> 官网零登录反馈自动归档 · 编号 \`${params.ticketId}\``,
    "",
    `- **分类**：${params.meta.label}`,
    `- **来源页面**：${params.pageUrl || "未提供"}`,
    `- **联系方式**：${params.contact || "未留"}`,
    "",
    "### 详细内容",
    "",
    params.content,
  ];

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
  content: string;
  contact: string;
  pageUrl: string;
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

  const elements: Record<string, unknown>[] = [
    {
      tag: "div",
      fields: [
        {
          is_short: true,
          text: { tag: "lark_md", content: `**反馈类型**\n${params.meta.label}` },
        },
        {
          is_short: true,
          text: { tag: "lark_md", content: `**反馈编号**\n\`${params.ticketId}\`` },
        },
        {
          is_short: true,
          text: { tag: "lark_md", content: `**来源页面**\n${params.pageUrl || "官网"}` },
        },
        {
          is_short: true,
          text: { tag: "lark_md", content: `**联系方式**\n${params.contact || "未填写"}` },
        },
      ],
    },
    { tag: "hr" },
    {
      tag: "div",
      text: {
        tag: "lark_md",
        content: `**详细说明**\n${params.content}`,
      },
    },
  ];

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
    elements: [
      {
        tag: "plain_text",
        content: `gamepanel.site · ${timeText} (CST)`,
      },
    ],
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
    if (!ok) {
      console.error("[feedback] feishu webhook rejected:", json);
    }
    return ok;
  } catch (err) {
    console.error("[feedback] feishu webhook error:", err);
    return false;
  }
}

export async function POST(request: Request) {
  const { feedback } = getSiteConfig();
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

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "请求格式不正确。" }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "无法解析请求内容。" }, { status: 400 });
  }

  // Silent honeypot for automated spam bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      ticketId: makeTicketId(),
      feishuSent: false,
      issueNumber: null,
    });
  }

  const rawCategory = typeof body.category === "string" ? body.category.trim() : "";
  if (!(rawCategory in CATEGORY_MAP)) {
    return NextResponse.json({ ok: false, error: "请选择有效的反馈类型。" }, { status: 400 });
  }
  const category = rawCategory as FeedbackCategory;
  const meta = CATEGORY_MAP[category];

  const content = typeof body.content === "string" ? body.content.trim() : "";
  if (content.length < 4 || content.length > 1500) {
    return NextResponse.json(
      { ok: false, error: "详细说明需在 4 到 1500 字之间。" },
      { status: 400 }
    );
  }

  const contact = sanitizeLine(body.contact, 120);
  const pageUrl = sanitizeLine(body.pageUrl, 240);
  const ticketId = makeTicketId();

  const issue = await createGitHubIssue({
    token: feedback.github.token,
    repo: feedback.github.repo,
    ticketId,
    meta,
    content,
    contact,
    pageUrl,
  });
  const feishuSent = await sendFeishuCard({
    webhookUrl: feedback.feishu.webhookUrl,
    secret: feedback.feishu.secret,
    ticketId,
    meta,
    content,
    contact,
    pageUrl,
    issue,
  });

  console.info(
    JSON.stringify({
      event: "site.feedback.received",
      ticketId,
      category,
      pageUrl,
      hasContact: contact.length > 0,
      feishuSent,
      issueNumber: issue?.number ?? null,
    })
  );

  return NextResponse.json({
    ok: true,
    ticketId,
    feishuSent,
    issueNumber: issue?.number ?? null,
  });
}
