---
title: Linux / NAS Self-Hosted Deploy
description: Deploy GamePanel Lite on Ubuntu, Debian, or NAS with Docker Compose using the lightweight 3-container architecture.
---

GamePanel Lite is an open-source self-hosted web panel built for Linux VPS instances, home servers, and NAS devices. Since **`v2.3.0`**, it runs as a lightweight **3-container stack** with no separate Redis, NATS, MinIO, or Prometheus containers required.

## 1. Lightweight 3-Container Architecture

- **`gamepanel-lite`**: Single Go binary combining API server, controllers, local node agent, artifact syncer, in-memory cache, embedded NATS JetStream, embedded local object storage, and 7-day metrics store.
- **`web`**: Next.js management console.
- **`postgres:16-alpine`**: PostgreSQL metadata store (~40 MB idle RAM).

| Resource | Link | Notes |
|---|---|---|
| **One-Line Installer** | [gamepanel.site/install.sh](https://gamepanel.site/install.sh) | Generates random secrets, avoids port conflicts, and starts the 3-container stack |
| **Live Read-Only Demo** | [dev.gamepanel.site](https://dev.gamepanel.site) | Explore the web console right in your browser |
| **GitHub Repository** | [smartcat999/game-panel-lite](https://github.com/smartcat999/game-panel-lite) | Source code, Compose files, and issue tracker |
| **Releases** | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases/latest) | Release notes and build artifacts |

## 2. Prerequisites

- **OS / Arch**: Linux (`x86_64`) with **Docker 24+** and **Docker Compose v2**.
- **Hardware**: At least 2 GB RAM and 30 GB free disk space (8 GB+ RAM recommended for Palworld, Don't Starve Together Master+Caves, or modded Minecraft).

Install Docker if it is not yet available on your host:

```bash
curl -fsSL https://get.docker.com | bash
systemctl enable --now docker
```

## 3. One-Line Installation

Run the installer on your server:

```bash
curl -fsSL https://gamepanel.site/install.sh | bash
```

The script downloads the Compose stack, generates a strong random admin password and signing secrets, checks whether port `3000` is free, and brings up all 3 containers. When finished, it prints the panel URL and initial admin credentials.

To customize the install directory or web port:

```bash
GP_INSTALL_DIR=/opt/gamepanel GP_WEB_PORT=8080 \
  curl -fsSL https://gamepanel.site/install.sh | bash
```

## 4. Console Tour

![GamePanel Lite dashboard showing multiple self-hosted game servers](/docs/screenshots/lite-servers-home.png)

Click **+ New Server** to pick from 42 built-in game templates with pre-wired ports, config schemas, and mod sources:

![GamePanel Lite server creation catalog](/docs/screenshots/lite-new-server.png)

Each server page includes live console streaming, an online file manager, one-click mod installation, scheduled backups, and resource limits:

![GamePanel Lite live server console](/docs/screenshots/lite-server-console.png)

## 5. Firewall & Cloud Security Group Ports

| Port | Purpose | Public Exposure |
|---|---|---|
| `3000` | Web management console | Open (put behind Nginx / Caddy for HTTPS in production) |
| `20000-29999` | Dynamic game server port pool (TCP & UDP) | Open both **TCP** and **UDP** in your cloud security group / firewall |

## 6. Upgrading Safely

To update to the latest version, run inside your install directory:

```bash
docker compose pull && docker compose up -d
```

> [!WARNING]
> Never run `docker compose down -v` in a live installation directory—it removes the PostgreSQL volume and stored backup data.
