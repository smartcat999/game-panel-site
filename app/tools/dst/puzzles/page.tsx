import type { Metadata } from "next";
import { WinterEventHeader } from "../_components/WinterEventHeader";
import { PuzzlesClient } from "./PuzzlesClient";

export const metadata: Metadata = {
  title: "饥荒隐藏网页解密助手（悲惨火把 · 远古手杖 · 远古箱子）| GamePanel",
  description:
    "《饥荒联机版》永久常驻官方隐藏解谜中文助手：含循回解密（Cyclum 悲惨火把）拉丁密语一键复制与分步清单、米修斯远古解密（Metheus）双人 6 格棋盘精确求解器，以及远古宝箱（sacred_chest）控制台指令生成器。",
};

export default function DstPuzzlesPage() {
  return (
    <div
      className="min-h-[100dvh] bg-[#100c09] text-[#f5ecd9]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 42% at 50% 0%, rgba(214, 134, 46, 0.16), transparent 68%), radial-gradient(ellipse 60% 35% at 85% 95%, rgba(124, 77, 198, 0.12), transparent 70%)",
      }}
    >
      <WinterEventHeader current="puzzles" />
      <PuzzlesClient />
      <footer className="mx-auto max-w-[1120px] px-4 pb-8 text-center text-[11px] text-[#9b8b73]/75">
        非官方玩家免费工具 · 游戏皮肤与解谜网页版权归 Klei Entertainment 所有
      </footer>
    </div>
  );
}
