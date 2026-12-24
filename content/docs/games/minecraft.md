---
title: Minecraft（Paper / Fabric / Forge）
description: Java 版主流服务端核心选择、Modrinth 插件与模组直装、桌面端与网页端配置路径及内存分配建议。
---

GamePanel 原生内置 Minecraft 官方原版、Paper、Purpur、Fabric、Forge、NeoForge 与基岩版模板，并直接对接 [Modrinth](https://modrinth.com/) 插件与模组商店。

## 一、服务端核心怎么选？

| 核心类型 | 适合玩法 | 客户端是否要装 Mod | 官方站点 |
|---|---|---|---|
| **Paper / Purpur** | 原版优化、领地 / 经济 / 传送等插件服 | 不需要（纯原版客户端可进） | [papermc.io](https://papermc.io/) |
| **Fabric** | 轻量现代模组（生电 / 性能 / 轻冒险） | 需要与服务端安装一致 Mod | [fabricmc.net](https://fabricmc.net/) |
| **Forge / NeoForge** | 大型科技 / 魔法 / 整合包 | 需要与服务端安装一致 Mod | [neoforged.net](https://neoforged.net/) |

## 二、快速开服与配置入口

桌面端与网页端均提供全中文表单修改 `server.properties`，但入口路径略有区别：

- **桌面端（Desktop）**：新建房间选择核心与版本 → 进入房间 **「配置」** 页修改游戏难度、白名单或关闭「正版验证（`online-mode`）」→ 进入 **「模组」** 页搜索 Modrinth 插件/模组一键安装。
- **网页端（Lite / Cloud）**：点击「新建服务器」→ 进入服务器详情 **「配置 → 游戏设置」** 修改游戏参数，在 **「配置 → 容器」** 调整内存上限（如 4 GB / 8 GB），在 **「模组与插件」** 页安装插件或模组。

![桌面端内置 Modrinth 插件与模组商店，支持关键词检索与一键安装](/docs/screenshots/desktop-mods.png)

> [!TIP]
> 国内网络如浏览器无法直连 Modrinth，可直接在面板内搜索安装；若网页端（Lite）拉取核心或插件超时，请先前往 [国内网络与镜像代理](/docs/operations/proxy) 在「镜像设置」中配置代理并测试连接。

## 三、内存与端口说明

- **默认端口**：Java 版默认 `25565 (TCP)`，基岩版默认 `19132 (UDP)`。
- **内存建议**：原版 / Paper 2–4 人建议 2–4 GB；中型 Fabric / Forge 模组服建议 6–8 GB 以上。

> [!NOTE]
> 首次启动后若朋友提示「无效会话（Invalid Session）」，通常是因为服务端开启了正版验证而玩家使用了离线账号；在游戏设置中关闭正版验证并保存重启即可。
