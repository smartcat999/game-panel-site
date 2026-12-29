---
title: Direct IPv6
description: Host directly without a VPN or relay using globally routable IPv6 or router IPv4 port forwarding.
---

Most residential ISPs and mobile networks now assign globally routable IPv6 addresses by default. If both you and your friends have IPv6 connectivity, they can connect directly without installing any VPN software.

## Check IPv6 connectivity

Have both the host and joining players verify public IPv6 reachability at:

- [test-ipv6.com](https://test-ipv6.com/)
- [ipw.cn](https://ipw.cn/)

## Connecting over public IPv6

1. **Select Public IPv6 in Desktop**: Open the room's **Overview** tab and click the network dropdown beside **Join Address**. When a global unicast IPv6 address is detected, **Public IPv6** appears automatically formatted as `[240e:...]:port`.
2. **Allow inbound traffic**: Most home routers enable an inbound IPv6 SPI firewall by default. Sign in to your router admin page (commonly `192.168.1.1`) to allow the game port (or relax strict inbound IPv6 filtering), then click **Allow Port** in GamePanel Desktop to add the Windows Firewall rule.
3. **Share the address**: Copy `[xxxx]:port` and send it to your friends.

> [!WARNING]
> Some older game clients do not accept literal IPv6 addresses (Minecraft Java and Terraria support IPv6 natively). For games without IPv6 support, use [Remote Play (Mesh VPN)](/en/docs/networking/mesh-vpn) or IPv4 port forwarding.

## Router IPv4 port forwarding

If your ISP provides a public IPv4 address (your router's WAN IP matches your external IP):

1. **Reserve a static LAN IP**: Bind your host machine's MAC address to a fixed LAN IP (for example `192.168.1.100`) in your router's DHCP reservation settings.
2. **Create a port-forwarding rule**: Forward both the external and internal port (for example `25565 TCP` for Minecraft, `10999 UDP` for Don't Starve Together, or `8211 UDP` for Palworld) to that reserved LAN IP.
3. **Share your public endpoint**: Friends connect using `your-public-ip:port` or `your-ddns-domain:port`.
