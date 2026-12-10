import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "饥荒立体镭射典藏卡 · 全 18 位幸存者与 Live2D 展厅 | GamePanel",
  description:
    "官方正版画风《饥荒联机版》全 18 位幸存者立体镭射典藏卡：破框浮雕立体视差，支持炫彩镭射、星辰碎闪、暗金烫印、极光幻彩 4 种卡面工艺，支持手机体感反光、全屏动态壁纸与导入标准 Live2D .moc3 模型。",
  openGraph: {
    title: "饥荒立体镭射典藏卡 · 全 18 位幸存者与 Live2D 展厅",
    description:
      "全 18 位饥荒幸存者破框立体视差 + 4 种炫彩镭射卡面工艺 + 手机陀螺仪体感反光，支持全屏壁纸与导入 .moc3 模型。",
    images: ["/images/tools/live2d/official/wilson.png"],
  },
};

export default function Live2DGalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
