export const SITE_LINKS = {
  github: "https://github.com/smartcat999/game-panel-lite",
  releases: "https://github.com/smartcat999/game-panel-lite/releases",
  docs: "https://github.com/smartcat999/game-panel-lite#readme",
  deployDocs: "https://github.com/smartcat999/game-panel-lite/blob/main/docs/deployment-and-https.md",
  gameGuides: "https://github.com/smartcat999/game-panel-lite/blob/main/docs/game-guides.md",
  contributing: "https://github.com/smartcat999/game-panel-lite/blob/main/CONTRIBUTING.md",
  demo: "https://dev.gamepanel.site",
  demoVideo:
    "https://cdn.jsdelivr.net/gh/smartcat999/game-panel-lite@7e3c4149f9bfbdae28b46104167644ca1a497d5b/web/public/landing/demo.mp4",
  installCommand:
    "curl -fsSL https://raw.githubusercontent.com/smartcat999/game-panel-lite/main/install.sh | bash",
  demoUser: "viewer",
  demoPass: "viewer123456",
  version: "v2.1.0",
} as const;

export type CatalogItemStatus = "live" | "evergreen" | "upcoming" | "archived";
export type CatalogItemKind = "event" | "stage" | "script" | "tool";

export interface CatalogEntry {
  id: string;
  gameId: string;
  gameName: string;
  kind: CatalogItemKind;
  status: CatalogItemStatus;
  title: string;
  shortTitle: string;
  summary: string;
  periodLabel: string;
  href: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  external?: boolean;
  highlights: string[];
  featuredVisual?: "dst-winter";
}

/**
 * Single declarative registry driving:
 * - Official homepage live announcement pill (0 -> hidden, 1 -> direct event, 2+ -> /events)
 * - /events multi-game plaza spotlight, game filters, and archived SEO entries
 *
 * To launch a new game event or tool, add one entry here and drop its route under /tools/<game>.
 */
export const EVENT_CATALOG: CatalogEntry[] = [
  {
    id: "dst-finders-feast-2026",
    gameId: "dst",
    gameName: "饥荒联机版",
    kind: "event",
    status: "live",
    title: "2026 冬日寻宝盛宴 · 全岛实景交互点位",
    shortTitle: "饥荒冬日寻宝",
    summary:
      "覆盖 D1–D7 全部官方免费皮肤点位，4000×4000 实景缩放全岛地图、官方活动原声与一键直达 Klei 领奖记录。",
    periodLabel: "进行中 · 2026 冬季",
    href: "/tools/dst/events/finders-feast-2026",
    secondaryHref: "/tools/dst",
    secondaryLabel: "3D 折纸剧场",
    highlights: ["D1–D7 实测精确坐标", "4K 实景缩放全岛图", "官方活动原声 BGM"],
    featuredVisual: "dst-winter",
  },
  {
    id: "dst-origami-theater",
    gameId: "dst",
    gameName: "饥荒联机版",
    kind: "stage",
    status: "evergreen",
    title: "3D 折纸皮影剧场与四季原声舞台",
    shortTitle: "3D 折纸剧场",
    summary:
      "18 位官方可玩角色实时 3D 折纸剪影舞台、四季科雷营火皮肤与 GLSL 火焰着色器，附带实时永恒领域昼夜月相时钟。",
    periodLabel: "常驻专题",
    href: "/tools/dst",
    highlights: ["18 位官方角色", "四季官方原声", "桌面星盘 + 移动适配"],
  },
  {
    id: "dst-radar-userscript",
    gameId: "dst",
    gameName: "饥荒联机版",
    kind: "script",
    status: "evergreen",
    title: "Finder's Feast 油猴精准雷达脚本 (v2.2.3)",
    shortTitle: "寻宝雷达脚本",
    summary:
      "纯前端独立浮层标注（@grant none，零凭证读取），在 Klei 官方页按 D1–D7 精准高亮目标并自动还原 100% 缩放。",
    periodLabel: "开源脚本 · v2.2.3",
    href: "/tools/dst-finders-feast-radar.user.js",
    external: true,
    highlights: ["零布局抖动 HUD", "自动还原 100% 缩放", "开源透明无权限申请"],
  },
  {
    id: "palworld-config-studio",
    gameId: "palworld",
    gameName: "幻兽帕鲁",
    kind: "tool",
    status: "upcoming",
    title: "PalWorldSettings.ini 可视化配置生成器",
    shortTitle: "帕鲁配置生成器",
    summary:
      "按休闲 / 标准 / 硬核预设可视化调整经验倍率、孵化时间、帕鲁刷新率，一键导出完整服务端配置。",
    periodLabel: "规划中 · 欢迎 PR",
    href: SITE_LINKS.contributing,
    external: true,
    highlights: ["中文化参数说明", "一键导出 .ini", "适配 GamePanel 预设"],
  },
  {
    id: "minecraft-jvm-tuner",
    gameId: "minecraft",
    gameName: "Minecraft",
    kind: "tool",
    status: "upcoming",
    title: "MC 开服内存与 Aikar's Flags 调优计算器",
    shortTitle: "MC JVM 调优",
    summary:
      "根据 Paper / Fabric / NeoForge 核心与预计在线人数，自动生成最佳 G1GC / ZGC 启动参数与硬件评估。",
    periodLabel: "规划中 · 欢迎 PR",
    href: SITE_LINKS.contributing,
    external: true,
    highlights: ["Aikar's Flags", "Paper / Fabric / NeoForge", "内存余量预警"],
  },
  {
    id: "terraria-world-planner",
    gameId: "terraria",
    gameName: "泰拉瑞亚",
    kind: "tool",
    status: "upcoming",
    title: "tModLoader 模组合集解析与开服配置清单",
    shortTitle: "泰拉瑞亚模组工具",
    summary:
      "粘贴 Steam 创意工坊合集链接即可预览依赖树、生成 enabled.json 与 serverconfig.txt。",
    periodLabel: "规划中 · 欢迎 PR",
    href: SITE_LINKS.contributing,
    external: true,
    highlights: ["工坊合集解析", "enabled.json 生成", "开箱即用"],
  },
];

