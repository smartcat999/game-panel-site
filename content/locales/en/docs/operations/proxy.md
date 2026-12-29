---
title: Slow Downloads & Proxy Setup
description: Configure upstream HTTP/SOCKS5 proxies for GamePanel Lite Registry and GamePanel Desktop, test connectivity, and fix common download errors.
---

GamePanel lets you configure an upstream proxy for pulling game server binaries, GitHub releases, Modrinth plugins, and Steam Workshop mods whenever direct network access is slow or restricted.

## 1. Upstream Proxy in GamePanel Lite (Server)

In GamePanel Lite, the built-in **Registry** caches server builds and mods centrally—configure your proxy once and every server shares the acceleration:

1. Sign in as admin and open **Platform → Registry → Registry Settings**.
2. Enter your host HTTP or SOCKS5 proxy address under **Network Proxy** (for example `http://192.168.1.10:7897` or `socks5://100.88.0.2:7897`).
3. Click **Test Connection** to probe `GitHub`, `GitHub Assets`, and `Modrinth` concurrently and inspect latency.
4. Click **Save**—the proxy takes effect immediately with no container restart required.

![GamePanel Lite Registry Settings modal with upstream proxy and live connection test](/docs/screenshots/lite-registry-proxy.png)

> [!WARNING]
> In Docker deployments, **never use `http://127.0.0.1:7897`**. Inside a container, `127.0.0.1` refers to the container itself—use your host LAN IP or Tailscale IP instead, and enable **Allow LAN (`allow-lan: true`)** in your proxy client.

### Pre-Configuring via `.env`

```bash
# Upstream proxy for game builds & mods (HTTP / SOCKS5)
GP_AGENT_UPSTREAM_PROXY=http://192.168.1.10:7897

# Optional custom container registry
GP_IMAGE_REGISTRY=registry.cn-hangzhou.aliyuncs.com/gamepanel-lite
```

Apply changes with `docker compose up -d`.

## 2. Download Proxy in GamePanel Desktop

Desktop fetches game builds and mods directly through your host network:

1. Open **Settings → Network Proxy** from the bottom-left sidebar.
2. **Follow System Proxy** is enabled by default—if your OS proxy (Clash / Mihomo / v2rayN) is active, Desktop picks it up automatically.
3. Or switch to **Custom Proxy** and enter a local address such as `http://127.0.0.1:7897`.
4. Private LAN and Mesh VPN subnets (`100.64.0.0/10`) are bypassed automatically so multiplayer traffic stays direct.

![GamePanel Desktop Network Proxy settings with system proxy, custom proxy, and bypass rules](/docs/screenshots/desktop-proxy-settings.jpg)

## 3. Common Network Errors

| Error | Cause | Fix |
|---|---|---|
| `blocked loopback resolution` | Upstream domain resolved to `127.0.0.1` / `::1` (DNS poisoning) | Configure a proxy in **Registry Settings**, run **Test Connection**, and retry |
| `connection refused` on `127.0.0.1` | Container cannot reach host loopback | Use host LAN / Tailscale IP and enable `allow-lan` in your proxy |
| `407 Proxy Authentication Required` | Proxy requires credentials | Use `http://user:pass@host:port` format |
| `Steam login required` | Game dedicated server requires a Steam account owning the game | Provide Steam credentials in Registry / Repository settings |
