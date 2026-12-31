---
title: Minecraft (我的世界)
description: 覆盖 Paper、Purpur、Fabric、Forge、NeoForge 与基岩版服务端核心选择、Modrinth 插件模组直装及内存端口配置。
---

## 运行要求与默认端口

| 项目 | 说明 |
|---|---|
| 内存建议 | 原版 / Paper 2–4 人建议 2–4 GB；中型 Fabric / Forge 模组服建议 6–8 GB 及以上。 |
| 支持平台 | 桌面端支持 Windows / macOS；Linux / NAS 部署请使用 [GamePanel Lite](/docs/quick-start/lite-deploy)。 |
| 默认端口 | `25565 / TCP` Java 版默认端口 · `19132 / UDP` 基岩版默认端口。 |
| 模组商店 | 原生内置 [Modrinth](https://modrinth.com/) 插件与模组搜索直装。 |

## 服务端核心选择

| 核心类型 | 适合玩法 | 客户端是否需装 Mod | 官方站点 |
|---|---|---|---|
| Paper / Purpur | 原版优化、领地 / 经济 / 传送等插件服 | 不需要（纯原版客户端可进） | [papermc.io](https://papermc.io/) |
| Fabric | 轻量现代模组（生电 / 性能 / 轻冒险） | 需要与服务端一致 | [fabricmc.net](https://fabricmc.net/) |
| Forge / NeoForge | 大型科技 / 魔法 / 整合包 | 需要与服务端一致 | [neoforged.net](https://neoforged.net/) |

## 快速开服与配置入口

桌面端与网页端均支持全中文表单编辑 `server.properties`：

- **桌面端 (Desktop)**：新建房间选择核心与版本后，在「配置」页调整游戏难度、白名单或正版验证（`online-mode`），在「模组」页搜索 Modrinth 插件/模组一键安装。
- **网页端 (Lite)**：点击「新建服务器」，在「配置 → 游戏设置」修改游戏参数，在「配置 → 容器」调整内存上限，在「模组与插件」页安装插件或模组。

![桌面端内置 Modrinth 插件与模组商店，支持关键词检索与一键安装](/docs/screenshots/desktop-mods.png)

> [!TIP]
> 国内网络如浏览器无法直连 Modrinth，可直接在面板内搜索安装；若网页端（Lite）拉取核心或插件超时，请先前往 [国内网络与镜像代理](/docs/operations/proxy) 在「镜像设置」中配置代理并测试连接。

> [!NOTE]
> **朋友进服提示「无效会话（Invalid Session）」怎么办？**
> 通常是因为服务端开启了正版验证（`online-mode`）而玩家使用了离线账号；在游戏设置中关闭正版验证并保存重启即可。
