---
title: Choosing Connection Mode
description: Compare LAN, Mesh VPN (Tailscale / EasyTier / ZeroTier), Direct IPv6 / Port Forwarding, and Cloud Hosting to connect friends to your server.
---

Getting friends into your game server comes down to one thing: **making your server's game port reachable from their PC**. Depending on your network environment, pick one of the four approaches below.

## Connection Modes Compared

| Mode | Best For | Extra Software for Friends? | Latency & Experience |
|---|---|---|---|
| **LAN Direct** | Same home Wi-Fi, router, or dorm network | No | Ultra-low (< 1 ms) |
| **Mesh VPN** | Free remote play from a home PC (`Tailscale`, `EasyTier`, `ZeroTier`, `Radmin VPN`) | Yes (same VPN tool) | Low (direct P2P when NAT allows) |
| **Direct IPv6 / Port Forward** | Home ISP with public IPv6 or router IPv4 port forwarding | No | Low (direct ISP routing) |
| **Self-Hosted VPS (Lite)** | 24/7 dedicated cloud server running [GamePanel Lite](/en/docs/quick-start/lite-deploy) | No | Stable public IP / domain |

## Quick Decision Guide

1. **Playing on the same Wi-Fi / LAN**:
   Start your room in GamePanel Desktop, copy the LAN address shown in **Overview**, and make sure Windows Firewall allows the game port (Desktop offers a one-click **Allow Port** button when needed).
2. **Hosting on your own PC for friends over the internet (free)**:
   Use a **Mesh VPN** such as **Tailscale**, **EasyTier**, **ZeroTier**, or **Radmin VPN**. Have everyone join the same virtual network—GamePanel Desktop automatically detects the virtual adapter IP in the **Overview** network dropdown so you can copy it directly.
3. **Friends shouldn't install any VPN tool**:
   - Check if both sides have public **IPv6** (GamePanel Desktop shows your global IPv6 address automatically when available), or configure router port forwarding if your ISP provides a public IPv4 address.
   - Or deploy [GamePanel Lite](/en/docs/quick-start/lite-deploy) on any Linux VPS so players connect directly to your public IP or domain 24/7.

> [!TIP]
> For games with an official server browser like **Don't Starve Together**, once you provide a valid Klei cluster token, friends can simply search your server name in-game without typing any IP address.
