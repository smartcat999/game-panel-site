---
title: Terraria & tModLoader
description: Host Vanilla Terraria and tModLoader servers with automated world generation, Steam Workshop mods, and safe world resets.
---

GamePanel supports both **Vanilla Terraria** and **tModLoader** dedicated servers with automated world creation, Steam Workshop mod installation, and local save imports.

## Server builds and mod sources

- **Built-in downloads (recommended)**: Select your target Terraria or tModLoader version during server creation to fetch and install it automatically.
- **Upstream sources**: [tModLoader GitHub Releases](https://github.com/tModLoader/tModLoader/releases) and [tModLoader Steam Workshop](https://steamcommunity.com/app/1281930/workshop/).

## Configuration

- **Default port**: `7777 (TCP)`.
- **Desktop**: Set Classic, Expert, or Master difficulty, world size, seed, and password under **Settings**, and install Workshop mods under **Mods**.
- **Lite**: Edit world parameters under **Settings → Game Config**, manage mods under **Mods & Plugins**, and optionally pre-cache builds in **Platform → Registry**.

![GamePanel Lite hosting a Terraria tModLoader server](/docs/screenshots/console-server-detail.png)

## Rebuilding worlds after adding content mods

1. **Install and enable mods**: Search or paste Steam Workshop URLs in the **Mods** tab, enable them, and restart the server.
2. **Large content mods (Calamity, Thorium, etc.)**: Content mods generate custom biomes and loot during initial world creation. Use **Archive & Regenerate World** to back up your existing world safely while creating a fresh modded world.

> [!TIP]
> If GitHub release downloads for tModLoader fail on a restricted Linux host, configure an upstream proxy in [Proxy Setup](/en/docs/operations/proxy).
