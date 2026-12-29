---
title: Shared Registry & Access Tokens
description: Configure anonymous access policies, pull-through caching, and scoped access tokens on a primary GamePanel Registry to share game builds and mods across nodes.
---

If you already configured an upstream proxy, Steam credentials, and cached game builds on a primary **GamePanel Cloud** or self-hosted node, you can share it as a central Registry for multiple **GamePanel Lite** or Desktop instances.

Open **Avatar → Settings → Registry** (`/console/admin/settings?tab=registry`) on the primary node—changes take effect immediately without restarting.

![GamePanel Cloud Registry Settings showing access policies and token management](/docs/screenshots/registry-cloud-policy.png)

## 1. Access Policies

- **Anonymous Access**:
  - **Disabled (Authenticated Only)** *(Default)*: Rejects unauthenticated requests except basic health probes.
  - **Cached Artifacts Only**: Allows anonymous browsing and downloads of already-cached builds; uncached versions return `404` without triggering upstream downloads—ideal for protecting disk and bandwidth.
  - **Allow Pull-Through**: Lets unauthenticated clients trigger on-demand upstream fetches (recommended only on trusted LANs or behind rate limits).
- **Authenticated Pull-Through**: Controls whether token-authenticated or cloud-bound clients can trigger on-demand upstream caching or are restricted to already-cached artifacts.

![Setting anonymous registry policy to Cached Artifacts Only](/docs/screenshots/registry-cloud-public-policy.png)

> [!TIP]
> Even with anonymous access enabled, only proxy repositories and explicitly public repositories are exposed—private administrator uploads remain private by default.

## 2. Creating Scoped Access Tokens

Keep anonymous access disabled and issue dedicated `gpr_...` tokens for downstream Lite nodes:

1. Click **+ New Token** under **Access Tokens**.
2. Name the token (e.g. `lite-home`) and configure:
   - **Scope**: **Read / Pull** for normal Lite consumers, or **Read / Write** if pushing custom modpacks.
   - **Pull-Through Override**: Inherit global policy, or force **Allow Pull-Through** / **Cached Only** per token.
   - **Repositories (Optional)**: Leave blank for all repositories or enter comma-separated wildcards (e.g. `palworld-*, dst-*`).
   - **Expiration**: Never, 30 days, 90 days, or 365 days.

![Create Registry Access Token dialog with scope, wildcard filter, and TTL](/docs/screenshots/registry-token-create.png)

3. Copy the full `gpr_...` token immediately—it is shown only once and stored server-side as a SHA-256 hash.

![Registry Access Token list showing masked prefixes and last-used timestamps](/docs/screenshots/registry-token-list.png)

## 3. Environment Variable Defaults

```bash
# disabled (default) | cacheOnly | pullThrough
GP_REGISTRY_ANONYMOUS_ACCESS=disabled

# enabled (default) | cacheOnly
GP_REGISTRY_AUTHENTICATED_PULL_THROUGH=enabled
```

Next step: [Connect External Registry in Lite](/en/docs/registry/connect).
