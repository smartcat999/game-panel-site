---
title: External Registry
description: Connect GamePanel Lite hosts to a shared external Artifact Registry using Cloud Binding, scoped access tokens, or public access.
---

When operating multiple **GamePanel Lite** hosts or NAS devices, you can point them at a single shared Registry (such as a central **GamePanel Cloud** node or team mirror):

- **Centralized proxy and credentials**: Maintain upstream proxies and Steam credentials on one primary Registry instead of every host.
- **Lower disk footprint**: Lite streams and SHA-256 verifies artifacts directly into local `.blob-cache` without duplicating files in local object storage.

## Authentication modes

| Mode | Best for | Setup | Permissions |
|---|---|---|---|
| **Reuse Cloud Binding** *(Recommended)* | Lite hosts already linked to GamePanel Cloud | Select and save—no extra credentials | Reuses device authorization (read-only pull) |
| **Access Token (`gpr_...`)** | Private shared Registry or standalone mirror | Endpoint URL + token | Scoped to Registry endpoints; revocable anytime |
| **Public (No Auth)** | Trusted LAN or public community mirror | Endpoint URL only | Governed by the upstream anonymous policy (see [Registry Sharing](/en/docs/registry/share)) |

## Configure and test

Open **Avatar → Settings → Registry** (`/console/admin/settings?tab=registry`) and switch **Registry Mode** to **External Registry**:

1. Choose **Reuse Cloud Binding**, **Access Token** (enter URL and `gpr_...` token), or **Public (No Auth)**.
2. Click **Test Connection** to verify reachability, repository count, and cache statistics.
3. Click **Save**—changes take effect immediately.

![Lite connecting to an external Registry via Cloud Binding](/docs/screenshots/registry-lite-cloudbinding.png)

![Lite connecting to an external Registry via access token](/docs/screenshots/registry-lite-token.png)

Once connected, **Platform → Registry** switches to a read-only view of the shared catalog. New servers stream builds directly from the external Registry and can still restart offline once cached in `.blob-cache`:

![Browsing shared external Registry catalog inside GamePanel Lite](/docs/screenshots/registry-lite-external-catalog.png)

## Environment variables and troubleshooting

```bash
GP_REGISTRY_MODE=external
GP_REGISTRY_ENDPOINT=https://registry.example.com
# none | token | cloudBinding
GP_REGISTRY_AUTH_MODE=token
GP_REGISTRY_TOKEN=gpr_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

| Error | Cause | Resolution |
|---|---|---|
| Anonymous access disabled | Target Registry rejects unauthenticated requests | Enable anonymous access on the primary Registry or switch to Token / Cloud Binding |
| `HTTP 401` | Invalid, disabled, or expired token | Verify the full `gpr_...` token and confirm it is still active |
| `artifact ... is not cached` | Pull-through is disabled on the target or token | Pre-fetch the version on the primary Registry or enable pull-through |
| Catalog loads but download fails | Primary Registry's S3 public URL points to an internal container hostname | Set the primary Registry's S3 public endpoint to the panel proxy (`/_s3`) or a reachable URL |
