---
title: 饥荒联机版 (Don't Starve Together)
description: 托管饥荒联机版地上与地下双世界（Master / Caves），支持 Klei 令牌配置、创意工坊模组同步与游戏内控制台直连。
---

## 运行要求与常用入口

| 项目 | 说明 |
|---|---|
| 内存建议 | 单地上世界建议 2 GB；开启地上 + 洞穴双世界建议 4 GB 及以上（Lite 可在「配置 → 容器」上调内存）。 |
| 支持平台 | 桌面端支持 Windows / macOS；Linux / NAS 部署请使用 [GamePanel Lite](/docs/quick-start/lite-deploy)。 |
| 默认端口 | `10999 / UDP` 主世界端口（开启洞穴后系统自动协调地上、洞穴与内部通信端口，避免切图掉线）。 |
| 官方入口 | [Klei 服务器令牌管理](https://accounts.klei.com/account/game/servers?game=DontStarveTogether) · [Steam 创意工坊](https://steamcommunity.com/app/322330/workshop/) · [GamePanel 饥荒活动与寻宝地图](/events) |

## 填写 Klei 集群令牌

饥荒专用服务器启动前必须配置有效的 Klei 令牌（否则服务端会拒绝启动）：

1. **生成令牌**：登录 [Klei 官方服务器管理页面](https://accounts.klei.com/account/game/servers?game=DontStarveTogether)，在页面底部填写备注名并点击「添加新服务器」，复制生成的 `pds-g^KU_...` 字符串。
2. **填入 GamePanel**：
   - **桌面端 (Desktop)**：在新建房间向导中直接粘贴，或进入房间「设置」页填入并重启。
   - **网页端 (Lite)**：进入服务器详情「设置 → 游戏参数」粘贴令牌（输入框右上角提供「获取 Klei 令牌」直达入口）并保存重启。

![GamePanel Desktop 饥荒联机版设置页，支持一键套用玩法预设、填写 Klei 令牌与调整世界规则](/docs/screenshots/desktop-dst-config.jpg)

![GamePanel Lite 饥荒联机版参数配置页，内置玩法预设、Klei 令牌填写与可见性设置](/docs/screenshots/lite-dst-settings.png)

## 地上与地下双世界

开启洞穴后，GamePanel 会自动协同托管 `Master`（地上）与 `Caves`（地下）两个世界分片，并在日志控制台提供独立分片切换与自动端口映射，无需手动编写双集群配置。

## 加入房间步骤

1. **通过游戏内大厅加入**：只要令牌有效或双方在同一局域网，打开游戏点击「浏览游戏」，在列表（或「局域网」标签）中找到你的房间并点击右下角「加入」。

![饥荒联机版「浏览游戏」页面选中专用服务器后点击右下角加入](/docs/screenshots/dst-lan-browser.jpg)

2. **通过控制台指令直连**：如果大厅暂时刷不出来，在游戏主界面按 `~`（英文输入法下）打开控制台，粘贴从面板一键复制的直连指令回车即可：

```lua
c_connect("192.168.2.8", 10999)
```

如果房间设置了密码，请按 `c_connect("IP", 端口, "房间密码")` 格式填写。

![饥荒联机版主界面按 ~ 调出控制台，粘贴 c_connect 直连指令并回车进服](/docs/screenshots/dst-console-connect.jpg)

> [!TIP]
> 在「模组」页点击「+ 浏览创意工坊」，无需配置 Steam API 密钥即可粘贴单品链接、合集链接或数字 ID 解析安装；启用后会自动生成 `dedicated_server_mods_setup.lua` 与 `modoverrides.lua`，好友进服时自动同步模组列表。

![GamePanel Lite 饥荒创意工坊弹窗，支持直接粘贴单品链接、合集链接或数字 ID 一键解析安装](/docs/screenshots/lite-server-mods.png)
