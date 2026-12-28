import assert from "node:assert/strict";
import test from "node:test";
import { compareAllReleases, compareProductReleases } from "./sort.ts";

test("compareAllReleases ranks newer semver first within the same day across products", () => {
  const items = [
    { product: "desktop", version: "v2.3.2", date: "2026-12-27" },
    { product: "desktop", version: "v2.3.11", date: "2026-12-27" },
    { product: "lite", version: "v2.3.8", date: "2026-12-27" },
    { product: "desktop", version: "v2.3.8", date: "2026-12-27" },
    { product: "lite", version: "v2.3.12", date: "2026-12-27" },
    { product: "lite", version: "v2.3.1", date: "2026-12-26" },
  ];

  const sorted = [...items].sort(compareAllReleases);
  assert.deepEqual(
    sorted.map((x) => `${x.product}-${x.version}`),
    [
      "lite-v2.3.12",
      "desktop-v2.3.11",
      "desktop-v2.3.8",
      "lite-v2.3.8",
      "desktop-v2.3.2",
      "lite-v2.3.1",
    ]
  );
});

test("compareProductReleases prioritizes semver over date typos", () => {
  const items = [
    { version: "v2.3.8", date: "2026-12-28" },
    { version: "v2.3.12", date: "2026-12-27" },
    { version: "v2.3.2", date: "2026-12-27" },
  ];

  const sorted = [...items].sort(compareProductReleases);
  assert.deepEqual(
    sorted.map((x) => x.version),
    ["v2.3.12", "v2.3.8", "v2.3.2"]
  );
});
