---
title: Troubleshooting
description: Solutions for connection timeouts, port conflicts, game version mismatches, stuck background tasks, and password recovery.
---

When something goes wrong, check the server's **Logs** tab (or the top-right **Task Center** in Lite) first—the execution timeline pinpoints the failing stage and exact error output.

## Friends see "Connection Timed Out" or cannot find the server

1. **Wait for startup to complete**: Heavy worlds (Palworld, Don't Starve Together Master + Caves) can take 30–60 seconds on initial boot. Wait until the status turns green (**Running**) and logs confirm the server is listening.
2. **Verify firewall and security groups**: On Windows Desktop, click the yellow **Allow Port** button on **Overview** if shown. On Linux VPS or cloud hosts, ensure both **TCP** and **UDP** are permitted in your provider's security group.
3. **Check proxy TUN mode**: If Clash, Mihomo, or v2rayN TUN mode is running, disable TUN or add LAN (`192.168.0.0/16`) and Mesh VPN (`100.64.0.0/10`) subnets to your bypass rules.
4. **Match network scopes**: Share LAN IPs (`192.168.x.x`) only with players on the same local network. Remote players need your Tailscale / EasyTier IP, public IPv6 address, or VPS public IP.

## A download or backup task appears stuck

- Artifact syncs, backups, restores, and prewarm jobs can all be cancelled while running.
- Open the top-right **Task Center** (or row `…` menu), click **Cancel**, review the log (for example, configure a proxy or free disk space), and retry.

## "Port already in use" on startup

- **Desktop**: Open the room's **Settings** tab, choose an unused port (such as `25566` instead of `25565`), save, and restart.
- **Lite**: Ports are allocated dynamically from the node's host-port pool (`20000–29999`) to prevent conflicts. If you pinned a static port, confirm no other host process is bound to it.

## Cannot join after a game patch (version mismatch)

- After Steam or Minecraft ships an update, switch the server to the latest build, pull the update, and restart. Take a quick manual backup before major upgrades.

## Forgot admin or user password

- If email delivery is configured, click **Forgot password?** on the sign-in screen to receive a 6-digit verification code.
- Otherwise, run `docker exec gamepanel-lite gamepanel-lite reset-password --user admin` on the host. See [Email (SMTP)](/en/docs/operations/mail-setup).
