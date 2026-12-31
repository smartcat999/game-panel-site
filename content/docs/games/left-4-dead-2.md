---
title: 求生之路 2 (Left 4 Dead 2)
description: 免许可一键部署求生之路 2 专服，支持多盘存储与迁移、控制台 connect 直连、Source RCON 难度切换与第三方 .vpk 战役模组。
---

## 运行要求与默认端口

| 项目 | 说明 |
|---|---|
| 专服获取 | 官方专服（AppID 222860，约 9 GB）由桌面端内置匿名 SteamCMD 直接下载，无需在 Steam 客户端拉起或购买专服工具。 |
| 内存建议 | 服务端仅占用 300–600 MB 内存，普通电脑即可流畅兼任房主与游戏客户端。 |
| 支持平台 | 桌面端支持 Windows（官方未提供 macOS 原生专服）；Linux / NAS 部署请使用 [GamePanel Lite](/docs/quick-start/lite-deploy)。 |
| 默认端口 | `27015 / UDP` 游戏主端口 · `27015 / TCP` Source RCON 管理端口（用于切换难度、公告与优雅停服）。 |

## 选盘安装与跨盘迁移

1. **选择下载硬盘**：进入左侧「游戏库 → + 添加游戏」，在顶部将「专服下载位置」切换到 D 盘等大容量硬盘，找到求生之路 2 点击「安装专服」。
2. **随时无损迁移**：如之前已装在 C 盘，可随时在「设置 → 存储 → 管理」中一键迁移到其他硬盘（详见 [专服多盘存储与跨盘迁移](/docs/quick-start/desktop#专服多盘存储与跨盘迁移)）。

## 启动房间与控制台直连

1. **启动并确认就绪**：在「我的房间」新建求生之路 2 房间并点击「启动」，约 5–15 秒后日志出现 `Connection to Steam servers successful.` 与 `VAC secure mode is activated.`，表示服务端已完全就绪。

![GamePanel Desktop 求生之路 2 服务端启动就绪日志：已连接 Steam 主服并激活 VAC](/docs/screenshots/desktop-l4d2-ready.jpg)

2. **放行端口并复制地址**：切回「概览」页，选择联机网络（局域网 / Tailscale / EasyTier / 公网联机），如有黄色「放行端口」按钮点一下即可放行 Windows 防火墙，随后复制 `IP:27015`。

![GamePanel Desktop 求生之路 2 房间概览：支持一键放行端口、复制直连地址及难度切换与广播公告](/docs/screenshots/desktop-l4d2-overview.jpg)

3. **游戏内控制台直连**：
   - 首次直连前，在主菜单进入「选项 → 键盘/鼠标」，将「允许使用开发者控制台」设为「已启用」。
   - 在主菜单按左上角 `~` 打开控制台，输入并回车：

```text
connect 192.168.2.8:27015
```

将地址替换为面板复制的实际地址；如果设置了房间密码，先输入 `password 你的密码` 回车再执行 `connect`。

> [!TIP]
> **第三方战役地图（.vpk）联机注意事项**
> 第三方战役地图与模型 `.vpk` 需服务端与所有玩家客户端同时安装。在面板「模组」页启用工坊模组后，桌面端开服时会自动同步到 `left4dead2/addons/`；好友在 Steam 创意工坊订阅相同地图后再 `connect` 即可顺利载入。

## 常用管理与快捷操作

- **一键切换难度与广播**：在房间「概览 → 常用操作」可直接点击切换普通 / 高级 / 专家难度或广播公告，通过 Source RCON 实时生效，无需重启房间。
- **地图与模式配置**：在「设置」页可自由切换初始战役地图（如 `c1m1_hotel`、`c2m1_highway`、`c8m1_apartment`）与模式（`coop` / `versus` / `realism` / `survival`），保存后重启生效。
