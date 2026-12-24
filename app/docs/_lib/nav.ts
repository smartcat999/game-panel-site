export interface DocNavItem {
  slug: string[];
  title: string;
  shortTitle?: string;
}

export interface DocNavGroup {
  id: string;
  title: string;
  items: DocNavItem[];
}

export const DEFAULT_DOC_SLUG = ["quick-start", "choose-edition"];

export const DOC_NAV_GROUPS: DocNavGroup[] = [
  {
    id: "quick-start",
    title: "快速开始",
    items: [
      { slug: ["quick-start", "choose-edition"], title: "30 秒选型" },
      { slug: ["quick-start", "desktop"], title: "桌面端 3 分钟开房" },
      { slug: ["quick-start", "lite-deploy"], title: "Lite 服务器一键部署" },
    ],
  },
  {
    id: "networking",
    title: "联机指南",
    items: [
      { slug: ["networking", "overview"], title: "4 种联机方式对比" },
      { slug: ["networking", "lan-firewall"], title: "局域网与防火墙" },
      { slug: ["networking", "mesh-vpn"], title: "免费异地组网 (Tailscale)" },
      { slug: ["networking", "ipv6-port-forward"], title: "公网 IPv6 与端口映射" },
      { slug: ["networking", "cloud-relay"], title: "官方公网中继" },
    ],
  },
  {
    id: "games",
    title: "热门游戏",
    items: [
      { slug: ["games", "dst"], title: "饥荒联机版" },
      { slug: ["games", "minecraft"], title: "Minecraft" },
      { slug: ["games", "terraria-tmodloader"], title: "泰拉瑞亚 / tModLoader" },
      { slug: ["games", "palworld"], title: "幻兽帕鲁" },
    ],
  },
  {
    id: "operations",
    title: "进阶运维",
    items: [
      { slug: ["operations", "proxy"], title: "国内代理配置与测试" },
      { slug: ["operations", "saves-backup"], title: "存档备份与迁移" },
      { slug: ["operations", "faq"], title: "常见问题 FAQ" },
    ],
  },
];

export function docHref(slug: string[]): string {
  if (slug.join("/") === DEFAULT_DOC_SLUG.join("/")) {
    return "/docs";
  }
  return `/docs/${slug.join("/")}`;
}

export function flatDocNavItems(): Array<DocNavItem & { groupTitle: string; href: string }> {
  const out: Array<DocNavItem & { groupTitle: string; href: string }> = [];
  for (const group of DOC_NAV_GROUPS) {
    for (const item of group.items) {
      out.push({ ...item, groupTitle: group.title, href: docHref(item.slug) });
    }
  }
  return out;
}

export function getPrevNextDocs(slug: string[]) {
  const flat = flatDocNavItems();
  const key = slug.join("/");
  const idx = flat.findIndex((item) => item.slug.join("/") === key);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}

export function githubEditUrl(slug: string[]): string {
  return `https://github.com/smartcat999/game-panel-site/edit/main/content/docs/${slug.join("/")}.md`;
}
