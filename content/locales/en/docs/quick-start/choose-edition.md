---
title: Desktop vs Lite Edition
description: Compare GamePanel Desktop (zero-Docker PC hosting) and GamePanel Lite (self-hosted Linux / NAS Docker panel) to pick the right setup.
---

GamePanel ships in two editions tailored to different hosting styles. Both share the same game templates, mod ecosystems, and save backup formats—so you can always migrate worlds between them later—while offering interfaces optimized for either a personal PC or a 24/7 server.

## 1. Edition Comparison

| Dimension | GamePanel Desktop (PC App) | GamePanel Lite (Web Panel) |
|---|---|---|
| **Best for** | Gaming PCs running Windows or macOS | Linux VPS, home servers, NAS (Synology, fnOS, Unraid), Ubuntu / Debian |
| **Runtime** | Native local processes—no Docker or CLI required | 3-container Docker Compose stack with isolated server containers |
| **Account** | No account or login required—double-click and host | Self-hosted admin login in your browser, with multi-user RBAC |
| **Typical usage** | Play with friends on demand, shut down when done | Always-on 24/7 multiplayer servers, multiple worlds & admins |
| **Networking** | LAN, Tailscale, EasyTier, ZeroTier, Radmin VPN, IPv6, port forward, or Public Relay | Direct server IP / domain or mesh VPN |

## 2. Interface Differences

| Feature | GamePanel Desktop | GamePanel Lite |
|---|---|---|
| **Game settings** | Sidebar room → **Settings** tab (form controls & presets) | Workspace → Server → **Settings → Game Config** |
| **Resource limits** | Runs natively on host hardware | Server → **Settings → Resources** (CPU / RAM / disk) |
| **Join address & ports** | Room **Overview** auto-detects multi-NIC addresses & one-click Windows Firewall allow | Server **Overview** shows dynamic host-port pool endpoints |
| **Mods & versions** | Room **Mods** tab installs directly from Modrinth / Steam Workshop | Platform **Registry** caches game builds & mods for all servers |
| **Save backups** | Room **Backups** tab (including one-click local Steam save import) | Server **Backups** & **Schedules** backed by built-in or S3 storage |

![GamePanel Desktop rooms overview for quick local hosting](/docs/screenshots/desktop-rooms-latest.jpg)

![GamePanel Lite web dashboard managing multiple self-hosted game servers](/docs/screenshots/lite-servers-home.png)

## 3. Recommended Starting Points

1. **Host directly on your own PC**: Follow [Host on PC (Desktop)](/en/docs/quick-start/desktop) to install the app, then check [Choosing Connection Mode](/en/docs/networking/overview) to invite friends.
2. **Run 24/7 on Linux or a NAS**: Follow [Linux / NAS Deploy](/en/docs/quick-start/lite-deploy) to spin up the 3-container Lite stack in one command.

> [!TIP]
> You can start on Desktop with zero server cost and later move your world to a 24/7 Lite server: export a backup archive from Desktop and restore it in Lite's **Backups** tab to keep all progress intact.
