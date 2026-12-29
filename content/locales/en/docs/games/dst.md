---
title: Don't Starve Together
description: Configure Klei cluster tokens, Master + Caves dual-shard worlds, Steam Workshop mod sync, and direct console connections in GamePanel.
---

GamePanel supports full Don't Starve Together (DST) Master + Caves dual-shard hosting, built-in Steam Workshop mod management, visual world rule presets, and automatic shard port wiring.

## Official resources

- **Cluster Token**: [Klei Account Server Management](https://accounts.klei.com/account/game/servers?game=DontStarveTogether)
- **Mod Catalog**: [DST Steam Workshop](https://steamcommunity.com/app/322330/workshop/)

## Configure your Klei cluster token

DST dedicated servers require a valid Klei cluster token for online hosting:

1. Sign in at [Klei Account Server Management](https://accounts.klei.com/account/game/servers?game=DontStarveTogether).
2. Enter a server name at the bottom, click **Add New Server**, and copy the generated `pds-g^KU_...` token.
3. Paste the token into GamePanel:
   - **Desktop**: Paste it in the New Room wizard or the room's **Settings** tab, then restart.
   - **Lite**: Open **Server → Settings → Game Config**, paste the token, and restart.

![GamePanel Desktop DST settings page with gameplay presets and Klei token](/docs/screenshots/desktop-dst-config.jpg)

![GamePanel Lite DST configuration panel](/docs/screenshots/lite-dst-settings.png)

## Master and Caves shards

- **Coordinated lifecycle**: Enabling Caves manages both `Master` (forest) and `Caves` shards together with separate console log streams.
- **Recommended RAM**: 2 GB for Forest-only; 4 GB+ when Caves is enabled.
- **Automatic port wiring**: Master, Caves, and internal shard communication ports are configured automatically so players enter caves without disconnecting.

## Joining the server

1. **In-game server browser**: Open DST → **Browse Games**, search for your server name (or switch to the **LAN** tab on local Wi-Fi), and click **Join**.

![Joining a DST dedicated server via Browse Games](/docs/screenshots/dst-lan-browser.jpg)

2. **Direct console connect (`~`)**: Press **`~`** on the main menu and paste the command copied from GamePanel:

```lua
c_connect("192.168.2.8", 10999)
```

For password-protected servers, pass the password as the third argument: `c_connect("IP", port, "password")`.

![Direct connecting in DST using the ~ console](/docs/screenshots/dst-console-connect.jpg)

> [!TIP]
> Under **Mods**, click **+ Browse Workshop** to search or paste any Workshop item URL, collection URL, or numeric ID—no Steam API key required. GamePanel generates `dedicated_server_mods_setup.lua` and `modoverrides.lua` automatically and exposes per-mod configuration options in the UI.

![Installing DST Steam Workshop mods directly in GamePanel Lite](/docs/screenshots/lite-server-mods.png)
