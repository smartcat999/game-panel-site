---
title: 虚拟局域网组网
description: 使用 EasyTier、蒲公英、Radmin VPN、Tailscale 或 ZeroTier 实现免登录异地直连，桌面端自动识别组网网卡 IP。
---

无需购买云服务器，房主与好友安装同一款免费异地组网工具即可建立虚拟局域网。GamePanel 桌面端会自动识别主流组网虚拟网卡并过滤 Clash、Docker、VMware 等干扰网卡，开箱即用。

## 一、常见组网工具选型与官方下载

以下按国内网络下载与直连体验排序，请尽量通过官方渠道获取客户端：

| 工具 | 推荐人群 | 国内访问 | 官方下载地址 | 桌面端自动识别标签 |
|---|---|---|---|---|
| **EasyTier** | 国内网络 P2P 打洞成功率高、开源免注册（支持公共节点） | 国内直连 | [easytier.cn 国内官网](https://easytier.cn/)（[GitHub 备用](https://github.com/EasyTier/EasyTier/releases)） | `EasyTier` |
| **蒲公英** | 习惯中文界面与微信扫码登录的国内玩家（免费版限 3 台） | 国内直连 | [pgy.oray.com/download](https://pgy.oray.com/download) | `蒲公英` |
| **Radmin VPN** | 纯 Windows 玩家，免注册创建网络房间输入密码即连 | 国内直连 | [radmin-vpn.com/cn](https://www.radmin-vpn.com/cn/) | `Radmin VPN` |
| **Tailscale** | 跨 Windows / macOS / Linux 全平台，配置稳定简洁 | 部分网络下载较慢 | [tailscale.com/download](https://tailscale.com/download) | `Tailscale`（`100.64.0.0/10`） |
| **ZeroTier** | 经典开源组网，输入 16 位网络 ID 并在网页勾选授权 | 部分网络下载较慢 | [zerotier.com/download](https://www.zerotier.com/download/) | `ZeroTier` |

## 二、三步完成异地组网联机（桌面端）

1. **房主和朋友安装同一款组网工具**：例如双方安装 **EasyTier**（加入同一个网络名与密码）、**Radmin VPN**（加入同一个网络房间）或 **Tailscale**（登录同一账号或共享节点），确认客户端已连接成功。
2. **切回桌面端自动识别地址**：回到房间「概览」，窗口获得焦点时会自动重检网卡。点击「联机地址」左侧的网络标签下拉框，直接切换至 `EasyTier` / `蒲公英` / `Radmin VPN` / `Tailscale` 等对应项，无需手动运行 `ipconfig`。
3. **一键放行端口并复制地址**：若地址旁出现黄色「放行端口」按钮，点一下放行 Windows 防火墙；然后点击右侧地址复制 `IP:端口` 或直连指令发给朋友即可加入。

![桌面端房间概览支持一键切换局域网、Tailscale、ZeroTier 等组网地址并重新检测网卡](/docs/screenshots/desktop-network-menu.png)

> [!TIP]
> 如果先打开了 GamePanel 桌面端、后启动组网工具，只需点开联机地址下拉菜单中的 **「重新检测网卡 / 组网地址」**，即可立即刷新。

## 三、Linux 服务器（Lite）使用组网

如果你在无公网 IP 的家庭 NAS 或小主机上部署了 GamePanel Lite，也可以在宿主机直接运行 EasyTier 或 Tailscale，并在 `.env` 中将 `GP_AGENT_EXTERNAL_IP` 设为该主机的虚拟组网 IP，网页端「概览」就会自动展示组网联机地址。查看本机 Tailscale 地址：

```bash
tailscale ip -4
tailscale status
```

## 四、遇到卡顿或连不上怎么办？

1. **检查代理软件 TUN 模式**：Clash / Mihomo 开启 TUN 模式时，务必将 `100.64.0.0/10`（Tailscale / EasyTier）、`26.0.0.0/8`（Radmin）加入绕过规则，否则虚拟网卡流量会被代理劫持导致超时。
2. **验证底层连通性**：让朋友在命令行执行 `ping <你的组网IP>`；能 ping 通但进不了游戏，99% 是 Windows 防火墙或 Linux 安全组拦截。
3. **跨运营商中转延迟偏高**：若 Tailscale 走海外 DERP 导致延迟高，优先改用国内节点丰富的 **EasyTier** / **蒲公英**，或在云服务器部署 [GamePanel Lite](/docs/quick-start/lite-deploy) 走公网直连。
