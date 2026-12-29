---
title: Direct IPv6 & Port Forwarding
description: Connect friends directly with zero relay and no VPN software using public IPv6 or router IPv4 port forwarding.
---

Many home ISPs and mobile hotspots now assign globally routable IPv6 addresses by default. If both host and friends have IPv6 connectivity, you can connect directly with zero extra software.

## 1. Check Public IPv6 Availability

Have both host and friends check their IPv6 score at:

- [test-ipv6.com](https://test-ipv6.com/)
- [ipw.cn](https://ipw.cn/)

## 2. Direct Connection Over Public IPv6

1. **Select Public IPv6 in Desktop**: Open the room **Overview** tab and click the network dropdown beside **Join Address**. If a global unicast IPv6 address is present, **Public IPv6** appears automatically formatted as `[240e:...]:port`.
2. **Allow inbound traffic on router & Windows Firewall**: Most home routers enable an IPv6 SPI inbound firewall by default. Log into your router admin panel (e.g. `192.168.1.1`) to allow the game port (or disable strict inbound IPv6 filtering), and click **Allow Port** in GamePanel Desktop to open Windows Firewall.
3. **Share the address**: Copy `[xxxx]:port` and send it to your friends.

> [!WARNING]
> Some older game clients do not accept literal IPv6 addresses (Minecraft Java and Terraria support IPv6 natively). For games without IPv6 support, use [Free Remote Play (Mesh VPN)](/en/docs/networking/mesh-vpn) or IPv4 port forwarding.

## 3. Router IPv4 Port Forwarding

If your ISP provides a public IPv4 address (your router WAN IP matches your external IP):

1. **Assign a static LAN IP**: Bind your hosting PC's MAC address to a fixed LAN IP (e.g. `192.168.1.100`) under your router's DHCP reservation settings.
2. **Add a port-forward rule**: Forward both external and internal port (e.g. `25565 TCP` for Minecraft, `10999 UDP` for DST, `8211 UDP` for Palworld) to that fixed LAN IP.
3. **Share your public endpoint**: Friends connect to `your-public-ip:port` (or `your-ddns-domain:port`).
