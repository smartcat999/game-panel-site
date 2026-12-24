---
title: 泰拉瑞亚与 tModLoader
description: 原版泰拉瑞亚与 tModLoader 模组服搭建、创意工坊 Mod 同步及世界生成说明。
---

GamePanel 同时支持 **泰拉瑞亚原版（Terraria）** 与 **tModLoader** 模组服务器，开服时会自动创建世界文件并支持 Steam 创意工坊模组一键安装。

## 常用官方资源

- **tModLoader 发布版本**：[tModLoader GitHub Releases](https://github.com/tModLoader/tModLoader/releases)
- **模组浏览**：[Steam tModLoader 创意工坊](https://steamcommunity.com/app/1281930/workshop/)

## 关键配置与端口

- **默认端口**：`7777 (TCP)`。
- **世界难度与大小**：在「设置 → 游戏参数」中可选择经典 / 专家 / 大师难度以及小 / 中 / 大世界尺寸，修改仅对新生成的世界生效。
- **进服密码**：建议在游戏参数中设置服务器密码，避免公网开放时陌生人误入。

![GamePanel Lite 托管泰拉瑞亚 tModLoader 服务器的实时运行与连接地址界面](/docs/screenshots/console-server-detail.png)

## tModLoader 模组与重建世界

1. **安装模组**：进入「模组」页搜索或粘贴 Steam 创意工坊链接，安装后启用并重启服务器即可自动加载。
2. **装了灾厄 / 瑟银等大型内容模组后**：这类模组需要生成新的地形与宝箱，安装完毕后可在模组页使用「归档旧世界并重新生成」功能，安全保留旧存档同时生成包含新模组地形的新世界。

> [!TIP]
> 国内 Lite 面板拉取 GitHub 上的 tModLoader 发布包时，如遇到 DNS 污染报错 `blocked loopback resolution`，请前往 [网络代理配置](/docs/operations/proxy) 填写代理并点击「测试连接」后重新拉取。
