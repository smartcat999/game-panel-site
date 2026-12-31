---
title: Counter-Strike 2 (CS2)
description: Host Counter-Strike 2 dedicated servers on Desktop with Competitive and Workshop maps, console connect steps, Source RCON match controls, and plugin support.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Prerequisite | Valve requires a free Steam login to download AppID 730 (~35–45 GB). Install Counter-Strike 2 via Steam first—Desktop auto-detects `cs2.exe` with no duplicate download. |
| RAM | Typical 10-player Competitive matches use 1.5–3 GB; 16 GB+ is recommended when hosting and playing on the same PC. |
| Platform | Desktop supports Windows (no native macOS CS2 server). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `27015 / UDP` game traffic · `27015 / TCP` Source RCON · `27020 / UDP` GOTV (optional). |

## Add CS2 and create a room

1. **Auto-scan into Library**: After installing free Counter-Strike 2 in Steam, open **Game Library → + Add Game** in Desktop to detect CS2 automatically (or browse to `game/bin/win64/cs2.exe`).
2. **Configure room settings**: Create a CS2 room in **My Rooms** and adjust options under **Settings**:
   - **Mode preset**: Competitive (`competitive`), Wingman (`wingman`), Casual (`casual`), or Deathmatch (`deathmatch`).
   - **Starting map**: Official maps (`de_mirage`, `de_inferno`, `de_dust2`, `de_ancient`) or `workshop:<MapID>` for Workshop maps.
   - **Password & GSLT Token**: Optional on LAN/VPN; required for public Internet connections (see below).

## Launch and connect via console

1. **Start the server**: Click **Start**. Within 10–25 seconds, **Logs** shows `Connection to Steam servers successful`, `VAC secure mode`, or `Server is hibernating` and the room turns Running.
2. **Allow firewall & copy address**: On **Overview**, select LAN / Tailscale / EasyTier / Public Relay, click **Allow Port** if prompted, and copy `IP:27015`.
3. **Join from the CS2 console**:
   - First time only: open **Settings → Game** and set **Enable Developer Console (~)** to **Yes**.
   - Press `~` on the main menu and run:

```text
connect 192.168.2.8:27015
```

Replace with the address copied from Desktop; if a password is set, run `connect 192.168.2.8:27015; password yourpass`.

> [!IMPORTANT]
> **Steam GSLT Token required for public Internet hosting**
> - **LAN / Mesh VPN (Tailscale / EasyTier)**: Friends can usually connect directly without a GSLT token.
> - **Public Internet / Public Relay**: Valve requires a free Game Server Login Token (GSLT) bound to AppID 730. Generate one at [Steam Game Server Account Management](https://steamcommunity.com/dev/managegameservers), paste it into **Settings → GSLT Token**, and restart the room.

## Match controls and plugins

- **Source RCON quick actions**: Trigger **End Warmup** (`mp_warmup_end`), **Restart Match** (`mp_restartgame 1`), **Broadcast**, player kicks, and graceful `quit` directly from **Overview**.
- **Metamod / CounterStrikeSharp**: Install plugins from the **Mods** tab into `game/csgo/addons/` for practice servers, retakes, or custom competitive rulesets.
