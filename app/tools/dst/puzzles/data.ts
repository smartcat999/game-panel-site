export interface CyclumStep {
  id: string;
  stepNo: string;
  title: string;
  detail: string;
  code?: string;
  tip?: string;
}

export const CYCLUM_URL = "http://cyclum.dontstarvetogether.com/";
export const METHEUS_URL = "https://metheus.dontstarvetogether.com/";
export const KLEI_REWARDS_URL = "https://accounts.klei.com/account/rewards";

export const CYCLUM_STEPS: CyclumStep[] = [
  {
    id: "login",
    stepNo: "01",
    title: "用 http 打开循回漫画页并登录账号",
    detail:
      "访问官方地址 http://cyclum.dontstarvetogether.com/，支持 Steam、WeGame、Epic、PlayStation、Xbox 与 Switch 账号登录。",
    tip: "注意官方地址是 http:// 开头；若浏览器自动跳成 https 报错，手动改回 http 即可。",
  },
  {
    id: "infirmus",
    stepNo: "02",
    title: "底部输入框填入第一句拉丁密语",
    detail: "登录后在漫画页面最底部的文字框中粘贴下面这句密语并按回车提交，漫画内容会随之刷新变化。",
    code: "INFIRMUS",
  },
  {
    id: "flowers",
    stepNo: "03",
    title: "点齐漫画里的全部 12 朵隐藏花朵",
    detail:
      "逐格找出漫画中散落的 12 朵小花并点击（千万别漏掉最后一张麦斯威尔西装胸口别着的那朵玫瑰），点齐后页面会自动刷新。",
    tip: "老网页对单击有时不灵敏，没反应的话直接双击或换 Chrome / Edge 无痕窗口。",
  },
  {
    id: "smoke",
    stepNo: "04",
    title: "双击最后一格漫画里的烟雾",
    detail: "页面刷新后，找到最后一格漫画飘出的烟雾并双击，解锁下一段漫画与输入框。",
  },
  {
    id: "pulvis",
    stepNo: "05",
    title: "输入第二句密语，并点齐 6 个互动道具",
    detail:
      "在底部输入框粘贴下面这句拉丁密语回车后，依次点击漫画里的 6 个道具：图 1 威尔逊手中木棍 → 图 2 陷阱 → 图 3 两株浆果丛、营火、烹饪锅。",
    code: "PULVIS ET UMBRA SUMUS",
    tip: "意为「我们皆为尘埃与暗影」，注意单词之间保留空格。",
  },
  {
    id: "heir",
    stepNo: "06",
    title: "第二页按 H → E → I → R 顺序点亮 4 朵玫瑰",
    detail:
      "进入第二页后，观察外框竖排拼出的字母 C-H-A-R-L-I-E，严格按 H → E → I → R 的顺序依次点击对应位置的 4 朵玫瑰，立刻解锁「悲惨火把」皮肤！",
    tip: "拿到悲惨火把后，你才拥有进入下一步「米修斯远古解密」的入场火把资格。",
  },
];

export interface ChestItemOption {
  id: string;
  prefab: string;
  name: string;
  category: "fixed" | "animal" | "gem" | "plant" | "ruins";
  categoryLabel: string;
  fixedCount?: number;
  accent: string;
}

export const CHEST_ITEM_CATALOG: ChestItemOption[] = [
  { id: "cane", prefab: "cane", name: "步行手杖", category: "fixed", categoryLabel: "固定", fixedCount: 1, accent: "#e8b454" },
  { id: "thulecite", prefab: "thulecite", name: "铥矿", category: "ruins", categoryLabel: "远古", accent: "#f0c869" },
  { id: "nightmarefuel", prefab: "nightmarefuel", name: "噩梦燃料", category: "ruins", categoryLabel: "远古", accent: "#a87ce6" },
  { id: "purplegem", prefab: "purplegem", name: "紫宝石", category: "gem", categoryLabel: "宝石", accent: "#b774f2" },
  { id: "orangegem", prefab: "orangegem", name: "橙宝石", category: "gem", categoryLabel: "宝石", accent: "#f08c3a" },
  { id: "yellowgem", prefab: "yellowgem", name: "黄宝石", category: "gem", categoryLabel: "宝石", accent: "#f5d74b" },
  { id: "bee", prefab: "bee", name: "蜜蜂（活体）", category: "animal", categoryLabel: "小动物", fixedCount: 1, accent: "#f2c641" },
  { id: "butterfly", prefab: "butterfly", name: "蝴蝶（活体）", category: "animal", categoryLabel: "小动物", fixedCount: 1, accent: "#f0d98b" },
  { id: "rabbit", prefab: "rabbit", name: "兔子（活体）", category: "animal", categoryLabel: "小动物", fixedCount: 1, accent: "#d8c3a5" },
  { id: "crow", prefab: "crow", name: "乌鸦（活体）", category: "animal", categoryLabel: "小动物", fixedCount: 1, accent: "#94a3b8" },
  { id: "petals", prefab: "petals", name: "花瓣", category: "plant", categoryLabel: "植物", accent: "#f472b6" },
  { id: "carrot", prefab: "carrot", name: "胡萝卜", category: "plant", categoryLabel: "植物", accent: "#fb923c" },
  { id: "berries", prefab: "berries", name: "浆果", category: "plant", categoryLabel: "植物", accent: "#ef4444" },
];

export const DEFAULT_CHEST_SLOTS: { itemId: string; count: number }[] = [
  { itemId: "cane", count: 1 },
  { itemId: "thulecite", count: 3 },
  { itemId: "nightmarefuel", count: 4 },
  { itemId: "purplegem", count: 2 },
  { itemId: "bee", count: 1 },
  { itemId: "petals", count: 5 },
];

export const PERMANENT_BONUS_LINKS = [
  {
    title: "常驻 850 科雷点数",
    subtitle: "官方永久直领链接，登录科雷点开即到账",
    href: "https://accounts.klei.com/link/gimmepointsplz",
    badge: "+850 点数",
  },
  {
    title: "常驻 450 线轴",
    subtitle: "官方永久直领链接，直接入库编织皮肤",
    href: "https://accounts.klei.com/link/gimmesomespool",
    badge: "+450 线轴",
  },
  {
    title: "科雷奖励页 0 点数直兑",
    subtitle: "不定期上架温馨壁炉等 0 点数常驻免费皮肤",
    href: KLEI_REWARDS_URL,
    badge: "0 点数皮肤",
  },
];
