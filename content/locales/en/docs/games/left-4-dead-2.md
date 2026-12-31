---
title: Left 4 Dead 2
description: Host Left 4 Dead 2 dedicated servers via anonymous SteamCMD with multi-drive storage, console connect steps, Source RCON difficulty switches, and custom .vpk campaign addons.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 222860, ~9 GB) downloads free via built-in anonymous SteamCMD with no Steam license prompt. |
| RAM | Only 300–600 MB in typical multiplayer matches—effortless to host and play on the same PC. |
| Platform | Desktop supports Windows (no native macOS SRCDS binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `27015 / UDP` game traffic · `27015 / TCP` Source RCON (difficulty switches, announcements, and graceful `quit`). |

## Install and choose storage drive

1. **Pick a drive upfront**: Open **Game Library → + Add Game**, choose your download drive at the top, and click **Install Server** next to Left 4 Dead 2.
2. **Migrate anytime**: Move an existing `C:\` install across drives with one click under **Settings → Storage → Manage** (see [Multi-drive server storage & migration](/en/docs/quick-start/desktop#multi-drive-server-storage-and-migration)).

## Launch and connect via console

1. **Start and wait for VAC**: Create and start a Left 4 Dead 2 room. Within 5–15 seconds, **Logs** shows `Connection to Steam servers successful.` and `VAC secure mode is activated.`:

![GamePanel Desktop Left 4 Dead 2 ready log showing Steam connected and VAC secure mode active](/docs/screenshots/desktop-l4d2-ready.jpg)

2. **Allow firewall & copy address**: On **Overview**, select LAN / Tailscale / EasyTier / Public Relay, click **Allow Port** if prompted, and copy `IP:27015`:

![GamePanel Desktop Left 4 Dead 2 room overview with one-click firewall allow, join address, and Source RCON quick actions](/docs/screenshots/desktop-l4d2-overview.jpg)

3. **Connect from the developer console**:
   - First time only: open **Options → Keyboard/Mouse** and set **Allow Developer Console** to **Enabled**.
   - Press `~` on the main menu and run:

```text
connect 192.168.2.8:27015
```

Replace with the address copied from Desktop; if a server password is set, run `password yourpass` before `connect`.

> [!TIP]
> **Custom campaign (.vpk) addons**
> Both the server and every connecting player must install the same custom campaign `.vpk`. Addons enabled on the **Mods** tab sync into `left4dead2/addons/` automatically before boot; friends simply subscribe to the same Steam Workshop item before running `connect`.

## Live Source RCON actions

- **Difficulty & broadcasts**: Switch Normal / Advanced / Expert difficulty or send announcements under **Overview → Quick Actions** without restarting the match.
- **Starting map & mode**: Configure the opening map (`c1m1_hotel`, `c2m1_highway`, `c8m1_apartment`, etc.) and mode (`coop`, `versus`, `realism`, `survival`) under **Settings**.
