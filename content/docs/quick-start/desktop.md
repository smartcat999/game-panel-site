---
title: 桌面端安装与开服
description: 在 Windows 或 macOS 电脑上免登录、免 Docker 快速创建并运行多人联机游戏房间。
---

GamePanel Desktop 专为普通玩家设计：不需要了解 Docker、不需要敲命令行、不需要注册或登录账号，双击运行即可在本机创建并管理联机服务器。

## 下载地址与系统要求

| 平台 | 系统要求 | 获取方式 |
|---|---|---|
| **Windows (x64)** | Windows 10 / 11（内置 Edge WebView2） | [前往 Releases 下载最新安装包](https://github.com/smartcat999/game-panel-lite/releases) |
| **macOS (Apple Silicon)** | macOS 12+（M1 / M2 / M3 / M4） | [前往 Releases 下载 .dmg 镜像](https://github.com/smartcat999/game-panel-lite/releases) |
| **WebView2 运行库** | 极少数精简版 Windows 缺失时安装 | [微软官方 WebView2 下载](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/) |

> [!TIP]
> Windows 便携版（`GamePanel Desktop.exe`）建议放入独立英文路径目录（例如 `D:\GamePanel`）运行，避免权限受限或路径包含特殊字符导致游戏服务端无法读写存档。

## 第一步：启动并进入本地模式

1. **双击启动软件**：无需注册或登录账号，默认直接进入「我的房间」本地管理视图。左下角「登录云端」仅在使用官方公网中继或云存档时需要。
2. **自动扫描本机游戏**：进入「游戏库」后，桌面端会自动检测本机已安装的 Steam 游戏库目录，也可直接下载官方服务端核心。

![GamePanel Desktop 我的房间主界面，支持多款游戏房间一键启停与状态概览](/docs/screenshots/desktop-rooms.png)

## 第二步：创建并启动房间

1. **新建房间**：点击右上角「新建房间」，选择游戏类型与服务端版本。
2. **可视化配置参数**：填写房间名称、人数上限与游戏规则（支持滑块与预设模板，无需手写配置文件）。
3. **启动运行**：点击「启动」按钮，等待右上角状态变为绿色「运行中」即可加入。

## 第三步：复制联机地址发给朋友

1. **切换或查看联机地址**：在房间「概览」的「联机地址」一行，桌面端会自动识别本机可用网络（局域网、`Tailscale`、`Radmin VPN`、`ZeroTier`、`公网 IPv6` 等）。
2. **一键放行 Windows 防火墙**：若地址左侧出现黄色「放行端口」按钮，点一下即可自动添加入站放行规则。
3. **一键复制进服**：点击地址即可自动复制对应游戏的连接地址或直连指令，发给朋友粘贴加入。

![房间概览中的联机地址切换菜单，支持一键刷新组网网卡与直达联机指引](/docs/screenshots/desktop-network-menu.png)

> [!NOTE]
> 如需和外地朋友免费联机且不登录云端，请前往 [虚拟局域网组网](/docs/networking/mesh-vpn) 获取 Tailscale / Radmin VPN 官方下载与 3 步配置教程。
