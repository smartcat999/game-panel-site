---
title: 导入本机存档教程
description: 演示如何在 GamePanel Desktop 中导入电脑原有的单机存档，支持新建房间一键带入、已有房间替换及手动选择本地存档文件。
---

把电脑里单机玩了一半的世界搬进联机房间，不需要手动改配置文件。GamePanel Desktop 会自动扫描常见游戏存档，导入时**只复制一份副本到独立房间目录，不会改动或覆盖原单机存档**。

| 当前情况 | 操作入口 |
|---|---|
| **还没建房间**（推荐） | 看下方 **方式一**：新建房间第 2 步直接勾选本机存档 |
| **已有房间** / **手动选文件** | 看下方 **方式二**：进房间「备份」页点击「导入存档」 |

## 方式一：新建房间时直接导入

1. 在左侧 **「我的房间」** 点击右上角 **「+ 新建房间」**，第 1 步选好游戏点「下一步」。
2. 进入第 2 步 **「存档与配置」**，将「世界来源」切到 **「本机存档」**。
3. 在扫描出的列表里勾选要导入的世界，点「下一步」确认端口和人数，再点 **「创建房间」** 即可。

![新建房间第 2 步「存档与配置」界面，将世界来源切至「本机存档」并勾选已有世界](/docs/screenshots/desktop-import-save-create.png)

> [!TIP]
> tModLoader 存档导入时会自动一并复制对应的 `.twld` 文件，并识别世界使用过的模组。

## 方式二：往已有房间导入 / 手动选择本地文件

1. 进入目标房间，切到顶部 **「备份」** 标签页，点击右上角 **「导入存档」**。
2. 在弹窗的 **「本机历史存档」** 标签里，找到对应世界点右侧 **「导入」** 即可。

![房间「备份」页点击「导入存档」后，可在「本机历史存档」列表中直接一键导入](/docs/screenshots/desktop-import-save-modal-local.png)

3. 如果列表里没有自动扫到（例如自定义目录或别人发来的存档），切到 **「选择本地文件」** 标签，点 **「浏览文件」** 手动选中存档文件或世界目录。

![在「导入存档」弹窗切换至「选择本地文件」，点击「浏览文件」手动指定存档路径](/docs/screenshots/desktop-import-save-modal-file.png)

> [!NOTE]
> 房间运行中也可以直接点导入：确认弹窗会提示 **「停止并导入」**，并默认勾选 **「操作前先自动备份当前进度」**，不用担心覆盖后无法回档。

## 没自动扫到存档？排查这 3 点

1. **开启了 Steam 云存档（泰拉瑞亚最常见）**：世界存到 Steam 云后，本地 `Worlds` 文件夹里会找不到 `.wld`。进游戏在世界列表点云朵图标 **「移出云端」** 放回本地，回到软件即可扫到。
2. **存档不在系统默认位置**：可以直接用方式二 **「选择本地文件 → 浏览文件」** 手动选中；或者去左侧 **「游戏库」** 点开游戏卡片，点击 **「存档目录 → 更改」** 改成你的实际路径，之后每次都能自动扫描。
3. **导入后调整房间配置**：存档迁入后，房间「设置」页可以随时改密码、人数上限和难度，保存后重启房间生效。

## 各游戏本机存档默认位置速查

手动「浏览文件」时，参考下表找到存档位置及需要选中的目标：

| 游戏 | 手动浏览时选中什么 | Windows 默认路径 | macOS 默认路径 |
|---|---|---|---|
| **Terraria** | 世界的 `.wld` 文件 | `文档\My Games\Terraria\Worlds` | `~/Library/Application Support/Terraria/Worlds` |
| **tModLoader** | 世界的 `.wld` 文件 | `文档\My Games\Terraria\tModLoader\Worlds` | `~/Library/Application Support/Terraria/tModLoader/Worlds` |
| **饥荒联机版（DST）** | 整个 `Cluster_x` 或 `Cloud_x` 文件夹 | `文档\Klei\DoNotStarveTogether`（或 Steam `userdata\<ID>\322330\remote`） | `~/Documents/Klei/DoNotStarveTogether` |
| **幻兽帕鲁（Palworld）** | 含 `Level.sav` 的世界文件夹 | `%LOCALAPPDATA%\Pal\Saved\SaveGames` | — |
| **Minecraft（我的世界）** | 含 `level.dat` 的世界文件夹 | `%APPDATA%\.minecraft\saves` | `~/Library/Application Support/minecraft/saves` |
| **夜族崛起（V Rising）** | 含 `StartDate.json` 或 `.save.gz` 的存档文件夹 | `%USERPROFILE%\AppData\LocalLow\Stunlock Studios\VRising\CloudSaves` | — |
| **灵魂面甲（Soulmask）** | 含 `world.db` 的世界文件夹 | `%LOCALAPPDATA%\WS` | — |
| **英灵神殿（Valheim）** | 世界的 `.fwl` 文件（自动带入同名 `.db`） | `%USERPROFILE%\AppData\LocalLow\IronGate\Valheim\worlds_local` | `~/Library/Application Support/unity.IronGate.Valheim/worlds_local` |
| **七日杀（7 Days to Die）** | 含 `main.ttw` 的存档文件夹 | `%APPDATA%\7DaysToDie\Saves` | `~/Library/Application Support/7DaysToDie/Saves` |
| **僵尸毁灭工程（Project Zomboid）** | 含 `map_ver.bin` 或 `players.db` 的存档文件夹 | `%USERPROFILE%\Zomboid\Saves` | `~/Zomboid/Saves` |
| **护核纪元（Core Keeper）** | 世界的 `.world.gzip` 文件 | `%USERPROFILE%\AppData\LocalLow\Pugstorm\Core Keeper\worlds` | — |
| **幸福工厂（Satisfactory）** | 工厂存档 `.sav` 文件 | `%LOCALAPPDATA%\FactoryGame\Saved\SaveGames` | — |
| **腐蚀（Rust）** | 地图存档 `.sav` 文件 | 服务端安装目录 `server\rust` | — |
| **方舟：生存进化（ARK）** | 地图存档 `.ark` 文件 | 服务端安装目录 `ShooterGame\Saved\SavedArks` | — |
