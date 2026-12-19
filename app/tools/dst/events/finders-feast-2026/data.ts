import rulesJson from "../../../../../public/tools/dst-finders-feast-rules.json";

export type QuestStatus = "unlocked" | "locked";

export interface MapTarget {
  /** Exact horizontal percentage (0-100) on Klei's 4000x4000 island map */
  x: number;
  /** Exact vertical percentage (0-100) on Klei's 4000x4000 island map */
  y: number;
  /** Optional short label (e.g. "先拿矿镐") */
  label?: string;
  /** Distinguish prerequisite tools (like Day 6 pickaxe) from main targets */
  kind?: "tool" | "target";
}

export interface DayQuest {
  day: number;
  dateLabel: string;
  status: QuestStatus;
  target: string;
  reward: string;
  note: string;
  /** Real official Klei reward skin icon from dontstarve.wiki.gg */
  rewardImage: string | null;
  /** Exact verified (x%, y%) targets on the full 4000x4000 Klei island map */
  targets: MapTarget[];
}

export interface KleiLink {
  id: string;
  title: string;
  tag: string;
  url: string;
}

interface RulesDayEntry {
  day: number;
  dateLabel: string;
  reward: string;
  target: string;
  note: string;
  rewardImage: string | null;
  targets: MapTarget[];
}

const UNLOCKED_DAYS: DayQuest[] = (rulesJson.days as RulesDayEntry[])
  .slice()
  .sort((a, b) => a.day - b.day)
  .map((entry) => ({
    day: entry.day,
    dateLabel: entry.dateLabel,
    status: "unlocked" as const,
    target: entry.target,
    reward: entry.reward,
    note: entry.note,
    rewardImage: entry.rewardImage,
    targets: entry.targets,
  }));

const latestUnlocked = UNLOCKED_DAYS[UNLOCKED_DAYS.length - 1];

export const EVENT_CONFIG = {
  id: "finders-feast-2026",
  periodLabel: "2026 冬季",
  totalDays: rulesJson.totalDays,
  unlockedDays: UNLOCKED_DAYS.length,
  latestDay: latestUnlocked?.day ?? 1,
  latestReward: latestUnlocked?.reward ?? "",
  radarVersion: rulesJson.radarVersion,
  officialUrl: "https://findersfeast.klei.com/",
  transactionsUrl: "https://accounts.klei.com/account/transactions",
  radarScriptUrl: "/tools/dst-finders-feast-radar.user.js",
  rulesJsonUrl: "/tools/dst-finders-feast-rules.json",
  bgmUrl: "/audio/dst/events/finders-feast-2026/bgm.mp3",
  officialScene: "/images/tools/dst/events/finders-feast-2026/hero-scene.jpg",
  fullMapImage: "/images/tools/dst/events/finders-feast-2026/full-map.jpg",
};

function buildMonthQuests(): DayQuest[] {
  const byDay = new Map<number, DayQuest>(UNLOCKED_DAYS.map((q) => [q.day, q]));
  const quests: DayQuest[] = [];
  for (let d = 1; d <= EVENT_CONFIG.totalDays; d++) {
    const unlocked = byDay.get(d);
    if (unlocked) {
      quests.push(unlocked);
    } else {
      quests.push({
        day: d,
        dateLabel: `12月${d}日`,
        status: "locked",
        target: "等待官方解锁",
        reward: "待公布",
        note: `12 月 ${d} 日官方解锁后，这里会第一时间更新点位与交互地图。`,
        rewardImage: null,
        targets: [],
      });
    }
  }
  return quests;
}

export const DAY_QUESTS: DayQuest[] = buildMonthQuests();

export const KLEI_LINKS: KleiLink[] = [
  { id: "feast", title: "寻宝盛宴活动页", tag: "每日主线", url: "https://findersfeast.klei.com/" },
  { id: "holidays2026", title: "2026 冬季盛宴隐藏礼链（+1,000 点数）", tag: "新 · 点数", url: "https://accounts.klei.com/link/HappyHolidays2026" },
  { id: "wintersale2026", title: "2026 Steam 冬促随机礼链（实测 +750 点数）", tag: "新 · 点数", url: "https://accounts.klei.com/link/WinterSale2026" },
  { id: "transactions", title: "科雷官方领奖记录", tag: "记录", url: "https://accounts.klei.com/account/transactions" },
  { id: "rewards", title: "科雷点数兑换皮肤", tag: "兑换中心", url: "https://accounts.klei.com/account/rewards" },
  { id: "newhome", title: "祝贺新家点数礼链（+1,000 点数）", tag: "点数", url: "https://accounts.klei.com/link/CongratsNewhome" },
  { id: "kleifest2026", title: "2026 科雷节订阅点数礼链（+1,013 点数）", tag: "点数", url: "https://accounts.klei.com/link/NewsletterKleiFest2026" },
  { id: "klei20years", title: "科雷 20 周年感谢点数礼链（+1,013 点数）", tag: "点数", url: "https://accounts.klei.com/link/ThankYouFor20Years" },
  { id: "anniv", title: "周年隐藏点数礼链（+1,700 点数）", tag: "点数", url: "https://accounts.klei.com/link/4e19872e-5277-9ed6-6527-63901d70d90b" },
  { id: "points", title: "gimmepointsplz 补给链（+850 点数）", tag: "点数", url: "https://accounts.klei.com/link/gimmepointsplz" },
  { id: "spool", title: "gimmesomespool 线轴链（+450 线轴）", tag: "线轴", url: "https://accounts.klei.com/link/gimmesomespool" },
  { id: "oni", title: "缺氧 2026 更新联动点数", tag: "联动", url: "https://accounts.klei.com/link/OxygenNotIncludedFreeUpdate2026" },
];
