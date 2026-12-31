---
title: Don't Starve Together
description: Host Don't Starve Together Master and Caves dual-shard worlds with Klei cluster tokens, Steam Workshop mod sync, and direct console joins.
---

## Requirements and useful links

| Item | Details |
|---|---|
| RAM | 2 GB for Forest-only; 4 GB+ when Caves is enabled (adjustable under **Settings → Resources** in Lite). |
| Platform | Desktop supports Windows / macOS; for Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default port | `10999 / UDP` primary shard port (Master, Caves, and internal shard ports are wired automatically). |
| Official links | [Klei Server Management](https://accounts.klei.com/account/game/servers?game=DontStarveTogether) · [DST Steam Workshop](https://steamcommunity.com/app/322330/workshop/) |

## Configure your Klei cluster token

DST dedicated servers require a valid Klei cluster token to start:

1. **Generate a token**: Sign in at [Klei Server Management](https://accounts.klei.com/account/game/servers?game=DontStarveTogether), enter a server name at the bottom, click **Add New Server**, and copy the `pds-g^KU_...` token.
2. **Paste into GamePanel**:
   - **Desktop**: Paste it in the New Room wizard or the room's **Settings** tab, then restart.
   - **Lite**: Open **Settings → Game Config**, paste the token, and restart.

![GamePanel Desktop DST settings page with gameplay presets and Klei token](/docs/screenshots/desktop-dst-config.jpg)

![GamePanel Lite DST configuration panel](/docs/screenshots/lite-dst-settings.png)

## Master and Caves shards

Enabling Caves runs both `Master` (forest) and `Caves` shards in sync with separate console log tabs and automatic inter-shard port configuration so players move between shards cleanly.

## Joining the server

1. **In-game server browser**: Open DST → **Browse Games**, find your room (or switch to **LAN** on local Wi-Fi), and click **Join**.

![Joining a DST dedicated server via Browse Games](/docs/screenshots/dst-lan-browser.jpg)

2. **Direct console connect**: Press `~` on the main menu and paste the connect command copied from GamePanel:

```lua
c_connect("192.168.2.8", 10999)
```

For password-protected rooms, pass the password as the third argument: `c_connect("IP", port, "password")`.

![Direct connecting in DST using the ~ console](/docs/screenshots/dst-console-connect.jpg)

> [!TIP]
> Under **Mods**, click **+ Browse Workshop** to search or paste any Workshop item URL, collection URL, or numeric ID—no Steam API key required. GamePanel generates `dedicated_server_mods_setup.lua` and `modoverrides.lua` automatically.

![Installing DST Steam Workshop mods directly in GamePanel Lite](/docs/screenshots/lite-server-mods.png)
