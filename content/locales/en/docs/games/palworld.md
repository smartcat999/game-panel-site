---
title: Palworld
description: Memory sizing, visual PalWorldSettings.ini presets, automated backups, and scheduled restarts for stable Palworld dedicated servers.
---

## Requirements and default ports

| Item | Details |
|---|---|
| RAM | Minimum 8 GB for up to 4 players; 16 GB+ recommended for 8+ players or late-game multi-base worlds. |
| Platform | Desktop supports Windows; for Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default port | `8211 / UDP` primary game port (ensure UDP is allowed on firewalls and cloud security groups). |
| Config editor | Visual forms edit `PalWorldSettings.ini` cleanly with no manual INI formatting required. |

## Visual settings and presets

- **Desktop**: Open **Settings** to pick a preset (Standard, Casual, or Hard) and tune multipliers, then save and restart.
- **Lite**: Adjust gameplay presets under **Settings → Game Config** and allocate at least 8 GB of container memory under **Settings → Resources**.

![GamePanel Desktop Palworld settings panel with presets and multipliers](/docs/screenshots/desktop-palworld-config.jpg)

![GamePanel Lite Palworld visual configuration form](/docs/screenshots/lite-palworld-settings.png)

Common adjustments:

- **XP, capture, and hatching**: Tune XP gain, capture rate, gathering multipliers, and egg incubation time (set huge egg hatch time to `1` or `0` for relaxed co-op).
- **Death penalty**: Switch to **No drop** or **Drop items only** for casual multiplayer.
- **Base and Pal caps**: Keep maximum bases proportional to host RAM to prevent late-game tick drops.

## Keeping servers stable

1. **Schedule regular backups**: Configure automatic snapshots every 4–6 hours (retaining the latest 10) under **Backups** so updates never risk world progress.
2. **Schedule a daily restart (Lite)**: Add an off-peak daily restart under **Schedules** to reclaim memory growth on 24/7 servers.
