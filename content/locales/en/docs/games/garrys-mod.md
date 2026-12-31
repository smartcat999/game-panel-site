---
title: Garry's Mod
description: Host Garry's Mod dedicated servers via anonymous SteamCMD with Sandbox, Prop Hunt, and TTT presets, Steam Workshop collections, and Source RCON controls.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 4020, ~5 GB) downloads free via built-in anonymous SteamCMD (`srcds.exe`)—no host game license required. |
| RAM | Typical 8–16 player matches use 1–3 GB depending on Workshop addon count. |
| Platform | Desktop supports Windows (with crash-free headless SRCDS launch and live `console.log` streaming). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `27015 / UDP` game traffic · `27015 / TCP` Source RCON (announcements, map switches, kicks, and graceful `quit`). |

## Install and configure gamemode

1. **Anonymous install**: Open **Game Library → + Add Game**, choose your download drive, and click **Install Server** for Garry's Mod.
2. **Choose gamemode & Workshop collection**: Create a Garry's Mod room and adjust options under **Settings**:
   - **Gamemode**: Sandbox (`sandbox`), Trouble in Terrorist Town (`terrortown`), Prop Hunt (`prop_hunt`), or DarkRP (`darkrp`).
   - **Starting map**: `gm_flatgrass`, `gm_construct`, or any installed Workshop map.
   - **Workshop Collection ID**: Enter a Steam Workshop collection ID to pass `+host_workshop_collection` automatically so joining players sync required addons.

## Launch and connect via console

1. **Start the server**: Click **Start**. Within 10–25 seconds, **Logs** displays `Connection to Steam servers successful` or `VAC secure mode` and status turns Running.
2. **Allow firewall & copy command**: On **Overview**, click **Allow Port** if prompted and copy the generated `connect` command.
3. **Join from the developer console**: Press `~` on the main menu (enable developer console under **Options → Keyboard → Advanced** first) and run:

```text
connect 192.168.2.8:27015
```

Replace with your copied address; if a password is set, run `password yourpass` before `connect`.

> [!TIP]
> **Workshop addons and Source RCON actions**
> Install individual addons from the **Mods** tab into `garrysmod/addons/`, and use **Overview → Quick Actions** to switch maps (`gm_construct` / `gm_flatgrass`), broadcast messages, kick players, or trigger graceful `quit` shutdowns live.
