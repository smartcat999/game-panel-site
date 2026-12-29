---
title: Palworld
description: Hardware sizing, visual gameplay presets, automated backups, and scheduled restarts for stable Palworld dedicated servers.
---

Palworld dedicated servers use substantial memory and benefit from periodic restarts. GamePanel includes visual multiplier presets (`PalWorldSettings.ini`), automatic snapshots, and scheduled restarts out of the box.

## Hardware and ports

- **RAM**: Minimum **8 GB** for up to 4 players; **16 GB** recommended for 8+ players or late-game multi-base worlds.
- **Default port**: `8211 (UDP)`. Make sure your firewall, router, or cloud security group allows **UDP** traffic on this port.

## Visual settings and presets

You do not need to edit raw `PalWorldSettings.ini` files by hand:

- **Desktop**: Open the room's **Settings** tab to choose a preset (Standard, Casual, or Hard) and adjust multipliers, then save and restart.
- **Lite**: Edit gameplay presets under **Settings → Game Config** and allocate at least 8 GB of container memory under **Settings → Resources**.

![GamePanel Desktop Palworld settings panel with presets and multipliers](/docs/screenshots/desktop-palworld-config.jpg)

![GamePanel Lite Palworld visual configuration form](/docs/screenshots/lite-palworld-settings.png)

Common adjustments:
- **XP, capture, and hatching**: Tune XP gain, Pal capture rate, gathering multipliers, and egg incubation time (set huge egg hatch time to `1` or `0` for casual co-op).
- **Death penalty**: Switch to **No drop** or **Drop items only** for relaxed multiplayer sessions.
- **Base and Pal caps**: Keep maximum bases proportional to host RAM to prevent late-game tick drops.

## Keeping servers stable

1. **Schedule regular backups**: Configure automatic snapshots every 4–6 hours (retaining the latest 10) under **Backups** so game updates never jeopardize world data.
2. **Schedule a daily restart (Lite)**: Add an off-peak daily restart under **Schedules** to reclaim memory growth on 24/7 servers.
