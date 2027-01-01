import { EVENT_CONFIG } from "@/app/tools/dst/events/finders-feast-2026/data";

export const SITE_LINKS = {
  docs: "/docs",
  changelog: "/changelog",
  github: "https://github.com/smartcat999/game-panel-lite",
  gameGuides: "https://github.com/smartcat999/game-panel-lite#支持的游戏",
  deployDocs: "https://github.com/smartcat999/game-panel-lite/blob/main/docs/deployment-and-https.md",
  demo: "https://dev.gamepanel.site/login?demo=1",
  installCommand: "curl -fsSL https://gamepanel.site/install.sh | bash",
} as const;

export type CatalogItemStatus = "live" | "evergreen" | "archived";

export interface CatalogEntry {
  id: string;
  gameId: string;
  gameName: string;
  status: CatalogItemStatus;
  title: string;
  shortTitle: string;
  summary: string;
  actionLabel: string;
  href: string;
  external?: boolean;
  featuredVisual?: "dst-winter";
}

/**
 * Single declarative registry for multi-game events & tools.
 * Add entries here as new game events launch; UI adapts automatically for 1..N games.
 */
export const EVENT_CATALOG: CatalogEntry[] = [
  {
    id: "dst-finders-feast-2026",
    gameId: "dst",
    gameName: "饥荒联机版",
    status: "live",
    title: "2026 冬日寻宝全岛点位",
    shortTitle: "饥荒冬日寻宝",
    summary: `D1 至 D${EVENT_CONFIG.latestDay} 免费皮肤实测坐标与 4000×4000 实景缩放全岛地图。`,
    actionLabel: "查看全岛点位",
    href: "/tools/dst/events/finders-feast-2026",
    featuredVisual: "dst-winter",
  },
  {
    id: "dst-secret-puzzles",
    gameId: "dst",
    gameName: "饥荒联机版",
    status: "evergreen",
    title: "循回 & 远古双解密助手",
    shortTitle: "隐藏解密助手",
    summary: "永久常驻官方隐藏解谜：悲惨火把密语清单 + 远古棋盘 6 格算法求解器与宝箱指令生成。",
    actionLabel: "开始解密",
    href: "/tools/dst/puzzles",
  },
  {
    id: "dst-origami-theater",
    gameId: "dst",
    gameName: "饥荒联机版",
    status: "evergreen",
    title: "3D 折纸皮影剧场",
    shortTitle: "3D 折纸剧场",
    summary: "18 位官方角色折纸舞台、四季原声与实时昼夜月相。",
    actionLabel: "进入剧场",
    href: "/tools/dst",
  },
  {
    id: "dst-wilson-live2d",
    gameId: "dst",
    gameName: "饥荒联机版",
    status: "evergreen",
    title: "饥荒立体镭射典藏卡",
    shortTitle: "立体镭射卡",
    summary: "官方立绘破框立体视差 + 4 种炫彩镭射工艺，支持手机体感反光、全屏壁纸与 .moc3 模型。",
    actionLabel: "进入展厅",
    href: "/tools/live2d",
  },
  {
    id: "dst-radar-userscript",
    gameId: "dst",
    gameName: "饥荒联机版",
    status: "evergreen",
    title: "冬日寻宝油猴雷达脚本",
    shortTitle: "寻宝雷达脚本",
    summary: `v${EVENT_CONFIG.radarVersion} 零权限油猴雷达，装一次自动同步至第 31 天，免每日手动更新。`,
    actionLabel: "安装脚本",
    href: "/tools/dst-finders-feast-radar.user.js",
    external: true,
  },
];

export function getLiveEvents(): CatalogEntry[] {
  return EVENT_CATALOG.filter((item) => item.status === "live");
}

export interface AnnouncementMeta {
  label: string;
  href: string;
}

export function getAnnouncementMeta(): AnnouncementMeta | null {
  const live = getLiveEvents();
  if (live.length === 0) return null;
  if (live.length === 1) {
    return {
      label: live[0].shortTitle,
      href: "/events",
    };
  }
  return {
    label: `${live.length} 项玩家活动进行中`,
    href: "/events",
  };
}

export interface GameFilterOption {
  id: string;
  name: string;
}

export function getGameFilters(): GameFilterOption[] {
  const seen = new Map<string, string>();
  for (const item of EVENT_CATALOG) {
    if (!seen.has(item.gameId)) {
      seen.set(item.gameId, item.gameName);
    }
  }
  if (seen.size <= 1) return [];
  return [
    { id: "all", name: "全部" },
    ...Array.from(seen.entries()).map(([id, name]) => ({ id, name })),
  ];
}

export interface FeaturedGamePoster {
  id: string;
  name: string;
  tag: string;
  cover: string;
  docHref?: string;
}

export const FEATURED_GAMES: FeaturedGamePoster[] = [
  { id: "palworld", name: "幻兽帕鲁", tag: "生存合作", cover: "/landing/games/palworld-dedicated.jpg", docHref: "/docs/games/palworld" },
  { id: "minecraft", name: "Minecraft", tag: "插件与模组", cover: "/landing/games/minecraft-paper.jpg", docHref: "/docs/games/minecraft" },
  { id: "dst", name: "饥荒联机版", tag: "主洞双分片", cover: "/landing/games/dont-starve-together.jpg", docHref: "/docs/games/dst" },
  { id: "terraria", name: "泰拉瑞亚", tag: "tModLoader", cover: "/landing/games/terraria-tmodloader.jpg", docHref: "/docs/games/terraria-tmodloader" },
  { id: "cs2", name: "反恐精英 2", tag: "竞技专服", cover: "/landing/games/counter-strike-2.jpg" },
  { id: "zomboid", name: "僵尸毁灭工程", tag: "创意工坊", cover: "/landing/games/project-zomboid.jpg" },
  { id: "valheim", name: "英灵神殿", tag: "BepInEx", cover: "/landing/games/valheim-dedicated.jpg" },
  { id: "satisfactory", name: "幸福工厂", tag: "自动化建造", cover: "/landing/games/satisfactory-dedicated.jpg" },
  { id: "rust", name: "腐蚀 Rust", tag: "Oxide 插件", cover: "/landing/games/rust-dedicated.jpg" },
  { id: "enshrouded", name: "雾锁王国", tag: "多人探索", cover: "/landing/games/enshrouded-dedicated.jpg" },
];
