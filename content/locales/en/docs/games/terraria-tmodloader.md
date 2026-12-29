---
title: Terraria & tModLoader
description: Host Vanilla Terraria and tModLoader modded servers with automatic world generation, Steam Workshop mods, and safe world resets.
---

GamePanel supports both **Vanilla Terraria** and **tModLoader** dedicated servers with automated world creation, Steam Workshop mod installation, and one-click local save import.

## 1. Versions & Mod Sources

- **Built-in download (recommended)**: Pick your target Terraria or tModLoader version when creating a server to fetch and install automatically.
- **Upstream references**: [tModLoader GitHub Releases](https://github.com/tModLoader/tModLoader/releases) and [tModLoader Steam Workshop](https://steamcommunity.com/app/1281930/workshop/).

## 2. Key Settings (Desktop vs Lite)

- **Default port**: `7777 (TCP)`.
- **Desktop**: Configure Classic / Expert / Master difficulty, world size, seed, and password in **Settings**, and install Workshop mods under **Mods**.
- **Lite**: Adjust world parameters under **Settings → Game Config**, manage mods under **Mods & Plugins**, and pre-cache builds in **Platform → Registry** if desired.

![GamePanel Lite hosting a Terraria tModLoader server](/docs/screenshots/console-server-detail.png)

## 3. Rebuilding Worlds After Adding Content Mods

1. **Install & enable mods**: Search or paste Steam Workshop URLs in the **Mods** tab, enable them, and restart.
2. **Large content mods (Calamity, Thorium, etc.)**: These mods add custom biomes and chests during world generation. Use **Archive & Regenerate World** to keep your previous world safely backed up while generating a fresh modded world.

> [!TIP]
> If GitHub release downloads for tModLoader fail due to DNS or network restrictions on a Linux server, configure an upstream proxy under [Slow Downloads & Proxy](/en/docs/operations/proxy).
