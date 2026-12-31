---
title: Valheim
description: Host Valheim dedicated servers for free via anonymous SteamCMD with local world imports, visual world modifiers, direct IP joins, and BepInEx mods.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 896660, ~2 GB) installs free via built-in anonymous SteamCMD—no game purchase required on the host PC. |
| RAM | Typical 4–10 player worlds use 2–4 GB; 16 GB+ is recommended when hosting and playing on the same PC. |
| Platform | Desktop supports Windows (no native macOS server binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `2456 / UDP` primary game traffic · `2457 / UDP` Steam A2S status and player query. |

## Install server and import solo worlds

1. **One-click anonymous install**: Open **Game Library → + Add Game**, choose your download drive at the top, and click **Install Server** for Valheim to fetch `valheim_server.exe`.
2. **Import local worlds**: When creating a room (or on the **Backups** tab), Desktop scans `AppData\LocalLow\IronGate\Valheim\worlds_local` so you can import existing `.fwl` and `.db` solo worlds seamlessly (see [Import Local Saves](/en/docs/operations/import-local-save)).

## Launch and connect via IP

1. **Tune world modifiers**: In **Settings**, set your world name, password (at least 5 characters; Desktop automatically guards shorter inputs), combat difficulty, death penalty, resource rate, portal metal rules (`portals`), free building (`noBuildCost`), and optional Crossplay.
2. **Start and wait for readiness**: Click **Start** and allow 15–40 seconds (headless Unity shader spam is filtered automatically). Once `Game server connected` appears and status turns Running, the server is ready.
3. **Copy join address**: On **Overview**, select LAN / Tailscale / EasyTier / Public Relay, click **Allow Port** if prompted, and copy `IP:Port`.
4. **Join in Valheim**:
   - Select your character and open the **Join Game** tab.
   - Click **Add server** in the bottom right, paste `IP:Port` (e.g., `192.168.2.8:2456`), select it, and enter the room password.

> [!IMPORTANT]
> **Password rules and PlayFab Crossplay**
> - **Minimum password length**: Valheim rejects passwords shorter than 5 characters or containing the server name.
> - **Xbox / PC Game Pass crossplay**: Disabled by default for reliable Steam/IP direct connections. Enable **Crossplay** under **Settings** and restart to generate a 6-character PlayFab Join Code in the logs.

## BepInEx mods and backups

- **Thunderstore / BepInEx**: Install plugins from the **Mods** tab; files are isolated per room under `BepInEx/plugins/`. Gameplay or item mods must match on client and server.
- **Rolling saves & snapshots**: Desktop enables automatic 30-minute world saves with rolling backups; add scheduled snapshots under **Backups** before boss fights or updates.
