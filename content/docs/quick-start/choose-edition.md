---
title: 版本与架构选型
description: 对比 GamePanel Desktop（桌面端）与 GamePanel Lite（服务器面板）的适用场景与部署差异。
---

GamePanel 提供面向不同场景的两种主要形态，核心游戏模板、Mod 生态与存档格式保持互通，你可以按实际设备直接选择，无需提前折腾复杂环境。

## 一张表看懂怎么选

| 对比维度 | GamePanel Desktop（桌面端） | GamePanel Lite（服务器面板） |
|---|---|---|
| 适用设备 | 平时玩游戏的 Windows / macOS 电脑 | 云服务器、NAS（群晖 / 飞牛）、Ubuntu / Debian 小主机 |
| 安装门槛 | 双击即用，无需 Docker 或命令行 | 一行脚本全自动部署（Docker Compose） |
| 是否需要登录 | 完全免登录即可开房与免费组网联机 | 开源自托管，账号与数据全在自己机器上 |
| 适合场景 | 自己和三五好友临时开服、随时关机 | 7×24 小时常驻联机服、多人分工管理 |
| 联机方式 | 局域网 / Tailscale 等组网 / IPv6 / 可选云端中继 | 服务器公网 IP 直连 / 域名 / 内网穿透 |

## 推荐上手路径

1. **直接在玩游戏的电脑上开房**：前往 [桌面端 3 分钟开房](/docs/quick-start/desktop)，免登录安装即可开玩，外地朋友可搭配 [免费异地组网](/docs/networking/mesh-vpn) 零成本直连。
2. **有云服务器、NAS 或独立 Linux 主机**：前往 [Lite 服务器一键部署](/docs/quick-start/lite-deploy)，复制一行命令即可拉起完整 Web 面板与镜像缓存站。
3. **还没想好怎么让外地朋友连进来**：先看 [4 种联机方式对比](/docs/networking/overview)，30 秒找到适合你们网络的方案。

> [!TIP]
> 两种方式并不互斥：你可以先用桌面端在自己电脑上体验开服与 Mod 配置，后续想搬到 24 小时云服务器时，直接把本地备份压缩包导入 Lite 面板即可无缝继承存档。
