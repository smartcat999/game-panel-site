---
title: Counter-Strike 2 (CS2)
description: Host Counter-Strike 2 (CS2) dedicated servers on Windows with local Steam scanning, Competitive/Wingman/Deathmatch presets, Workshop maps, GSLT token setup, console connect steps, and Source RCON controls.
---

The **Counter-Strike 2 (CS2)** dedicated server ships inside the free Steam game package (AppID `730`) and supports **Competitive, Wingman, Casual, and Deathmatch** presets alongside Steam Workshop maps. GamePanel Desktop provides crash-free Windows console launch, live `console.log` streaming, Source RCON match controls (end warmup, restart match, broadcast, kick), and Metamod / CounterStrikeSharp plugin support.

## Requirements, prerequisites, and ports

- **Prerequisite install**: Valve requires a free Steam account login to download AppID `730` (~**35–45 GB**). Install **Counter-Strike 2** through the Steam client first—GamePanel Desktop will then auto-detect `cs2.exe` under **Game Library → + Add Game** without duplicating files.
- **RAM**: Typical 10-player Competitive matches use **1.5–3 GB RAM**; **16 GB+** is recommended when hosting and playing on the same machine.
- **Desktop OS**: **Windows** (Valve does not provide a native macOS CS2 server). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy).
- **Default ports**:
  - `27015 (UDP)`: Primary game traffic port.
  - `27015 (TCP)`: Source RCON port used for match controls, announcements, and graceful `quit`.
  - `27020 (UDP)`: GOTV spectating/demo port (optional).

## Add CS2 and configure a room

1. Make sure free **Counter-Strike 2** is installed in your local Steam client.
2. Open **Game Library → + Add Game** in GamePanel Desktop to auto-scan and add `Counter-Strike 2 (CS2)` (or browse manually to `Counter-Strike Global Offensive\game\bin\win64\cs2.exe`).
3. Create a CS2 room in **My Rooms** and open **Settings** to set:
   - **Mode preset**: Competitive (`competitive`), Wingman (`wingman`), Casual (`casual`), or Deathmatch (`deathmatch`).
   - **Starting map**: Official maps (`de_mirage`, `de_inferno`, `de_dust2`, `de_ancient`) or `workshop:<MapID>` for Workshop maps.
   - **Password & GSLT Token**: Optional on LAN/VPN; required for public Internet connections (see below).

## Launch and connect via console

1. Click **Start**. Within **10–25 seconds**, **Logs** displays `Connection to Steam servers successful`, `VAC secure mode`, or `Server is hibernating` and the room turns green (**Running**).
2. On **Overview**, select your network interface (LAN / Tailscale / EasyTier / Public Relay), click **Allow Port** if prompted, and copy `IP:27015`.
3. In Counter-Strike 2:
   - First time only: open **Settings → Game** and set **Enable Developer Console (~)** to **Yes**.
   - Press `~` on the main menu and run:
     ```text
     connect 192.168.2.8:27015
     ```
     (Replace with your copied address; if a password is set, run `connect 192.168.2.8:27015; password yourpass`.)

> [!IMPORTANT]
> **Steam GSLT Token required for public Internet hosting**
> - **LAN / Mesh VPN (Tailscale / EasyTier)**: Friends can usually join directly without a GSLT token.
> - **Public Internet / Public Relay**: Valve requires a free Game Server Login Token (GSLT) bound to AppID `730`. Create one at [Steam Game Server Account Management](https://steamcommunity.com/dev/managegameservers), paste it into **Settings → GSLT Token**, and restart the room.

## Live Source RCON actions and plugins

- **Match quick actions**: Click **End Warmup** (`mp_warmup_end`), **Restart Match** (`mp_restartgame 1`), or **Broadcast** under **Overview → Quick Actions**, plus player kicks and graceful `quit`.
- **Metamod / CounterStrikeSharp**: Install plugins from the **Mods** tab into `game/csgo/addons/` for practice servers, retakes, or custom competitive rulesets.
