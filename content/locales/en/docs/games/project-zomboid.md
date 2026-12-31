---
title: Project Zomboid
description: Host Project Zomboid Build 41 and Build 42 dedicated servers with anonymous SteamCMD, 200+ visual sandbox settings, dual UDP ports, and automatic Workshop mod syncing.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 380870, ~6.7 GB) installs free via built-in anonymous SteamCMD. On Windows, Desktop launches the bundled `jre64\bin\java.exe` directly so `-cachedir` and `-adminpassword` apply cleanly without interactive prompts or `PAUSE` hangs. |
| RAM | Starts dynamically at 2 GB (`-Xms2g`) and scales as needed; 4–8 player worlds typically use 3–6 GB (16 GB+ recommended when hosting and playing on the same PC). |
| Platform | Desktop supports Windows / macOS. For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `16261 / UDP` primary connection port (enter this in-game) · `16262 / UDP` UDPRakNet data channel (automatically covered by Firewall and Public Relay). |

## Install and choose storage drive

1. **Choose download location**: Open **Game Library → + Add Game**, pick a secondary drive at the top if desired, and click **Install Server** for Project Zomboid.
2. **Cross-drive migration**: Move an installed server off `C:\` anytime under **Settings → Storage → Manage**.

## Start and join the server

1. **Pick a preset & admin password**: In **Settings**, choose a sandbox preset (Apocalypse, Survivor, Builder) and note or customize the Admin Password (default `pzadmin123`).
2. **Start and wait for world init**: Click **Start**. Initial world creation takes 30–60 seconds; when **Logs** displays `*** SERVER STARTED ****` and ports `16261 / 16262` listening, the server is ready:

![GamePanel Desktop Project Zomboid Build 42 running log showing Steam enabled and ports 16261/16262 listening](/docs/screenshots/desktop-zomboid-ready.jpg)

3. **Allow firewall & copy address**: On **Overview**, verify Windows Firewall is allowed and copy your join address.
4. **Join from Project Zomboid**:
   - Open **JOIN**, add a server with the host IP and Port (`16261` for LAN/VPN, or your Public Relay port).
   - Pick any Account Username and Password to bind your character (to join as admin, use `admin` and the Admin Password from Settings).
   - Click **Save → Join Server**.

> [!NOTE]
> **Seeing `Failed to connect to Steam servers` in logs?**
> Steam-enabled Zomboid servers wait ~8 seconds for Steam handshakes on boot. If transient UDP routing or proxy jitter causes a timeout exit, click **Start** again or switch to a UDP-capable proxy node.

## Mods and safe shutdown

- **Steam Workshop syncing**: Enable mods on the **Mods** tab; Desktop writes active Workshop IDs into `servertest.ini` (`WorkshopItems=`) on boot so joining players auto-download them.
- **Console & graceful save**: Run admin commands (`save`, `players`, `servermsg "..."`) from **Logs**. Clicking **Stop** sends `quit` to flush world chunks safely before exiting.
