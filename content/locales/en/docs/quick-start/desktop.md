---
title: Host on PC (Desktop App)
description: Install GamePanel Desktop on Windows or macOS to host dedicated multiplayer game servers locally with no Docker and no login required.
---

GamePanel Desktop is built for players who want to host a dedicated server directly on their own computer—no Docker, no terminal scripts, and no account registration required.

## 1. Download & System Requirements

| Platform | Requirements | Direct Download | Mirror |
|---|---|---|---|
| **Windows (x64)** | Windows 10 / 11 (Edge WebView2 built-in) | [GamePanel-Desktop-windows-amd64.exe](https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-windows-amd64.exe) | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases) |
| **macOS (Apple Silicon)** | macOS 12+ (M1 / M2 / M3 / M4) | [GamePanel-Desktop-darwin-arm64.dmg](https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-darwin-arm64.dmg) | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases) |
| **Checksums** | Verify installer integrity | [SHA256SUMS.txt](https://gamepanel.site/downloads/desktop/latest/SHA256SUMS.txt) | — |

> [!TIP]
> Open-source builds are currently unsigned, so your OS may show a security prompt on first launch:
> - **Windows**: In SmartScreen ("Windows protected your PC"), click **More info → Run anyway**.
> - **macOS**: Drag the app into **Applications**, then right-click → **Open** (or allow it under **System Settings → Privacy & Security → Open Anyway**).

## 2. First Launch, Game Library & Creating a Room

1. **Launch the app**: Opens directly into **My Rooms** with no sign-in needed.

![GamePanel Desktop rooms view for quick start/stop management](/docs/screenshots/desktop-rooms-latest.jpg)

2. **Auto-detect installed Steam games**: Open **Game Library** in the left sidebar and click **+ Add Game**. Desktop scans your local Steam library folders for supported games and dedicated servers automatically.

![GamePanel Desktop game library managing local Steam dedicated servers](/docs/screenshots/desktop-game-library.jpg)

![Automatic Steam library scan when adding a game](/docs/screenshots/desktop-add-game-scan.jpg)

3. **Create a room in 3 steps**: Return to **My Rooms** and click **+ New Room** to pick a game, choose a fresh world or [import an existing local save](/en/docs/operations/import-local-save), and start hosting.

![3-step create room wizard in GamePanel Desktop](/docs/screenshots/desktop-create-room.jpg)

## 3. Room Tabs at a Glance

| Tab | What you can do |
|---|---|
| **Overview** | Start/stop server, monitor CPU/RAM & players, switch network addresses, toggle Public Relay, and open the live terminal drawer |
| **Mods** | Browse and install Modrinth / Steam Workshop mods, edit mod configs, and toggle mods per room |
| **Files** | Inspect or edit room configs and open the room folder locally |
| **Backups** | Manual & scheduled snapshots, one-click rollback, and local save import |
| **Logs** | Live console output with keyword filtering and direct admin command input |
| **Settings** | Visual form for server name, port, password, max players, and gameplay presets |

![Room overview with live join address and bottom terminal drawer](/docs/screenshots/desktop-overview-terminal.jpg)

## 4. Share Your Join Address & Allow Firewall

1. **Pick a network address**: On the room **Overview** tab, Desktop automatically detects your LAN IP, `Tailscale`, `EasyTier`, `ZeroTier`, `Radmin VPN`, and public `IPv6` addresses.
2. **Allow Windows Firewall in one click**: If a yellow **Allow Port** button appears beside your address, click it to add the Windows Firewall inbound rule automatically (and remove any stale block rule).
3. **Copy and send**: Click the address pill to copy the `IP:Port` or game join command and send it to your friends.

![Multi-network address selector menu in GamePanel Desktop](/docs/screenshots/desktop-network-menu.png)

> [!NOTE]
> Playing with friends over the internet? See [Choosing Connection Mode](/en/docs/networking/overview) to compare Mesh VPN, IPv6, and Public Relay options.
