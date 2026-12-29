---
title: LAN Hosting
description: Host and join game servers over local Wi-Fi or Ethernet, configure Windows Firewall rules, and resolve VPN TUN adapter conflicts.
---

When you and your friends are on the same home Wi-Fi, router, or local network (with client isolation disabled), you can host and join directly over LAN with no extra software.

## Starting the server

1. **Start the room**: Launch your server in GamePanel Desktop and wait until its status turns green (**Running**).
2. **Open Windows Firewall**: Check the **Join Address** row on the **Overview** tab. If Windows Firewall has not allowed the port yet, click the yellow **Allow Port** button to add the inbound rule automatically.
3. **Copy your LAN address**: Make sure the network selector is set to **LAN**, then click the address or copy button (for example, `192.168.2.8:25565` for Minecraft or `c_connect("192.168.2.8", 10999)` for Don't Starve Together) and send it to your friends.

![Desktop room overview showing live status, automatic firewall allow, and LAN address](/docs/screenshots/desktop-overview.png)

## Joining from a game client

### Don't Starve Together

- **In-game LAN browser**: Open the game → **Browse Games** → filter by **LAN** → select the room and click **Join**.

![Joining a local DST dedicated server from the in-game LAN browser](/docs/screenshots/dst-lan-browser.jpg)

- **Direct console connect**: Press **`~`** (below `Esc`) on the main menu and paste the command copied from GamePanel:

```lua
c_connect("192.168.2.8", 10999)
```

If the room has a password, pass it as the third argument: `c_connect("192.168.2.8", 10999, "your-password")`.

![Connecting directly to a DST server via the ~ console](/docs/screenshots/dst-console-connect.jpg)

### Minecraft (Java Edition)

1. Open Minecraft → **Multiplayer** → **Direct Connection** (or **Add Server**).
2. Paste `IP:Port` (for example `192.168.2.8:25565`) and click **Join Server**.

### Terraria / tModLoader

1. Click **Multiplayer → Join via IP** and select your character.
2. Enter the IP address only (for example `192.168.2.8`, **without the port**) and press Accept.
3. Enter the server port (default `7777`) and password if configured.

### Palworld

1. Select **Join Multiplayer Game (Dedicated Server)**.
2. Enter `IP:Port` (for example `192.168.2.8:8211`) in the bottom direct-connect box.
3. If the server requires a password, check **Enter Password** before clicking **Connect**.

## Troubleshooting LAN connections

If friends still cannot connect, check these four items in order:

1. **Disable proxy TUN mode**: Virtual TUN adapters from Clash, Mihomo, or v2rayN can intercept local subnet traffic. Disable TUN mode or bypass `192.168.0.0/16` and `10.0.0.0/8`.
2. **Switch Windows network profile to Private**: Open **Windows Settings → Network & internet** and change your Wi-Fi or Ethernet profile from **Public** to **Private**.
3. **Check third-party security software**: Allow the game server executable or inbound port in any third-party antivirus firewall.
4. **Router AP isolation**: Some dorm, hotel, or guest Wi-Fi networks block peer-to-peer traffic between devices. Use [Remote Play (Mesh VPN)](/en/docs/networking/mesh-vpn) instead.

> [!TIP]
> GamePanel's **Allow Port** helper creates inbound rules that cover LAN, Mesh VPNs (Tailscale, EasyTier, ZeroTier, Radmin VPN), and public IPv6 traffic alike.