export function getLiveEvents(): CatalogEntry[] {
  return EVENT_CATALOG.filter((item) => item.status === "live");
}

export interface AnnouncementMeta {
  badge: string;
  label: string;
  href: string;
}

export function getAnnouncementMeta(): AnnouncementMeta | null {
  const live = getLiveEvents();
  if (live.length === 0) return null;
  if (live.length === 1) {
    const first = live[0];
    return {
      badge: "活动进行中",
      label: `${first.gameName} · ${first.shortTitle}（全图点位与 3D 折纸剧场）`,
      href: first.href,
    };
  }
  const names = live
    .slice(0, 2)
    .map((e) => e.shortTitle)
    .join("、");
  return {
    badge: `${live.length} 个活动进行中`,
    label: `${names}${live.length > 2 ? " 等多款游戏专题" : ""}`,
    href: "/events",
  };
}

export interface GameFilterOption {
  id: string;
  name: string;
  count: number;
}

export function getGameFilters(): GameFilterOption[] {
  const counts = new Map<string, { name: string; count: number }>();
  for (const item of EVENT_CATALOG) {
    const cur = counts.get(item.gameId);
    if (cur) {
      cur.count += 1;
    } else {
      counts.set(item.gameId, { name: item.gameName, count: 1 });
    }
  }
  return [
    { id: "all", name: "全部游戏", count: EVENT_CATALOG.length },
    ...Array.from(counts.entries()).map(([id, v]) => ({ id, name: v.name, count: v.count })),
  ];
}

export interface SupportedGameGroup {
  category: string;
  games: string[];
}

export const SUPPORTED_GAME_GROUPS: SupportedGameGroup[] = [
  {
    category: "沙盒建造",
    games: [
      "Minecraft (Paper / Fabric / NeoForge / Bedrock)",
      "泰拉瑞亚 (原版 / tModLoader)",
      "幸福工厂 (Satisfactory)",
      "异星工厂 (Factorio)",
      "护核纪元 (Core Keeper)",
      "盖瑞模组 (Garry's Mod)",
      "复古物语 (Vintage Story)",
    ],
  },
  {
    category: "生存合作",
    games: [
      "幻兽帕鲁 (Palworld)",
      "饥荒联机版 (DST 主/洞双分片)",
      "英灵神殿 (Valheim)",
      "七日杀 (7 Days to Die)",
      "僵尸毁灭工程 (Project Zomboid)",
      "腐蚀 (Rust)",
      "方舟：生存进化 (ARK)",
      "求生之路 2 (L4D2)",
      "未转变者 (Unturned)",
      "奈斯启示录 (Necesse)",
      "潜渊症 (Barotrauma)",
    ],
  },
  {
    category: "Windows 专服 (Wine) & 更多",
    games: [
      "雾锁王国 (Enshrouded)",
      "夜族崛起 (V Rising)",
      "灵魂面甲 (Soulmask)",
      "森林之子 (Sons of the Forest)",
      "流放者柯南 (Conan Exiles)",
      "非生物因素 (Abiotic Factor)",
      "翼星求生 (Icarus)",
      "人渣 (SCUM)",
      "反恐精英 2 (CS2)",
      "欧洲卡车模拟 2 (ETS2)",
      "生态 (Eco)",
      "任意自定义 Docker 镜像",
    ],
  },
];
