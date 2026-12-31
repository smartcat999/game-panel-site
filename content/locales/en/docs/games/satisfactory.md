---
title: Satisfactory
description: Host Satisfactory 1.0 dedicated servers for free via anonymous SteamCMD with dual UDP+TCP 7777 port setup, Server Manager claiming, save imports, and SML mods.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 1690800, ~10–12 GB) installs free via anonymous SteamCMD. On Windows, Desktop unwraps `FactoryServer.exe` directly to `FactoryServer-Win64-Shipping-Cmd.exe` for accurate CPU/RAM metrics and clean process control. |
| RAM | Early factories use 4–6 GB; megabases and train networks benefit from 16 GB+ (32 GB if hosting and playing on the same PC). |
| Platform | Desktop supports Windows (no native macOS server binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `7777 / UDP` and `7777 / TCP` (Satisfactory 1.0 requires both protocols on port 7777—handled automatically by Firewall allowlists and Public Relay). |

## Install server and import local saves

1. **Choose a secondary drive**: Open **Game Library → + Add Game**, pick a spacious non-system drive at the top, and click **Install Server** for Satisfactory. Existing `C:\` installs can be migrated anytime under **Settings → Storage → Manage**.
2. **Import local saves**: Desktop can scan `AppData\Local\FactoryGame\Saved\SaveGames` to import existing `.sav` factories into a dedicated room.

## Launch and claim in Server Manager

1. **Start and wait for API listener**: Click **Start** and allow 20–45 seconds. When **Logs** prints `LogServer: Display: Server API listening` and status turns Running, the server is ready to be claimed.
2. **Allow firewall & copy address**: On **Overview**, select LAN / Tailscale / EasyTier / Public Relay, click **Allow Port** if shown (opens both UDP and TCP 7777), and copy `IP:7777`.
3. **Claim from the in-game Server Manager**:
   - In Satisfactory, open **Server Manager → Add Server** and enter your IP and Port (`7777`).
   - On first connection, claim the server by setting a Server Name and Admin Password.
   - Create a new session under **Create Game** or upload an existing `.sav` under **Manage Saves** to begin playing.

> [!NOTE]
> **Why does a new server require in-game claiming?**
> Satisfactory dedicated servers boot idle until an administrator claims them through the in-game **Server Manager**, sets the admin password, and creates or loads a save session.

## Config tuning and SML mods

- **Quick config files**: Inspect or tune `GameUserSettings.ini` and `Engine.ini` directly from the **Files** tab.
- **SML mods**: Mods installed on the **Mods** tab deploy into `FactoryGame/Mods/`; ensure all joining players run matching mod versions.
- **Snapshots**: Enable scheduled snapshots under **Backups** before major factory expansions or game patches.
