---
title: 泰拉瑞亚与 tModLoader
description: 搭建原版泰拉瑞亚与 tModLoader 模组专用服，支持面板一键拉取版本、创意工坊模组同步与安全重建新世界。
---

## 运行要求与默认端口

| 项目 | 说明 |
|---|---|
| 服务端来源 | 创建服务器时直接选择泰拉瑞亚或 tModLoader 版本即可自动拉取，无需手动访问 GitHub。 |
| 内存建议 | 常规 4–8 人联机约占 1–2 GB；大型内容模组（灾厄 / 瑟银）建议 4 GB 及以上。 |
| 支持平台 | 桌面端支持 Windows / macOS；Linux / NAS 部署请使用 [GamePanel Lite](/docs/quick-start/lite-deploy)。 |
| 默认端口 | `7777 / TCP` 游戏联机主端口。 |
| 参考页面 | [tModLoader Releases](https://github.com/tModLoader/tModLoader/releases) · [Steam 创意工坊](https://steamcommunity.com/app/1281930/workshop/) |

## 关键配置入口

- **桌面端 (Desktop)**：进入房间「配置」页可设置经典 / 专家 / 大师难度、小 / 中 / 大世界尺寸与进服密码，进入「模组」页安装创意工坊模组。
- **网页端 (Lite)**：进入服务器详情「配置 → 游戏设置」调节世界参数与密码，在「模组与插件」页管理模组；如服务端版本尚未缓存，可在「平台管理 → 镜像站」提前拉取。

![GamePanel Lite 网页端托管泰拉瑞亚 tModLoader 服务器的实时运行与连接地址界面](/docs/screenshots/console-server-detail.png)

## 装大型模组后重建世界

1. **安装并启用模组**：在「模组」页搜索或粘贴 Steam 创意工坊链接，启用后重启服务器自动加载。
2. **灾厄 / 瑟银等大型内容模组**：这类模组需要在建图阶段生成专属地形与宝箱，安装完毕后可在模组页使用「归档旧世界并重新生成」，安全保留旧存档同时生成新世界。

> [!TIP]
> 国内 Lite 面板拉取 GitHub 上的 tModLoader 发布包时，如遇到 DNS 污染报错 `blocked loopback resolution`，请前往 [国内网络与镜像代理](/docs/operations/proxy) 在「镜像设置」中填写代理并测试连接后重新拉取。
