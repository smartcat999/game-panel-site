---
title: Don't Starve Together (DST)
description: Set up Klei cluster tokens, Master + Caves multi-shard worlds, Steam Workshop mod sync, and direct join commands in GamePanel.
---

GamePanel includes full Don't Starve Together (DST) Master + Caves dual-shard management, one-click Steam Workshop mod installation, visual season/world rule editing, and automatic shard port coordination.

## 1. Official Links

- **Generate Cluster Token**: [Klei Account Server Management](https://accounts.klei.com/account/game/servers?game=DontStarveTogether)
- **Browse Mods**: [DST Steam Workshop](https://steamcommunity.com/app/322330/workshop/)

## 2. Configure Your Klei Cluster Token

DST dedicated servers require a valid Klei cluster token for online hosting:

1. Sign in to [Klei Account Server Management](https://accounts.klei.com/account/game/servers?game=DontStarveTogether).
2. Enter a server name at the bottom and click **Add New Server**, then copy the generated `pds-g^KU_...` token string.
3. Paste the token into GamePanel:
   - **Desktop**: Paste it in the New Room wizard or under the room's **Settings** tab, then restart.
   - **Lite**: Open **Server → Settings → Game Config**, paste the token, and restart.

![GamePanel Desktop DST settings page with gameplay presets and Klei token](/docs/screenshots/desktop-dst-config.jpg)

![GamePanel Lite DST configuration panel](/docs/screenshots/lite-dst-settings.png)

## 3. Master & Caves Dual-Shard Support

- **Coordinated lifecycle**: Enabling Caves manages both `Master` (forest) and `Caves` shards automatically with per-shard console logs.
- **Memory recommendation**: 2 GB RAM for Forest-only; 4 GB+ RAM when Caves is enabled.
- **Automatic port coordination**: Master, Caves, and internal shard ports are wired automatically so players transition into caves without disconnects.

## 4. How Friends Join

1. **In-game Server Browser**: Open DST → **Browse Games**, search your server name (or switch to the **LAN** tab on local Wi-Fi), and click **Join**.

![Joining a DST dedicated server via Browse Games](/docs/screenshots/dst-lan-browser.jpg)

2. **Direct Console Connect (`~`)**: Press **`~`** on the main menu and paste the command copied from GamePanel:

```lua
c_connect("192.168.2.8", 10999)
```

Include the password as the third argument if protected: `c_connect("IP", port, "password")`.

![Direct connecting in DST using the ~ console](/docs/screenshots/dst-console-connect.jpg)

> [!TIP]
> Under the **Mods** tab, click **+ Browse Workshop** to search or paste any Workshop item URL, collection URL, or numeric ID—no Steam API key required. GamePanel generates `dedicated_server_mods_setup.lua` and `modoverrides.lua` automatically and supports per-mod configuration options in the UI.

![Installing DST Steam Workshop mods directly in GamePanel Lite](/docs/screenshots/lite-server-mods.png)
