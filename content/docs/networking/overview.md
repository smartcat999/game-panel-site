---
title: 联机方式概览
description: 对比局域网直连、虚拟局域网组网、IPv6 端口转发与公网服务器直连的适用条件与延迟表现。
---

让朋友连上你开的服务器，本质上只需要解决一件事：**让朋友的电脑能访问到你的游戏端口**。根据你们的网络条件，可以选择以下 4 种主流联机路径：

## 联机方案全景对比

| 联机方式 | 适用场景 | 朋友是否要装额外软件 | 延迟与体验 |
|---|---|---|---|
| [局域网直连](/docs/networking/lan-firewall) | 同一路由器 / 宿舍网 / 家庭 Wi-Fi | 不需要 | 极低（1ms 内） |
| [虚拟局域网组网](/docs/networking/mesh-vpn) | 外地朋友免费联机（EasyTier / 蒲公英 / Radmin / Tailscale / ZeroTier） | 装同一款组网软件 | 低（P2P 直连） |
| [IPv6 与端口转发](/docs/networking/ipv6-port-forward) | 家庭宽带有公网 IPv6 或路由器公网 IPv4 | 不需要 | 低（运营商直连） |
| [公网服务器部署](/docs/quick-start/lite-deploy) | 在云服务器部署 GamePanel Lite，24 小时在线 | 不需要 | 稳定（公网 IP / 域名直连） |

## 怎么最快做决定？

1. **和朋友在同一个 Wi-Fi 或宿舍网**：直接用 [局域网直连](/docs/networking/lan-firewall)，开房后复制局域网地址即可。
2. **和外地朋友联机，使用自己电脑免费开房**：优先选 [虚拟局域网组网](/docs/networking/mesh-vpn)。国内玩家推荐可直连下载的 **EasyTier**、**蒲公英** 或 **Radmin VPN**；跨平台环境也支持 **Tailscale** 与 **ZeroTier**。GamePanel 桌面端会自动识别它们的虚拟网卡 IP，免查命令。
3. **不想让朋友装任何组网软件**：优先检查双方家庭宽带是否具备 [公网 IPv6](/docs/networking/ipv6-port-forward)；如需 7×24 小时稳定常驻，可在云服务器一键部署 [GamePanel Lite](/docs/quick-start/lite-deploy)。

> [!TIP]
> 像 **饥荒联机版** 这类自带官方大厅的游戏，只要填写了正确的 Klei 令牌并启动服务器，朋友甚至可以直接在游戏内「浏览游戏」搜索你的房间名进入，无需输入任何 IP 地址。
