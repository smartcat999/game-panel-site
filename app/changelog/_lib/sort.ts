export type ReleaseProductKind = "desktop" | "lite";

export interface SortableRelease {
  version: string;
  date: string;
  product?: ReleaseProductKind;
}

export function compareSemverDesc(a: string, b: string): number {
  const pa = a.replace(/^v/i, "").split(".").map((n) => Number.parseInt(n, 10) || 0);
  const pb = b.replace(/^v/i, "").split(".").map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

/**
 * Single-product release ordering: strictly semver descending so a mistyped date or
 * midnight timezone crossing can never demote a newer release below an older one.
 */
export function compareProductReleases(a: SortableRelease, b: SortableRelease): number {
  const verDiff = compareSemverDesc(a.version, b.version);
  if (verDiff !== 0) return verDiff;
  return b.date.localeCompare(a.date);
}

/**
 * Cross-product ("All") changelog timeline ordering:
 * date descending -> semver descending -> desktop before lite only when date & version match.
 */
export function compareAllReleases(
  a: Required<SortableRelease>,
  b: Required<SortableRelease>
): number {
  if (a.date !== b.date) return b.date.localeCompare(a.date);
  const verDiff = compareSemverDesc(a.version, b.version);
  if (verDiff !== 0) return verDiff;
  if (a.product !== b.product) return a.product === "desktop" ? -1 : 1;
  return 0;
}
