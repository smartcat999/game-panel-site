---
title: Desktop vs. Lite
description: Compare GamePanel Desktop for local Windows and macOS hosting with GamePanel Lite for always-on Linux and NAS servers.
---

GamePanel ships in two editions built for different hosting setups. Both share the same game templates, mod sources, and backup archive format—so you can move worlds between them at any time—while giving you an interface tailored to either a personal PC or an always-on server.

## Edition comparison

| | GamePanel Desktop | GamePanel Lite |
|---|---|---|
| **Best for** | Windows and macOS gaming PCs | Linux VPS, home servers, and NAS (Synology, fnOS, Unraid, Ubuntu, Debian) |
| **Runtime** | Native local processes—no Docker or CLI required | 3-container Docker Compose stack with isolated game containers |
| **Access** | No account or sign-in required | Self-hosted web console with multi-user RBAC |
| **Hosting style** | Start a room when friends are online, stop it when you're done | 24/7 servers with multiple worlds and administrators |
| **Networking** | LAN, Tailscale, EasyTier, ZeroTier, Radmin VPN, IPv6, port forwarding, or Public Relay | Direct server IP / domain or mesh VPN |

## Feature layout

| Capability | GamePanel Desktop | GamePanel Lite |
|---|---|---|
| **Game configuration** | Room → **Settings** (visual form and presets) | Workspace → Server → **Settings → Game Config** |
| **Resource limits** | Uses host CPU, RAM, and disk directly | Server → **Settings → Resources** (CPU, RAM, and disk limits) |
| **Join address & firewall** | **Overview** auto-detects network interfaces and manages Windows Firewall rules | **Overview** displays dynamic host-port pool endpoints |
| **Mods & game builds** | **Mods** tab installs directly from Modrinth and Steam Workshop | **Platform → Registry** caches builds and mods across all servers |
| **Backups** | **Backups** tab with local snapshots and Steam save import | **Backups** and **Schedules** backed by built-in or external S3 storage |

![GamePanel Desktop rooms overview for quick local hosting](/docs/screenshots/desktop-rooms-latest.jpg)

![GamePanel Lite web dashboard managing multiple self-hosted game servers](/docs/screenshots/lite-servers-home.png)

## Where to start

1. **Hosting on your own PC**: Install the [Desktop App](/en/docs/quick-start/desktop), then pick a network setup in [Connection Modes](/en/docs/networking/overview).
2. **Running 24/7 on Linux or a NAS**: Deploy the 3-container stack with the [Docker & NAS](/en/docs/quick-start/lite-deploy) guide.

> [!TIP]
> Start locally on Desktop for free and move to a 24/7 Lite host later: export a backup archive from Desktop and restore it in Lite's **Backups** tab to keep your world intact.
