---
title: Left 4 Dead 2
description: Host Left 4 Dead 2 dedicated servers with anonymous SteamCMD downloads, multi-drive storage, in-game console connect steps, Source RCON difficulty controls, and Workshop .vpk addons.
---

Left 4 Dead 2 Dedicated Server (SRCDS) is remarkably lightweight, making it effortless to host 4-player Campaigns or 8-player Versus on the same PC you play on. GamePanel Desktop handles anonymous SteamCMD downloads, crash-free Windows console launch, live `console.log` tailing, and native Source RCON controls (difficulty switching, announcements, kicking, and graceful shutdown).

## Requirements and ports

- **RAM**: Only **300–600 MB** in typical multiplayer sessions.
- **Desktop OS**: **Windows** (Valve does not ship a native macOS SRCDS binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy).
- **Default ports**:
  - `27015 (UDP)`: Primary game traffic (LAN / Mesh VPN / Public Relay).
  - `27015 (TCP)`: Source RCON port used locally for difficulty switches, broadcasts, and graceful `quit`.

## Anonymous install and custom drive storage

1. Open **Game Library → + Add Game** and pick your preferred **Download location** at the top (the L4D2 server takes ~**9 GB**, so choose a secondary drive if `C:\` is tight).
2. Click **Install Server** next to **Left 4 Dead 2** to download AppID `222860` via built-in anonymous SteamCMD—no Steam client license prompt.
3. Already downloaded to `C:\`? Open **Settings → Storage → Manage** anytime to migrate it across drives with one click (see [Multi-drive server storage & migration](/en/docs/quick-start/desktop#multi-drive-server-storage-and-migration)).

## Launch and connect via console

1. Create and start a Left 4 Dead 2 room in **My Rooms**. Within **5–15 seconds**, the **Logs** tab shows `Connection to Steam servers successful.` and `VAC secure mode is activated.`:

![GamePanel Desktop Left 4 Dead 2 ready log showing Steam connected and VAC secure mode active](/docs/screenshots/desktop-l4d2-ready.jpg)

2. Switch to **Overview**, choose your network interface (LAN / Tailscale / EasyTier / Public Relay), click **Allow Port** if prompted, and copy the `IP:27015` join address:

![GamePanel Desktop Left 4 Dead 2 room overview with one-click firewall allow, join address, and Source RCON quick actions](/docs/screenshots/desktop-l4d2-overview.jpg)

3. In Left 4 Dead 2:
   - First time only: open **Options → Keyboard/Mouse** and set **Allow Developer Console** to **Enabled**.
   - Press `~` on the main menu to open the console and run:
     ```text
     connect 192.168.2.8:27015
     ```
     (Replace with the address copied from Desktop. If a server password is set, run `password yourpass` before `connect`.)

> [!TIP]
> **Custom campaign `.vpk` addons**
> Both the dedicated server and every connecting player must have the same custom campaign `.vpk` installed. Addons enabled on the **Mods** tab are synced into `left4dead2/addons/` automatically before each boot; friends simply subscribe to the matching Steam Workshop item before running `connect`.

## Live Source RCON actions

- **Difficulty & announcements**: Click **Normal / Advanced / Expert Difficulty** or **Broadcast** under **Quick Actions** to send live Source RCON commands without restarting the match.
- **Starting map & mode**: Configure the opening campaign map (`c1m1_hotel`, `c2m1_highway`, `c8m1_apartment`, etc.) and mode (`coop`, `versus`, `realism`, `survival`) under **Settings**.
