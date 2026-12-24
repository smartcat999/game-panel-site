---
title: 虚拟局域网组网
description: 使用 Tailscale、ZeroTier、Radmin VPN、EasyTier 或蒲公英实现免登录异地直连，桌面端自动识别组网网卡 IP。
---

无需购买云服务器或登录 Cloud 账号，房主与好友安装同一款免费异地组网工具即可建立虚拟局域网。GamePanel 桌面端会自动识别常见组网虚拟网卡并屏蔽 Clash、Docker 等干扰网卡，开箱即用。

## 常见组网工具选型与官方下载

请务必从以下官方地址下载客户端，避免通过第三方下载站安装捆绑软件：

| 工具 | 推荐人群 | 官方下载地址 | 桌面端自动识别标签 |
|---|---|---|---|
| **Tailscale** | 追求低延迟、跨 Windows / macOS / Linux 全平台 | [tailscale.com/download](https://tailscale.com/download) | `Tailscale`（`100.64.0.0/10`） |
| **Radmin VPN** | 纯 Windows 玩家，免注册建房输入密码即连 | [radmin-vpn.com/cn](https://www.radmin-vpn.com/cn/) | `Radmin VPN` |
| **EasyTier** | 国内网络 P2P 打洞成功率高、开源去中心化 | [GitHub Releases](https://github.com/EasyTier/EasyTier/releases) | `EasyTier` |
| **蒲公英** | 习惯中文界面与微信扫码登录的国内玩家（免费版限 3 台） | [pgy.oray.com/download](https://pgy.oray.com/download) | `蒲公英` |
| **ZeroTier** | 经典开源组网，输入 16 位网络 ID 并在网页勾选授权 | [zerotier.com/download](https://www.zerotier.com/download/) | `ZeroTier` |

## 三步完成异地组网联机

1. **房主和朋友安装同一款组网工具**：例如双方安装 **Tailscale**（登录同一账号，或通过控制台 Share 共享房主节点）或 **Radmin VPN**（加入同一个网络房间），确认客户端显示已连接。
2. **切回 GamePanel 自动识别地址**：回到桌面端房间「概览」，窗口切回时会自动重检网卡。点击「联机地址」左侧的网络标签下拉框，直接选中 `Tailscale` / `Radmin VPN` / `ZeroTier` 等对应项，无需手动敲 `ipconfig`。
3. **一键复制地址并按需放行端口**：若地址旁提示黄色「放行端口」，点一下放行 Windows 防火墙；然后点击右侧地址复制 `100.x.x.x:端口` 或直连指令发给朋友即可进服。

![桌面端房间概览支持一键切换局域网、Tailscale、ZeroTier 等组网地址并重新检测网卡](/docs/screenshots/desktop-network-menu.png)

## 常用排查命令（可选）

如果你在 Linux 主机上使用 Tailscale 或想手动核对虚拟 IP，可在终端运行：

```bash
tailscale ip -4
tailscale status
```

> [!TIP]
> 如果先打开 GamePanel 桌面端、后启动 Tailscale 或 Radmin VPN，点击联机地址下拉菜单中的「重新检测网卡 / 组网地址」，即可立即刷新识别。

## 遇到卡顿或连不上怎么办？

1. **检查代理软件 TUN 模式**：Clash / Mihomo 开启 TUN 模式时，务必将 `100.64.0.0/10`（Tailscale）、`26.0.0.0/8`（Radmin）加入绕过规则，否则虚拟网卡流量会被代理劫持导致超时。
2. **验证底层连通性**：让朋友在命令行执行 `ping <你的组网IP>`；如果能 ping 通但进不了游戏，99% 是 Windows 防火墙拦截，点击桌面端黄色「放行端口」即可解决。
3. **Tailscale 国内中转延迟偏高**：若两地宽带无法 P2P 打洞而走海外 DERP 中转，可改用国内打洞率更高的 **EasyTier** 或 **Radmin VPN**，或直接启用 [云端公网中继](/docs/networking/cloud-relay)。
