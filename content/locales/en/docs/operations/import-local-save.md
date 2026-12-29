---
title: Import Local Saves
description: Bring an existing single-player or Steam world into GamePanel Desktop without touching your original save files.
---

Moving an existing single-player world into a dedicated multiplayer room takes only a few clicks. GamePanel Desktop scans standard local save directories automatically and **always copies a separate clone into the room folder—your original save is never modified or overwritten**.

| Your Situation | Recommended Path |
|---|---|
| **No room created yet** (Recommended) | **Method 1**: Import directly in Step 2 of the New Room wizard |
| **Existing room** or **manual file/folder** | **Method 2**: Open the room's **Backups** tab and click **Import Save** |

## Method 1: Import While Creating a New Room

1. In **My Rooms**, click **+ New Room**, select your game, and click **Next**.
2. On Step 2 (**Save & Config**), switch **World Source** to **Local Save**.
3. Pick the detected world from the list, confirm port & player limit on Step 3, and click **Create Room**.

![Step 2 of New Room wizard importing a detected local save](/docs/screenshots/desktop-import-save-create.png)

> [!TIP]
> When importing a **tModLoader** world, Desktop automatically copies the matching `.twld` metadata file alongside `.wld` and detects the mods previously used in that world.

## Method 2: Import Into an Existing Room / Browse Manually

1. Open the target room, go to the **Backups** tab, and click **Import Save**.
2. Under **Local Saves**, click **Import** next to the detected world.

![Import Save modal showing detected local saves](/docs/screenshots/desktop-import-save-modal-local.png)

3. If your save lives in a custom folder or was sent by a friend, switch to the **Local File** tab and click **Browse** to select the save file or world directory manually.

![Import Save modal Local File tab for manual file selection](/docs/screenshots/desktop-import-save-modal-file.png)

> [!NOTE]
> Importing into a running room is safe: Desktop prompts **Stop & Import** and automatically creates a backup snapshot of the current room progress before replacing the world.

## Save Not Detected? Check These 3 Things

1. **Steam Cloud is enabled (common in Terraria)**: Worlds stored in Steam Cloud are moved out of the local `Worlds` folder. Open the game, click the cloud icon (**Move off Cloud**) on that world, and refresh Desktop.
2. **Custom save directory**: Either use **Local File → Browse** in Method 2, or open **Game Library → [Game] → Save Directory → Change** so Desktop scans your custom path automatically going forward.
3. **Adjusting room rules after import**: Password, max players, and difficulty can be updated anytime under the room's **Settings** tab and take effect on next restart.

## Default Save Paths Reference

| Game | What to Select Manually | Windows Default Path | macOS Default Path |
|---|---|---|---|
| **Terraria** | World `.wld` file | `Documents\My Games\Terraria\Worlds` | `~/Library/Application Support/Terraria/Worlds` |
| **tModLoader** | World `.wld` file | `Documents\My Games\Terraria\tModLoader\Worlds` | `~/Library/Application Support/Terraria/tModLoader/Worlds` |
| **Don't Starve Together** | Entire `Cluster_x` or `Cloud_x` folder | `Documents\Klei\DoNotStarveTogether` | `~/Documents/Klei/DoNotStarveTogether` |
| **Palworld** | World folder containing `Level.sav` | `%LOCALAPPDATA%\Pal\Saved\SaveGames` | — |
| **Minecraft** | World folder containing `level.dat` | `%APPDATA%\.minecraft\saves` | `~/Library/Application Support/minecraft/saves` |
