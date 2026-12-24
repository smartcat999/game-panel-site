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
    title: "入门",
    items: [
      { slug: ["quick-start", "choose-edition"], title: "版本与架构" },
      { slug: ["quick-start", "desktop"], title: "桌面端安装" },
      { slug: ["quick-start", "lite-deploy"], title: "服务器部署" },
    ],
  },
  {
    id: "networking",
    title: "联机网络",
    items: [
      { slug: ["networking", "overview"], title: "联机方式概览" },
      { slug: ["networking", "lan-firewall"], title: "局域网与防火墙" },
      { slug: ["networking", "mesh-vpn"], title: "虚拟局域网组网" },
      { slug: ["networking", "ipv6-port-forward"], title: "IPv6 与端口转发" },
      { slug: ["networking", "cloud-relay"], title: "云端公网中继" },
    ],
  },
  {
    id: "games",
    title: "游戏配置",
    items: [
      { slug: ["games", "dst"], title: "饥荒联机版" },
      { slug: ["games", "minecraft"], title: "Minecraft" },
      { slug: ["games", "terraria-tmodloader"], title: "泰拉瑞亚与 tModLoader" },
      { slug: ["games", "palworld"], title: "幻兽帕鲁" },
    ],
  },
  {
    id: "operations",
    title: "运维管理",
    items: [
      { slug: ["operations", "proxy"], title: "国内网络与代理" },
      { slug: ["operations", "saves-backup"], title: "存档与备份" },
      { slug: ["operations", "faq"], title: "故障排查" },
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
