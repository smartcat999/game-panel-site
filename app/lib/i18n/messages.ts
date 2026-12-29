import type { SiteLocale } from "./config";
import type { GameCategory } from "@/app/lib/supportedGames";

export interface HeroScreenCopy {
  id: string;
  label: string;
  windowTitle: string;
  alt: string;
  caption: string;
}

export interface SiteMessages {
  header: {
    homeTitle: string;
    docs: string;
    changelog: string;
    events: string;
    demo: string;
    demoShort: string;
    githubAria: string;
    githubRepo: string;
    themeAria: string;
    langAria: string;
    language: string;
    appearance: string;
    light: string;
    dark: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    seasonalEvent: string;
    enAnnouncementLabel: string;
    h1: string;
    subtitle: string;
    modeAria: string;
    desktopTab: string;
    linuxTab: string;
    downloadWin: string;
    downloadMac: string;
    copyCmd: string;
    copiedCmd: string;
    docsLink: string;
    liveDemo: string;
    previewTabsAria: string;
    orbitTitlePrefix: string;
    orbitTitleSuffix: string;
    orbitNames: Record<string, string>;
    screens: HeroScreenCopy[];
  };
  home: {
    eventsHeading: string;
    eventCorrection: string;
    allEvents: string;
  };
  games: {
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    readyBadge: string;
    guideLink: string;
    categoryAria: string;
    categories: Record<GameCategory, string>;
    countPrefix: string;
    countSuffix: string;
    allListMobile: string;
    resetFilter: string;
    expandAll: string;
    collapseAll: string;
    emptyPrefix: string;
    emptySuffix: string;
    modsBadge: string;
    showRemainingPrefix: string;
    showRemainingSuffix: string;
    featuredNames: Record<string, string>;
    featuredTags: Record<string, string>;
  };
  quickStart: {
    heading: string;
    fullGuide: string;
    step1Title: string;
    step1Desc: string;
    runningBadge: string;
    step2Title: string;
    step2Desc: string;
    copyAria: string;
    copied: string;
    step3Title: string;
    step3Desc: string;
    dstExample: string;
  };
  footer: {
    changelog: string;
    events: string;
    community: string;
    feedback: string;
    github: string;
  };
  changelog: {
    title: string;
    subtitle: string;
    quickDownloadAria: string;
    desktopTitle: string;
    desktopDesc: string;
    liteTitle: string;
    liteDesc: string;
    sha256: string;
    desktopGuide: string;
    liteGuide: string;
    filterAria: string;
    filterAll: string;
    filterDesktop: string;
    filterLite: string;
    latestBadge: string;
    productDesktop: string;
    productLite: string;
    copy: string;
    copied: string;
    archiveTitle: string;
    archiveDesc: string;
    archiveColVersion: string;
    archiveColDate: string;
    archiveColSummary: string;
    expandArchive: string;
    collapseArchive: string;
    viewOnGithub: string;
    zhNotesHint?: string;
  };
  docs: {
    docsNav: string;
    changelogNav: string;
    siteNavAria: string;
    sidebarAria: string;
    openDrawerAria: string;
    searchPlaceholder: string;
    searchModalPlaceholder: string;
    searchAria: string;
    closeSearchAria: string;
    noResultsPrefix: string;
    noResultsSuffix: string;
    tocTitle: string;
    editOnGithub: string;
    prevDoc: string;
    nextDoc: string;
    prevNextAria: string;
    enterDemo: string;
    versionChangelog: string;
    joinCommunity: string;
    fallbackBannerTitle: string;
    fallbackBannerBody: string;
    navGroups: Record<string, string>;
    navItems: Record<string, string>;
  };
  seo: {
    siteTitle: string;
    siteDesc: string;
    docsTitle: string;
    docsTitleTemplate: string;
    docsDesc: string;
    changelogTitle: string;
    changelogDesc: string;
    homeCrumb: string;
    docsCrumb: string;
  };
}

