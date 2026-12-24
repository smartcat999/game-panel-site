---
title: 泰拉瑞亚与 tModLoader
description: 原版泰拉瑞亚与 tModLoader 模组服搭建、创意工坊 Mod 同步及桌面端/网页端配置入口说明。
---

GamePanel 同时支持 **泰拉瑞亚原版（Terraria）** 与 **tModLoader** 模组服务器，开服时会自动创建世界文件并支持 Steam 创意工坊模组一键安装。

## 一、版本与模组来源

- **面板内置拉取（推荐）**：创建服务器时直接选择目标版本即可自动下载并安装，无需手动访问 GitHub。
- **参考官方页面**：[tModLoader GitHub Releases](https://github.com/tModLoader/tModLoader/releases)（海外源）、[Steam tModLoader 创意工坊](https://steamcommunity.com/app/1281930/workshop/)。

## 二、关键配置入口（桌面端 vs 网页端）

- **默认端口**：`7777 (TCP)`。
- **桌面端（Desktop）**：进入房间 **「配置」** 页即可选择经典 / 专家 / 大师难度、小 / 中 / 大世界尺寸与进服密码，进入 **「模组」** 页安装创意工坊模组。
- **网页端（Lite / Cloud）**：进入服务器详情 **「配置 → 游戏设置」** 调节世界参数与密码，并在 **「模组与插件」** 页管理模组；如服务端版本尚未缓存，可在「平台管理 → 镜像站」提前拉取。

![GamePanel Lite 网页端托管泰拉瑞亚 tModLoader 服务器的实时运行与连接地址界面](/docs/screenshots/console-server-detail.png)

## 三、装大型模组后重建世界

1. **安装并启用模组**：进入模组页搜索或粘贴 Steam 创意工坊链接，安装启用后重启服务器即可自动加载。
2. **装了灾厄 / 瑟银等大型内容模组后**：这类模组需要生成新的地形与宝箱，安装完毕后可在模组页使用 **「归档旧世界并重新生成」** 功能，安全保留旧存档同时生成包含新模组地形的新世界。

> [!TIP]
> 国内 Lite 面板拉取 GitHub 上的 tModLoader 发布包时，如遇到 DNS 污染报错 `blocked loopback resolution`，请前往 [国内网络与镜像代理](/docs/operations/proxy) 在「镜像设置」中填写代理并点击「测试连接」后重新拉取。
