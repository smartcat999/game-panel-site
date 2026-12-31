export type GameCategory = "all" | "survival" | "sandbox" | "fps" | "simulation";

export interface SupportedGameItem {
  id: string;
  name: string;
  enName: string;
  category: Exclude<GameCategory, "all">;
  hasMods: boolean;
  docHref?: string;
}

export const SUPPORTED_GAME_CATEGORIES: Array<{ id: GameCategory; label: string }> = [
  { id: "all", label: "全部 42 款" },
  { id: "survival", label: "生存合作" },
  { id: "sandbox", label: "沙盒建造" },
  { id: "fps", label: "射击竞技" },
  { id: "simulation", label: "模拟策略" },
];

export const ALL_SUPPORTED_GAMES: SupportedGameItem[] = [
  { id: "minecraft-paper", name: "Minecraft Paper / 原版", enName: "Minecraft Paper", category: "sandbox", hasMods: true, docHref: "/docs/games/minecraft" },
  { id: "minecraft-fabric", name: "Minecraft Fabric", enName: "Minecraft Fabric", category: "sandbox", hasMods: true, docHref: "/docs/games/minecraft" },
  { id: "minecraft-forge", name: "Minecraft Forge", enName: "Minecraft Forge", category: "sandbox", hasMods: true, docHref: "/docs/games/minecraft" },
  { id: "minecraft-neoforge", name: "Minecraft NeoForge", enName: "Minecraft NeoForge", category: "sandbox", hasMods: true, docHref: "/docs/games/minecraft" },
  { id: "minecraft-bedrock", name: "Minecraft 基岩版", enName: "Minecraft Bedrock", category: "sandbox", hasMods: false, docHref: "/docs/games/minecraft" },
  { id: "palworld-dedicated", name: "幻兽帕鲁", enName: "Palworld", category: "survival", hasMods: true, docHref: "/docs/games/palworld" },
  { id: "dont-starve-together", name: "饥荒联机版", enName: "Don't Starve Together", category: "survival", hasMods: true, docHref: "/docs/games/dst" },
  { id: "terraria-vanilla", name: "泰拉瑞亚原版", enName: "Terraria", category: "sandbox", hasMods: false, docHref: "/docs/games/terraria-tmodloader" },
  { id: "terraria-tmodloader", name: "泰拉瑞亚 tModLoader", enName: "tModLoader", category: "sandbox", hasMods: true, docHref: "/docs/games/terraria-tmodloader" },
  { id: "project-zomboid", name: "僵尸毁灭工程", enName: "Project Zomboid", category: "survival", hasMods: true, docHref: "/docs/games/project-zomboid" },
  { id: "seven-days-to-die", name: "七日杀", enName: "7 Days to Die", category: "survival", hasMods: true, docHref: "/docs/games/seven-days-to-die" },
  { id: "valheim-dedicated", name: "英灵神殿", enName: "Valheim", category: "survival", hasMods: true, docHref: "/docs/games/valheim" },
  { id: "core-keeper", name: "护核纪元", enName: "Core Keeper", category: "sandbox", hasMods: true, docHref: "/docs/games/core-keeper" },
  { id: "satisfactory-dedicated", name: "幸福工厂", enName: "Satisfactory", category: "sandbox", hasMods: true, docHref: "/docs/games/satisfactory" },
  { id: "left-4-dead-2", name: "求生之路 2", enName: "Left 4 Dead 2", category: "survival", hasMods: true, docHref: "/docs/games/left-4-dead-2" },
  { id: "counter-strike-2", name: "反恐精英 2", enName: "Counter-Strike 2", category: "fps", hasMods: true, docHref: "/docs/games/counter-strike-2" },
  { id: "counter-strike-16", name: "反恐精英 1.6", enName: "Counter-Strike 1.6", category: "fps", hasMods: true, docHref: "/docs/games/counter-strike-16" },
  { id: "rust-dedicated", name: "腐蚀 Rust", enName: "Rust", category: "survival", hasMods: true, docHref: "/docs/games/rust" },
  { id: "factorio-dedicated", name: "异星工厂", enName: "Factorio", category: "sandbox", hasMods: true },
  { id: "ark-survival-evolved", name: "方舟：生存进化", enName: "ARK: Survival Evolved", category: "survival", hasMods: true, docHref: "/docs/games/ark" },
  { id: "garrys-mod", name: "盖瑞模组", enName: "Garry's Mod", category: "sandbox", hasMods: true, docHref: "/docs/games/garrys-mod" },
  { id: "unturned-dedicated", name: "未转变者", enName: "Unturned", category: "survival", hasMods: true },
  { id: "ets2-dedicated", name: "欧洲卡车模拟 2", enName: "Euro Truck Simulator 2", category: "simulation", hasMods: false },
  { id: "soulmask-dedicated", name: "灵魂面甲", enName: "Soulmask", category: "survival", hasMods: true, docHref: "/docs/games/soulmask" },
  { id: "enshrouded-dedicated", name: "雾锁王国", enName: "Enshrouded", category: "survival", hasMods: false, docHref: "/docs/games/enshrouded" },
  { id: "vrising-dedicated", name: "夜族崛起", enName: "V Rising", category: "survival", hasMods: true, docHref: "/docs/games/v-rising" },
  { id: "necesse-dedicated", name: "奈斯启示录", enName: "Necesse", category: "sandbox", hasMods: true },
  { id: "sons-of-the-forest", name: "森林之子", enName: "Sons of the Forest", category: "survival", hasMods: true },
  { id: "abiotic-factor", name: "非生物因素", enName: "Abiotic Factor", category: "survival", hasMods: false },
  { id: "conan-exiles", name: "流放者柯南", enName: "Conan Exiles", category: "survival", hasMods: true },
  { id: "vintage-story", name: "复古物语", enName: "Vintage Story", category: "sandbox", hasMods: true },
  { id: "eco-server", name: "生态 Eco", enName: "Eco", category: "simulation", hasMods: true },
  { id: "barotrauma", name: "潜渊症", enName: "Barotrauma", category: "survival", hasMods: true },
  { id: "icarus-dedicated", name: "翼星求生", enName: "Icarus", category: "survival", hasMods: false },
  { id: "scum-dedicated", name: "人渣 SCUM", enName: "SCUM", category: "survival", hasMods: false },
  { id: "mindustry", name: "像素工厂", enName: "Mindustry", category: "simulation", hasMods: true },
  { id: "openttd", name: "运输大亨", enName: "OpenTTD", category: "simulation", hasMods: false },
  { id: "ats-dedicated", name: "美国卡车模拟", enName: "American Truck Simulator", category: "simulation", hasMods: false },
  { id: "arma-reforger", name: "武装突袭：重铸者", enName: "Arma Reforger", category: "fps", hasMods: false },
  { id: "starbound", name: "星界边境", enName: "Starbound", category: "sandbox", hasMods: true },
  { id: "dayz", name: "DayZ 末日生存", enName: "DayZ", category: "survival", hasMods: true },
  { id: "arma3", name: "武装突袭 3", enName: "Arma 3", category: "fps", hasMods: true },
];
