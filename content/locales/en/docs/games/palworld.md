---
title: Palworld
description: Hardware recommendations, visual multiplier presets, scheduled backups, and daily restarts for stable Palworld dedicated servers.
---

Palworld dedicated servers are memory-intensive and benefit from regular maintenance. GamePanel provides visual multiplier presets (`PalWorldSettings.ini`), automatic snapshots, and scheduled restarts out of the box.

## 1. Hardware & Port Requirements

- **RAM**: At least **8 GB** for up to 4 players; **16 GB** recommended for 8+ players or late-game multi-base worlds.
- **Default port**: `8211 (UDP)`. Make sure your cloud security group or router forwards **UDP**.

## 2. Visual Settings & Presets

No need to edit raw `PalWorldSettings.ini` files manually:

- **Desktop**: Open the room's **Settings** tab to switch presets (Standard / Casual / Hard) and tweak multipliers, then save and restart.
- **Lite**: Adjust gameplay presets under **Settings → Game Config** and raise container memory (8 GB+) under **Settings → Resources**.

![GamePanel Desktop Palworld settings panel with presets and multipliers](/docs/screenshots/desktop-palworld-config.jpg)

![GamePanel Lite Palworld visual configuration form](/docs/screenshots/lite-palworld-settings.png)

Popular tweaks:
- **XP, Capture & Hatching**: Adjust XP rate, Pal capture rate, gather multipliers, and egg incubation time (set huge egg hatch time to `1` or `0` for casual co-op).
- **Death penalty**: Switch to **No drop** or **Drop items only** for a relaxed multiplayer session.
- **Base & Pal caps**: Keep base counts reasonable relative to your host RAM to prevent late-game tick drops.

## 3. Keeping Worlds Safe & Stable

1. **Enable scheduled backups**: Set up automatic snapshots every 4–6 hours (keeping the latest 10) under **Backups** so game updates never risk world corruption.
2. **Schedule a daily off-peak restart (Lite)**: Configure a daily early-morning restart under **Schedules** to reclaim memory growth on 24/7 servers.
