---
title: 国内网络与镜像代理
description: 说明 GamePanel 各环节的国内镜像直连策略，以及网页端（Lite）与桌面端配置上游加速代理与连通性测试的方法。
---

为了保障国内玩家与自托管用户的开箱体验，GamePanel 已将核心分发与容器基础设施全部托管至国内节点，同时针对仍需访问海外上游的游戏版本与模组源提供内置代理与一键连通性检测。

## 一、国内直连与海外上游总览

| 环节 | 默认源 | 国内直连 | 说明 |
|---|---|---|---|
| **一键安装脚本与编排** | `gamepanel.site/install.sh` 与 `/releases/` | 支持 | 优先从官网同域拉取，不依赖 GitHub |
| **桌面端安装包** | `gamepanel.site/downloads/desktop/` | 支持 | 官网同域直链主线，GitHub Releases 仅作海外备用 |
| **Lite 核心容器镜像** | `registry.cn-hangzhou.aliyuncs.com/gamepanel-lite` | 支持 | 含面板组件及 Postgres / Redis / NATS / SeaweedFS / Prometheus |
| **41 款游戏运行环境** | `registry.cn-hangzhou.aliyuncs.com/gamepanel-lite/runtime*` | 支持 | 预构建 Linux / Wine 运行镜像，无需拉取 Docker Hub |
| **游戏核心与 Mod 上游** | GitHub Releases / Modrinth / PaperMC / Steam 创意工坊 | 视网络而定 | 国内服务器如遇 DNS 污染或下载超时，按下方配置代理即可 |

## 二、网页端（Lite）配置上游代理

网页端控制台通过独立的 **镜像站** 统一拉取并缓存游戏服务端与模组包，代理只需在平台管理中配置一次，全部服务器共享加速：

1. **打开镜像设置**：使用管理员账号进入顶部「平台管理 → 镜像站」，点击右上角「镜像设置」。
2. **填写宿主机代理地址**：在「网络代理」中输入可用的 HTTP 或 SOCKS5 代理（例如 `http://192.168.1.10:7897` 或 `socks5://100.88.0.2:7897`）。
3. **点击「测试连接」验证**：系统会并发探测 `GitHub`、`GitHub Assets` 与 `Modrinth` 三个关键上游，并通过右上角提示返回连通状态与延迟，不会破坏当前表单布局。
4. **保存立即生效**：保存后代理自动作用于镜像站全部上游同步任务，无需重启容器。

![GamePanel Lite 镜像设置弹窗，支持填写宿主机网络代理地址并一键测试上游连通性](/docs/screenshots/lite-registry-proxy.png)

> [!WARNING]
> Docker 部署模式下，**切勿填写 `http://127.0.0.1:7897`**。容器内的 `127.0.0.1` 指向容器自身而非宿主机，请填写宿主机的局域网 IP 或 Tailscale IP，并在代理客户端中开启「允许局域网连接（`allow-lan: true`）」。

### 通过 `.env` 预配置代理或自定义镜像仓库

如果你在部署阶段就希望指定上游代理或私有镜像仓库，可直接修改安装目录下的 `.env`：

```bash
# 上游游戏与模组拉取代理（HTTP / SOCKS5）
GP_AGENT_UPSTREAM_PROXY=http://192.168.1.10:7897

# 自定义容器镜像仓库（默认已为阿里云杭州，海外或内网离线环境可替换为私有仓库）
GP_IMAGE_REGISTRY=registry.cn-hangzhou.aliyuncs.com/gamepanel-lite
```

修改后重启相关服务使其生效：

```bash
docker compose up -d --no-deps apiserver controller-manager registry-worker node-agent
```

## 三、桌面端（Desktop）配置下载代理

桌面端没有独立的「镜像站」模块，直接通过本机网络拉取游戏服务端与模组：

1. 点击窗口左下角「设置 → 网络代理」。
2. 默认采用 **跟随系统代理**：如果你电脑已开启 Clash / Mihomo / v2rayN 系统代理，桌面端会自动复用，无需重复填写。
3. 如未开启全局系统代理，可切换为「自定义代理」并填入本机代理端口（桌面端直接运行在宿主机，可直接填 `http://127.0.0.1:7897`）。
4. **注意绕过组网网段**：桌面端默认已将常见局域网与 `100.64.0.0/10` 组网网段加入「不使用代理的地址」列表，如需补充其他网段可点击右侧「配置」自定义。

![GamePanel Desktop 设置中的「网络代理」页面，支持跟随系统、自定义代理及直连绕过网段配置](/docs/screenshots/desktop-proxy-settings.jpg)

## 四、常见网络报错速查

| 报错关键词 | 原因说明 | 解决方法 |
|---|---|---|
| `blocked loopback resolution` | 宿主机 DNS 被污染，域名被解析为 `127.0.0.1` / `::1` | 在「镜像设置」中配置代理，点「测试连接」通过后重新拉取 |
| `connection refused`（填写了 `127.0.0.1`） | 容器无法通过回环地址连宿主机代理 | 改填宿主机内网 IP / Tailscale IP，并开启代理软件局域网共享 |
| `407 Proxy Authentication Required` | 代理服务端开启了身份校验 | 按 `http://用户名:密码@主机:端口` 格式填写 |
| `Steam login required` | 该游戏服务端要求拥有对应游戏的 Steam 账号 | 在「镜像设置」或仓库凭据中按提示配置 Steam 账号 |
| `docker pull` 仍提示连不上 Docker Hub | 使用了自定义的第三方镜像或未同步仓库 | 确认 `.env` 中 `GP_IMAGE_REGISTRY` 保持默认阿里云杭州地址 |
