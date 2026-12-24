---
title: Linux 与 NAS 服务器部署
description: 在 Ubuntu、Debian、群晖、飞牛或任意 Docker 主机上使用国内镜像一键部署 GamePanel Lite 网页端面板。
---

GamePanel Lite 是面向云服务器、NAS 与独立 Linux 主机的开源自托管游戏面板，提供完整 Web 控制台、容器级资源隔离、镜像缓存站、节点预热与全生命周期可取消后台任务。

## 一、国内直连说明与资源入口

GamePanel Lite 部署链路已默认针对国内网络优化，**全程无需访问 GitHub 或配置 Docker Hub 镜像加速**：

- **脚本与编排**：优先从 `https://gamepanel.site/releases/` 官网同域拉取。
- **全部容器镜像**：核心面板组件、基础中间件（Postgres / Redis / NATS / SeaweedFS / Prometheus）及 33+ 游戏运行环境镜像默认托管于**阿里云杭州容器镜像服务**（`registry.cn-hangzhou.aliyuncs.com/gamepanel-lite`）。

| 资源 | 入口 | 说明 |
|---|---|---|
| **一键安装脚本** | [gamepanel.site/install.sh](https://gamepanel.site/install.sh) | 国内直连，自动生成密钥、检测空闲端口与拉取阿里云镜像 |
| **在线只读演示** | [dev.gamepanel.site](https://dev.gamepanel.site/login?demo=1) | 无需部署，直接在浏览器体验网页端控制台 |
| **开源仓库（GitHub）** | [smartcat999/game-panel-lite](https://github.com/smartcat999/game-panel-lite) | 源码、Compose 编排与 Issue（海外源） |
| **发行版记录** | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases/latest) | 版本变更日志与预构建产物（海外源） |

## 二、准备 Docker 环境（国内加速安装）

宿主机需要 **Docker 24+** 与 **Docker Compose v2**（支持 `x86_64` 与 `arm64`，建议至少 4 GB 内存、30 GB 可用磁盘；帕鲁 / 饥荒双世界建议 8 GB 以上）。

如果服务器尚未安装 Docker，国内 Linux 主机推荐使用阿里云镜像源一键安装，避免拉取官方源超时：

```bash
curl -fsSL https://get.docker.com | bash -s docker --mirror Aliyun
systemctl enable --now docker
```

海外主机也可直接参考 [Docker 官方安装指南](https://docs.docker.com/engine/install/)。

## 三、一键部署 GamePanel Lite

在服务器 SSH 终端中执行：

```bash
curl -fsSL https://gamepanel.site/install.sh | bash
```

脚本会自动下载编排文件、生成随机密码与安全密钥、避开已被占用的端口并拉起全部服务。完成后终端会直接输出面板访问地址与管理员初始账号密码。

如需自定义安装目录、Web 端口或镜像仓库地址，可通过环境变量覆盖：

```bash
GP_INSTALL_DIR=/opt/gamepanel GP_WEB_PORT=8080 \
  curl -fsSL https://gamepanel.site/install.sh | bash
```

## 四、网页端配置界面说明

网页端（Lite）面向服务器运维，与桌面端相比分为 **工作区** 与 **平台管理** 两层视图：

| 视图与模块 | 核心功能 |
|---|---|
| **工作区 → 服务器详情** | 按标签分为「概览 / 控制台 / 文件 / 模组与插件 / 备份 / 定时任务 / 配置」；其中「配置」下进一步区分为 **游戏设置**（全中文游戏参数）与 **容器**（CPU / 内存 / 磁盘配额、环境变量与端口） |
| **工作区 → 云存档 / 成员** | 管理跨实例存档归档、工作区成员与精细化权限角色 |
| **平台管理 → 镜像站** | 统一预拉取游戏核心与 Mod 版本、配置国内上游代理与一键「测试连接」 |
| **平台管理 → 计算节点** | 查看宿主机负载、执行节点预热（可实时查看步进日志与取消任务） |
| **平台管理 → 网络接入与观测** | 配置直连 / Envoy / 云 LB 网关及监控告警规则 |

![GamePanel Lite 网页端服务器详情页，展示实时资源监控、连接地址与多标签运维入口](/docs/screenshots/console-server-detail.png)

## 五、默认端口与安全组放行

| 端口 | 用途 | 是否需要公网放行 |
|---|---|---|
| `3000` | Web 管理控制台 | 需要放行（建议前置 Nginx / Caddy 配置 HTTPS） |
| `20000-29999` | 游戏服务器动态端口池（TCP / UDP） | 需在云服务器安全组中同时放行 TCP 与 UDP |
| `8080` / `5432` / `6379` 等 | 内部 API 与数据库组件 | 默认仅监听 `127.0.0.1`，无需对外放行 |

## 六、首次登录后建议完成

1. **修改默认管理员密码**：点击右上角头像进入「账号设置 → 安全密码」更新密码。
2. **检查上游代理**：部署本身无需代理，但若国内服务器后续在「镜像站」拉取 GitHub（如 tModLoader）或 Steam 创意工坊资源超时，请前往 [国内网络与镜像代理](/docs/operations/proxy) 配置代理并点「测试连接」。

> [!WARNING]
> 请勿在运行中的目录执行 `docker compose down -v`，否则会清空数据库与存档数据卷。日常更新或重启单个组件请使用 `docker compose up -d --no-deps <service>`。
