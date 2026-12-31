---
title: ARK: Survival Evolved
description: Host ARK: Survival Evolved dedicated servers with anonymous SteamCMD, multi-drive storage tips, map and rate controls, Steam Workshop ActiveMods syncing, and Source RCON SaveWorld shutdown.
---

The official **ARK: Survival Evolved Dedicated Server** (AppID `376030`) supports official maps (The Island, Ragnarok, The Center, Fjordur, etc.) and Steam Workshop mods completely free via anonymous SteamCMD. GamePanel Desktop automatically provisions 64-bit Steam runtime DLLs on Windows, streams `ShooterGame.log` live, syncs Workshop `ActiveMods=`, and connects natively over Source RCON for **Save World**, **Broadcast**, **Kick**, and safe `SaveWorld + DoExit` shutdowns.

## Requirements, disk space, and ports

- **Disk space (important)**: The base server requires **20–25 GB** (30 GB+ with Workshop mods). Pick a secondary SSD under **Download location** before installing.
- **RAM**: Loading The Island uses **6–10 GB RAM**; larger maps (Ragnarok / Fjordur) or modded sessions benefit from **16 GB+** (32 GB if hosting and playing on the same PC).
- **Desktop OS**: **Windows** (no native macOS dedicated server). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy).
- **Default ports**:
  - `7777 (UDP)` & `7778 (UDP)`: Game and raw data ports (both handled automatically by Windows Firewall allowlists and Public Relay).
  - `27015 (UDP)`: Steam query port (used for Steam Favorites and A2S player counts).
  - `27020 (TCP)`: Source RCON management port.

## Install on a secondary drive

1. Open **Game Library → + Add Game** and set **Download location** at the top to a drive with at least **30 GB** free.
2. Click **Install Server** next to **ARK: Survival Evolved** to download `ShooterGameServer.exe` anonymously.
3. Already downloaded to `C:\`? Move it safely across drives anytime under **Settings → Storage → Manage**.

## Launch and connect

1. Create an ARK room in **My Rooms**, pick your map (`TheIsland`, `Ragnarok`, `TheCenter`, `Fjordur`, etc.), multipliers, max players, and admin password under **Settings** (writes directly to `GameUserSettings.ini`).
2. Click **Start**. ARK loads full terrain and dino spawn tables on boot, which normally takes **2–5 minutes**. Watch **Logs** until `Full Startup:` appears and the status turns green (**Running**).
3. On **Overview**, select your network interface (LAN / Tailscale / EasyTier / Public Relay), click **Allow Port** if prompted, and copy your address.
4. Connect in two ways:
   - **Steam Favorites (recommended)**: In Steam, open **View → Game Servers → Favorites → + Add Server**, enter `IP:27015` (Query port; or your Public Relay address), and double-click to launch directly into the server.
   - **In-game console**: Press `Tab` in ARK and run `open IP:7777` (e.g., `open 192.168.2.8:7777`).

> [!IMPORTANT]
> **Boot time and BattlEye notes**
> - **Allow time for first startup**: High CPU and RAM usage during the first 2–5 minutes is normal while ARK initializes the map—wait for `Full Startup:` before restarting.
> - **Mod-friendly launch**: Desktop passes `-NoBattlEye` by default so LAN, Mesh VPN, and modded friend sessions connect smoothly without anti-cheat driver conflicts.

## Workshop mods and safe RCON shutdown

- **Steam Workshop syncing**: Enable mods on the **Mods** tab; Desktop writes all active IDs to `ActiveMods=` and passes `-automanagedmods` automatically so joining players download matching mods.
- **Live RCON controls**: Use **Save World** (`SaveWorld`), **Broadcast** (`ServerChat`), and player kicks from **Overview**. Clicking **Stop** runs `SaveWorld` followed by `DoExit` so tames and builds are never rolled back.
