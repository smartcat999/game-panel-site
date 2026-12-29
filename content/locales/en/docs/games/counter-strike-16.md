---
title: Counter-Strike 1.6
description: Host Counter-Strike 1.6 (HLDS) dedicated servers on Desktop or Lite with the steam_legacy branch, Metamod-R, AMX Mod X, YaPB bots, and GoldSrc RCON.
---

Counter-Strike 1.6 (HLDS) is lightweight and runs comfortably on 512 MB of RAM. GamePanel supports both **native Desktop hosting** and **containerized Lite / Cloud hosting**, with built-in plugin management and live GoldSrc UDP RCON support.

## Ports and server branch

- **Default port**: `27015 (UDP)`. Forward **UDP** in your firewall or cloud security group (optionally open `27015 TCP` if you use external RCON tools).
- **Recommended branch (`steam_legacy`)**: Selected by default for full compatibility with **ReHLDS**, **Metamod-R**, **AMX Mod X**, and **YaPB** bots. Switch to `latest` only if you want an unmodded vanilla server.
- **Steam auto-detection**: If Counter-Strike (AppID `10`) or Half-Life Dedicated Server (AppID `90`) is installed locally, Desktop detects `hlds.exe` or `hlds_run` automatically.

## Server plugins and bots

Install and toggle plugins from the **Mods** tab. GamePanel manages `cstrike/liblist.gam` and `cstrike/addons/metamod/plugins.ini` automatically:

| Plugin | What it provides |
|---|---|
| **Metamod-R** | Core plugin loader required by AMX Mod X and YaPB (wired automatically) |
| **AMX Mod X** | Admin menus, map voting, kick/ban controls, and classic server scripts |
| **YaPB** | AI bots for solo practice or keeping server slots filled |
| **ReHLDS / ReGameDLL_CS** | Community-maintained engine and game logic upgrades |
| **Custom Maps (`.bsp`)** | Upload `.bsp` files through **Files** or import map archives straight into `cstrike/maps/` |

## Settings and RCON commands

Configure hostname, starting map (`de_dust2`, `de_inferno`, `fy_iceworld`, and more), max players, `sv_password`, RCON password, round timer, and friendly fire under **Settings**.

Run GoldSrc RCON commands live from the **Console** tab:

- `status` — List connected players, ping, and SteamIDs
- `changelevel de_inferno` — Switch the active map immediately
- `sv_restart 1` — Restart the match after 1 second
- `yb_quota 10` — Keep total players (humans + YaPB bots) filled to 10

## Joining the server

1. Launch Counter-Strike 1.6 and press **`~`** on the main menu to open the console.
2. If the server requires a password, run:

```text
password your-password
```

3. Connect using the address shown on the room's **Overview** tab:

```text
connect your-server-ip:27015
```
