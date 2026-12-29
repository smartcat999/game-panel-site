---
title: Troubleshooting & FAQ
description: Quick solutions for connection timeouts, port conflicts, version mismatches, stuck background tasks, and password recovery.
---

When something goes wrong, open the server's **Logs** tab (or the top-right **Task Center** in Lite) first—the step-by-step timeline highlights the exact failing stage and error message.

## Friends get "Connection Timed Out" or can't find the server

1. **Wait for green Running status**: Heavy worlds (Palworld, Don't Starve Together Master+Caves) can take 30–60 seconds on first boot. Wait until logs report the world is listening.
2. **Check Firewall & Security Groups**: On Windows Desktop, click the yellow **Allow Port** button on **Overview** if shown. On Linux VPS / cloud hosts, verify both **TCP** and **UDP** are allowed in your provider's security group.
3. **Check proxy TUN mode**: If Clash / Mihomo / v2rayN TUN mode is active, disable TUN or add LAN (`192.168.0.0/16`) and Mesh VPN (`100.64.0.0/10`) subnets to bypass rules.
4. **Match network scopes**: Share a LAN IP (`192.168.x.x`) only with players on the same Wi-Fi; remote friends need your Tailscale / EasyTier IP, public IPv6, or VPS public IP.

## A registry download or backup task appears stuck

- All artifact syncs, backups, restores, and prewarm jobs support **live cancellation**.
- Open the top-right **Task Center** (or row `…` menu), click **Cancel**, inspect the log (e.g. configure a proxy or free disk space), and retry.

## "Port already in use" error on startup

- **Desktop**: Open the room's **Settings** tab, pick an unused port (e.g. `25566` instead of `25565`), save, and restart.
- **Lite**: Ports are allocated dynamically from the node's host-port pool (`20000–29999`) to avoid collisions; if you bound a custom static port, ensure no other host process occupies it.

## Cannot join after a game update (version mismatch)

- When Steam or Minecraft releases a patch, switch the server version to the latest build, pull/update, and restart. Create a quick manual backup first before major upgrades.

## Forgot admin or member password

- If mail delivery is configured, click **Forgot password?** on the login screen for a 6-digit email verification code.
- Otherwise run `docker exec gamepanel-lite gamepanel-lite reset-password --user admin` on the host. See [SMTP, Resend & Password Reset](/en/docs/operations/mail-setup).
