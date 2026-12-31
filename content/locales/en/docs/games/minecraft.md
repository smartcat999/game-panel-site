---
title: Minecraft
description: Choose between Paper, Purpur, Fabric, Forge, NeoForge, and Bedrock, install Modrinth plugins and mods, and configure ports and memory.
---

## Requirements and default ports

| Item | Details |
|---|---|
| RAM | 2–4 GB for 2–4 players on Vanilla or Paper; 6–8 GB+ for modded Fabric or Forge worlds. |
| Platform | Desktop supports Windows / macOS; for Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `25565 / TCP` Java Edition · `19132 / UDP` Bedrock Edition. |
| Mod catalog | Built-in [Modrinth](https://modrinth.com/) plugin and mod search with one-click install. |

## Choosing a server core

| Core | Best for | Client mods required | Official site |
|---|---|---|---|
| Paper / Purpur | Optimized survival and plugin servers (claims, economy, warps) | No (vanilla clients join directly) | [papermc.io](https://papermc.io/) |
| Fabric | Lightweight modern mods and performance packs | Yes (matching mods) | [fabricmc.net](https://fabricmc.net/) |
| Forge / NeoForge | Heavy tech and magic modpacks | Yes (matching mods) | [neoforged.net](https://neoforged.net/) |

## Configuration and mods

- **Desktop**: Create a room, choose your server core and version, edit difficulty, whitelist, or `online-mode` under **Settings**, and install plugins or mods from **Mods**.
- **Lite**: Click **+ New Server**, edit `server.properties` under **Settings → Game Config**, adjust RAM under **Settings → Resources**, and install from Modrinth under **Mods & Plugins**.

![Built-in Modrinth mod and plugin browser in GamePanel Desktop](/docs/screenshots/desktop-mods.png)

> [!TIP]
> If Modrinth or Mojang downloads time out on a restricted network, configure an upstream proxy in [Proxy Setup](/en/docs/operations/proxy).

> [!NOTE]
> **Seeing "Invalid Session" when connecting?**
> `online-mode` is enabled while a player is using an offline client. Turn `online-mode` off under **Settings** and restart the server.
