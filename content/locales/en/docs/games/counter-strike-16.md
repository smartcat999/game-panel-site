---
title: Counter-Strike 1.6 (HLDS)
description: Host Counter-Strike 1.6 dedicated servers on Desktop or Lite with steam_legacy branch support, one-click Metamod-R / AMX Mod X / YaPB bots, and GoldSrc RCON console.
---

Counter-Strike 1.6 (HLDS) is ultra-lightweight and runs smoothly on just 512 MB of RAM. GamePanel supports both **native Desktop hosting** and **Lite / Cloud containerized hosting**, with built-in server plugins and live GoldSrc UDP RCON console commands.

## 1. Ports & Server Branch

- **Default port**: `27015 (UDP)` (forward **UDP** in your firewall / security group; optionally open `27015 TCP` if using remote RCON tools).
- **Recommended branch (`steam_legacy`)**: Selected by default for full compatibility with **ReHLDS**, **Metamod-R**, **AMX Mod X**, and **YaPB** bots. Switch to `latest` only if you want a pure unmodded vanilla server.
- **Desktop auto-detection**: If Counter-Strike (AppID `10`) or Half-Life Dedicated Server (AppID `90`) is installed in Steam, Desktop detects `hlds.exe` / `hlds_run` automatically.

## 2. One-Click Server Plugins & Bots

Browse and install plugins under the **Mods** tab—GamePanel maintains `cstrike/liblist.gam` and `cstrike/addons/metamod/plugins.ini` automatically:

| Plugin | Purpose |
|---|---|
| **Metamod-R** | Core plugin loader (required base for AMX Mod X and YaPB; wired automatically) |
| **AMX Mod X** | Admin menus, map voting, kick/ban controls, and classic server scripts |
| **YaPB** | Smart AI bots for solo practice or filling empty player slots automatically |
| **ReHLDS / ReGameDLL_CS** | Community-maintained engine and game logic improvements |
| **Custom Maps (`.bsp`)** | Upload `.bsp` files via Files or import archives to place directly into `cstrike/maps/` |

## 3. Useful Settings & RCON Commands

Edit hostname, starting map (`de_dust2`, `de_inferno`, `fy_iceworld`, etc.), max players, `sv_password`, RCON password, round time, and friendly fire in **Settings**.

Send GoldSrc RCON commands live from the **Console** tab:

- `status` — List connected players, ping, and SteamIDs
- `changelevel de_inferno` — Switch map immediately
- `sv_restart 1` — Restart the match after 1 second
- `yb_quota 10` — Keep total players (humans + YaPB bots) filled to 10

## 4. How Friends Join

1. Launch Counter-Strike 1.6 and press **`~`** on the main menu to open the console.
2. If the server has a password, run:

```text
password your-password
```

3. Connect using the address shown on your room's **Overview** tab:

```text
connect your-server-ip:27015
```
