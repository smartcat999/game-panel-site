export type GameToolId = "palworld" | "seven-days-to-die" | "soulmask" | "minecraft";

export interface GameConfigState {
  serverName: string;
  password: string;
  maxPlayers: number;
  port: number;
  modHeavy: boolean;
  // Palworld
  palExpRate: number;
  palCaptureRate: number;
  palDropRate: number;
  palEggHours: number;
  palDeathPenalty: "None" | "Item" | "ItemAndEquipment" | "All";
  palBaseCampMax: number;
  palInvader: boolean;
  palPvP: boolean;
  // 7 Days to Die
  sdDifficulty: number;
  sdDayLength: number;
  sdXpMultiplier: number;
  sdLootAbundance: number;
  sdBloodMoonFreq: number;
  sdBloodMoonCount: number;
  sdDropOnDeath: number;
  sdEacEnabled: boolean;
  // Soulmask
  smQueryPort: number;
  smAdminPassword: string;
  smBackupMinutes: number;
  smSaveMinutes: number;
  smPreset: "casual" | "standard" | "boosted";
  // Minecraft
  mcGamemode: "survival" | "creative" | "adventure";
  mcDifficulty: "peaceful" | "easy" | "normal" | "hard";
  mcOnlineMode: boolean;
  mcPvp: boolean;
  mcViewDistance: number;
  mcSimDistance: number;
  mcWhitelist: boolean;
}

export interface GameToolMeta {
  id: GameToolId;
  name: string;
  englishName: string;
  fileName: string;
  filePathHint: string;
  docHref: string;
  portsSummary: (s: GameConfigState) => string;
  presets: Array<{ id: string; label: string; apply: Partial<GameConfigState> }>;
}

export interface HardwareEstimate {
  dedicatedRamGB: number;
  cohostRamGB: number;
  cpuCores: number;
  uploadMbps: number;
  memoryNote: string;
}

export const DEFAULT_CONFIG_STATE: GameConfigState = {
  serverName: "GamePanel 好友联机服",
  password: "",
  maxPlayers: 8,
  port: 8211,
  modHeavy: false,
  palExpRate: 1.5,
  palCaptureRate: 1.5,
  palDropRate: 2.0,
  palEggHours: 2,
  palDeathPenalty: "None",
  palBaseCampMax: 128,
  palInvader: true,
  palPvP: false,
  sdDifficulty: 2,
  sdDayLength: 60,
  sdXpMultiplier: 150,
  sdLootAbundance: 150,
  sdBloodMoonFreq: 7,
  sdBloodMoonCount: 8,
  sdDropOnDeath: 0,
  sdEacEnabled: false,
  smQueryPort: 27015,
  smAdminPassword: "",
  smBackupMinutes: 30,
  smSaveMinutes: 10,
  smPreset: "casual",
  mcGamemode: "survival",
  mcDifficulty: "normal",
  mcOnlineMode: true,
  mcPvp: true,
  mcViewDistance: 10,
  mcSimDistance: 8,
  mcWhitelist: false,
};

