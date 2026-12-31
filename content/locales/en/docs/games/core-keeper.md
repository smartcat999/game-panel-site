---
title: Core Keeper
description: Host Core Keeper dedicated servers for free via anonymous SteamCMD with local world imports, Game ID or direct IP joins, and BepInEx mod isolation.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 1963720, ~1 GB) downloads free via built-in anonymous SteamCMD (`CoreKeeperServer.exe`)—no host game license required. |
| RAM | Typical 4–8 player worlds use 1–2 GB—lightweight enough to host and play on almost any Windows PC. |
| Platform | Desktop supports Windows (no native macOS server binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `27015 / UDP` game traffic · `27016 / UDP` Steam A2S query port. |

## Install server and import local worlds

1. **One-click anonymous install**: Open **Game Library → + Add Game**, choose your download drive, and click **Install Server** for Core Keeper.
2. **Import existing worlds**: When creating a room (or under **Backups**), Desktop scans `AppData\LocalLow\Pugstorm\Core Keeper\worlds` so you can import existing underground bases straight into a dedicated room (see [Import Local Saves](/en/docs/operations/import-local-save)).

## Launch and join

1. **Configure world options**: Under **Settings**, adjust world name, slot index, world mode, seed, max players (default 8), and seasonal event overrides; changes write cleanly to `saves/ServerConfig.json`.
2. **Start and wait for readiness**: Click **Start**. Within 15–30 seconds, **Logs** prints `Started session with info` or `Game ID:` (headless Unity shader spam is filtered automatically) and status turns Running.
3. **Connect in two ways**:
   - **Join by Game ID (easiest)**: Copy the generated Game ID from **Logs** or `GameInfo.txt`, open **Join Game** in Core Keeper, and paste it to enter.
   - **Direct IP**: On **Overview**, click **Allow Port** if prompted, copy `IP:27015`, and join via Direct Connect.

> [!TIP]
> **Admin access and seasonal events**
> Add your SteamID64 to `saves/Admins.json` under the **Files** tab to unlock in-game admin commands. To play seasonal events year-round, change the season override under **Settings** and restart the room.

## Mods and snapshots

- **Thunderstore / BepInEx**: Install plugins from the **Mods** tab; plugins are isolated per room under `BepInEx/plugins/`.
- **Scheduled snapshots**: Enable automatic snapshots under **Backups** to safeguard automated drills and portal networks.
