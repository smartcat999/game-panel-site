---
title: Connection Modes
description: Compare LAN hosting, Mesh VPN (Tailscale, EasyTier, ZeroTier), direct IPv6, port forwarding, and self-hosted VPS options for multiplayer.
---

Letting friends join your game server comes down to one requirement: **their game client must be able to reach your server's game port**. Pick the option below that best matches your network.

## Comparison

| Mode | Best for | Extra client software | Latency & reliability |
|---|---|---|---|
| **LAN** | Same home Wi-Fi, router, or local network | None | Sub-millisecond (< 1 ms) |
| **Mesh VPN** | Free remote play from a home PC (`Tailscale`, `EasyTier`, `ZeroTier`, `Radmin VPN`) | Yes (same VPN client) | Low (direct P2P when NAT allows) |
| **Direct IPv6 / Port Forwarding** | Home ISP with public IPv6 or router IPv4 port forwarding | None | Low (direct ISP routing) |
| **Cloud VPS (Lite)** | 24/7 dedicated server running [GamePanel Lite](/en/docs/quick-start/lite-deploy) | None | Stable public IP or domain |

## Choosing the right option

1. **Same Wi-Fi or local network**: Start your room in GamePanel Desktop, copy the LAN address from **Overview**, and click **Allow Port** if prompted so Windows Firewall permits inbound connections. See [LAN Hosting](/en/docs/networking/lan-firewall).
2. **Hosting from a home PC for remote friends**: Use a free **Mesh VPN** such as **Tailscale**, **EasyTier**, **ZeroTier**, or **Radmin VPN**. Once everyone joins the same virtual network, Desktop detects the virtual adapter IP automatically in the **Overview** network menu. See [Remote Play (Mesh VPN)](/en/docs/networking/mesh-vpn).
3. **No VPN software for friends**:
   - Check whether both sides have public **IPv6** (Desktop lists your global IPv6 address automatically when available), or configure IPv4 port forwarding on your router if your ISP assigns a public IPv4 address. See [Direct IPv6](/en/docs/networking/ipv6-port-forward).
   - Or deploy [GamePanel Lite](/en/docs/quick-start/lite-deploy) on a Linux VPS so players connect directly to a public IP or domain 24/7.

> [!TIP]
> For games with an official server browser like **Don't Starve Together**, adding a valid Klei cluster token lets friends search for your server name in-game without entering an IP address at all.