const zhMessages: SiteMessages = {
  header: {
    homeTitle: "返回 GamePanel 官网首页",
    docs: "文档",
    changelog: "更新日志",
    events: "玩家活动",
    demo: "在线演示",
    demoShort: "在线演示",
    githubAria: "GitHub 开源仓库",
    githubRepo: "GitHub 开源仓库",
    themeAria: "切换浅色或深色主题",
    langAria: "切换语言",
    language: "语言",
    appearance: "主题",
    light: "浅色",
    dark: "深色",
    openMenu: "打开导航菜单",
    closeMenu: "关闭导航菜单",
  },
  hero: {
    seasonalEvent: "当季活动",
    enAnnouncementLabel: "Counter-Strike 1.6 & 42 款联机游戏支持",
    h1: "轻松建服，随时开黑",
    subtitle: "支持 42 款热门联机游戏，个人电脑双击开房，或 NAS 与云服务器一键托管。",
    modeAria: "选择安装形态",
    desktopTab: "桌面版",
    linuxTab: "Linux / NAS",
    downloadWin: "下载 Windows 版",
    downloadMac: "下载 macOS 版",
    copyCmd: "复制安装命令",
    copiedCmd: "已复制安装命令",
    docsLink: "文档",
    liveDemo: "在线体验",
    previewTabsAria: "切换真实产品界面预览",
    orbitTitlePrefix: "查看 ",
    orbitTitleSuffix: " 开服教程",
    orbitNames: {
      mc: "Minecraft",
      dst: "饥荒联机版",
      palworld: "幻兽帕鲁",
      terraria: "泰拉瑞亚",
    },
    screens: [
      {
        id: "overview",
        label: "房间概览",
        windowTitle: "GamePanel Desktop — 房间概览与联机地址",
        alt: "GamePanel 桌面端房间概览实景界面",
        caption: "实时查看 CPU / 内存占用与在线人数，一键放行 Windows 防火墙",
      },
      {
        id: "network",
        label: "多网络联机",
        windowTitle: "GamePanel Desktop — 局域网 / 组网 / IPv6 切换",
        alt: "GamePanel 桌面端多网络地址自动识别下拉菜单",
        caption: "自动识别局域网、EasyTier、蒲公英、Radmin、Tailscale 与公网 IPv6",
      },
      {
        id: "mods",
        label: "模组商店",
        windowTitle: "GamePanel Desktop — Modrinth 与创意工坊直装",
        alt: "GamePanel 桌面端模组与插件安装实景界面",
        caption: "31 款游戏内置模组市场，搜索即装、自动匹配版本并生成加载配置",
      },
      {
        id: "backups",
        label: "存档备份",
        windowTitle: "GamePanel Desktop — 备份与本地存档导入",
        alt: "GamePanel 桌面端本地快照与存档导入实景界面",
        caption: "定时自动快照防丢档，支持一键导入本机 Steam 存档或跨设备迁移",
      },
      {
        id: "lite",
        label: "服务器面板",
        windowTitle: "GamePanel Lite — 浏览器自托管控制台",
        alt: "GamePanel Lite 网页端服务器控制台实景界面",
        caption: "NAS 与云服务器 7×24 托管，内置阿里云国内镜像与可取消后台任务",
      },
    ],
  },
  home: {
    eventsHeading: "当季活动",
    eventCorrection: "活动纠错",
    allEvents: "全部活动与工具",
  },
  games: {
    heading: "42 款热门游戏，开箱即玩",
    subtitle: "31 款内置 Modrinth 与创意工坊一键模组，另支持任意自定义 Docker 镜像",
    searchPlaceholder: "搜游戏名，如 饥荒 / 帕鲁 / 七日杀...",
    searchAria: "搜索支持的游戏",
    readyBadge: "开箱即玩",
    guideLink: "教程",
    categoryAria: "按游戏类型筛选",
    categories: {
      all: "全部 42 款",
      survival: "生存合作",
      sandbox: "沙盒建造",
      fps: "射击竞技",
      simulation: "模拟策略",
    },
    countPrefix: "共 ",
    countSuffix: " 款",
    allListMobile: "全部支持清单",
    resetFilter: "重置筛选",
    expandAll: "展开全部 42 款支持清单",
    collapseAll: "收起完整清单",
    emptyPrefix: "暂未找到「",
    emptySuffix: "」，也可以在 Lite 面板中直接通过「自定义容器镜像」运行任意专用服务端。",
    modsBadge: "模组",
    showRemainingPrefix: "显示其余 ",
    showRemainingSuffix: " 款游戏",
    featuredNames: {
      palworld: "幻兽帕鲁",
      minecraft: "Minecraft",
      dst: "饥荒联机版",
      terraria: "泰拉瑞亚",
      cs2: "反恐精英 2",
      zomboid: "僵尸毁灭工程",
      valheim: "英灵神殿",
      satisfactory: "幸福工厂",
      rust: "腐蚀 Rust",
      enshrouded: "雾锁王国",
    },
    featuredTags: {
      palworld: "生存合作",
      minecraft: "插件与模组",
      dst: "主洞双分片",
      terraria: "tModLoader",
      cs2: "竞技专服",
      zomboid: "创意工坊",
      valheim: "BepInEx",
      satisfactory: "自动化建造",
      rust: "Oxide 插件",
      enshrouded: "多人探索",
    },
  },
  quickStart: {
    heading: "开好服，朋友三步直连",
    fullGuide: "查看完整联机教程",
    step1Title: "选游戏，一键建房",
    step1Desc: "桌面版双击开房，或 NAS 与云服务器一行命令常驻托管，无需手写启动脚本与繁琐配置。",
    runningBadge: "饥荒联机版 · 运行中",
    step2Title: "自动识别联机地址",
    step2Desc: "自动检测局域网、EasyTier、Tailscale 与公网 IPv6 地址，支持一键放行系统防火墙端口。",
    copyAria: "复制示例联机地址",
    copied: "已复制",
    step3Title: "好友复制即进服",
    step3Desc: "把地址发给群友，粘贴直连即可开黑；世界存档支持定时自动备份与一键回档防崩档。",
    dstExample: "看《饥荒》图文联机示例",
  },
  footer: {
    changelog: "更新日志",
    events: "玩家活动",
    community: "交流群",
    feedback: "反馈与纠错",
    github: "GitHub",
  },
  changelog: {
    title: "版本与更新日志",
    subtitle: "获取最新桌面端国内直链安装包与 Lite 服务器一键部署脚本，浏览完整版本演进记录。",
    quickDownloadAria: "最新版本快速获取",
    desktopTitle: "GamePanel 桌面端",
    desktopDesc: "Windows / macOS 免登录本地开服，官网国内高速直链",
    liteTitle: "GamePanel Lite 服务器版",
    liteDesc: "Linux / NAS 一键容器部署，内置 42 款游戏与阿里云国内镜像",
    sha256: "SHA256 校验",
    desktopGuide: "桌面端安装教程",
    liteGuide: "服务器部署文档",
    filterAria: "按产品线筛选更新日志",
    filterAll: "全部",
    filterDesktop: "桌面端",
    filterLite: "服务器版 Lite",
    latestBadge: "最新",
    productDesktop: "桌面端（Desktop）",
    productLite: "服务器版 Lite",
    copy: "复制",
    copied: "已复制",
    archiveTitle: "早期版本归档（v0.2.x）",
    archiveDesc: "架构升级前的历史发布记录",
    archiveColVersion: "版本",
    archiveColDate: "发布日期",
    archiveColSummary: "核心变更",
    expandArchive: "展开历史归档",
    collapseArchive: "收起历史归档",
    viewOnGithub: "在 GitHub 查看",
  },
  docs: {
    docsNav: "文档",
    changelogNav: "更新日志",
    siteNavAria: "站内导航",
    sidebarAria: "文档目录",
    openDrawerAria: "打开文档目录",
    searchPlaceholder: "搜索文档、游戏攻略或联机问题...",
    searchModalPlaceholder: "搜索文档、联机方式、游戏攻略或报错...",
    searchAria: "搜索文档",
    closeSearchAria: "关闭搜索",
    noResultsPrefix: "没有找到与「",
    noResultsSuffix: "」匹配的文档",
    tocTitle: "本页目录",
    editOnGithub: "在 GitHub 编辑此页",
    prevDoc: "上一篇",
    nextDoc: "下一篇",
    prevNextAria: "上下篇文档",
    enterDemo: "进入在线演示",
    versionChangelog: "版本与更新日志",
    joinCommunity: "加入玩家交流群",
    fallbackBannerTitle: "",
    fallbackBannerBody: "",
    navGroups: {
      "quick-start": "快速上手",
      networking: "好友联机",
      games: "热门游戏",
      registry: "镜像与加速",
      operations: "存档与帮助",
    },
    navItems: {
      "quick-start/choose-edition": "桌面版与服务器版",
      "quick-start/desktop": "电脑开服（桌面端）",
      "quick-start/lite-deploy": "云服务器 / NAS 部署",
      "networking/overview": "联机方式怎么选",
      "networking/lan-firewall": "同 Wi-Fi 局域网联机",
      "networking/mesh-vpn": "异地免费联机（组网）",
      "networking/ipv6-port-forward": "宽带直连（IPv6）",
      "games/dst": "饥荒联机版",
      "games/minecraft": "Minecraft（我的世界）",
      "games/terraria-tmodloader": "泰拉瑞亚 / tModLoader",
      "games/palworld": "幻兽帕鲁",
      "games/counter-strike-16": "反恐精英 1.6（CS 1.6）",
      "operations/proxy": "下载慢与代理设置",
      "registry/share": "共享镜像与访问令牌",
      "registry/connect": "Lite 接入外部镜像站",
      "operations/import-local-save": "导入本机存档",
      "operations/saves-backup": "存档备份与迁移",
      "operations/mail-setup": "邮箱发信与找回密码",
      "operations/faq": "连不上与常见问题",
    },
  },
  seo: {
    siteTitle: "GamePanel — 开源多人联机游戏服务器面板",
    siteDesc:
      "支持 42 款热门联机游戏的开源开服面板，个人电脑双击开房或 NAS / 云服务器一键托管，内置创意工坊模组直装、自动备份与图文文档。",
    docsTitle: "使用文档 — GamePanel",
    docsTitleTemplate: "%s — GamePanel 文档",
    docsDesc:
      "GamePanel 桌面端与 Lite 开源服务器面板使用文档：电脑开房、局域网与免费异地组网联机、热门游戏开服教程与代理排错。",
    changelogTitle: "版本与更新日志 — GamePanel",
    changelogDesc: "获取 GamePanel 桌面端最新安装包与 Lite 服务器一键部署脚本，查看完整版本更新记录。",
    homeCrumb: "首页",
    docsCrumb: "使用文档",
  },
};

