---
title: Soulmask
description: Dedicated server setup for Soulmask in GamePanel Desktop: built-in SteamCMD installer, multi-drive storage migration, in-game Direct Connect steps, Steam Workshop mods, and safe world saves.
---

GamePanel Desktop provides native support for **Soulmask** dedicated servers, including an 84-field visual `GameXishu.json` editor, Steam Workshop mod management, live online player tracking, and graceful world saves via the local maintenance port—no manual `.bat` scripts required.

## Hardware & port recommendations

- **Memory**: Soulmask streams a large open world and typically uses **6–9 GB RAM** once fully loaded. If hosting and playing on the same PC, **16 GB RAM minimum (32 GB recommended)** is advised.
- **Supported OS**: Desktop native hosting supports **Windows** (the publisher does not ship a macOS server binary). For Linux or NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy).
- **Default ports**:
  - `8777 (UDP)`: Game traffic port used for LAN, Mesh VPN, and Public Relay direct connections.
  - `27015 (UDP)`: Steam query port.
  - `18888 (TCP)`: Local loopback maintenance port (`127.0.0.1` only) used for instant world saves, snapshot backups, and live online player lists (**do not expose publicly**).

## Built-in server download & multi-drive storage

Downloading the Soulmask Dedicated Server (`AppID 3017310`) via the Steam GUI often fails with a "No licenses" error. In GamePanel Desktop:

1. Open **Game Library → + Add Game** and choose your preferred **Server download folder** at the top (for example, `D:\GamePanel` instead of filling up `C:`).
2. Click **Install Server** on **Soulmask**. Desktop downloads the dedicated server via built-in anonymous SteamCMD, registers it in your library, and automatically copies the required 64-bit Steam runtime DLLs on Windows.
3. Already installed on `C:`? Open **Settings → Storage → Manage** to inspect disk usage and migrate Soulmask losslessly to another drive with one click.

## Starting the room & Direct Connect steps

1. Launch your Soulmask room from **My Rooms**. **Initial startup or loading an established world save takes 1–3 minutes** while actors and map tiles stream in—wait until the room status indicator turns green (**Running**) before connecting.
2. Check the **Join Address** row on the **Overview** tab:
   - **LAN or Mesh VPN (Tailscale, EasyTier, ZeroTier, etc.)**: Open the network selector dropdown beside the address, pick the matching adapter, and verify **Firewall allowed** is green.
   - **Public Relay**: Sign in and toggle **Public Relay** on to get a shareable public address.

![GamePanel Desktop Soulmask overview showing LAN/Tailscale network switcher, firewall status, and direct-connect address](/docs/screenshots/desktop-network-menu-latest.jpg)

3. Launch Soulmask, open **Online Game → Server Selection**, and click **Direct Connect** at the bottom:
   - **Left field (IP)**: Enter the server IP (`127.0.0.1` on the host PC, LAN IP such as `192.168.2.8` on the same router, `100.x.x.x` for Tailscale, or the Public Relay IP).
   - **Right field (Port)**: Enter the game port (`8777` for LAN/Mesh VPN, or the assigned Public Relay port).
   - Enter the room password if configured, then click **Confirm**.

![Soulmask in-game Direct Connect dialog with IP on the left and port 8777 on the right](/docs/screenshots/soulmask-direct-connect.jpg)

> [!NOTE]
> **Why doesn't my room appear in the in-game "Private Servers" browser?**
> Soulmask's in-game Private Servers list relies on Steam Master Server querying a publicly routable IP on `27015/UDP`. Home LAN rooms, Mesh VPNs (Tailscale/EasyTier), and GamePanel Public Relay tunnels are designed for **Direct Connect** and will not appear in Steam's public Private Servers list—always join via **Direct Connect**.

## Gameplay settings, mods & safe saves

- **Visual 84-field world settings**: Use **Settings** to pick a built-in preset (Tribe Co-op, Relaxed High-Rate, Hardcore Wild, or Tribe PvP) or fine-tune XP, gather rates, decay, and death-drop rules in `GameXishu.json`.
- **Steam Workshop mods**: Install and toggle mods on the **Mods** tab; Desktop syncs enabled Workshop IDs into `-mod=` automatically on startup.
- **Safe saves & graceful shutdown**: Use **Save Now** (`saveworld 1`) or **Snapshot Backup** (`bkh`) on the Overview tab anytime without stopping the server, and enable scheduled backups under **Backups**.
