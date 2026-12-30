---
title: Import Local Saves
description: Copy an existing single-player or Steam world into GamePanel Desktop without modifying your original save files.
---

You can move an existing single-player world into a dedicated multiplayer room in a few steps. GamePanel Desktop scans standard local save directories automatically and **always copies a separate clone into the room directory—your original save is never modified or overwritten**.

| Situation | Recommended workflow |
|---|---|
| **Creating a new room** *(Recommended)* | **Option 1**: Import during Step 2 of the New Room wizard |
| **Existing room** or **manual file selection** | **Option 2**: Open the room's **Backups** tab and click **Import Save** |

## Option 1: Import while creating a room

1. In **My Rooms**, click **+ New Room**, select your game, and click **Next**.
2. On Step 2 (**Save & Config**), switch **World Source** to **Local Save**.
3. Pick a detected world from the list, confirm port and player limits on Step 3, and click **Create Room**.

![Step 2 of New Room wizard importing a detected local save](/docs/screenshots/desktop-import-save-create.png)

> [!TIP]
> When importing a **tModLoader** world, Desktop copies the matching `.twld` metadata file alongside `.wld` and detects the mods previously used in that world.

## Option 2: Import into an existing room

1. Open the room, switch to the **Backups** tab, and click **Import Save**.
2. Under **Local Saves**, click **Import** next to the detected world.

![Import Save modal showing detected local saves](/docs/screenshots/desktop-import-save-modal-local.png)

3. If the save lives in a custom directory or was shared by a friend, open the **Local File** tab and click **Browse** to select the save file or world folder manually.

![Import Save modal Local File tab for manual file selection](/docs/screenshots/desktop-import-save-modal-file.png)

> [!NOTE]
> Importing into a running room is safe: Desktop prompts **Stop & Import** and automatically takes a backup snapshot of the current room before replacing the world.

## Save not detected?

1. **Steam Cloud is enabled (common in Terraria)**: Worlds synced to Steam Cloud are moved out of the local `Worlds` folder. Open the game, click the cloud icon (**Move off Cloud**) on that world, and refresh Desktop.
2. **Custom save directory**: Use **Local File → Browse** in Option 2, or open **Game Library → [Game] → Save Directory → Change** so Desktop scans your custom path going forward.
3. **Adjusting settings after import**: Password, max players, and difficulty can be changed anytime under **Settings** and take effect on the next restart.

## Default save locations

| Game | What to select manually | Windows default path | macOS default path |
|---|---|---|---|
| **Terraria** | World `.wld` file | `Documents\My Games\Terraria\Worlds` | `~/Library/Application Support/Terraria/Worlds` |
| **tModLoader** | World `.wld` file | `Documents\My Games\Terraria\tModLoader\Worlds` | `~/Library/Application Support/Terraria/tModLoader/Worlds` |
| **Don't Starve Together** | Entire `Cluster_x` or `Cloud_x` folder | `Documents\Klei\DoNotStarveTogether` | `~/Documents/Klei/DoNotStarveTogether` |
| **Palworld** | World folder containing `Level.sav` | `%LOCALAPPDATA%\Pal\Saved\SaveGames` | — |
| **Minecraft** | World folder containing `level.dat` | `%APPDATA%\.minecraft\saves` | `~/Library/Application Support/minecraft/saves` |
| **V Rising** | Save folder containing `StartDate.json` or `.save.gz` | `%USERPROFILE%\AppData\LocalLow\Stunlock Studios\VRising\CloudSaves` | — |
| **Soulmask** | World folder containing `world.db` | `%LOCALAPPDATA%\WS` | — |
| **Valheim** | World `.fwl` file (matching `.db` copied automatically) | `%USERPROFILE%\AppData\LocalLow\IronGate\Valheim\worlds_local` | `~/Library/Application Support/unity.IronGate.Valheim/worlds_local` |
| **7 Days to Die** | Save folder containing `main.ttw` | `%APPDATA%\7DaysToDie\Saves` | `~/Library/Application Support/7DaysToDie/Saves` |
| **Project Zomboid** | Save folder containing `map_ver.bin` or `players.db` | `%USERPROFILE%\Zomboid\Saves` | `~/Zomboid/Saves` |
| **Core Keeper** | World `.world.gzip` file | `%USERPROFILE%\AppData\LocalLow\Pugstorm\Core Keeper\worlds` | — |
| **Satisfactory** | Factory `.sav` file | `%LOCALAPPDATA%\FactoryGame\Saved\SaveGames` | — |
| **Rust** | Map `.sav` file | Server install `server\rust` | — |
| **ARK: Survival Evolved** | Map `.ark` file | Server install `ShooterGame\Saved\SavedArks` | — |
