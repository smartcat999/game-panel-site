---
title: Linux 与 NAS 服务器部署
description: 在 Ubuntu、Debian、群晖、飞牛或任意 Docker 主机上部署 GamePanel Lite 自托管面板。
---

GamePanel Lite 是面向自托管用户的开源游戏服务器面板，内置 33 款热门联机游戏模板、创意工坊直装、全生命周期可取消后台任务与自动存档备份。

## 资源与下载地址

| 资源 | 链接 | 说明 |
|---|---|---|
| **开源仓库** | [smartcat999/game-panel-lite](https://github.com/smartcat999/game-panel-lite) | 源码、Compose 编排与 Issue 反馈 |
| **最新发行版** | [GitHub Releases (v2.2.1)](https://github.com/smartcat999/game-panel-lite/releases/latest) | 预构建二进制与版本变更日志 |
| **一键安装脚本** | [gamepanel.site/install.sh](https://gamepanel.site/install.sh) | 支持自动配置密钥、端口检测与国内镜像 |
| **在线只读演示** | [dev.gamepanel.site](https://dev.gamepanel.site/login?demo=1) | 无需安装，浏览器直接体验控制台界面 |
| **Docker 引擎** | [Docker 官方安装指南](https://docs.docker.com/engine/install/) | 宿主机尚未安装 Docker 时参考 |

## 环境要求

| 项目 | 最低建议 | 说明 |
|---|---|---|
| 操作系统 | Ubuntu 22.04+ / Debian 12+ / 飞牛 / 群晖 | 支持 `x86_64` 与 `arm64` 架构 |
| 运行依赖 | Docker 24+ 与 Docker Compose v2 | 脚本会自动检测环境 |
| 内存与磁盘 | 4 GB 内存、30 GB 可用磁盘 | 帕鲁 / 饥荒多世界建议 8 GB 以上内存 |

## 一键安装命令

在服务器 SSH 终端中执行以下命令即可自动下载编排文件、生成随机密钥并启动全部服务：

```bash
curl -fsSL https://gamepanel.site/install.sh | bash
```

安装完成后，终端会直接打印面板访问地址（默认端口 `3000`）与初始管理员账号密码。

![GamePanel Lite 控制台服务器详情页，展示实时 CPU / 内存 / 磁盘 / 网络负载与快捷操作](/docs/screenshots/console-server-detail.png)

## 自定义端口与安装目录

如果 `3000` 端口已被占用，或希望指定安装目录，可通过环境变量覆盖：

```bash
GP_INSTALL_DIR=/opt/gamepanel GP_WEB_PORT=8080 \
  curl -fsSL https://gamepanel.site/install.sh | bash
```

## 默认端口说明

| 端口 | 用途 | 是否需要公网放行 |
|---|---|---|
| `3000` | Web 管理控制台 | 建议放行（或通过 Nginx / Caddy 反代 HTTPS） |
| `28080` | 内部 API 服务 | 仅控制台反代访问，通常无需直接暴露 |
| `20000-40000` | 游戏服务器动态端口段（TCP / UDP） | 需在云服务器安全组中放行 |

## 首次登录后建议做的 2 件事

1. **修改默认密码**：点击右上角头像进入「账号设置」，第一时间修改随机生成的管理员密码。
2. **按需配置镜像下载代理**：若主机位于国内且拉取 GitHub / Steam 创意工坊资源较慢，前往「镜像站 → 镜像设置」填写代理并点击「测试连接」，详见 [网络代理配置](/docs/operations/proxy)。

> [!WARNING]
> 请勿在运行中的生产目录执行 `docker compose down -v`，否则会清空数据库与存档卷。日常更新或重启单个服务请使用 `docker compose up -d --no-deps <service>`。
