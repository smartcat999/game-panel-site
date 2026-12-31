---
title: V Rising
description: Host V Rising dedicated servers for free with anonymous SteamCMD, visual ServerHostSettings and ServerGameSettings editors, Direct Connect IP steps, save imports, and BepInEx mods.
---

The official **V Rising Dedicated Server** (AppID `1829350`) is free via anonymous SteamCMD—you do not need to own the game on the host machine. GamePanel Desktop provides one-click installation, visual editing for both `ServerHostSettings.json` and `ServerGameSettings.json`, live filtered Unity logging, A2S player monitoring, and Thunderstore / BepInEx mod support.

## Requirements and ports

- **RAM**: Typically **3–6 GB RAM** depending on castle count and player activity; **16 GB+** is recommended when hosting and playing on the same PC.
- **Desktop OS**: **Windows** (Stunlock Studios ships a Windows-only dedicated binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy) with its built-in Wine container.
- **Default ports (both adjacent UDP ports are required)**:
  - `9876 (UDP)`: Primary game traffic port.
  - `9877 (UDP)`: Steam A2S query port.

## Install server and import existing saves

1. **Anonymous install**: Open **Game Library → + Add Game**, choose your **Download location** (~**4.5 GB** required), and click **Install Server** for **V Rising** to fetch `VRisingServer.exe`.
2. **Cross-drive migration**: Migrate an installed server off `C:\` anytime under **Settings → Storage → Manage** (see [Multi-drive server storage & migration](/en/docs/quick-start/desktop#multi-drive-server-storage-and-migration)).
3. **Import local saves**: Desktop can detect and import saves from `AppData\LocalLow\Stunlock Studios\VRising\CloudSaves` so you can move an existing solo or co-op castle directly onto a dedicated room.

## Start and join via Direct Connect

1. Create a V Rising room in **My Rooms** and tune PvE/PvP mode, loot multipliers, Blood Moon cadence, castle limits, and `TeleportBoundItems` under **Settings**—changes write cleanly back to `save-data/Settings/`.
2. Click **Start** and allow **20–60 seconds** for initial world bootstrap. When **Logs** displays `SteamPlatformSystem - SteamGameServer initialized` or `ServerReady` and the room turns green (**Running**), the server is joinable.
3. On **Overview**, pick your network interface (LAN / Tailscale / EasyTier / Public Relay), click **Allow Port** if shown, and copy `IP:Port`.
4. In V Rising:
   - Choose **Play → Online Play → Find Servers**.
   - Click **Direct Connect** in the bottom right.
   - Paste `IP:Port` (e.g., `192.168.2.8:9876` or your Public Relay address) and click **Connect**.

> [!TIP]
> **Preventing castle decay while offline**
> In-game time continues advancing while the dedicated server is running, draining Castle Heart blood essence. When nobody plans to play for several days, simply click **Stop** in Desktop to pause the world, or lower `CastleDecayRateMultiplier` under **Settings**.

## Mods and room backups

- **Thunderstore / BepInEx**: Install server plugins from the **Mods** tab; plugins are isolated per room under `BepInEx/plugins/`.
- **Snapshots**: Every room keeps an isolated `save-data` directory. Create manual snapshots or enable scheduled backups under **Backups** before major patches or mod updates.
