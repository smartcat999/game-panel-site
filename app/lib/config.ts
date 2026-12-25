import fs from "node:fs";
import path from "node:path";

/**
 * Unified GamePanel Site runtime configuration loader.
 *
 * Follows the exact GamePanel platform convention (`pkg/config`):
 *   1. YAML config file (`GP_CONFIG` -> `./config.yaml` -> `/etc/gamepanel/site.yaml`)
 *   2. `${ENV_VAR}` and `${ENV_VAR:-default}` placeholder expansion inside YAML
 *   3. Direct `GP_*` environment variable overrides (highest precedence)
 *   4. Automatic mtime-based hot reload when the mounted YAML file changes
 */
export interface SiteConfig {
  configPath: string | null;
  feedback: {
    enabled: boolean;
    rateLimit: {
      maxRequests: number;
      windowSeconds: number;
    };
    feishu: {
      webhookUrl: string;
      secret: string;
    };
    github: {
      token: string;
      repo: string;
    };
  };
}

interface RawMap {
  [key: string]: string | number | boolean | RawMap;
}

const DEFAULT_SEARCH_PATHS = [
  path.join(process.cwd(), "config.yaml"),
  "/etc/gamepanel/site.yaml",
];

let cachedConfig: SiteConfig | null = null;
let cachedFilePath: string | null = null;
let cachedMtimeMs = -1;
let lastStatCheckMs = 0;
const STAT_TTL_MS = 2000;

function expandEnvPlaceholders(value: string): string {
  return value.replace(/\$\{([A-Z0-9_]+)(?::-([^}]*))?\}/gi, (_, name: string, fallback?: string) => {
    const envVal = process.env[name];
    if (envVal !== undefined && envVal !== "") return envVal;
    return fallback ?? "";
  });
}

function stripInlineComment(raw: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle && raw[i - 1] !== "\\") inDouble = !inDouble;
    else if (ch === "#" && !inSingle && !inDouble && (i === 0 || /\s/.test(raw[i - 1]))) {
      return raw.slice(0, i).trim();
    }
  }
  return raw.trim();
}

function parseScalar(raw: string): string | number | boolean {
  const cleaned = stripInlineComment(raw);
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    return expandEnvPlaceholders(cleaned.slice(1, -1));
  }
  const expanded = expandEnvPlaceholders(cleaned);
  if (expanded === "true") return true;
  if (expanded === "false") return false;
  if (/^-?\d+$/.test(expanded)) return Number.parseInt(expanded, 10);
  return expanded;
}

/**
 * Minimal, deterministic YAML mapping parser supporting nested keys,
 * comments, quoted strings, booleans, integers, and `${ENV:-default}` expansion.
 */
function parseSimpleYaml(source: string): RawMap {
  const root: RawMap = {};
  const stack: Array<{ indent: number; target: RawMap }> = [{ indent: -1, target: root }];

  for (const rawLine of source.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const indent = rawLine.search(/\S/);
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx <= 0) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    const rest = trimmed.slice(colonIdx + 1).trim();

    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
      stack.pop();
    }
    const parent = stack[stack.length - 1].target;

    if (!rest || rest.startsWith("#")) {
      const child: RawMap = {};
      parent[key] = child;
      stack.push({ indent, target: child });
    } else {
      parent[key] = parseScalar(rest);
    }
  }
  return root;
}

function getNested(obj: RawMap, keys: string[]): unknown {
  let cur: unknown = obj;
  for (const k of keys) {
    if (!cur || typeof cur !== "object") return undefined;
    cur = (cur as RawMap)[k];
  }
  return cur;
}

function asString(val: unknown, fallback: string): string {
  if (typeof val === "string") return val.trim();
  if (typeof val === "number" || typeof val === "boolean") return String(val);
  return fallback;
}

function asBool(val: unknown, fallback: boolean): boolean {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    const low = val.trim().toLowerCase();
    if (low === "true" || low === "1" || low === "yes") return true;
    if (low === "false" || low === "0" || low === "no") return false;
  }
  return fallback;
}

