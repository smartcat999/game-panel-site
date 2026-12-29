---
title: Backup & Restore
description: Manage local snapshots in Desktop, S3-backed archives and schedules in Lite, and lossless world migration between PC and Linux servers.
---

GamePanel runs backup and restore operations as cancellable background tasks, supporting scheduled snapshots, automatic retention pruning, and lossless world migration between Desktop and Lite.

## Desktop local backups

Desktop stores snapshots locally and integrates directly with local single-player saves:

1. **Manual and scheduled snapshots**: Open a room's **Backups** tab to take an immediate snapshot with notes, or enable scheduled snapshots with a rolling retention limit.
2. **Local Steam save import**: Import worlds during room creation or from **Backups → Import Save**. See [Import Local Saves](/en/docs/operations/import-local-save).
3. **Safe rollbacks**: Clicking **Restore** stops the running room automatically, snapshots the current state as a safety point, and extracts the chosen archive.

![GamePanel Desktop backups tab with manual snapshots, restore, and local save import](/docs/screenshots/desktop-backups.png)

## Lite object storage backups

GamePanel Lite writes backups to its **built-in local S3 storage (VersityGW)** by default, and supports live switching to AWS S3, Cloudflare R2, MinIO, Aliyun OSS, or Tencent COS under **Settings → Object Storage** without restarting containers:

1. **Backup and restore**: Trigger manual backups, upload archives, or restore previous snapshots from **Server → Backups** while tracking live progress in **Task Center**.
2. **Schedules and retention**: Configure recurring backups and off-peak restarts under **Schedules**; older snapshots are pruned automatically once the retention count is exceeded.

![GamePanel Lite server Backups tab](/docs/screenshots/lite-server-backup.png)

![GamePanel Lite Object Storage settings supporting built-in S3 and external cloud providers](/docs/screenshots/lite-storage-settings.png)

## Migrating worlds between Desktop and Lite

- **Cloud Saves vault**: The web console's **Cloud Saves** page aggregates snapshots from Desktop, Lite servers, and manual uploads so you can restore any compatible archive onto any server.
- **Desktop → Lite**: In Desktop **Backups**, open **… → Reveal in Folder**, then upload the `.zip` or `.tar.gz` archive to Lite's **Backups → Upload Backup** (or **Cloud Saves → Upload**) and restore.
- **Lite → Desktop**: Download a snapshot archive from Lite, then import it in Desktop via **Backups → Import Save → Local File**.

![GamePanel Lite Cloud Saves vault for cross-device restore](/docs/screenshots/lite-saves-vault.png)
