---
title: Linux 与 NAS 服务器部署
description: 在 Ubuntu、Debian、群晖、飞牛或任意 Docker 主机上使用 3 容器轻量化编排与国内镜像一键部署 GamePanel Lite 网页端面板。
---

## 3 容器轻量化架构与国内直连

GamePanel Lite 采用 3 容器轻量化架构，无需单独部署 Redis、NATS、SeaweedFS 或 Prometheus：

| 组件 | 说明 |
|---|---|
| `gamepanel-lite` | 单 Go 进程内置控制面、控制器、本机节点 Agent、制品同步器、内存缓存、内嵌 NATS JetStream、内嵌本地对象存储与 7 天监控时序库 |
| `web` | Next.js 网页端控制台界面 |
| `postgres:16-alpine` | 唯一外部数据库（空载仅约 40 MB 内存） |

全部核心镜像与 42 款游戏运行环境默认托管于阿里云杭州容器镜像服务（`registry.cn-hangzhou.aliyuncs.com/gamepanel-lite`），国内主机全程无需访问 GitHub 或配置 Docker Hub 加速源：

| 资源 | 入口 | 说明 |
|---|---|---|
| 一键安装脚本 | [gamepanel.site/install.sh](https://gamepanel.site/install.sh) | 国内直连，自动生成随机密钥、避开端口冲突并拉起 3 容器栈 |
| 在线只读演示 | [dev.gamepanel.site](https://dev.gamepanel.site) | 无需部署，直接在浏览器体验网页端控制台 |
| 开源仓库 (GitHub) | [smartcat999/game-panel-lite](https://github.com/smartcat999/game-panel-lite) | 源码、Compose 编排与 Issue |
| 发行版记录 | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases/latest) | 版本变更日志与预构建产物 |

## 准备 Docker 环境

宿主机需要 Docker 24+ 与 Docker Compose v2（支持 `x86_64`，建议至少 2 GB 内存、30 GB 可用磁盘；运行帕鲁 / 饥荒双世界等大型服务端建议 8 GB 以上）。如果服务器尚未安装 Docker，国内 Linux 主机推荐使用阿里云镜像源一键安装：

```bash
curl -fsSL https://get.docker.com | bash -s docker --mirror Aliyun
systemctl enable --now docker
```

## 一键部署 GamePanel Lite

在服务器 SSH 终端中执行：

```bash
curl -fsSL https://gamepanel.site/install.sh | bash
```

脚本会自动下载最新编排文件、生成高强度随机管理员密码与安全密钥、避开已被占用的 `3000` 端口并拉起 3 个容器，完成后终端会输出访问地址、管理员初始账号密码与密码重置命令。如需自定义安装目录或 Web 端口，可通过环境变量覆盖：

```bash
GP_INSTALL_DIR=/opt/gamepanel GP_WEB_PORT=8080 \
  curl -fsSL https://gamepanel.site/install.sh | bash
```

## 网页端配置界面说明

| 视图与模块 | 核心功能 |
|---|---|
| 工作区 → 服务器详情 | 包含概览 / 控制台 / 文件 / 模组与插件 / 备份 / 定时任务 / 配置，提供全中文游戏参数与容器资源配额管理 |
| 工作区 → 成员与权限 | 管理工作区成员与精细化角色权限 |
| 平台管理 → 镜像站 | 统一预拉取游戏核心与 Mod 版本、配置国内上游代理与一键测试连接 |
| 平台管理 → 系统设置 | 零重启热切换对象存储（本地 / OSS / COS / R2 / MinIO）、镜像站、监控时序与邮件服务（Resend / SMTP） |

![GamePanel Lite 网页端「我的服务器」总览页，集中管理多款游戏服务器状态与资源配额](/docs/screenshots/lite-servers-home.png)

![GamePanel Lite 新建服务器向导，内置多款热门游戏服务端模板与分类筛选](/docs/screenshots/lite-new-server.png)

![GamePanel Lite 服务器实时日志控制台，支持自动滚动与状态指示](/docs/screenshots/lite-server-console.png)

![GamePanel Lite 在线文件管理器，支持文件过滤、上传、新建与目录浏览](/docs/screenshots/lite-server-files.png)

## 默认端口与安全组放行

| 端口 | 用途 | 是否需要公网放行 |
|---|---|---|
| `3000 / TCP` | Web 管理控制台 | 需要放行（建议前置 Nginx / Caddy 配置 HTTPS） |
| `20000–29999 / TCP+UDP` | 游戏服务器动态端口池 | 需在云服务器安全组中同时放行 TCP 与 UDP |

## 首次登录后建议完成

1. **修改默认管理员密码**：点击右上角头像进入「账号设置 → 安全密码」更新密码；如果日后忘记密码，见 [邮箱发信与找回密码](/docs/operations/mail-setup)。
2. **按需配置上游代理**：部署本身无需代理，但若国内服务器在「镜像站」拉取 GitHub（如 tModLoader）或 Steam 创意工坊资源超时，请前往 [下载慢与代理设置](/docs/operations/proxy) 配置代理并测试连接。

> [!WARNING]
> 请勿在运行中的目录执行 `docker compose down -v`，否则会清空数据库与存档数据。日常升级请执行 `docker compose pull && docker compose up -d`。
