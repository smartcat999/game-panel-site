---
title: 桌面端安装与配置
description: 在 Windows 或 macOS 电脑上通过国内直链安装 GamePanel Desktop，免登录、免 Docker 创建多人联机房间。
---

GamePanel Desktop 专为普通玩家设计：不需要安装 Docker、不需要敲命令行、不需要注册登录，双击运行即可在本机直接托管游戏服务端。

## 一、下载地址与系统要求

为保证国内用户高速稳定下载，安装包由官网同域直出（不暴露底层对象存储地址），同时保留 GitHub Releases 作为海外网络备用分流：

| 平台 | 系统要求 | 国内高速直链（推荐） | 海外备用分流 |
|---|---|---|---|
| **Windows (x64)** | Windows 10 / 11（内置 Edge WebView2） | [GamePanel-Desktop-windows-amd64.exe](https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-windows-amd64.exe) | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases) |
| **macOS (Apple Silicon)** | macOS 12+（M1 / M2 / M3 / M4） | [GamePanel-Desktop-darwin-arm64.dmg](https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-darwin-arm64.dmg) | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases) |
| **SHA256 校验文件** | 校验安装包完整性 | [SHA256SUMS.txt](https://gamepanel.site/downloads/desktop/latest/SHA256SUMS.txt) | — |
| **WebView2 运行库** | 极少数精简版 Windows 缺失时安装 | [微软官方中文下载（国内可直连）](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/) | — |

> [!TIP]
> 当前公开版本暂未购置商业代码签名证书，首次安装运行可能触发系统安全提示（属正常现象）：
> - **Windows**：弹出「Windows 已保护你的电脑」时，点击 **「更多信息」→「仍要运行」** 即可继续安装。
> - **macOS**：拖入「应用程序」后首次打开如提示「无法验证开发者」，请右键应用图标选择 **「打开」**，或在「系统设置 → 隐私与安全性」底部点击 **「仍要打开」**。

## 二、首次启动与本地模式

1. **双击启动软件**：无需注册或登录账号，默认直接进入「我的房间」本地管理视图。
2. **自动扫描本机游戏**：在「游戏库」中可自动识别本机已安装的 Steam 游戏目录，也支持直接拉取官方专用服务端核心。

![GamePanel Desktop 我的房间主界面，支持多款游戏房间一键启停与状态概览](/docs/screenshots/desktop-rooms.png)

## 三、桌面端配置界面说明

桌面端采用单机轻量化布局，与网页端（Lite）的容器运维视图不同，聚焦开房核心操作：

| 标签页 | 主要功能 |
|---|---|
| **概览** | 启停房间、查看本机 CPU/内存占用、切换多网络联机地址、一键放行 Windows 防火墙 |
| **控制台** | 实时滚动查看游戏服务端输出日志并直接发送管理员指令 |
| **模组** | 搜索安装 Modrinth / Steam 创意工坊模组并可视化管理启用状态 |
| **配置** | 全中文表单调节房间名、端口、密码、人数上限、游戏倍率与预设模板，保存后自动写回游戏配置文件 |
| **备份** | 一键手动备份、定时快照、恢复历史存档，或直接导入本机 Steam 单机存档 |
| **左下角「设置」** | 管理数据目录、下载代理（默认跟随系统代理）与诊断日志导出 |

![GamePanel Desktop 房间概览界面，集中展示运行状态、联机地址与快捷操作](/docs/screenshots/desktop-overview.png)

## 四、复制联机地址并放行端口

1. **选择当前网络**：在房间「概览」的「联机地址」行，桌面端会自动识别本机局域网、`EasyTier`、`蒲公英`、`Radmin VPN`、`Tailscale`、`ZeroTier` 及 `公网 IPv6` 地址。
2. **一键放行 Windows 防火墙**：若地址旁出现黄色「放行端口」按钮，点一下即可自动添加入站放行规则。
3. **一键复制进服**：点击地址自动复制连接地址或直连指令，发给朋友即可加入。

![房间概览中的联机地址切换菜单，支持一键刷新组网网卡与直达联机指引](/docs/screenshots/desktop-network-menu.png)

> [!NOTE]
> 需要与外地朋友免费联机，请前往 [虚拟局域网组网](/docs/networking/mesh-vpn) 获取国内可直连的 EasyTier / 蒲公英 / Radmin VPN 下载与配置步骤。
