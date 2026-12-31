---
title: Rust
description: Host Rust dedicated servers for free via anonymous SteamCMD with map-size memory guidance, F1 console connect steps, PvE and decay settings, and Oxide / uMod plugins.
---

## Requirements and default ports

| Item | Details |
|---|---|
| Server install | Official dedicated server (AppID 258550, ~10–12 GB) downloads free via anonymous SteamCMD (`RustDedicated.exe`)—no host game license required. |
| RAM | A default 3500 procedural map uses 6–10 GB; 16 GB+ recommended (32 GB if playing on the same PC, or lower map size to 2500–3000 for friend groups). |
| Platform | Desktop supports Windows (no native macOS server binary). For Linux / NAS hosting, use [GamePanel Lite](/en/docs/quick-start/lite-deploy). |
| Default ports | `28015 / UDP` game · `28016 / UDP` query · `28016 / TCP` local WebRCON (`127.0.0.1`) · `28082 / TCP` Rust+ companion app (optional). |

## Install on a secondary drive

1. **Choose download drive**: Open **Game Library → + Add Game**, pick a secondary drive at the top, and click **Install Server** for Rust.
2. **Migrate anytime**: Move an existing `C:\` install across drives under **Settings → Storage → Manage** (see [Multi-drive server storage & migration](/en/docs/quick-start/desktop#multi-drive-server-storage-and-migration)).

## Launch and connect via F1 console

1. **Configure world & rules**: Under **Settings**, set hostname, map size (`worldSize`, default 3500), seed (`worldSeed`), max players, auto-save interval (default 600s), PvE toggle, decay scale (`decayScale`), and radiation—changes write cleanly to `server/rust/cfg/server.cfg`.
2. **Start and wait for world generation**: Click **Start**. Generating a procedural map takes 3–6 minutes on first boot (headless Unity shader spam is filtered automatically); wait until **Logs** prints `Server startup complete` and status turns Running.
3. **Allow firewall & join**: Click **Allow Port** on **Overview** if prompted and copy `IP:28015`. In Rust, press `F1` on the main menu and run:

```text
client.connect 192.168.2.8:28015
```

Replace with the address copied from Desktop (LAN / Tailscale / EasyTier / Public Relay).

> [!IMPORTANT]
> **Map size and RAM scaling**
> Rust entity and physics RAM scales roughly with map area: a 2500–3000 map uses only 4–6 GB and boots much faster for 4–10 player friend servers, whereas 4000+ maps perform best on 24–32 GB hosts.

## Oxide / uMod plugins and backups

- **uMod / Oxide plugins**: Install plugins from the **Mods** tab into `oxide/plugins/` for custom gather rates, teleports, quick smelt, or PvE protection.
- **Snapshots before wipes**: Each room isolates its map, blueprints, and player data; schedule automatic backups under **Backups** and take a manual snapshot before monthly Force Wipe updates.