export const GAME_TOOL_LIST: GameToolMeta[] = [
  {
    id: "palworld",
    name: "幻兽帕鲁",
    englishName: "Palworld",
    fileName: "PalWorldSettings.ini",
    filePathHint: "Pal/Saved/Config/WindowsServer/PalWorldSettings.ini",
    docHref: "/docs/games/palworld",
    portsSummary: (s) => `UDP ${s.port}（游戏端口）`,
    presets: [
      {
        id: "pal-cozy",
        label: "好友休闲（不掉落·快孵蛋）",
        apply: {
          port: 8211,
          maxPlayers: 8,
          palExpRate: 2.0,
          palCaptureRate: 2.0,
          palDropRate: 2.0,
          palEggHours: 1,
          palDeathPenalty: "None",
          palInvader: false,
          palPvP: false,
        },
      },
      {
        id: "pal-official",
        label: "官方标准倍率",
        apply: {
          port: 8211,
          maxPlayers: 16,
          palExpRate: 1.0,
          palCaptureRate: 1.0,
          palDropRate: 1.0,
          palEggHours: 72,
          palDeathPenalty: "All",
          palInvader: true,
          palPvP: false,
        },
      },
    ],
  },
  {
    id: "seven-days-to-die",
    name: "七日杀",
    englishName: "7 Days to Die",
    fileName: "serverconfig.xml",
    filePathHint: "服务端根目录 / serverconfig.xml",
    docHref: "/docs/games/seven-days-to-die",
    portsSummary: (s) => `TCP ${s.port} + UDP ${s.port}-${s.port + 2}`,
    presets: [
      {
        id: "7d-friends",
        label: "朋友开荒（150% 经验物资·不掉落）",
        apply: {
          port: 26900,
          maxPlayers: 8,
          sdDifficulty: 2,
          sdDayLength: 60,
          sdXpMultiplier: 150,
          sdLootAbundance: 150,
          sdBloodMoonFreq: 7,
          sdBloodMoonCount: 8,
          sdDropOnDeath: 0,
          sdEacEnabled: false,
        },
      },
      {
        id: "7d-hardcore",
        label: "高难尸潮（战士·16 只血月）",
        apply: {
          port: 26900,
          maxPlayers: 8,
          sdDifficulty: 3,
          sdDayLength: 50,
          sdXpMultiplier: 100,
          sdLootAbundance: 100,
          sdBloodMoonFreq: 7,
          sdBloodMoonCount: 16,
          sdDropOnDeath: 2,
          sdEacEnabled: true,
        },
      },
    ],
  },
  {
    id: "soulmask",
    name: "灵魂面甲",
    englishName: "Soulmask",
    fileName: "soulmask-launch.txt",
    filePathHint: "WSServer.exe 启动参数（可直接填入面板）",
    docHref: "/docs/games/soulmask",
    portsSummary: (s) => `UDP ${s.port}（游戏）+ UDP ${s.smQueryPort}（Steam 查询）`,
    presets: [
      {
        id: "sm-casual",
        label: "好友休闲开荒（2x 经验采集）",
        apply: {
          port: 8777,
          smQueryPort: 27015,
          maxPlayers: 8,
          smBackupMinutes: 30,
          smSaveMinutes: 10,
          smPreset: "casual",
        },
      },
      {
        id: "sm-standard",
        label: "官方标准体验",
        apply: {
          port: 8777,
          smQueryPort: 27015,
          maxPlayers: 16,
          smBackupMinutes: 30,
          smSaveMinutes: 15,
          smPreset: "standard",
        },
      },
    ],
  },
  {
    id: "minecraft",
    name: "我的世界",
    englishName: "Minecraft Java",
    fileName: "server.properties",
    filePathHint: "服务端根目录 / server.properties",
    docHref: "/docs/games/minecraft",
    portsSummary: (s) => `TCP ${s.port}（Java 版默认端口）`,
    presets: [
      {
        id: "mc-friends",
        label: "好友原版生存（视距 10）",
        apply: {
          port: 25565,
          maxPlayers: 10,
          mcGamemode: "survival",
          mcDifficulty: "normal",
          mcOnlineMode: true,
          mcPvp: true,
          mcViewDistance: 10,
          mcSimDistance: 8,
          mcWhitelist: false,
        },
      },
      {
        id: "mc-modpack",
        label: "大型整合包优化（视距 8·模拟 6）",
        apply: {
          port: 25565,
          maxPlayers: 8,
          modHeavy: true,
          mcGamemode: "survival",
          mcDifficulty: "normal",
          mcOnlineMode: false,
          mcPvp: false,
          mcViewDistance: 8,
          mcSimDistance: 6,
          mcWhitelist: true,
        },
      },
    ],
  },
];

export function defaultPortForGame(game: GameToolId): number {
  switch (game) {
    case "palworld":
      return 8211;
    case "seven-days-to-die":
      return 26900;
    case "soulmask":
      return 8777;
    case "minecraft":
      return 25565;
  }
}