function asPositiveInt(val: unknown, fallback: number): number {
  const n = typeof val === "number" ? val : typeof val === "string" ? Number.parseInt(val, 10) : NaN;
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function resolveConfigFilePath(): string | null {
  const explicit = process.env.GP_CONFIG?.trim();
  if (explicit) {
    return fs.existsSync(explicit) ? explicit : null;
  }
  for (const candidate of DEFAULT_SEARCH_PATHS) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function buildConfig(yamlDoc: RawMap, configPath: string | null): SiteConfig {
  const yamlEnabled = getNested(yamlDoc, ["feedback", "enabled"]);
  const yamlMax = getNested(yamlDoc, ["feedback", "rateLimit", "maxRequests"]);
  const yamlWindow = getNested(yamlDoc, ["feedback", "rateLimit", "windowSeconds"]);
  const yamlFeishuUrl = getNested(yamlDoc, ["feedback", "feishu", "webhookUrl"]);
  const yamlFeishuSecret = getNested(yamlDoc, ["feedback", "feishu", "secret"]);
  const yamlGithubToken = getNested(yamlDoc, ["feedback", "github", "token"]);
  const yamlGithubRepo = getNested(yamlDoc, ["feedback", "github", "repo"]);

  const env = process.env;
  return {
    configPath,
    feedback: {
      enabled:
        env.GP_FEEDBACK_ENABLED !== undefined
          ? asBool(env.GP_FEEDBACK_ENABLED, true)
          : asBool(yamlEnabled, true),
      rateLimit: {
        maxRequests:
          env.GP_FEEDBACK_RATE_LIMIT_MAX !== undefined
            ? asPositiveInt(env.GP_FEEDBACK_RATE_LIMIT_MAX, 5)
            : asPositiveInt(yamlMax, 5),
        windowSeconds:
          env.GP_FEEDBACK_RATE_LIMIT_WINDOW_SECONDS !== undefined
            ? asPositiveInt(env.GP_FEEDBACK_RATE_LIMIT_WINDOW_SECONDS, 600)
            : asPositiveInt(yamlWindow, 600),
      },
      feishu: {
        webhookUrl:
          env.GP_FEEDBACK_FEISHU_WEBHOOK_URL?.trim() ||
          asString(yamlFeishuUrl, ""),
        secret:
          env.GP_FEEDBACK_FEISHU_SECRET?.trim() ||
          asString(yamlFeishuSecret, ""),
      },
      github: {
        token:
          env.GP_FEEDBACK_GITHUB_TOKEN?.trim() ||
          asString(yamlGithubToken, ""),
        repo:
          env.GP_FEEDBACK_GITHUB_REPO?.trim() ||
          asString(yamlGithubRepo, "smartcat999/game-panel-lite"),
      },
    },
  };
}

export function getSiteConfig(): SiteConfig {
  const now = Date.now();
  if (cachedConfig && now - lastStatCheckMs < STAT_TTL_MS) {
    return cachedConfig;
  }
  lastStatCheckMs = now;

  const filePath = resolveConfigFilePath();
  let mtimeMs = -1;
  if (filePath) {
    try {
      mtimeMs = fs.statSync(filePath).mtimeMs;
    } catch {
      mtimeMs = -1;
    }
  }

  if (cachedConfig && filePath === cachedFilePath && mtimeMs === cachedMtimeMs) {
    return cachedConfig;
  }

  let yamlDoc: RawMap = {};
  if (filePath) {
    try {
      const content = fs.readFileSync(filePath, "utf8");
      yamlDoc = parseSimpleYaml(content);
    } catch (err) {
      console.error("[config] failed to read site config:", filePath, err);
    }
  }

  cachedFilePath = filePath;
  cachedMtimeMs = mtimeMs;
  cachedConfig = buildConfig(yamlDoc, filePath);
  return cachedConfig;
}
