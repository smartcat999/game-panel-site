import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "饥荒 3D 镭射典藏人物卡 · 2.5D 破框立体与 Live2D 展厅 | GamePanel",
  description:
    "官方正版画风《饥荒联机版》3D 炫彩镭射典藏卡：雪落威尔逊、雪落薇洛、温蒂、沃托克斯 2.5D 破框悬浮立体景深，支持炫彩镭射、星辰碎闪、暗金烫印、极光幻彩 4 种卡面工艺，全屏动态壁纸与导入标准 Live2D .moc3 模型。",
  openGraph: {
    title: "饥荒 3D 镭射典藏人物卡 · 2.5D 破框立体与 Live2D 展厅",
    description:
      "真实 2.5D 破框立体景深 + 4 种炫彩镭射卡面工艺 + 手机陀螺仪体感反光，支持全屏壁纸与导入 .moc3 模型。",
    images: ["/images/tools/live2d/official/wilson.png"],
  },
};

export default function Live2DGalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
