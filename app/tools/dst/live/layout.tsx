import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "威尔逊 Live2D 互动实验台 | 饥荒联机版静图复活彩蛋",
  description:
    "把一张《饥荒联机版》威尔逊静态立绘拆分成 11 个独立 Live2D 图层：2.5D 眼神追踪、弹簧物理头发、摸头彩蛋、猛戳触发掉 San 暗影手名场面与一键拆层透视。",
  openGraph: {
    title: "威尔逊 Live2D 互动实验台 · 静图复活彩蛋",
    description:
      "真实分层骨骼、弹簧物理 W 头发、摸头开心、猛戳触发掉 San 暗影手，支持一键拆层透视查看 Live2D 部件结构。",
    images: ["/images/tools/dst/events/finders-feast-2026/hero-scene.jpg"],
  },
};

export default function DstLiveLayout({ children }: { children: React.ReactNode }) {
  return children;
}
