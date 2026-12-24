---
title: 饥荒联机版（Don't Starve Together）
description: Klei 服务器令牌获取、地上地下双世界（Master / Caves）开启、创意工坊 Mod 订阅与桌面端/网页端配置入口说明。
---

GamePanel 内置饥荒联机版（DST）完整双世界管理，支持一键同步 Steam 创意工坊模组、可视化修改四季与资源刷新规则，并自动处理地上与洞穴端口映射。

## 一、常用官方入口

- **获取服务器令牌**：[Klei 官方服务器管理页面](https://accounts.klei.com/account/game/servers?game=DontStarveTogether)
- **浏览模组编号**：[Steam 饥荒联机版创意工坊](https://steamcommunity.com/app/322330/workshop/)（国内打不开网页时，可直接在面板模组页按名称搜索或粘贴工坊 ID）
- **玩家社区工具**：[GamePanel 饥荒限时活动与寻宝地图](/events)

## 二、准备并填写 Klei 集群令牌（Cluster Token）

饥荒专用服务器启动前必须填写有效的 Klei 令牌（否则服务端会拒绝启动）：

1. **打开 Klei 账号页面**：登录 [Klei 官方服务器管理页面](https://accounts.klei.com/account/game/servers?game=DontStarveTogether)。
2. **添加新服务器**：在页面底部输入任意备注名并点击「添加新服务器」，复制生成的 `pds-g^KU_...` 令牌字符串。
3. **填入 GamePanel**：
   - **桌面端（Desktop）**：在新建房间向导中直接粘贴，或进入房间 **「配置」** 页填入并重启。
   - **网页端（Lite / Cloud）**：进入服务器详情 **「配置 → 游戏设置」** 粘贴令牌并保存重启。

## 三、地上与地下双世界（Master & Caves）

- **自动协同启停**：开启洞穴后，GamePanel 会同时托管 `Master`（地上）与 `Caves`（地下）两个世界，并在控制台提供独立分片日志切换。
- **内存建议**：单地上世界建议 2 GB 内存；开启地上 + 洞穴双世界建议 4 GB 以上内存（网页端可在「配置 → 容器」中单独上调内存配额）。
- **公网中继多端口**：在桌面端开启公网联机时，系统会自动为地上与洞穴分别分配公网转发端口，避免进洞穴掉线。

## 四、朋友如何加入房间

1. **通过游戏内大厅搜索（最简单）**：只要令牌有效，房间运行后朋友可直接打开游戏 →「浏览游戏」搜索你的房间名加入。
2. **通过直连指令加入**：在 GamePanel 复制联机地址（会自动生成 `c_connect("IP", 端口)`），进入游戏主界面按 `~` 打开控制台粘贴回车即可直连。

> [!TIP]
> 在「模组」页订阅并启用 Steam 创意工坊 Mod 后，GamePanel 会自动生成 `dedicated_server_mods_setup.lua` 与 `modoverrides.lua`，朋友进服时会自动同步相同模组列表。