const enMessages: SiteMessages = {
  header: {
    homeTitle: "Back to GamePanel Home",
    docs: "Docs",
    changelog: "Changelog",
    events: "Events",
    demo: "Live Demo",
    demoShort: "Demo",
    githubAria: "GitHub Repository",
    githubRepo: "GitHub Repository",
    themeAria: "Toggle light or dark theme",
    langAria: "Change language",
    language: "Language",
    appearance: "Appearance",
    light: "Light",
    dark: "Dark",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  hero: {
    seasonalEvent: "Latest",
    enAnnouncementLabel: "v2.3.19 — Counter-Strike 1.6 & 42 Games Ready",
    h1: "Host game servers effortlessly",
    subtitle:
      "Open-source panel for 42 popular multiplayer games. Double-click to host on PC, or deploy on Linux & NAS in one command.",
    modeAria: "Choose installation mode",
    desktopTab: "Desktop App",
    linuxTab: "Linux / NAS",
    downloadWin: "Download Windows",
    downloadMac: "Download macOS",
    copyCmd: "Copy install command",
    copiedCmd: "Install command copied",
    docsLink: "Docs",
    liveDemo: "Live Demo",
    previewTabsAria: "Switch live product screenshots",
    orbitTitlePrefix: "View ",
    orbitTitleSuffix: " server guide",
    orbitNames: {
      mc: "Minecraft",
      dst: "Don't Starve Together",
      palworld: "Palworld",
      terraria: "Terraria",
    },
    screens: [
      {
        id: "overview",
        label: "Room Overview",
        windowTitle: "GamePanel Desktop — Room Overview & Connect Address",
        alt: "GamePanel Desktop room overview screenshot",
        caption: "Live CPU, memory & player counts with one-click Windows Firewall setup",
      },
      {
        id: "network",
        label: "Multi-Network",
        windowTitle: "GamePanel Desktop — LAN / Mesh VPN / IPv6",
        alt: "GamePanel Desktop automatic network address switcher",
        caption: "Auto-detects LAN, EasyTier, Tailscale, Radmin VPN, and public IPv6",
      },
      {
        id: "mods",
        label: "Mod Store",
        windowTitle: "GamePanel Desktop — Modrinth & Steam Workshop",
        alt: "GamePanel Desktop one-click mod and plugin installer",
        caption: "Built-in mod browser for 31 games with automatic version matching & config",
      },
      {
        id: "backups",
        label: "Save Backups",
        windowTitle: "GamePanel Desktop — Snapshots & Local Save Import",
        alt: "GamePanel Desktop backup snapshots and local save import",
        caption: "Scheduled snapshots, one-click Steam save import, and cross-device migration",
      },
      {
        id: "lite",
        label: "Web Panel",
        windowTitle: "GamePanel Lite — Self-Hosted Web Console",
        alt: "GamePanel Lite web server console screenshot",
        caption: "24/7 hosting on Linux VPS or NAS in 3 containers with cancellable tasks",
      },
    ],
  },
  home: {
    eventsHeading: "Community Tools & Events",
    eventCorrection: "Report issue",
    allEvents: "All events & tools",
  },
  games: {
    heading: "42 popular games, ready out of the box",
    subtitle: "31 games with one-click Modrinth / Steam Workshop mods, plus any custom Docker image",
    searchPlaceholder: "Search games, e.g. Palworld, DST, CS 1.6...",
    searchAria: "Search supported games",
    readyBadge: "Ready to play",
    guideLink: "Guide",
    categoryAria: "Filter by game category",
    categories: {
      all: "All 42",
      survival: "Survival Co-op",
      sandbox: "Sandbox",
      fps: "FPS & Tactical",
      simulation: "Simulation",
    },
    countPrefix: "",
    countSuffix: " games",
    allListMobile: "Full game catalog",
    resetFilter: "Reset",
    expandAll: "Show all 42 supported games",
    collapseAll: "Hide full list",
    emptyPrefix: 'No games matching "',
    emptySuffix: '". You can still run any dedicated server via Custom Container Image in Lite.',
    modsBadge: "Mods",
    showRemainingPrefix: "Show ",
    showRemainingSuffix: " more games",
    featuredNames: {
      palworld: "Palworld",
      minecraft: "Minecraft",
      dst: "Don't Starve Together",
      terraria: "Terraria",
      cs2: "Counter-Strike 2",
      zomboid: "Project Zomboid",
      valheim: "Valheim",
      satisfactory: "Satisfactory",
      rust: "Rust",
      enshrouded: "Enshrouded",
    },
    featuredTags: {
      palworld: "Survival Co-op",
      minecraft: "Plugins & Mods",
      dst: "Master + Caves",
      terraria: "tModLoader",
      cs2: "Dedicated FPS",
      zomboid: "Workshop Mods",
      valheim: "BepInEx",
      satisfactory: "Automation",
      rust: "Oxide Plugins",
      enshrouded: "Co-op RPG",
    },
  },
  quickStart: {
    heading: "Launch and invite friends in 3 steps",
    fullGuide: "Read multiplayer guide",
    step1Title: "Pick a game, create a room",
    step1Desc:
      "Double-click to host on Desktop, or run a single command on Linux / NAS — no launch scripts or manual port hunting.",
    runningBadge: "Don't Starve Together · Running",
    step2Title: "Auto-detected join address",
    step2Desc:
      "Detects LAN, EasyTier, Tailscale, and public IPv6 automatically, with one-click Windows Firewall port allow.",
    copyAria: "Copy sample join address",
    copied: "Copied",
    step3Title: "Paste and play together",
    step3Desc:
      "Share the address with friends to join directly. Automatic scheduled snapshots keep worlds safe from corruption.",
    dstExample: "View Don't Starve Together guide",
  },
  footer: {
    changelog: "Changelog",
    events: "Events",
    community: "Community",
    feedback: "Feedback",
    github: "GitHub",
  },
  changelog: {
    title: "Downloads & Changelog",
    subtitle:
      "Download the latest Desktop installers for Windows & macOS, grab the Lite one-line deploy command, and browse full release history.",
    quickDownloadAria: "Latest downloads",
    desktopTitle: "GamePanel Desktop",
    desktopDesc: "Zero-Docker local hosting for Windows & macOS, direct download",
    liteTitle: "GamePanel Lite (Server)",
    liteDesc: "3-container self-hosted stack for Linux & NAS with 42 built-in games",
    sha256: "SHA256 Checksums",
    desktopGuide: "Desktop Setup Guide",
    liteGuide: "Linux / NAS Deploy Guide",
    filterAria: "Filter releases by edition",
    filterAll: "All",
    filterDesktop: "Desktop",
    filterLite: "Lite Server",
    latestBadge: "Latest",
    productDesktop: "Desktop",
    productLite: "Lite Server",
    copy: "Copy",
    copied: "Copied",
    archiveTitle: "Legacy Archive (v0.2.x)",
    archiveDesc: "Earlier releases prior to the v2 declarative architecture",
    archiveColVersion: "Version",
    archiveColDate: "Date",
    archiveColSummary: "Summary",
    expandArchive: "Show legacy archive",
    collapseArchive: "Hide legacy archive",
    viewOnGithub: "View on GitHub",
    zhNotesHint:
      "Detailed historical changelog entries below are published in Chinese; latest installers and SHA256 checksums above work globally.",
  },
  docs: {
    docsNav: "Docs",
    changelogNav: "Changelog",
    siteNavAria: "Site navigation",
    sidebarAria: "Documentation sidebar",
    openDrawerAria: "Open documentation menu",
    searchPlaceholder: "Search docs, games, or networking...",
    searchModalPlaceholder: "Search guides, networking, games, or troubleshooting...",
    searchAria: "Search docs",
    closeSearchAria: "Close search",
    noResultsPrefix: 'No docs matching "',
    noResultsSuffix: '"',
    tocTitle: "On this page",
    editOnGithub: "Edit this page on GitHub",
    prevDoc: "Previous",
    nextDoc: "Next",
    prevNextAria: "Previous and next guides",
    enterDemo: "Open Live Demo",
    versionChangelog: "Downloads & Changelog",
    joinCommunity: "Join Community",
    fallbackBannerTitle: "Chinese original shown",
    fallbackBannerBody:
      "This article has not been translated into English yet. Showing the original Chinese guide below.",
    navGroups: {
      "quick-start": "Quick Start",
      networking: "Multiplayer",
      games: "Popular Games",
      registry: "Registry & Mirrors",
      operations: "Saves & Help",
    },
    navItems: {
      "quick-start/choose-edition": "Desktop vs Lite Edition",
      "quick-start/desktop": "Host on PC (Desktop)",
      "quick-start/lite-deploy": "Linux / NAS Deploy",
      "networking/overview": "Choosing Connection Mode",
      "networking/lan-firewall": "LAN & Firewall Setup",
      "networking/mesh-vpn": "Free Remote Play (Mesh VPN)",
      "networking/ipv6-port-forward": "Direct IPv6 & Port Forward",
      "games/dst": "Don't Starve Together",
      "games/minecraft": "Minecraft",
      "games/terraria-tmodloader": "Terraria / tModLoader",
      "games/palworld": "Palworld",
      "games/counter-strike-16": "Counter-Strike 1.6",
      "operations/proxy": "Slow Downloads & Proxy",
      "registry/share": "Shared Registry & Tokens",
      "registry/connect": "Connect External Registry",
      "operations/import-local-save": "Import Local Saves",
      "operations/saves-backup": "Backups & Migration",
      "operations/mail-setup": "SMTP & Password Reset",
      "operations/faq": "Troubleshooting & FAQ",
    },
  },
  seo: {
    siteTitle: "GamePanel — Open-Source Multiplayer Game Server Panel",
    siteDesc:
      "Open-source game server manager supporting 42 multiplayer games. Double-click to host on Windows/macOS Desktop, or self-host on Linux/NAS with Docker.",
    docsTitle: "Documentation — GamePanel",
    docsTitleTemplate: "%s — GamePanel Docs",
    docsDesc:
      "Official GamePanel documentation: Desktop vs Lite setup, LAN & remote multiplayer, save imports, and game-specific server guides.",
    changelogTitle: "Downloads & Changelog — GamePanel",
    changelogDesc:
      "Download GamePanel Desktop for Windows/macOS and deploy GamePanel Lite on Linux/NAS with full release notes.",
    homeCrumb: "Home",
    docsCrumb: "Docs",
  },
};

export const SITE_MESSAGES: Record<SiteLocale, SiteMessages> = {
  zh: zhMessages,
  en: enMessages,
};

export function getMessages(locale: SiteLocale): SiteMessages {
  return SITE_MESSAGES[locale] ?? zhMessages;
}
