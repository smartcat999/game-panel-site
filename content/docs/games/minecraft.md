---
title: Minecraft（Paper / Fabric / Forge）
description: Java 版主流服务端核心选择、Modrinth 插件与模组直装、白名单与内存分配建议。
---

GamePanel 原生内置 Minecraft 官方原版、Paper、Purpur、Fabric、Forge、NeoForge 与基岩版模板，并直接对接 [Modrinth](https://modrinth.com/) 插件与模组商店。

## 服务端核心怎么选？

| 核心类型 | 适合玩法 | 客户端是否要装 Mod | 官方站点 |
|---|---|---|---|
| **Paper / Purpur** | 原版优化、领地 / 经济 / 传送等插件服 | 不需要（纯原版客户端可进） | [papermc.io](https://papermc.io/) |
| **Fabric** | 轻量现代模组（生电 / 性能 / 轻冒险） | 需要与服务端安装一致 Mod | [fabricmc.net](https://fabricmc.net/) |
| **Forge / NeoForge** | 大型科技 / 魔法 / 整合包 | 需要与服务端安装一致 Mod | [neoforged.net](https://neoforged.net/) |

## 快速开服步骤

1. **选择核心与版本**：新建服务器时选择对应核心（如 `Minecraft Paper`）与游戏版本（如 `1.21.4`）。
2. **一键安装插件或模组**：进入服务器「模组」标签页，直接搜索 Modrinth 插件/模组并点击安装，系统会自动匹配当前 Minecraft 版本与加载器。
3. **离线 / 正版验证设置**：若朋友使用离线启动器，可在「设置 → 游戏参数」中将「正版验证（`online-mode`）」关闭并重启生效。

![内置 Modrinth 插件与模组商店，支持关键词检索与一键安装](/docs/screenshots/desktop-mods.png)

## 内存与端口说明

- **默认端口**：Java 版默认 `25565 (TCP)`，基岩版默认 `19132 (UDP)`。
- **内存建议**：原版 / Paper 2–4 人建议 2–4 GB；中型 Fabric / Forge 模组服建议 6–8 GB 以上。

> [!NOTE]
> 首次启动后若朋友提示「无效会话（Invalid Session）」，通常是因为服务端开启了正版验证而玩家使用了离线账号；在游戏参数中关闭正版验证并保存重启即可。
