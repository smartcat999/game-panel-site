---
title: Counter-Strike 1.6
description: Host Counter-Strike 1.6 (HLDS) servers on Desktop or Lite with the steam_legacy branch, Metamod-R, AMX Mod X, YaPB bots, and GoldSrc RCON.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server & branch | Defaults to `steam_legacy` for full compatibility with ReHLDS, Metamod-R, AMX Mod X, and YaPB bots (switch to `latest` only for unmodded vanilla). Desktop auto-detects local Steam AppID 10 / 90 (`hlds.exe` / `hlds_run`). |
| RAM | Ultra-lightweight—runs smoothly on 512 MB RAM. |
| Platform | Desktop supports Windows / macOS; for Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default port | `27015 / UDP` game traffic (optionally allow `27015 / TCP` for external RCON tools). |

## Server plugins and bots

Install and toggle plugins on the **Mods** tab; GamePanel manages `cstrike/liblist.gam` and `cstrike/addons/metamod/plugins.ini` automatically:

| Plugin | What it provides |
|---|---|
| Metamod-R | Core plugin loader required by AMX Mod X and YaPB (wired automatically) |
| AMX Mod X | Admin menus, map voting, kick/ban controls, and classic server scripts |
| YaPB | AI bots for solo practice or filling open player slots |
| ReHLDS / ReGameDLL_CS | Community-maintained engine and gameplay core upgrades |
| Custom Maps (`.bsp`) | Upload `.bsp` files through **Files** straight into `cstrike/maps/` |

## Settings and RCON commands

Configure hostname, starting map (`de_dust2`, `de_inferno`, `fy_iceworld`), max players, `sv_password`, RCON password, round timer, and friendly fire under **Settings**. Run live GoldSrc RCON commands from **Console**:

- `status`: List connected players, ping, and SteamIDs.
- `changelevel de_inferno`: Switch the active map immediately.
- `sv_restart 1`: Restart the match after 1 second.
- `yb_quota 10`: Keep total players (humans + YaPB bots) filled to 10.

## Joining via console

1. **Open the developer console**: Launch Counter-Strike 1.6 and press `~` on the main menu.
2. **Enter password & connect**: If the room has a password, run `password your-password` first, then connect with the address shown on **Overview**:

```text
connect your-server-ip:27015
```
