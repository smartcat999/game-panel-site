---
title: Docker & NAS
description: Deploy GamePanel Lite on Linux, Ubuntu, Debian, or NAS devices using a lightweight 3-container Docker Compose stack.
---

GamePanel Lite is a self-hosted web panel for Linux VPS hosts, home servers, and NAS devices. Starting with **`v2.3.0`**, the entire stack runs in **3 containers**—no separate Redis, NATS, MinIO, or Prometheus services required.

## Architecture

- **`gamepanel-lite`**: Single Go binary bundling the API server, reconciliation controllers, local node agent, artifact syncer, in-memory cache, embedded NATS JetStream, embedded S3 object storage, and 7-day metrics store.
- **`web`**: Next.js web console.
- **`postgres:16-alpine`**: PostgreSQL metadata store (~40 MB idle RAM).

| Resource | Link | Details |
|---|---|---|
| **Install Script** | [gamepanel.site/install.sh](https://gamepanel.site/install.sh) | Generates secrets, avoids port conflicts, and starts the 3-container stack |
| **Live Demo** | [dev.gamepanel.site](https://dev.gamepanel.site) | Read-only demo of the web console |
| **GitHub** | [smartcat999/game-panel-lite](https://github.com/smartcat999/game-panel-lite) | Source code, Compose files, and issue tracker |
| **Releases** | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases/latest) | Release notes and build artifacts |

## Prerequisites

- **OS / Architecture**: Linux (`x86_64`) with **Docker 24+** and **Docker Compose v2**.
- **Hardware**: Minimum 2 GB RAM and 30 GB free disk space. Allocate 8 GB+ RAM for Palworld, Don't Starve Together (Master + Caves), or modded Minecraft.

Install Docker if it is not already present on the host:

```bash
curl -fsSL https://get.docker.com | bash
systemctl enable --now docker
```

## Quick install

Run the installer on your host:

```bash
curl -fsSL https://gamepanel.site/install.sh | bash
```

The script pulls the Compose configuration, generates a random admin password and signing secrets, verifies that port `3000` is available, and starts all three containers. Once ready, it prints the panel URL and initial credentials.

To override the install directory or web port:

```bash
GP_INSTALL_DIR=/opt/gamepanel GP_WEB_PORT=8080 \
  curl -fsSL https://gamepanel.site/install.sh | bash
```

## Console overview

![GamePanel Lite dashboard showing multiple self-hosted game servers](/docs/screenshots/lite-servers-home.png)

Click **+ New Server** to choose from 42 built-in game templates with preconfigured ports, settings schemas, and mod sources:

![GamePanel Lite server creation catalog](/docs/screenshots/lite-new-server.png)

Each server view provides a live console, file manager, mod browser, scheduled backups, and container resource limits:

![GamePanel Lite live server console](/docs/screenshots/lite-server-console.png)

## Firewall ports

| Port | Purpose | Exposure |
|---|---|---|
| `3000` | Web management console | Open (place behind Nginx or Caddy for HTTPS in production) |
| `20000-29999` | Dynamic game server port pool (TCP & UDP) | Allow both **TCP** and **UDP** in your host firewall or cloud security group |

## Upgrading

Run the following inside your install directory to pull the latest release:

```bash
docker compose pull && docker compose up -d
```

> [!WARNING]
> Do not run `docker compose down -v` on a production install—it deletes the PostgreSQL data volume and stored backups.
