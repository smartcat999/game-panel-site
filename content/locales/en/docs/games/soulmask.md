---
title: Soulmask
description: Host Soulmask dedicated servers via anonymous SteamCMD with 84-field visual settings, Direct Connect steps, Workshop mods, and safe world saves.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (Windows AppID 3017310, ~5.5 GB) installs free via built-in anonymous SteamCMD with automatic 64-bit Steam DLL provisioning—no Steam license prompt. |
| RAM | Streaming the full open world uses 6–9 GB; 16 GB minimum (32 GB recommended) when hosting and playing on the same PC. |
| Platform | Desktop supports Windows (no native macOS binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `8777 / UDP` game traffic · `27015 / UDP` Steam query · `18888 / TCP` local loopback maintenance (`127.0.0.1` only, do not expose publicly). |

## Built-in server download and multi-drive storage

1. **Choose a download drive**: Open **Game Library → + Add Game**, pick your preferred download folder at the top (e.g., `D:\GamePanel`), and click **Install Server** for Soulmask.
2. **Migrate across drives anytime**: Already installed on `C:\`? Open **Settings → Storage → Manage** to migrate Soulmask losslessly to another drive (see [Multi-drive server storage & migration](/en/docs/quick-start/desktop#multi-drive-server-storage-and-migration)).

## Launch and Direct Connect steps

1. **Start and wait for world load**: Initial startup or loading an established save takes 1–3 minutes while actors and map tiles stream in—wait until status turns Running before joining.
2. **Check network & firewall**: On **Overview**, select LAN / Tailscale / EasyTier or toggle **Public Relay**, confirm **Firewall allowed**, and copy the address.

![GamePanel Desktop Soulmask overview showing LAN/Tailscale network switcher, firewall status, and direct-connect address](/docs/screenshots/desktop-network-menu-latest.jpg)

3. **Join via Direct Connect**: In Soulmask, open **Online Game → Server Selection → Direct Connect**:
   - **Left field (IP)**: Enter `127.0.0.1` on the host PC, LAN IP (e.g., `192.168.2.8`), Tailscale `100.x.x.x`, or the Public Relay IP.
   - **Right field (Port)**: Enter `8777` for LAN/VPN, or the assigned Public Relay port; enter the password if set and click **Confirm**.

![Soulmask in-game Direct Connect dialog with IP on the left and port 8777 on the right](/docs/screenshots/soulmask-direct-connect.jpg)

> [!NOTE]
> **Why doesn't my room appear in the in-game "Private Servers" browser?**
> Soulmask's Private Servers browser relies on Steam Master Server querying a publicly routable IP on `27015 / UDP`. Home LAN rooms, Mesh VPNs (Tailscale / EasyTier), and GamePanel Public Relay tunnels are designed for Direct Connect and will not appear in the public list—always join via **Direct Connect**.

## Gameplay settings, mods, and safe saves

- **Visual 84-field settings**: Pick a built-in preset (Tribe Co-op, Relaxed High-Rate, Hardcore Wild, or Tribe PvP) or fine-tune multipliers under **Settings** (writes directly to `GameXishu.json`).
- **Steam Workshop mods**: Enable mods on the **Mods** tab; Desktop syncs active Workshop IDs into `-mod=` automatically on boot.
- **Safe saves & graceful shutdown**: Use **Save Now** (`saveworld 1`) or **Snapshot Backup** (`bkh`) from **Overview** without stopping the server, and enable scheduled backups under **Backups**.
