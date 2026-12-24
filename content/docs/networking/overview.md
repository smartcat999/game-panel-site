---
title: 4 种联机方式一眼选对
description: 无论你在宿舍局域网、使用 Tailscale 免费组网、拥有公网 IPv6，还是希望朋友零配置直连，都能在这里找到最简单的做法。
---

让朋友连上你开的服务器，本质上只需要解决一件事：**让朋友的电脑能访问到你的游戏端口**。GamePanel 完整支持以下 4 种主流联机路径，前 3 种完全免费且无需登录账号。

## 联机方案全景对比

| 联机方式 | 适用场景 | 是否需登录 | 朋友是否要装软件 | 延迟与体验 |
|---|---|---|---|---|
| [局域网直连](/docs/networking/lan-firewall) | 同一路由器 / 宿舍网 / 家庭 Wi-Fi | 免登录 | 不需要 | 极低（1ms 内） |
| [免费异地组网](/docs/networking/mesh-vpn) | 外地朋友免费联机（Tailscale / Radmin / EasyTier / 蒲公英 / ZeroTier） | 免登录 | 装同一款组网软件 | 低（P2P 直连） |
| [公网 IPv6 / 端口映射](/docs/networking/ipv6-port-forward) | 家庭宽带有公网 IPv6 或路由器公网 IPv4 | 免登录 | 不需要 | 低（运营商直连） |
| [官方公网中继](/docs/networking/cloud-relay) | 朋友不想装任何工具，拿到地址立刻进服 | 需登录云端 | 不需要 | 稳定（云端转发） |

## 怎么最快做决定？

1. **和朋友在同一个 Wi-Fi 或宿舍网**：直接用 [局域网直连](/docs/networking/lan-firewall)，开房后复制局域网地址即可。
2. **和外地朋友联机，想完全免费不登录**：优先选 [免费异地组网](/docs/networking/mesh-vpn)。纯小白推荐 **Radmin VPN** 或 **蒲公英**；追求跨平台稳定与低延迟推荐 **Tailscale** 或 **EasyTier**。GamePanel 桌面端会自动识别它们的虚拟网卡 IP，免查命令。
3. **不想让朋友折腾任何组网软件**：优先检查双方是否有 [公网 IPv6](/docs/networking/ipv6-port-forward)；若没有，开启 [官方公网中继](/docs/networking/cloud-relay) 一键生成公网地址。

> [!TIP]
> 像 **饥荒联机版** 这类自带官方大厅的游戏，只要填写了正确的 Klei 令牌并启动服务器，朋友甚至可以直接在游戏内「浏览游戏」搜索你的房间名进入，无需输入任何 IP 地址。
