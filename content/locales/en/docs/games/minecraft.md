---
title: Minecraft (Paper / Fabric / Forge)
description: Choose between Paper, Purpur, Fabric, Forge, NeoForge, and Bedrock, install Modrinth mods/plugins in one click, and size memory properly.
---

GamePanel ships with built-in templates for Vanilla Java, Paper, Purpur, Fabric, Forge, NeoForge, and Bedrock Edition, wired directly to the [Modrinth](https://modrinth.com/) plugin and mod catalog.

## 1. Picking the Right Server Core

| Core | Best For | Client Mods Needed? | Official Site |
|---|---|---|---|
| **Paper / Purpur** | Optimized survival & plugin servers (claims, economy, warps) | No (vanilla clients join directly) | [papermc.io](https://papermc.io/) |
| **Fabric** | Lightweight modern mods & performance packs | Yes (matching mods) | [fabricmc.net](https://fabricmc.net/) |
| **Forge / NeoForge** | Heavy tech / magic modpacks | Yes (matching mods) | [neoforged.net](https://neoforged.net/) |

## 2. Quick Setup & Configuration

- **Desktop**: Create a room, pick your server core & Minecraft version, edit difficulty / whitelist / `online-mode` under **Settings**, and install plugins or mods from **Mods**.
- **Lite**: Click **+ New Server**, configure `server.properties` under **Settings → Game Config**, adjust RAM limit under **Settings → Resources**, and browse Modrinth under **Mods & Plugins**.

![Built-in Modrinth mod and plugin browser in GamePanel Desktop](/docs/screenshots/desktop-mods.png)

> [!TIP]
> If downloads from Modrinth or Mojang time out in restricted networks, configure an upstream proxy under [Slow Downloads & Proxy](/en/docs/operations/proxy).

## 3. Ports & Memory Sizing

- **Default ports**: `25565 (TCP)` for Java Edition, `19132 (UDP)` for Bedrock Edition.
- **Recommended RAM**: 2–4 GB for 2–4 players on Vanilla / Paper; 6–8 GB+ for modded Fabric / Forge worlds.

> [!NOTE]
> Seeing **Invalid Session** when joining? That means `online-mode` is enabled while a player is using an offline client—toggle `online-mode` off in **Settings** and restart.
