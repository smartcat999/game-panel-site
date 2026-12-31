---
title: Terraria & tModLoader
description: Host Vanilla Terraria and tModLoader servers with built-in version downloads, Steam Workshop mods, and safe world resets.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server builds | Select your target Terraria or tModLoader version during room creation to fetch and install automatically. |
| RAM | 1–2 GB for typical 4–8 player worlds; 4 GB+ recommended for large content modpacks (Calamity / Thorium). |
| Platform | Desktop supports Windows / macOS; for Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default port | `7777 / TCP` primary game port. |
| Upstream links | [tModLoader Releases](https://github.com/tModLoader/tModLoader/releases) · [tModLoader Steam Workshop](https://steamcommunity.com/app/1281930/workshop/) |

## Configuration

- **Desktop**: Choose Classic, Expert, or Master difficulty, world size, seed, and password under **Settings**, and install Workshop mods under **Mods**.
- **Lite**: Edit world parameters under **Settings → Game Config**, manage mods under **Mods & Plugins**, and optionally pre-cache builds in **Platform → Registry**.

![GamePanel Lite hosting a Terraria tModLoader server](/docs/screenshots/console-server-detail.png)

## Rebuilding worlds after adding content mods

1. **Install and enable mods**: Search or paste Steam Workshop URLs in **Mods**, enable them, and restart the server.
2. **Large content mods (Calamity, Thorium, etc.)**: Content mods generate custom biomes and loot during world creation. Use **Archive & Regenerate World** to archive your old save safely while generating a new modded world.

> [!TIP]
> If GitHub release downloads for tModLoader fail on a restricted Linux host, configure an upstream proxy in [Proxy Setup](/en/docs/operations/proxy).