export function estimateHardware(game: GameToolId, s: GameConfigState): HardwareEstimate {
  const players = Math.max(1, Math.min(64, s.maxPlayers || 8));
  const modFactor = s.modHeavy ? 1.35 : 1.0;

  switch (game) {
    case "palworld": {
      const base = Math.ceil((8 + players * 0.75) * modFactor);
      const dedicatedRamGB = Math.max(12, base);
      return {
        dedicatedRamGB,
        cohostRamGB: Math.max(24, dedicatedRamGB + 10),
        cpuCores: players > 12 ? 6 : 4,
        uploadMbps: Math.max(4, Math.ceil(players * 0.7)),
        memoryNote:
          "幻兽帕鲁 UE5 专服长时间运行易涨内存；若本机仅 16 GB 物理内存且一边开服一边玩，建议在非系统盘设置 16–24 GB 虚拟内存并开启定时备份重启。",
      };
    }
    case "seven-days-to-die": {
      const base = Math.ceil((5 + players * 0.6) * modFactor);
      const dedicatedRamGB = Math.max(8, base);
      return {
        dedicatedRamGB,
        cohostRamGB: Math.max(16, dedicatedRamGB + 8),
        cpuCores: players > 8 ? 6 : 4,
        uploadMbps: Math.max(3, Math.ceil(players * 0.55)),
        memoryNote:
          "首次随机地图（RWG）生成阶段 CPU 与内存峰值较高，约需 1–3 分钟，属于正常建图过程，请勿中途强杀进程。",
      };
    }
    case "soulmask": {
      const base = Math.ceil((10 + players * 0.7) * modFactor);
      const dedicatedRamGB = Math.max(12, base);
      return {
        dedicatedRamGB,
        cohostRamGB: Math.max(24, dedicatedRamGB + 10),
        cpuCores: players > 12 ? 6 : 4,
        uploadMbps: Math.max(5, Math.ceil(players * 0.85)),
        memoryNote:
          "灵魂面甲启动需完整挂载世界区块，16 GB 机器一边开服一边进游戏较紧，建议关闭浏览器并配置 16 GB 以上虚拟内存；进服瞬时同步流量较大，推荐开启 QUIC 通道。",
      };
    }
    case "minecraft": {
      const viewPenalty = Math.max(0, s.mcViewDistance - 8) * 0.4;
      const base = Math.ceil((2.5 + players * 0.25 + viewPenalty) * (s.modHeavy ? 1.8 : 1.0));
      const dedicatedRamGB = Math.max(4, base);
      return {
        dedicatedRamGB,
        cohostRamGB: Math.max(12, dedicatedRamGB + 6),
        cpuCores: s.modHeavy || players > 12 ? 4 : 2,
        uploadMbps: Math.max(2, Math.ceil(players * 0.4)),
        memoryNote:
          "Java 版对单核主频更敏感；整合包联机将视距（view-distance）控制在 8–10、模拟距离控制在 6–8 可大幅减少区块卡顿。",
      };
    }
  }
}

function escapeIniQuoted(v: string): string {
  return v.replaceAll("\\", "\\\\").replaceAll('"', '\\"').replaceAll("\n", " ");
}

