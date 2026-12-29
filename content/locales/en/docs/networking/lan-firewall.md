---
title: LAN & Firewall Setup
description: Step-by-step guide to hosting and joining over local Wi-Fi / LAN, one-click Windows Firewall port allow, and fixing Clash / VPN TUN conflicts.
---

When you and your friends share the same home Wi-Fi, router, or local network (without AP isolation), no extra VPN tool is needed—just host and connect over LAN.

## 1. Host Side: Start Room & Copy Address

1. **Start the room**: Launch your game room in GamePanel Desktop and wait for the status badge to turn green (**Running**).
2. **Allow Windows Firewall in one click**: Check the **Join Address** row on the **Overview** tab. If Windows Firewall hasn't allowed the game port yet, a yellow **Allow Port** button appears—click it once to add the inbound rule automatically.
3. **Copy your LAN address**: Ensure the network selector is set to **LAN**, then click the address or copy button (e.g., `192.168.2.8:25565` for Minecraft, or `c_connect("192.168.2.8", 10999)` for Don't Starve Together) and send it to your friends.

![Desktop room overview showing live status, one-click firewall allow, and LAN address](/docs/screenshots/desktop-overview.png)

## 2. Friend Side: How to Join in Each Game

### Don't Starve Together

- **Method A (In-game LAN browser)**: Open the game → **Browse Games** → filter by **LAN** → pick the host's room and click **Join**.

![Joining a local DST dedicated server from the in-game LAN browser](/docs/screenshots/dst-lan-browser.jpg)

- **Method B (Console direct connect — works everywhere)**: Press **`~`** (below `Esc`) on the main menu and paste the command copied from GamePanel:

```lua
c_connect("192.168.2.8", 10999)
```

For password-protected rooms, pass the password as the third argument: `c_connect("192.168.2.8", 10999, "your-password")`.

![Connecting directly to a DST server via the ~ console](/docs/screenshots/dst-console-connect.jpg)

### Minecraft (Java Edition)

1. Open Minecraft → **Multiplayer** → **Direct Connection** (or **Add Server**).
2. Paste `IP:Port` (e.g. `192.168.2.8:25565`) and click **Join Server**.

### Terraria / tModLoader

1. Click **Multiplayer → Join via IP** and pick your character.
2. Enter the IP address only (e.g. `192.168.2.8`, **without the port**) and accept.
3. Enter the server port (default `7777`) and password if set.

### Palworld

1. Click **Join Multiplayer Game (Dedicated Server)**.
2. Enter `IP:Port` (e.g. `192.168.2.8:8211`) in the bottom direct-connect field.
3. If the server has a password, check **Enter Password** before clicking **Connect**.

## 3. Still Can't Connect on LAN?

Check these four items in order:

1. **Disable VPN / Proxy TUN mode**: Clash, Mihomo, or v2rayN TUN virtual adapters can hijack local subnet packets. Turn off TUN mode or bypass `192.168.0.0/16` and `10.0.0.0/8`.
2. **Set Windows network profile to Private**: Go to **Windows Settings → Network & internet** and switch your Wi-Fi / Ethernet profile from **Public** to **Private**.
3. **Check third-party antivirus firewalls**: Allow the game server executable / inbound port in any third-party security suite.
4. **AP isolation enabled on Wi-Fi**: Some campus or public Wi-Fi routers block device-to-device traffic. Use [Free Remote Play (Mesh VPN)](/en/docs/networking/mesh-vpn) instead.

> [!TIP]
> GamePanel's one-click **Allow Port** button opens inbound traffic for LAN, Mesh VPNs (Tailscale, EasyTier, ZeroTier, Radmin VPN), and public IPv6 alike.
