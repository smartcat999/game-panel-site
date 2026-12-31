import { DEFAULT_LOCALE, localizePath, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";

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
    title: "快速上手",
    items: [
      { slug: ["quick-start", "choose-edition"], title: "桌面版与服务器版" },
      { slug: ["quick-start", "desktop"], title: "电脑开服（桌面端）" },
      { slug: ["quick-start", "lite-deploy"], title: "云服务器 / NAS 部署" },
    ],
  },
  {
    id: "networking",
    title: "好友联机",
    items: [
      { slug: ["networking", "overview"], title: "联机方式怎么选" },
      { slug: ["networking", "lan-firewall"], title: "同 Wi-Fi 局域网联机" },
      { slug: ["networking", "mesh-vpn"], title: "异地免费联机（组网）" },
      { slug: ["networking", "ipv6-port-forward"], title: "宽带直连（IPv6）" },
    ],
  },
  {
    id: "games",
    title: "热门游戏",
    items: [
      { slug: ["games", "dst"], title: "饥荒联机版" },
      { slug: ["games", "minecraft"], title: "Minecraft (我的世界)" },
      { slug: ["games", "terraria-tmodloader"], title: "泰拉瑞亚 / tModLoader" },
      { slug: ["games", "palworld"], title: "幻兽帕鲁" },
      { slug: ["games", "soulmask"], title: "灵魂面甲 (Soulmask)" },
      { slug: ["games", "left-4-dead-2"], title: "求生之路 2 (L4D2)" },
      { slug: ["games", "project-zomboid"], title: "僵尸毁灭工程 (Project Zomboid)" },
      { slug: ["games", "seven-days-to-die"], title: "七日杀 (7 Days to Die)" },
      { slug: ["games", "valheim"], title: "英灵神殿 (Valheim)" },
      { slug: ["games", "v-rising"], title: "夜族崛起 (V Rising)" },
      { slug: ["games", "ark"], title: "方舟：生存进化 (ARK)" },
      { slug: ["games", "rust"], title: "腐蚀 (Rust)" },
      { slug: ["games", "satisfactory"], title: "幸福工厂 (Satisfactory)" },
      { slug: ["games", "core-keeper"], title: "护核纪元 (Core Keeper)" },
      { slug: ["games", "enshrouded"], title: "雾锁王国 (Enshrouded)" },
      { slug: ["games", "garrys-mod"], title: "盖瑞模组 (Garry's Mod)" },
      { slug: ["games", "counter-strike-2"], title: "反恐精英 2 (CS2)" },
      { slug: ["games", "counter-strike-16"], title: "反恐精英 1.6 (CS 1.6)" },
    ],
  },
  {
    id: "registry",
    title: "镜像与加速",
    items: [
      { slug: ["operations", "proxy"], title: "下载慢与代理设置" },
      { slug: ["registry", "share"], title: "共享镜像与访问令牌" },
      { slug: ["registry", "connect"], title: "Lite 接入外部镜像站" },
    ],
  },
  {
    id: "operations",
    title: "存档与帮助",
    items: [
      { slug: ["operations", "import-local-save"], title: "导入本机存档" },
      { slug: ["operations", "saves-backup"], title: "存档备份与迁移" },
      { slug: ["operations", "mail-setup"], title: "邮箱发信与找回密码" },
      { slug: ["operations", "faq"], title: "连不上与常见问题" },
    ],
  },
];

export function docHref(slug: string[], locale: SiteLocale = DEFAULT_LOCALE): string {
  const basePath =
    slug.join("/") === DEFAULT_DOC_SLUG.join("/") ? "/docs" : `/docs/${slug.join("/")}`;
  return localizePath(basePath, locale);
}

export function flatDocNavItems(
  locale: SiteLocale = DEFAULT_LOCALE,
): Array<DocNavItem & { groupTitle: string; href: string }> {
  const t = getMessages(locale);
  const out: Array<DocNavItem & { groupTitle: string; href: string }> = [];
  for (const group of DOC_NAV_GROUPS) {
    const groupTitle = t.docs.navGroups[group.id] || group.title;
    for (const item of group.items) {
      const slugKey = item.slug.join("/");
      out.push({
        ...item,
        title: t.docs.navItems[slugKey] || item.title,
        groupTitle,
        href: docHref(item.slug, locale),
      });
    }
  }
  return out;
}

export function getPrevNextDocs(slug: string[], locale: SiteLocale = DEFAULT_LOCALE) {
  const flat = flatDocNavItems(locale);
  const key = slug.join("/");
  const idx = flat.findIndex((item) => item.slug.join("/") === key);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}

export function githubEditUrl(
  slug: string[],
  locale: SiteLocale = DEFAULT_LOCALE,
  hasLocalizedFile = false,
): string {
  if (locale !== DEFAULT_LOCALE && hasLocalizedFile) {
    return `https://github.com/smartcat999/game-panel-site/edit/main/content/locales/${locale}/docs/${slug.join("/")}.md`;
  }
  return `https://github.com/smartcat999/game-panel-site/edit/main/content/docs/${slug.join("/")}.md`;
}
