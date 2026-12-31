---
title: Project Zomboid
description: Host Project Zomboid Build 41 and Build 42 dedicated servers with anonymous SteamCMD installs, dual UDP ports, automatic admin password setup, and Workshop mod syncing.
---

GamePanel Desktop supports both **Project Zomboid Build 41 and Build 42** dedicated servers with 200+ visual sandbox settings (zombie population, loot rarity, power/water shutoff, vehicles) and automatic Steam Workshop mod syncing. On Windows, Desktop parses `StartServer64.bat` and invokes the bundled `jre64\bin\java.exe` directly so `-cachedir` and `-adminpassword` always take effect cleanly without interactive password prompts or trailing `PAUSE` hangs.

## Requirements and ports

- **RAM**: Starts dynamically at **2 GB** (`-Xms2g`) and scales up to 16 GB; typical 4–8 player worlds use **3–6 GB RAM**. We recommend **16 GB+** when hosting and playing on the same PC.
- **Desktop OS**: **Windows / macOS** (for Linux / NAS, use [GamePanel Lite](/en/docs/quick-start/lite-deploy)).
- **Default ports (both adjacent UDP ports are required)**:
  - `16261 (UDP)`: Primary connection port (enter this port in-game).
  - `16262 (UDP)`: Direct UDP RakNet data port (automatically included in Windows Firewall allowlists and Public Relay).

## Install and choose storage drive

1. Open **Game Library → + Add Game** and choose your preferred **Download location** at the top (~**6.7 GB** required).
2. Click **Install Server** for **Project Zomboid** (anonymous SteamCMD AppID `380870`—no game ownership required on the host machine).
3. You can migrate installed server files across drives anytime under **Settings → Storage → Manage**.

## Start and join the server

1. Create a Project Zomboid room in **My Rooms**, pick a preset under **Settings** (Apocalypse, Survivor, Builder), and note or customize the **Admin Password** (default `pzadmin123`).
2. Click **Start**. Initial world creation takes **30–60 seconds**. When **Logs** displays `*** SERVER STARTED ****` and `Server is listening on port 16261 (for Steam connection) and port 16262 (for UDPRakNet connection)`, the server is ready:

![GamePanel Desktop Project Zomboid Build 42 running log showing Steam enabled and ports 16261/16262 listening](/docs/screenshots/desktop-zomboid-ready.jpg)

3. On **Overview**, verify Windows Firewall is allowed and copy your join address (LAN / Tailscale / EasyTier / Public Relay).
4. In Project Zomboid, open **JOIN**:
   - Add a server using the host **IP** and **Port** (`16261` for LAN/VPN, or your Public Relay port).
   - Pick any **Account Username** and **Account Password** to bind your character on this server (to join as admin, use username `admin` and the Admin Password from Desktop Settings).
   - Click **Save → Join Server**.

> [!NOTE]
> **Seeing `Failed to connect to Steam servers` in logs?**
> Steam-enabled Zomboid servers wait ~8 seconds for Steam master server handshakes at startup. If transient UDP routing or proxy issues time out, the server exits cleanly—click **Start** again or switch to a UDP-capable proxy/accelerator node.

## Mods and safe shutdown

- **Steam Workshop mods**: Enable mods on the **Mods** tab; Desktop automatically writes enabled Workshop IDs into `servertest.ini` (`WorkshopItems=`) on startup so joining players auto-download them.
- **Live console & graceful save**: Run admin commands (`save`, `players`, `servermsg "..."`) directly from the **Logs** tab. Clicking **Stop** sends `quit` to flush all world chunks safely before exiting.
