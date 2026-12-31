---
title: Desktop App
description: Install GamePanel Desktop on Windows or macOS to host dedicated multiplayer game servers locally without Docker or an account.
---

GamePanel Desktop lets you run dedicated game servers directly on your Windows or macOS machine—no Docker, no startup scripts, and no account required.

## Download and requirements

| Platform | Requirements | Direct Download | Mirror |
|---|---|---|---|
| **Windows (x64)** | Windows 10 / 11 (Edge WebView2 built in) | [GamePanel-Desktop-windows-amd64.exe](https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-windows-amd64.exe) | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases) |
| **macOS (Apple Silicon)** | macOS 12+ (M1 / M2 / M3 / M4) | [GamePanel-Desktop-darwin-arm64.dmg](https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-darwin-arm64.dmg) | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases) |
| **Checksums** | SHA-256 verification | [SHA256SUMS.txt](https://gamepanel.site/downloads/desktop/latest/SHA256SUMS.txt) | — |

> [!TIP]
> Public builds are currently unsigned, so your OS may show a security prompt on first launch:
> - **Windows**: In SmartScreen ("Windows protected your PC"), click **More info → Run anyway**.
> - **macOS**: Drag the app to **Applications**, then right-click → **Open** (or allow it under **System Settings → Privacy & Security → Open Anyway**).

## Create your first room

1. **Open the app**: Desktop launches directly into **My Rooms** with no sign-in required.

![GamePanel Desktop rooms view for quick start/stop management](/docs/screenshots/desktop-rooms-latest.jpg)

2. **Scan or one-click install dedicated servers**: Open **Game Library** in the sidebar and click **+ Add Game**. Desktop scans your local Steam libraries automatically and also supports one-click dedicated server downloads via built-in anonymous SteamCMD (choose your preferred download drive at the top, or migrate/clean servers anytime under **Settings → Storage → Manage**).

![GamePanel Desktop game library managing local Steam dedicated servers](/docs/screenshots/desktop-game-library.jpg)

![Automatic Steam library scan when adding a game](/docs/screenshots/desktop-add-game-scan.jpg)

3. **Create a room**: Return to **My Rooms** and click **+ New Room**. Pick a game, start a fresh world or [import an existing local save](/en/docs/operations/import-local-save), and launch the server.

![3-step create room wizard in GamePanel Desktop](/docs/screenshots/desktop-create-room.jpg)

## Room workspace

| Tab | What it manages |
|---|---|
| **Overview** | Start/stop controls, live CPU/RAM and player metrics, network address switcher, Public Relay toggle, and bottom terminal drawer |
| **Mods** | Modrinth and Steam Workshop browser, per-room mod toggles, and mod configuration editors |
| **Files** | Config file viewer/editor and quick shortcut to the local room directory |
| **Backups** | Manual and scheduled snapshots, safe rollbacks, and local save imports |
| **Logs** | Live server console with keyword filtering and admin command input |
| **Settings** | Visual controls for server name, port, password, max players, and gameplay presets |

![Room overview with live join address and bottom terminal drawer](/docs/screenshots/desktop-overview-terminal.jpg)

## Supported native desktop games

GamePanel Desktop natively supports **19 popular multiplayer titles** with visual configuration editors, official gameplay presets, port conflict detection, and one-click Windows Firewall setup:

| Game | Default Port | Desktop OS | Mod Ecosystem | Guide |
|---|---|---|---|---|
| Minecraft (Paper) | `25565/TCP` | Windows / macOS | Modrinth plugins | [Guide](/en/docs/games/minecraft) |
| Terraria | `7777/TCP` | Windows / macOS | — | [Guide](/en/docs/games/terraria-tmodloader) |
| tModLoader | `7777/TCP` | Windows / macOS | Steam Workshop | [Guide](/en/docs/games/terraria-tmodloader) |
| Don't Starve Together | `10999/UDP` | Windows / macOS | Steam Workshop | [Guide](/en/docs/games/dst) |
| Palworld | `8211/UDP` | Windows | Thunderstore | [Guide](/en/docs/games/palworld) |
| Counter-Strike 1.6 | `27015/UDP` | Windows / macOS | Metamod-R / AMXX / YaPB | [Guide](/en/docs/games/counter-strike-16) |
| V Rising | `9876/UDP` | Windows | Thunderstore / BepInEx | [Guide](/en/docs/games/v-rising) |
| Soulmask | `8777/UDP` | Windows | Steam Workshop | [Guide](/en/docs/games/soulmask) |
| Valheim | `2456/UDP` | Windows | Thunderstore / BepInEx | [Guide](/en/docs/games/valheim) |
| 7 Days to Die | `26900/UDP+TCP` | Windows / macOS | Cloud mods (`userdata/Mods`) | [Guide](/en/docs/games/seven-days-to-die) |
| Project Zomboid | `16261–16262/UDP` | Windows / macOS | Steam Workshop | [Guide](/en/docs/games/project-zomboid) |
| Core Keeper | `27015/UDP` | Windows | Thunderstore / BepInEx | [Guide](/en/docs/games/core-keeper) |
| Satisfactory | `7777/UDP+TCP` | Windows | SML mods | [Guide](/en/docs/games/satisfactory) |
| Left 4 Dead 2 | `27015/UDP` | Windows | Steam Workshop (`.vpk`) | [Guide](/en/docs/games/left-4-dead-2) |
| Rust | `28015/UDP` | Windows | uMod / Oxide plugins | [Guide](/en/docs/games/rust) |
| ARK: Survival Evolved | `7777–7778/UDP` | Windows | Steam Workshop | [Guide](/en/docs/games/ark) |
| Counter-Strike 2 | `27015/UDP` | Windows | Metamod / CounterStrikeSharp | [Guide](/en/docs/games/counter-strike-2) |
| Enshrouded | `15637/UDP` | Windows | — | [Guide](/en/docs/games/enshrouded) |
| Garry's Mod | `27015/UDP` | Windows | Steam Workshop | [Guide](/en/docs/games/garrys-mod) |

> [!TIP]
> Games listed as Windows-only do not ship an official macOS dedicated server binary from their publishers. To host them from a Linux server or NAS, use [Linux / NAS (GamePanel Lite)](/en/docs/quick-start/lite-deploy).

## Multi-drive server storage and migration

Dedicated server binaries often weigh **5–15 GB** each (e.g., Left 4 Dead 2 ~9 GB, Project Zomboid ~6.7 GB, Soulmask ~5.5 GB). GamePanel Desktop keeps your system drive clean with built-in multi-drive management:

1. **Pick a download drive upfront**: Inside **Game Library → + Add Game**, switch or add a custom **Download location** (such as `D:\GamePanel`) before installing via built-in anonymous SteamCMD.
2. **One-click cross-drive migration**: Open **Settings → Storage → Manage** to launch **Server Storage Overview**:
   - Inspect per-game disk usage on a segmented bar and change or add default download locations;
   - Click **Migrate** on any server to see available target drives with real-time free-space checks (drives without enough room are flagged automatically), with cancellable progress;
   - Once complete, Desktop updates both your **Game Library** and all **stopped rooms** automatically—no need to recreate rooms or re-import saves.
3. **Safe cleanup**: Click **Clean** with popover confirmation to reclaim space from unused servers without touching room save backups.

![GamePanel Desktop Server Storage Overview modal showing per-game usage bar and multi-drive migration popover with live free-space validation](/docs/screenshots/desktop-server-storage-migrate.jpg)

## Share the join address

1. **Select a network interface**: On the **Overview** tab, Desktop detects your LAN IP, `Tailscale`, `EasyTier`, `ZeroTier`, `Radmin VPN`, and public `IPv6` addresses automatically.
2. **Allow Windows Firewall access**: If a yellow **Allow Port** button appears beside the address, click it to add the inbound Windows Firewall rule and clean up any stale block rules.
3. **Copy and share**: Click the address pill to copy the `IP:Port` or in-game connect command and send it to your friends.

![Multi-network address switcher menu in GamePanel Desktop showing LAN, Tailscale, firewall status, and direct-connect hint](/docs/screenshots/desktop-network-menu-latest.jpg)

> [!NOTE]
> Playing with friends outside your local network? See [Connection Modes](/en/docs/networking/overview) to compare Mesh VPN, direct IPv6, and Public Relay.
