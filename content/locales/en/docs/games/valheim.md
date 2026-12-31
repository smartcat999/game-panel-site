---
title: Valheim
description: Host Valheim dedicated servers with anonymous SteamCMD installs, local world save imports, visual world modifiers and portal rules, direct IP join steps, and BepInEx mods.
---

The official **Valheim Dedicated Server** (AppID `896660`) is lightweight (~**2 GB** on disk) and completely free via anonymous SteamCMD—no game purchase is required on the host PC. GamePanel Desktop includes one-click anonymous installs, live Unity `-logFile` streaming with shader noise filtered out, visual world modifier controls, rolling backups, and Thunderstore / BepInEx mod support.

## Requirements and ports

- **RAM**: Typical 4–10 player worlds use **2–4 GB RAM**; **16 GB+** is recommended when hosting and playing on the same PC.
- **Desktop OS**: **Windows** (Iron Gate does not ship a native macOS dedicated server binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy).
- **Default ports (both adjacent UDP ports are required)**:
  - `2456 (UDP)`: Primary game connection port.
  - `2457 (UDP)`: Steam A2S query port for status and online player counts.

## Install dedicated server and import local worlds

1. **Anonymous one-click install**: Open **Game Library → + Add Game**, choose your **Download location** at the top, and click **Install Server** for **Valheim** to download `valheim_server.exe` via built-in anonymous SteamCMD.
2. **Import an existing solo world**: When creating a room (or from the **Backups** tab), Desktop can scan `AppData\LocalLow\IronGate\Valheim\worlds_local` and import your `.fwl` and `.db` world files directly (see [Import Local Saves](/en/docs/operations/import-local-save)).

## Launch and connect via IP

1. Create a Valheim room in **My Rooms** and open **Settings** to configure:
   - **World name & password**: Valheim requires passwords to be at least **5 characters** long (Desktop automatically falls back to a safe default if shorter to prevent boot rejection).
   - **World presets & modifiers**: Visually adjust combat difficulty, death penalty, resource rate, raids, portal metal restrictions (`portals`), free building (`noBuildCost`), and optional **Crossplay** (`-crossplay`).
2. Click **Start** and watch **Logs** for **15–40 seconds**. When `Game server connected` appears and the room status turns green (**Running**), the server is ready.
3. On **Overview**, select your network interface (LAN / Tailscale / EasyTier / Public Relay), click **Allow Port** if prompted, and copy the join address.
4. In Valheim:
   - Select your character and open the **Join Game** tab.
   - Click **Add server** in the bottom right and paste `IP:Port` (e.g., `192.168.2.8:2456` or your Public Relay address).
   - Select the entry, click **Connect**, and enter the room password.

> [!IMPORTANT]
> **Password rules and PlayFab Crossplay**
> - **Minimum password length**: Valheim rejects passwords shorter than **5 characters** or containing the server name.
> - **Xbox / PC Game Pass crossplay**: Off by default for reliable direct Steam/IP joins. Enable **Crossplay** under **Settings** and restart to generate a 6-character PlayFab Join Code in the logs.

## BepInEx mods and automated saves

- **Thunderstore / BepInEx**: Search and install Valheim mods from the **Mods** tab; Desktop isolates plugins under `BepInEx/plugins/`. Mods that add items or change gameplay rules must also be installed on joining clients.
- **Rolling saves & snapshots**: Desktop configures automatic 30-minute world saves with rolling backups, and you can enable scheduled room snapshots under **Backups**.
