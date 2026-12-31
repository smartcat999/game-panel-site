---
title: 7 Days to Die
description: Host 7 Days to Die dedicated servers for free with anonymous SteamCMD, default Steam/LAN mode bypassing Epic EOS NoLoginTicket crashes, RWG world generation, and Telnet controls.
---

The official **7 Days to Die Dedicated Server** (AppID `294420`) is completely free via anonymous SteamCMD—you **do not need to own the game on the host PC** to run a server. GamePanel Desktop launches the native Unity binary directly (unwrapping `startdedicated.bat`), streams `-logfile` output live with headless shader noise filtered out, and provides local Telnet player tracking, broadcasts, kicks, and safe `saveworld + shutdown`.

## Requirements and ports

- **RAM**: Generating an 8K Random World (RWG) and hosting typically uses **6–10 GB RAM**; **16 GB+** is recommended (32 GB if playing on the same machine).
- **Desktop OS**: **Windows / macOS** (for Linux / NAS, use [GamePanel Lite](/en/docs/quick-start/lite-deploy)).
- **Default ports**:
  - `26900 (UDP + TCP)`: Primary game traffic.
  - `26901–26902 (UDP)`: LiteNetLib query/auxiliary ports.
  - `8081 (TCP)`: Local Telnet management interface (`127.0.0.1` only—**do not expose publicly**).

## Install dedicated server or use existing folder

1. **Recommended (no license required)**: Open **Game Library → + Add Game**, pick your download drive, and click **Install Server** for **7 Days to Die** to install `7DaysToDieServer.exe` anonymously.
2. **Existing local install**: If Desktop discovers an existing Steam installation, it automatically unwraps `startdedicated.bat` and invokes `7DaysToDieServer.exe` / `7DaysToDie.exe -dedicated` directly with room-isolated `serverconfig.xml` and `userdata`.

## Launch and connect via IP

1. Create a 7 Days to Die room in **My Rooms** and configure map type (`Navezgane` boots in seconds; `RWG` random maps take **1–3 minutes** on first boot), difficulty preset, and Blood Moon settings under **Settings**.
2. Click **Start** and watch live progress in **Logs**. Once `GameServer.Init successful` and `StartGame done` appear and the status turns green (**Running**), the server is joinable.
3. On **Overview**, select your network interface (LAN / Tailscale / EasyTier / Public Relay), confirm Firewall is allowed, and copy the address.
4. In 7 Days to Die:
   - Click **Join a Game** on the main menu.
   - Click **Connect to IP** in the bottom right.
   - Enter the **IP** and **Port** (`26900` for LAN/VPN, or your Public Relay port) and click **Connect**.

> [!IMPORTANT]
> **Steam/LAN mode vs. Epic EOS Crossplay**
> Modern 7 Days to Die builds attempt an Epic Online Services (`api.epicgames.dev`) handshake on boot, which can fail with `NoLoginTicket` on rate-limited proxies or restricted networks.
> - **Default (Allow Crossplay off)**: GamePanel Desktop automatically launches in **Steam + LAN mode** (`-crossplatform=None -serverplatforms=Steam,LAN -EACEnabled=false`), skipping Epic EOS so PC/Steam friends connect reliably.
> - **Console crossplay (PS5 / Xbox)**: Turn on **Allow Crossplay** and **EAC** under **Settings**, keep **Max Players ≤ 8**, and ensure your network can reach `api.epicgames.dev`.

## Mods and safe shutdown

- **Server-side mods**: Install or place mod folders into the room's isolated `userdata/Mods/` directory.
- **Telnet controls & clean stops**: View live online players, trigger **Save World**, send **Broadcasts**, or kick players from **Overview**; clicking **Stop** runs `saveworld` followed by `shutdown` automatically.
