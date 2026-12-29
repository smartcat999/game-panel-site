---
title: Backups & Cross-Device Migration
description: Compare Desktop local snapshots and Lite object-storage backups, schedule automatic retention, and migrate worlds seamlessly between PC and Linux servers.
---

GamePanel treats backup and restore as cancellable lifecycle tasks, supporting one-click snapshots, rolling retention, and lossless world migration between Desktop and Lite servers.

## 1. GamePanel Desktop Local Backups

Desktop stores backups locally and scans existing single-player saves automatically:

1. **Manual & scheduled snapshots**: Open a room's **Backups** tab to trigger an immediate snapshot with notes, or enable scheduled backups with a rolling retention cap.
2. **Import local Steam saves**: Import during room creation or from the **Backups → Import Save** button (see [Import Local Saves](/en/docs/operations/import-local-save)).
3. **Safe one-click rollback**: Clicking **Restore** stops the running room automatically, snapshots current state first, and restores the chosen archive.

![GamePanel Desktop backups tab with manual snapshots, restore, and local save import](/docs/screenshots/desktop-backups.png)

## 2. GamePanel Lite Object Storage Backups

GamePanel Lite archives backups into its **built-in local S3 storage (VersityGW)** by default, and supports zero-restart hot switching to AWS S3, Cloudflare R2, MinIO, Aliyun OSS, or Tencent COS under **Settings → Object Storage**:

1. **Backup & restore**: Trigger manual backups, upload local archives, or restore history from **Server → Backups** while tracking live progress in the top-right **Task Center**.
2. **Schedules & retention**: Configure recurring backups and off-peak restarts under **Schedules**; oldest snapshots are pruned automatically once retention is exceeded.

![GamePanel Lite server Backups tab](/docs/screenshots/lite-server-backup.png)

![GamePanel Lite Object Storage settings supporting built-in S3 and external cloud providers](/docs/screenshots/lite-storage-settings.png)

## 3. Migrating Worlds Between Desktop & Cloud/Lite

- **Unified Cloud Saves Vault**: The web console's **Cloud Saves** page aggregates snapshots from Desktop, Lite servers, and manual uploads so you can restore any compatible save onto any server.
- **Desktop → Lite**: In Desktop **Backups**, click **… → Reveal in Folder** and upload the `.zip` / `.tar.gz` archive to Lite's **Backups → Upload Backup** (or **Cloud Saves → Upload**) and restore.
- **Lite → Desktop**: Download a snapshot archive from Lite, then select it via Desktop **Backups → Import Save → Local File**.

![GamePanel Lite Cloud Saves vault for cross-device restore](/docs/screenshots/lite-saves-vault.png)