function escapeXmlAttr(v: string): string {
  return v
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function fmtFloat(n: number): string {
  return Number.isFinite(n) ? n.toFixed(6) : "1.000000";
}

export function generateConfigOutput(game: GameToolId, s: GameConfigState): string {
  const name = (s.serverName || "GamePanel Server").trim();
  const pwd = s.password.trim();

  switch (game) {
    case "palworld": {
      const entries = [
        `Difficulty=None`,
        `DayTimeSpeedRate=1.000000`,
        `NightTimeSpeedRate=1.000000`,
        `ExpRate=${fmtFloat(s.palExpRate)}`,
        `PalCaptureRate=${fmtFloat(s.palCaptureRate)}`,
        `CollectionDropRate=${fmtFloat(s.palDropRate)}`,
        `PalEggDefaultHatchingTime=${fmtFloat(s.palEggHours)}`,
        `DeathPenalty=${s.palDeathPenalty}`,
        `bEnablePlayerToPlayerDamage=${s.palPvP ? "True" : "False"}`,
        `bEnableInvaderEnemy=${s.palInvader ? "True" : "False"}`,
        `BaseCampMaxNum=${Math.max(16, s.palBaseCampMax)}`,
        `ServerPlayerMaxNum=${Math.max(1, Math.min(32, s.maxPlayers))}`,
        `ServerName="${escapeIniQuoted(name)}"`,
        `ServerDescription="Powered by GamePanel Desktop"`,
        `ServerPassword="${escapeIniQuoted(pwd)}"`,
        `PublicPort=${s.port}`,
        `RCONEnabled=False`,
      ];
      return `[/Script/Pal.PalGameWorldSettings]\nOptionSettings=(${entries.join(",")})\n`;
    }

    case "seven-days-to-die":
      return `<?xml version="1.0"?>
<ServerSettings>
  <property name="ServerName"              value="${escapeXmlAttr(name)}" />
  <property name="ServerDescription"       value="Powered by GamePanel Desktop" />
  <property name="ServerPassword"          value="${escapeXmlAttr(pwd)}" />
  <property name="ServerPort"              value="${s.port}" />
  <property name="ServerMaxPlayerCount"    value="${Math.max(1, Math.min(32, s.maxPlayers))}" />
  <property name="ServerVisibility"        value="2" />
  <property name="GameWorld"               value="Navezgane" />
  <property name="GameName"                value="FriendsSave" />
  <property name="GameDifficulty"          value="${s.sdDifficulty}" />
  <property name="DayNightLength"          value="${s.sdDayLength}" />
  <property name="XPMultiplier"            value="${s.sdXpMultiplier}" />
  <property name="LootAbundance"           value="${s.sdLootAbundance}" />
  <property name="BloodMoonFrequency"      value="${s.sdBloodMoonFreq}" />
  <property name="BloodMoonEnemyCount"     value="${s.sdBloodMoonCount}" />
  <property name="DropOnDeath"             value="${s.sdDropOnDeath}" />
  <property name="EACEnabled"              value="${s.sdEacEnabled ? "true" : "false"}" />
  <property name="Crossplay"               value="false" />
</ServerSettings>
`;

    case "soulmask": {
      const presetNote =
        s.smPreset === "casual"
          ? "# 推荐系数（游戏内 GM / GameXishu）：经验 2.0x · 采集 2.0x · 死亡不掉装备"
          : s.smPreset === "boosted"
            ? "# 推荐系数（游戏内 GM / GameXishu）：经验 3.0x · 采集 3.0x · 制作加速 2.0x"
            : "# 推荐系数：官方默认 1.0x 生存体验";
      const args = [
        `WSServer.exe Level01_Main -server -log`,
        `-ServerName="${escapeIniQuoted(name)}"`,
        `-MaxPlayers=${Math.max(1, Math.min(50, s.maxPlayers))}`,
        `-Port=${s.port}`,
        `-QueryPort=${s.smQueryPort}`,
        `-backup=${Math.max(5, s.smBackupMinutes) * 60}`,
        `-saving=${Math.max(1, s.smSaveMinutes) * 60}`,
      ];
      if (pwd) args.push(`-PSW="${escapeIniQuoted(pwd)}"`);
      if (s.smAdminPassword.trim()) {
        args.push(`-adminpsw="${escapeIniQuoted(s.smAdminPassword.trim())}"`);
      }
      return `${presetNote}\n# 将以下启动参数填入启动脚本或直接在 GamePanel Desktop 中一键配置：\n\n${args.join(" ")}\n`;
    }

    case "minecraft":
      return `# Minecraft Java Edition server.properties
# Generated by GamePanel (https://gamepanel.site/tools/server-config)
motd=${name.replaceAll("\n", " ")}
server-port=${s.port}
max-players=${Math.max(1, Math.min(100, s.maxPlayers))}
gamemode=${s.mcGamemode}
difficulty=${s.mcDifficulty}
online-mode=${s.mcOnlineMode ? "true" : "false"}
pvp=${s.mcPvp ? "true" : "false"}
view-distance=${Math.max(4, Math.min(24, s.mcViewDistance))}
simulation-distance=${Math.max(4, Math.min(16, s.mcSimDistance))}
white-list=${s.mcWhitelist ? "true" : "false"}
enforce-whitelist=${s.mcWhitelist ? "true" : "false"}
allow-flight=true
enable-command-block=true
`;
  }
}
