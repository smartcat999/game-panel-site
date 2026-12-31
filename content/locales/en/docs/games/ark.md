---
title: ARK: Survival Evolved
description: Host ARK: Survival Evolved dedicated servers via anonymous SteamCMD with multi-drive storage, map and rate controls, Workshop ActiveMods syncing, and Source RCON SaveWorld shutdowns.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Disk space | Base server (AppID 376030) takes 20–25 GB (30 GB+ with Workshop mods). Select a secondary SSD before installing. |
| RAM | The Island typically uses 6–10 GB; larger maps (Ragnarok / Fjordur) or modded sessions benefit from 16 GB+ (32 GB if hosting and playing on the same PC). |
| Platform | Desktop supports Windows (auto-syncs 64-bit Steam runtime DLLs). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `7777–7778 / UDP` game & raw data · `27015 / UDP` Steam query · `27020 / TCP` Source RCON. |

## Install on a secondary drive

1. **Choose a spacious drive**: Open **Game Library → + Add Game** and set **Download location** to a secondary drive with at least 30 GB free.
2. **Anonymous install**: Click **Install Server** for ARK: Survival Evolved to fetch `ShooterGameServer.exe`. Existing `C:\` installs can be migrated anytime under **Settings → Storage → Manage**.

## Launch and connect

1. **Select map & rates**: Under **Settings**, pick your map (`TheIsland`, `Ragnarok`, `TheCenter`, `Fjordur`, etc.), multipliers, max players, and admin password (written directly to `GameUserSettings.ini`).
2. **Start and wait for world load**: Click **Start**. Initial map and dino spawn loading takes 2–5 minutes; wait until **Logs** prints `Full Startup:` and status turns Running.
3. **Allow firewall & join**: Click **Allow Port** on **Overview** if prompted, then connect via either method:
   - **Steam Favorites (recommended)**: In Steam, open **View → Game Servers → Favorites → + Add Server**, enter `IP:27015` (Query port; or your Public Relay address), and double-click to launch directly into the server.
   - **In-game console**: Press `Tab` in ARK and run `open IP:7777` (e.g., `open 192.168.2.8:7777`).

> [!IMPORTANT]
> **Startup time and BattlEye notes**
> - **Allow 2–5 minutes for first boot**: Sustained CPU and RAM growth while loading terrain is normal—wait for `Full Startup:` before restarting.
> - **Mod-friendly defaults**: Desktop passes `-NoBattlEye` by default so LAN, Mesh VPN, and modded sessions connect without anti-cheat driver conflicts.

## Workshop mods and safe RCON shutdown

- **Steam Workshop syncing**: Enable mods on the **Mods** tab; Desktop writes active IDs to `ActiveMods=` and passes `-automanagedmods` automatically so joining players auto-download matching mods.
- **Live RCON controls**: Run **Save World** (`SaveWorld`), **Broadcast** (`ServerChat`), and player kicks from **Overview**. Clicking **Stop** runs `SaveWorld` followed by `DoExit` to prevent rollbacks.
