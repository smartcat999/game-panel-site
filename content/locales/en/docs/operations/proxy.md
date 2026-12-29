---
title: Proxy Setup
description: Configure HTTP or SOCKS5 upstream proxies for GamePanel Lite Registry and GamePanel Desktop, test connectivity, and troubleshoot network errors.
---

Configure an HTTP or SOCKS5 upstream proxy when downloading game server binaries, GitHub releases, Modrinth plugins, or Steam Workshop mods over slow or restricted networks.

## GamePanel Lite (Server)

In GamePanel Lite, the built-in **Registry** caches game builds and mods centrally. Configure the proxy once and every server on the host shares it:

1. Sign in as an administrator and open **Platform → Registry → Registry Settings**.
2. Under **Network Proxy**, enter your host HTTP or SOCKS5 proxy URL (for example `http://192.168.1.10:7897` or `socks5://100.88.0.2:7897`).
3. Click **Test Connection** to probe `GitHub`, `GitHub Assets`, and `Modrinth` concurrently and check latency.
4. Click **Save**—the setting takes effect immediately with no container restart required.

![GamePanel Lite Registry Settings modal with upstream proxy and live connection test](/docs/screenshots/lite-registry-proxy.png)

> [!WARNING]
> In Docker deployments, **do not use `http://127.0.0.1:7897`**. Inside a container, `127.0.0.1` points to the container itself. Use your host LAN IP or Tailscale IP instead, and enable **Allow LAN (`allow-lan: true`)** in your proxy client.

### Environment variables (`.env`)

```bash
# Upstream proxy for game builds and mods (HTTP / SOCKS5)
GP_AGENT_UPSTREAM_PROXY=http://192.168.1.10:7897

# Optional custom container registry
GP_IMAGE_REGISTRY=registry.cn-hangzhou.aliyuncs.com/gamepanel-lite
```

Apply changes with `docker compose up -d`.

## GamePanel Desktop

Desktop fetches game builds and mods directly through your host network:

1. Open **Settings → Network Proxy** from the bottom-left sidebar.
2. **Follow System Proxy** is enabled by default—if your OS proxy (Clash, Mihomo, or v2rayN) is active, Desktop uses it automatically.
3. Alternatively, switch to **Custom Proxy** and enter a local proxy URL such as `http://127.0.0.1:7897`.
4. Private LAN and Mesh VPN subnets (`100.64.0.0/10`) are bypassed automatically so multiplayer traffic stays direct.

![GamePanel Desktop Network Proxy settings with system proxy, custom proxy, and bypass rules](/docs/screenshots/desktop-proxy-settings.jpg)

## Common network errors

| Error | Cause | Resolution |
|---|---|---|
| `blocked loopback resolution` | Upstream domain resolved to `127.0.0.1` or `::1` (DNS poisoning) | Configure a proxy in **Registry Settings**, run **Test Connection**, and retry |
| `connection refused` on `127.0.0.1` | Container cannot reach host loopback | Use the host LAN or Tailscale IP and enable `allow-lan` in your proxy client |
| `407 Proxy Authentication Required` | Proxy requires authentication | Use the `http://user:pass@host:port` format |
| `Steam login required` | Dedicated server requires a Steam account that owns the game | Add Steam credentials in Registry / Repository settings |
