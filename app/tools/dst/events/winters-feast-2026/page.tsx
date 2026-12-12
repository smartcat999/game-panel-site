import { ArrowUpRight } from "lucide-react";
import { WinterEventHeader } from "../../_components/WinterEventHeader";
import FeastVariants from "./FeastVariants";

export const metadata = {
  title: "冬季盛宴 2026 · 饥荒联机版 | GamePanel",
  description: "查看饥荒联机版冬季盛宴开启倒计时、今年的活动亮点与往年玩法。",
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
