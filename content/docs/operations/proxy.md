---
title: 网络代理配置
description: 配置镜像站与桌面端代理并使用连通性测试，解决 GitHub Releases、Steam 创意工坊与 Modrinth 拉取失败或 DNS 污染问题。
---

当你的服务器或电脑位于国内网络环境时，拉取 GitHub Releases（如 tModLoader）、Steam 创意工坊或海外 Mod 源可能会遇到下载超时或 DNS 污染（日志出现 `blocked loopback resolution`）。

## 一、Lite / Cloud 控制台配置代理

1. **打开镜像设置**：使用管理员账号进入控制台顶部「镜像站」，点击右上角「镜像设置」。
2. **填写宿主机代理地址**：在「网络代理」输入框中填入可用的 HTTP 或 SOCKS5 代理地址（例如 `http://100.88.0.2:7897` 或 `socks5://192.168.1.10:7897`）。
3. **一键测试连接**：点击输入框右侧「测试连接」，系统会并发探测 `GitHub`、`GitHub Assets` 与 `Modrinth` 三个关键上游并通过右上角提示返回连通状态与延迟。
4. **保存生效**：测试通过后点击「保存」，代理会立即应用到全部上游源，无需重启容器。

> [!WARNING]
> 在 Docker 容器部署模式下，**切勿填写 `http://127.0.0.1:7897`**！容器内的 `127.0.0.1` 指向容器自身而非宿主机。请改为填写宿主机的局域网 IP 或 Tailscale IP，并在代理软件（如 Clash / Mihomo）中开启「允许局域网连接（`allow-lan: true`）」。

## 二、桌面端配置下载代理

1. 打开 GamePanel Desktop → 点击左下角进入「设置 → 网络代理」。
2. 默认采用 **跟随系统代理**，如果你在电脑上已经开启了 Clash / v2rayN 系统代理，桌面端通常无需任何额外配置即可直接加速下载。
3. 如需手动指定，可切换为「自定义代理」并填入本机代理端口（如 `http://127.0.0.1:7897`），同时保持局域网与 Tailscale 网段在绕过列表中。

## 常见报错速查

| 报错关键词 | 原因说明 | 解决方法 |
|---|---|---|
| `blocked loopback resolution` | 本机 DNS 被污染解析为 `::1` / `127.0.0.1` | 在镜像设置中配置代理并测试通过后重新拉取 |
| `connection refused`（填了 `127.0.0.1`） | Docker 容器无法通过 `127.0.0.1` 连宿主机代理 | 改填宿主机内网 / Tailscale IP，并开启代理局域网共享 |
| `407 Proxy Authentication Required` | 代理开启了账号密码鉴权 | 按 `http://用户名:密码@主机:端口` 格式填写 |
| `Steam login required` | 该游戏服务端要求拥有游戏的 Steam 账号 | 在镜像设置或仓库中按提示配置 Steam 凭据 |
