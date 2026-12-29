---
title: 导入本机存档教程
description: 图文演示如何在 GamePanel Desktop 中导入电脑原有的单机存档，支持新建房间一键带入、已有房间替换及手动选择本地存档文件。
---

想把电脑上原本单机玩了一半的世界搬进联机房间，不需要手动复制配置或改路径。GamePanel Desktop 会自动扫描本机常见游戏存档，并**只复制一份独立副本到房间目录，绝不会修改或覆盖你的原单机存档**。

![导入本机存档两条路径总览：新建房间直接带入或往已有房间导入](/docs/illustrations/import-save-flow.svg)

## 方式一：新建房间时直接导入（推荐）

如果还没有给这款游戏建联机房间，直接用本机存档建新房最省事：

1. 在左侧 **「我的房间」** 点击右上角 **「+ 新建房间」**，第 1 步选中对应游戏（如 Terraria、饥荒联机版、幻兽帕鲁、Minecraft）并点「下一步」。
2. 进入第 2 步 **「存档与配置」**，把「世界来源」切换到 **「本机存档」**。
3. 在自动扫描出的列表里**勾选你想继续玩的世界**，点「下一步」确认人数和端口后，点击 **「创建房间」** 即可带着原进度开服。

![新建房间第 2 步切换世界来源到「本机存档」并勾选已有世界](/docs/illustrations/import-save-create-room.svg)

> [!TIP]
> tModLoader 存档导入时会自动一并复制对应的 `.twld` 模组数据，并识别世界已使用的模组。

## 方式二：往已有房间导入 / 手动选择文件

如果你已经建好了房间，或者存档放在自定义目录（别人发来的存档文件），从房间「备份」页导入：

1. 进入目标房间，点击顶部 **「备份」** 标签页，点右上角 **「导入存档」**。
2. 在弹窗默认打开的 **「本机存档」** 标签页中，找到目标世界点击右侧 **「导入」**。
3. 如果列表里没有你要的存档，切到 **「选择本地文件」** 标签页，点击 **「浏览文件」** 手动选中存档文件或世界目录即可。

![进入房间「备份」页点击「导入存档」，支持自动扫描列表导入与手动浏览本地文件](/docs/illustrations/import-save-existing-room.svg)

> [!NOTE]
> 如果房间当前正在运行，不需要先手动停服：确认弹窗会提示 **「停止并导入」**，并默认勾选 **「操作前先自动备份当前进度」**，导入失败或想反悔都能随时回档。

## 没自动扫到存档？先看这 3 点

1. **游戏开启了 Steam 云存档（泰拉瑞亚最常见）**：把世界移到 Steam 云后，本地 `Worlds` 文件夹里会找不到 `.wld` 文件。进游戏在世界选择界面点一下云朵图标 **「移出云端」** 放回本地，回到 GamePanel 就能立刻扫到。
2. **存档不在系统默认位置**：切到方式二 **「导入存档 → 选择本地文件 → 浏览文件」** 手动选中即可；也可以在左侧 **「游戏库」** 点开对应游戏卡片，点 **「存档目录 → 更改」** 改成你的实际路径，之后每次都会自动扫描。
3. **导入后别忘了看一眼端口和房间名**：存档迁入后，房间「设置」页可随时修改密码、人数上限和游戏难度，保存后重新启动房间即可生效。

## 各游戏本机存档默认位置速查

手动「浏览文件」时，参考下表找到对应位置和需要选中的目标：

| 游戏 | 手动浏览时选中什么 | Windows 默认路径 | macOS 默认路径 |
|---|---|---|---|
| **Terraria** | 世界的 `.wld` 文件 | `文档\My Games\Terraria\Worlds` | `~/Library/Application Support/Terraria/Worlds` |
| **tModLoader** | 世界的 `.wld` 文件 | `文档\My Games\Terraria\tModLoader\Worlds` | `~/Library/Application Support/Terraria/tModLoader/Worlds` |
| **饥荒联机版（DST）** | 整个 `Cluster_x` 或 `Cloud_x` 文件夹 | `文档\Klei\DoNotStarveTogether`（或 Steam `userdata\<ID>\322330\remote`） | `~/Documents/Klei/DoNotStarveTogether` |
| **幻兽帕鲁（Palworld）** | 含 `Level.sav` 的世界文件夹 | `%LOCALAPPDATA%\Pal\Saved\SaveGames` | — |
| **Minecraft（我的世界）** | 含 `level.dat` 的世界文件夹 | `%APPDATA%\.minecraft\saves` | `~/Library/Application Support/minecraft/saves` |
