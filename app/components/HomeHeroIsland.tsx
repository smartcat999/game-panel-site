"use client";

import { useRouter } from "next/navigation";
import VoxelIsland, { type IslandLabel } from "./VoxelIsland";
import { getLiveEvents } from "@/app/lib/catalog";

const LIVE_DST = getLiveEvents().some((e) => e.gameId === "dst");

const ISLAND_LABELS: IslandLabel[] = [
  { name: "palworld-01", meta: "28/32" },
  { name: "minecraft", meta: "42/64" },
  LIVE_DST
    ? { name: "dst-winter", meta: "活动 ↗", href: "/tools/dst", accent: true }
    : { name: "dst-winter", meta: "12/16" },
  { name: "terraria", meta: "6/8" },
];

export default function HomeHeroIsland() {
  const router = useRouter();

  const handleSelect = (index: number) => {
    const label = ISLAND_LABELS[index];
    if (label?.href) {
      router.push(label.href);
      return;
    }
    document.getElementById("games")?.scrollIntoView({ behavior: "smooth" });
  };

  return <VoxelIsland labels={ISLAND_LABELS} onSelect={handleSelect} />;
}
