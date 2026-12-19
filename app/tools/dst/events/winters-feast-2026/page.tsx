import { ArrowUpRight } from "lucide-react";
import { WinterEventHeader } from "../../_components/WinterEventHeader";
import FeastVariants from "./FeastVariants";

export const metadata = {
  title: "2026 冬季盛宴 · 饥荒联机版 | GamePanel",
  description: "2026 饥荒联机版冬季盛宴已正式开席！查看海上滑冰帽、冬季盛宴蜡烛新护甲、直播掉落与双隐藏科雷点数直领链。",
};

export default async function WintersFeast({ searchParams }: {
  searchParams: Promise<{ view?: string }>;
}) {
  const { view } = await searchParams;
  const header = (
    <WinterEventHeader current="winters">
      {view !== "table" && (
        <a href="https://steamcommunity.com/app/322330/announcements/?l=schinese" target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center gap-1 text-xs font-medium text-[#f5ecd9] hover:text-[#ffdb95] sm:text-sm">
          Klei 官方公告 <ArrowUpRight size={16} />
        </a>
      )}
    </WinterEventHeader>
  );
  const variant = view === "table" || view === "calendar" ? view : "tree";
  return <FeastVariants view={variant}>{header}</FeastVariants>;
}
