---
title: 7 Days to Die
description: Host 7 Days to Die dedicated servers for free via anonymous SteamCMD with default Steam/LAN mode bypassing Epic EOS crashes, live RWG logs, and local Telnet controls.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 294420) installs free via built-in anonymous SteamCMD (`7DaysToDieServer.exe`)—no game ownership required. Existing local Steam game installs also work automatically. |
| RAM | Generating an 8K RWG world and running typically uses 6–10 GB; 16 GB+ recommended (32 GB if playing on the same PC). |
| Platform | Desktop supports Windows / macOS. For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `26900 / UDP+TCP` primary game port · `26901–26902 / UDP` LiteNetLib query ports · `8081 / TCP` local Telnet (`127.0.0.1` only, do not expose publicly). |

## Install server or reuse existing folder

1. **Anonymous one-click install (recommended)**: Open **Game Library → + Add Game**, pick your download drive, and click **Install Server** for 7 Days to Die.
2. **Existing local install**: If Desktop detects a local Steam installation, it unwraps `startdedicated.bat` and launches `7DaysToDie.exe -dedicated` directly with room-isolated `serverconfig.xml` and `userdata`.

## Launch and connect via IP

1. **Configure map & difficulty**: In **Settings**, choose map type (`Navezgane` boots in seconds; `RWG` random worlds take 1–3 minutes on first boot), difficulty preset, and Blood Moon cadence.
2. **Start and watch live logs**: Click **Start** and follow generation progress in **Logs** (Unity shader noise and local Telnet chatter are filtered automatically). Once `GameServer.Init successful` and `StartGame done` appear and status turns Running, the server is joinable.
3. **Allow firewall & copy address**: On **Overview**, select LAN / Tailscale / EasyTier / Public Relay, confirm Firewall is allowed, and copy the address.
4. **Join in 7 Days to Die**:
   - Open **Join a Game → Connect to IP** in the bottom right.
   - Enter the IP and Port (`26900` for LAN/VPN, or your Public Relay port) and click **Connect**.

> [!IMPORTANT]
> **Steam/LAN mode vs. Epic EOS Crossplay**
> Modern 7 Days to Die builds attempt an Epic Online Services (`api.epicgames.dev`) handshake on boot, which can fail with `NoLoginTicket` on rate-limited proxies or restricted networks.
> - **Default (Allow Crossplay off)**: Desktop launches in Steam + LAN mode automatically, bypassing Epic EOS and EAC so PC/Steam friends connect reliably.
> - **Console crossplay (PS5 / Xbox)**: Turn on **Allow Crossplay** and **EAC** under **Settings**, keep Max Players ≤ 8, and ensure your network can reach `api.epicgames.dev`.

## Mods and safe shutdown

- **Server-side mods**: Install or place mod folders into the room's isolated `userdata/Mods/` directory.
- **Telnet controls & clean stops**: View live online players, save the world, send broadcasts, or kick players from **Overview**; clicking **Stop** runs `saveworld` followed by `shutdown` automatically.
