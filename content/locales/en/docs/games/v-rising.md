---
title: V Rising
description: Host V Rising dedicated servers for free via anonymous SteamCMD with visual JSON rule editors, local save imports, Direct Connect steps, and BepInEx mods.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 1829350, ~4.5 GB) installs free via built-in anonymous SteamCMD (`VRisingServer.exe`). |
| RAM | Typically 3–6 GB depending on castle scale; 16 GB+ is recommended when hosting and playing on the same PC. |
| Platform | Desktop supports Windows (Windows-only upstream binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy) with its built-in Wine container. |
| Default ports | `9876 / UDP` primary game traffic · `9877 / UDP` Steam A2S query. |

## Install server and import saves

1. **Install on your preferred drive**: Open **Game Library → + Add Game**, choose your download drive, and click **Install Server** for V Rising. You can migrate installed servers off `C:\` anytime under **Settings → Storage → Manage** (see [Multi-drive server storage & migration](/en/docs/quick-start/desktop#multi-drive-server-storage-and-migration)).
2. **Import local saves**: Desktop can detect and import saves from `AppData\LocalLow\Stunlock Studios\VRising\CloudSaves`, preserving existing castles and progression.

## Start and join via Direct Connect

1. **Configure rules visually**: Under **Settings**, adjust PvE/PvP mode, loot multipliers, Blood Moon cadence, castle limits, and `TeleportBoundItems`; Desktop writes cleanly to `ServerHostSettings.json` and `ServerGameSettings.json` inside `save-data/Settings/`.
2. **Start the server**: Click **Start** and wait 20–60 seconds. Once **Logs** shows `SteamPlatformSystem - SteamGameServer initialized` or `ServerReady` and status turns Running, the server is joinable.
3. **Copy join address**: On **Overview**, select LAN / Tailscale / EasyTier / Public Relay, click **Allow Port** if prompted, and copy `IP:Port`.
4. **Join in V Rising**:
   - Open **Play → Online Play → Find Servers → Direct Connect**.
   - Paste `IP:Port` (e.g., `192.168.2.8:9876` or your Public Relay address) and click **Connect**.

> [!TIP]
> **Preventing castle decay while offline**
> In-game time advances whenever the dedicated server is running, slowly consuming Castle Heart blood essence. Click **Stop** in Desktop to pause the world when nobody is playing for a few days, or reduce `CastleDecayRateMultiplier` under **Settings**.

## Mods and room backups

- **Thunderstore / BepInEx**: Install server plugins from the **Mods** tab; plugins are isolated per room under `BepInEx/plugins/`.
- **Isolated room snapshots**: Each room maintains its own `save-data` directory; schedule automatic snapshots under **Backups** before patches or mod changes.
