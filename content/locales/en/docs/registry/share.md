---
title: Registry Sharing
description: Configure anonymous access policies, pull-through caching, and scoped access tokens to share cached game builds and mods across GamePanel nodes.
---

If you already maintain an upstream proxy, Steam credentials, and cached game builds on a primary **GamePanel Cloud** or self-hosted node, you can share it as a central Artifact Registry for downstream **GamePanel Lite** or Desktop installations.

Open **Avatar → Settings → Registry** (`/console/admin/settings?tab=registry`) on the primary node. Changes apply immediately without restarting.

![GamePanel Cloud Registry Settings showing access policies and token management](/docs/screenshots/registry-cloud-policy.png)

## Access policies

- **Anonymous Access**:
  - **Disabled (Authenticated Only)** *(Default)*: Rejects all unauthenticated requests except basic health checks.
  - **Cached Artifacts Only**: Permits anonymous browsing and downloads of already-cached builds while returning `404` for uncached versions—protecting disk capacity and upstream bandwidth.
  - **Allow Pull-Through**: Allows unauthenticated clients to trigger on-demand upstream downloads (recommended only on trusted LANs or behind rate limits).
- **Authenticated Pull-Through**: Controls whether token-authenticated and cloud-bound clients can trigger on-demand upstream caching or are limited to already-cached artifacts.

![Setting anonymous registry policy to Cached Artifacts Only](/docs/screenshots/registry-cloud-public-policy.png)

> [!TIP]
> Even when anonymous access is enabled, only proxy repositories and explicitly public repositories are exposed—private administrator uploads stay private by default.

## Scoped access tokens

To keep anonymous access disabled while granting downstream Lite hosts access, issue dedicated `gpr_...` tokens:

1. Click **+ New Token** under **Access Tokens**.
2. Name the token (for example `lite-home`) and configure:
   - **Scope**: **Read / Pull** for consumer nodes, or **Read / Write** if pushing custom modpacks.
   - **Pull-Through Override**: Inherit the global policy, or enforce **Allow Pull-Through** / **Cached Only** for this token.
   - **Repositories (Optional)**: Leave blank for all repositories or provide comma-separated wildcards (such as `palworld-*, dst-*`).
   - **Expiration**: Never, 30 days, 90 days, or 365 days.

![Create Registry Access Token dialog with scope, wildcard filter, and TTL](/docs/screenshots/registry-token-create.png)

3. Copy the full `gpr_...` token immediately—it is displayed once and stored server-side as a SHA-256 hash.

![Registry Access Token list showing masked prefixes and last-used timestamps](/docs/screenshots/registry-token-list.png)

## Environment variable defaults

```bash
# disabled (default) | cacheOnly | pullThrough
GP_REGISTRY_ANONYMOUS_ACCESS=disabled

# enabled (default) | cacheOnly
GP_REGISTRY_AUTHENTICATED_PULL_THROUGH=enabled
```

Next step: [External Registry](/en/docs/registry/connect).
