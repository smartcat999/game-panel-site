---
title: Enshrouded
description: Host Enshrouded dedicated servers for free via anonymous SteamCMD with 16-player presets, voice/text chat controls, isolated saves, and A2S player tracking.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 2278520, ~3.5 GB) downloads free via built-in anonymous SteamCMD (`enshrouded_server.exe`)—no host game purchase required. |
| RAM | Typical 4–8 player sessions use 4–6 GB; 16 GB+ recommended for 16 players or large voxel builds. |
| Platform | Desktop supports Windows (Windows-only upstream server binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy) with its built-in Wine container. |
| Default port | `15637 / UDP` game traffic and Steam A2S query port. |

## Install server on your preferred drive

1. **Anonymous one-click install**: Open **Game Library → + Add Game**, choose your download drive at the top, and click **Install Server** for Enshrouded.
2. **Cross-drive migration**: Migrate an existing `C:\` install anytime under **Settings → Storage → Manage** (see [Multi-drive server storage & migration](/en/docs/quick-start/desktop#multi-drive-server-storage-and-migration)).

## Launch and join

1. **Configure difficulty & chat**: Under **Settings**, pick a difficulty preset (Default, Relaxed, Hard, or Survival), slot count (up to 16), password, and voice/text chat toggles—Desktop writes cleanly to each room's isolated `enshrouded_server.json`.
2. **Start and wait for readiness**: Click **Start** and allow 20–45 seconds until **Logs** prints `HostOnline` and status turns Running.
3. **Allow firewall & copy address**: On **Overview**, select LAN / Tailscale / EasyTier / Public Relay, click **Allow Port** if prompted, and copy `IP:15637`.
4. **Join in Enshrouded**:
   - Select your character and click **Play → Join**.
   - Click **Add server by IP**, enter `IP:15637` (or search your server name), and enter the password if set.

> [!TIP]
> **Isolated saves and snapshots**
> Every Enshrouded room keeps its own `savegame` folder and `enshrouded_server.json`. Take a manual snapshot or schedule automatic backups under **Backups** before major voxel renovations or game patches.
