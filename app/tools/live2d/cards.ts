export type HoloFinish = "prism" | "cosmos" | "gold" | "aurora";
export type ParticleKind = "snow" | "embers" | "wisps" | "souls";

export interface HoloFinishOption {
  id: HoloFinish;
  label: string;
  swatch: string;
}

export const HOLO_FINISHES: HoloFinishOption[] = [
  {
    id: "prism",
    label: "炫彩镭射",
    swatch: "linear-gradient(135deg, #ff3cac 0%, #ffe600 33%, #00f5a0 66%, #38bdf8 100%)",
  },
  {
    id: "cosmos",
    label: "星辰碎闪",
    swatch: "linear-gradient(135deg, #38bdf8 0%, #818cf8 45%, #f472b6 100%)",
  },
  {
    id: "gold",
    label: "暗金烫印",
    swatch: "linear-gradient(135deg, #fef08a 0%, #eab308 50%, #92400e 100%)",
  },
  {
    id: "aurora",
    label: "极光幻彩",
    swatch: "linear-gradient(135deg, #2dd4bf 0%, #60a5fa 50%, #c084fc 100%)",
  },
];

export interface CharacterCardConfig {
  id: string;
  serial: string;
  gameTag: string;
  name: string;
  englishName: string;
  title: string;
  rarity: string;
  defaultFinish: HoloFinish;
  /** Authentic official Klei transparent RGBA portrait */
  portrait: string;
  /** Deep card backdrop scene */
  backdrop: string;
  bgm: string;
  accent: string;
  accentSecondary: string;
  accentSoft: string;
  cardBgGradient: string;
  particleKind: ParticleKind;
  stats: { hp: number; hunger: number; sanity: number };
  quotes: string[];
}

export const CHARACTER_CARDS: CharacterCardConfig[] = [
  {
    id: "wilson-snowfallen",
    serial: "NO.001 · WINTER",
    gameTag: "饥荒联机版",
    name: "威尔逊",
    englishName: "WILSON P. HIGGSBURY",
    title: "雪落科学家",
    rarity: "SSR · 2026 冬日限定",
    defaultFinish: "prism",
    portrait: "/images/tools/live2d/official/wilson.png",
    backdrop: "/images/tools/dst/events/finders-feast-2026/hero-scene.jpg",
    bgm: "/audio/dst-winter.mp3",
    accent: "#7dd3fc",
    accentSecondary: "#f0ad42",
    accentSoft: "rgba(125, 211, 252, 0.24)",
    cardBgGradient:
      "radial-gradient(circle at 50% 34%, #1e3a5f 0%, #0f1b33 56%, #070c18 100%)",
    particleKind: "snow",
    stats: { hp: 150, hunger: 150, sanity: 200 },
    quotes: [
      "我用科学的力量征服了整个冬天！",
      "冰霜法杖的温度曲线真是完美。",
      "只要胡子够厚，巨鹿也冻不着我。",
    ],
  },
  {
    id: "willow-snowfallen",
    serial: "NO.002 · EMBER",
    gameTag: "饥荒联机版",
    name: "薇洛",
    englishName: "WILLOW",
    title: "雪落纵火师",
    rarity: "SSR · 炽焰限定",
    defaultFinish: "gold",
    portrait: "/images/tools/live2d/official/willow.png",
    backdrop: "/images/tools/dst/events/finders-feast-2026/hero-scene.jpg",
    bgm: "/audio/dst-autumn.mp3",
    accent: "#fb923c",
    accentSecondary: "#f43f5e",
    accentSoft: "rgba(251, 146, 60, 0.24)",
    cardBgGradient:
      "radial-gradient(circle at 50% 34%, #5c2318 0%, #261217 56%, #0d080c 100%)",
    particleKind: "embers",
    stats: { hp: 150, hunger: 150, sanity: 120 },
    quotes: [
      "这颗红色冬日装饰球，烧起来一定更好看。",
      "再冷的雪夜，有火就够了！",
      "别碰我的伯尼，也别碰我的打火机。",
    ],
  },
  {
    id: "wendy-original",
    serial: "NO.003 · SPECTRAL",
    gameTag: "饥荒联机版",
    name: "温蒂",
    englishName: "WENDY & ABIGAIL",
    title: "幽兰守夜人",
    rarity: "SSR · 幽影典藏",
    defaultFinish: "aurora",
    portrait: "/images/tools/live2d/official/wendy.png",
    backdrop: "/images/tools/dst/events/finders-feast-2026/hero-scene.jpg",
    bgm: "/audio/dst-winter.mp3",
    accent: "#c084fc",
    accentSecondary: "#67e8f9",
    accentSoft: "rgba(192, 132, 252, 0.24)",
    cardBgGradient:
      "radial-gradient(circle at 50% 34%, #312054 0%, #16122c 58%, #080714 100%)",
    particleKind: "wisps",
    stats: { hp: 150, hunger: 150, sanity: 200 },
    quotes: [
      "阿比盖尔，陪我再看一会儿这朵白花吧。",
      "黑夜并不可怕，可怕的是孤身一人。",
      "连乌鸦都在安静地听我们说话。",
    ],
  },
  {
    id: "wortox-original",
    serial: "NO.004 · SOUL",
    gameTag: "饥荒联机版",
    name: "沃托克斯",
    englishName: "WORTOX",
    title: "灵魂恶作剧者",
    rarity: "SP · 灵魂秘藏",
    defaultFinish: "cosmos",
    portrait: "/images/tools/live2d/official/wortox.png",
    backdrop: "/images/tools/dst/events/finders-feast-2026/hero-scene.jpg",
    bgm: "/audio/dst-spring.mp3",
    accent: "#f43f5e",
    accentSecondary: "#fbbf24",
    accentSoft: "rgba(244, 63, 94, 0.25)",
    cardBgGradient:
      "radial-gradient(circle at 50% 34%, #52152a 0%, #210d1b 58%, #0b060d 100%)",
    particleKind: "souls",
    stats: { hp: 200, hunger: 175, sanity: 150 },
    quotes: [
      "呼呼呼！一颗亮晶晶的新鲜灵魂～",
      "瞬移过来吓你一跳，算不算节日惊喜？",
      "凡人的世界真有趣，我要多待一会儿！",
    ],
  },
];
