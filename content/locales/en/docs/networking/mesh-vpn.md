---
title: Free Remote Play (Mesh VPN)
description: Host on your own PC and play with remote friends for free using Tailscale, EasyTier, ZeroTier, or Radmin VPN with automatic virtual NIC detection.
---

You don't need to rent a VPS to play with friends over the internet. Install the same free Mesh VPN tool on both sides to form a private virtual LAN—GamePanel Desktop automatically detects the virtual adapter IP while filtering out Clash, Docker, and VMware noise adapters.

## 1. Supported Mesh VPN Tools

| Tool | Best For | Official Download | Auto-Detected Label |
|---|---|---|---|
| **Tailscale** | Cross-platform (Windows / macOS / Linux), rock-solid setup | [tailscale.com/download](https://tailscale.com/download) | `Tailscale` (`100.64.0.0/10`) |
| **EasyTier** | Open-source, no account needed, high NAT hole-punching success | [GitHub Releases](https://github.com/EasyTier/EasyTier/releases) / [easytier.cn](https://easytier.cn/) | `EasyTier` |
| **ZeroTier** | Classic open-source virtual LAN via 16-digit Network ID | [zerotier.com/download](https://www.zerotier.com/download/) | `ZeroTier` |
| **Radmin VPN** | Windows-only, zero-registration gaming rooms | [radmin-vpn.com](https://www.radmin-vpn.com/) | `Radmin VPN` |

## 2. Three Steps to Play Remotely (Desktop)

1. **Join the same virtual network**: Install the same tool (e.g., **Tailscale**, **EasyTier**, or **ZeroTier**) on host and friend PCs and verify both show connected.
2. **Select the virtual adapter in GamePanel**: Open the room **Overview** tab—Desktop refreshes adapters automatically when focused. Click the network pill next to **Join Address** and pick `Tailscale` / `EasyTier` / `ZeroTier` / `Radmin VPN`.
3. **Allow firewall & share**: Click the yellow **Allow Port** button if shown, then copy the `IP:Port` or connect command and send it to your friends.

![Selecting LAN, Tailscale, ZeroTier, or other virtual network adapters in GamePanel Desktop](/docs/screenshots/desktop-network-menu.png)

> [!TIP]
> Started the Mesh VPN after launching GamePanel Desktop? Open the network dropdown and click **Re-detect network adapters** to refresh immediately.

## 3. Using Mesh VPN With Linux / NAS (GamePanel Lite)

If you run GamePanel Lite on a home NAS or mini-PC without a public IP, install Tailscale or EasyTier on the host and set `GP_AGENT_EXTERNAL_IP` in `.env` to the machine's virtual IP. The web console will display that join address automatically:

```bash
tailscale ip -4
tailscale status
```

## 4. Troubleshooting High Ping or Timeouts

1. **Bypass virtual subnets in proxy TUN mode**: Exclude `100.64.0.0/10` (Tailscale / EasyTier) and `26.0.0.0/8` (Radmin) from Clash / Mihomo TUN rules.
2. **Verify basic reachability**: Have your friend run `ping <your-vpn-ip>`. If ping works but the game times out, Windows Firewall or a host security group is blocking the game port.
3. **Relayed traffic latency**: If NAT prevents direct P2P hole punching, try EasyTier or deploy [GamePanel Lite](/en/docs/quick-start/lite-deploy) on a nearby cloud VPS.
