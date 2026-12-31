---
title: 反恐精英 2 (CS2)
description: 在桌面端托管 Counter-Strike 2 专用服务端，支持 5v5 竞技与创意工坊地图、控制台直连、Source RCON 对局控制与插件扩展。
---

## 运行要求与默认端口

| 项目 | 说明 |
|---|---|
| 前置安装 | Valve 要求登录免费 Steam 账号下载 AppID 730（约 35–45 GB），请先在 Steam 客户端免费安装 Counter-Strike 2，桌面端会自动扫描识别 `cs2.exe`，无需重复下载。 |
| 内存建议 | 10 人竞技房间约占 1.5–3 GB；同机开服并游玩建议 16 GB 及以上。 |
| 支持平台 | 桌面端支持 Windows（官方未提供 macOS 原生专服）；Linux / NAS 部署请使用 [GamePanel Lite](/docs/quick-start/lite-deploy)。 |
| 默认端口 | `27015 / UDP` 游戏主端口 · `27015 / TCP` Source RCON · `27020 / UDP` GOTV（可选）。 |

## 入库与新建房间

1. **扫描入库**：确保本机 Steam 已安装免费版 Counter-Strike 2，打开桌面端左侧「游戏库 → + 添加游戏」即可自动识别反恐精英 2（也可手动选择 `game/bin/win64/cs2.exe`）。
2. **创建与配置房间**：在「我的房间」点击「+ 新建房间」选择 CS2，进入「设置」页按需调整：
   - **游戏模式**：支持竞技（`competitive`）、搭档（`wingman`）、休闲（`casual`）与死斗（`deathmatch`）。
   - **初始地图**：支持官方地图（如 `de_mirage`、`de_inferno`、`de_dust2`、`de_ancient`）或填写 `workshop:地图ID` 加载创意工坊地图。
   - **密码与 GSLT 令牌**：局域网或组网开黑可留空令牌；公网联机请参考下方提示填写免费 GSLT 令牌。

## 启动与控制台直连

1. **启动服务端**：点击「启动」，约 10–25 秒后日志出现 `Connection to Steam servers successful`、`VAC secure mode` 或 `Server is hibernating` 且状态变为运行中，即可进服。
2. **复制联机地址**：在房间「概览 → 联机地址」切换局域网 / Tailscale / EasyTier / 公网联机，如出现「放行端口」按钮点一下即可自动添加 Windows 防火墙规则，再复制 `IP:27015`。
3. **游戏内直连进服**：
   - 首次直连前，在 CS2「设置 → 游戏」中将「启用开发者控制台（~）」设为「是」。
   - 在主菜单按 `~` 打开控制台，输入并回车：

```text
connect 192.168.2.8:27015
```

将地址替换为面板复制的实际地址；如果设置了房间密码，输入 `connect 192.168.2.8:27015; password 你的密码` 回车即可。

> [!IMPORTANT]
> **公网联机需填写免费 Steam GSLT 令牌**
> - **局域网 / 虚拟组网（Tailscale / EasyTier）**：通常无需填写令牌即可直连。
> - **公网直连或公网中继**：Valve 要求 CS2 专服绑定一个免费的游戏服务器登录令牌（GSLT）。前往 [Steam 游戏服务器账号管理页](https://steamcommunity.com/dev/managegameservers) 为 AppID 730 生成令牌，粘贴到房间「设置 → GSLT 令牌」并重启房间即可。

## 对局控制与插件

- **RCON 快捷操作**：在房间「概览 → 常用操作」可直接点击「结束热身立即开赛」（`mp_warmup_end`）、「重新开始对局」（`mp_restartgame 1`）或「广播公告」，同时支持踢出玩家与优雅停服。
- **插件生态**：在房间「模组」页安装 Metamod / CounterStrikeSharp 插件包后会自动部署到 `game/csgo/addons/`，适合搭建练枪服、死斗服或自定义竞技规则。
