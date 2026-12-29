---
title: Remote Play (Mesh VPN)
description: Play with remote friends from a home PC using Tailscale, EasyTier, ZeroTier, or Radmin VPN with automatic virtual adapter detection.
---

You do not need a cloud server to host for friends over the internet. Install the same free Mesh VPN client on both machines to form a private virtual LAN—GamePanel Desktop detects the virtual adapter IP automatically while filtering out noise interfaces from Clash, Docker, and VMware.

## Supported Mesh VPN tools

| Tool | Best for | Download | Detected label |
|---|---|---|---|
| **Tailscale** | Cross-platform (Windows, macOS, Linux), zero-hassle setup | [tailscale.com/download](https://tailscale.com/download) | `Tailscale` (`100.64.0.0/10`) |
| **EasyTier** | Open-source, no account required, strong NAT traversal | [GitHub Releases](https://github.com/EasyTier/EasyTier/releases) / [easytier.cn](https://easytier.cn/) | `EasyTier` |
| **ZeroTier** | Open-source virtual LAN using a 16-digit Network ID | [zerotier.com/download](https://www.zerotier.com/download/) | `ZeroTier` |
| **Radmin VPN** | Windows-only gaming rooms with no registration | [radmin-vpn.com](https://www.radmin-vpn.com/) | `Radmin VPN` |

## Setup on Desktop

1. **Join the same virtual network**: Install the same client (such as **Tailscale**, **EasyTier**, or **ZeroTier**) on both the host and your friends' PCs, and confirm both show as connected.
2. **Pick the virtual adapter**: Open the room's **Overview** tab—Desktop refreshes network interfaces automatically when the window gains focus. Click the network pill beside **Join Address** and select `Tailscale`, `EasyTier`, `ZeroTier`, or `Radmin VPN`.
3. **Allow firewall traffic and share**: Click the yellow **Allow Port** button if shown, then copy the `IP:Port` or connect command and send it to your friends.

![Selecting LAN, Tailscale, ZeroTier, or other virtual network adapters in GamePanel Desktop](/docs/screenshots/desktop-network-menu.png)

> [!TIP]
> Connected your VPN after opening GamePanel Desktop? Open the network dropdown and click **Re-detect network adapters** to refresh immediately.

## Setup on Linux and NAS (GamePanel Lite)

If GamePanel Lite runs on a home NAS or mini-PC behind CGNAT, install Tailscale or EasyTier on the host and set `GP_AGENT_EXTERNAL_IP` in `.env` to the host's virtual IP. The web console will display that address on every server overview automatically:

```bash
tailscale ip -4
tailscale status
```

## Troubleshooting high latency or timeouts

1. **Exclude virtual subnets from proxy TUN mode**: Add `100.64.0.0/10` (Tailscale / EasyTier) and `26.0.0.0/8` (Radmin) to your Clash or Mihomo TUN bypass list.
2. **Test basic connectivity**: Have a friend run `ping <your-vpn-ip>`. If ping succeeds but the game times out, Windows Firewall or a host security group is blocking the game port.
3. **Relayed traffic**: When symmetric NAT prevents direct P2P hole punching, traffic falls back to a relay with higher ping. Try EasyTier or host on a nearby VPS with [GamePanel Lite](/en/docs/quick-start/lite-deploy).
