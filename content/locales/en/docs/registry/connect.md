---
title: Connect External Registry in Lite
description: Point GamePanel Lite nodes to a shared external Registry using Cloud Binding, access tokens, or public access to eliminate duplicate proxies and storage.
---

When running multiple **GamePanel Lite** hosts or NAS boxes, you can connect them to a single shared external Registry (such as a central **GamePanel Cloud** or team mirror):

- **Configure proxies once**: Maintain upstream proxies and Steam credentials only on the central Registry.
- **Save local disk space**: Lite streams and SHA-256 verifies artifacts straight into local `.blob-cache` without duplicating files in local object storage.

## 1. Choosing an Authentication Mode

| Mode | Best For | Setup | Permissions |
|---|---|---|---|
| **Reuse Cloud Binding** *(Recommended)* | Lite already linked to GamePanel Cloud | Zero config—select and save | Reuses device authorization (read-only pull) |
| **Access Token (`gpr_...`)** | Private shared Registry / standalone mirror | Enter endpoint + token | Scoped to Registry endpoints; revocable anytime |
| **Public (No Auth)** | Trusted LAN or public community mirror | Endpoint URL only | Subject to target station's anonymous policy (see [Shared Registry & Access Tokens](/en/docs/registry/share)) |

## 2. Configure & Test in Lite

Open **Avatar → Settings → Registry** (`/console/admin/settings?tab=registry`) and switch **Registry Mode** to **External Registry**:

1. Pick **Reuse Cloud Binding**, **Access Token** (enter URL + `gpr_...`), or **Public (No Auth)**.
2. Click **Test Connection** to verify reachability, repository count, and cache stats.
3. Click **Save**—takes effect immediately.

![Lite connecting to an external Registry via Cloud Binding](/docs/screenshots/registry-lite-cloudbinding.png)

![Lite connecting to an external Registry via access token](/docs/screenshots/registry-lite-token.png)

Once connected, **Platform → Registry** switches to a read-only browser of the shared catalog, and newly created servers stream builds straight from the external mirror while remaining restartable offline once cached in `.blob-cache`:

![Browsing shared external Registry catalog inside GamePanel Lite](/docs/screenshots/registry-lite-external-catalog.png)

## 3. Environment Variables & Troubleshooting

```bash
GP_REGISTRY_MODE=external
GP_REGISTRY_ENDPOINT=https://registry.example.com
# none | token | cloudBinding
GP_REGISTRY_AUTH_MODE=token
GP_REGISTRY_TOKEN=gpr_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

| Error | Cause | Fix |
|---|---|---|
| Anonymous access disabled | Target Registry rejects unauthenticated requests | Enable anonymous policy on target or switch to Token / Cloud Binding |
| `HTTP 401` | Invalid, disabled, or expired token | Verify the full `gpr_...` token and confirm it is active |
| `artifact ... is not cached` | Pull-through is disabled on target or token | Pre-fetch the version on the primary Registry or allow pull-through |
| Catalog loads but download fails | Primary Registry's S3 public URL points to an internal container hostname | Set the primary Registry's S3 public endpoint to panel proxy (`/_s3`) or a reachable URL |
