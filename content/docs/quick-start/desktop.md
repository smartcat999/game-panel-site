---
title: 桌面端安装与配置
description: 在 Windows 或 macOS 电脑上通过国内直链安装 GamePanel Desktop，免登录、免 Docker 创建多人联机房间。
---

GamePanel Desktop 专为普通玩家设计：不需要安装 Docker、不需要敲命令行、不需要注册登录，双击运行即可在本机直接托管游戏服务端。

## 一、下载地址与系统要求

为保证国内用户高速稳定下载，安装包由官网同域直出（不暴露底层对象存储地址），同时保留 GitHub Releases 作为海外网络备用分流：

| 平台 | 系统要求 | 国内高速直链（推荐） | 海外备用分流 |
|---|---|---|---|
| **Windows (x64)** | Windows 10 / 11（内置 Edge WebView2） | [GamePanel-Desktop-windows-amd64.exe](https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-windows-amd64.exe) | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases) |
| **macOS (Apple Silicon)** | macOS 12+（M1 / M2 / M3 / M4） | [GamePanel-Desktop-darwin-arm64.dmg](https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-darwin-arm64.dmg) | [GitHub Releases](https://github.com/smartcat999/game-panel-lite/releases) |
| **SHA256 校验文件** | 校验安装包完整性 | [SHA256SUMS.txt](https://gamepanel.site/downloads/desktop/latest/SHA256SUMS.txt) | — |
| **WebView2 运行库** | 极少数精简版 Windows 缺失时安装 | [微软官方中文下载（国内可直连）](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/) | — |

> [!TIP]
> 当前公开版本暂未购置商业代码签名证书，首次安装运行可能触发系统安全提示（属正常现象）：
> - **Windows**：弹出「Windows 已保护你的电脑」时，点击 **「更多信息」→「仍要运行」** 即可继续安装。
> - **macOS**：拖入「应用程序」后首次打开如提示「无法验证开发者」，请右键应用图标选择 **「打开」**，或在「系统设置 → 隐私与安全性」底部点击 **「仍要打开」**。

## 二、首次启动、添加游戏与新建房间

1. **双击启动软件**：无需注册或登录账号，默认直接进入「我的房间」本地管理视图。

![GamePanel Desktop 我的房间主界面，支持多款游戏房间一键启停与常用房间快捷切换](/docs/screenshots/desktop-rooms-latest.jpg)

2. **自动扫描或一键下载专服**：在左侧 **「游戏库」** 中点击 **「+ 添加游戏」**，桌面端既会自动扫描本机 Steam 已安装的专服，也支持通过内置匿名 SteamCMD 一键下载并入库（顶部可自选 D 盘等下载位置，随时可在 **「设置 → 存储 → 管理」** 中跨盘无损迁移或清理专服）。

![GamePanel Desktop 游戏库界面，集中管理本机已添加的 Steam 专用服务端](/docs/screenshots/desktop-game-library.jpg)

![点击「添加游戏」自动扫描本机 Steam 目录，也支持从文件夹手动选择](/docs/screenshots/desktop-add-game-scan.jpg)

3. **三步新建联机房间**：回到「我的房间」点击右上角 **「+ 新建房间」**，按「选择游戏 → 存档与配置 → 启动设置」三步即可开服；如果想把电脑里原有的单机存档带进房间，可查看 [导入本机存档教程](/docs/operations/import-local-save)。

![GamePanel Desktop 新建房间向导，三步完成游戏选择、存档配置与启动设置](/docs/screenshots/desktop-create-room.jpg)

## 三、桌面端配置界面说明

桌面端采用单机轻量化布局，与网页端（Lite）的容器运维视图不同，聚焦开房核心操作：

| 标签页 | 主要功能 |
|---|---|
| **概览** | 启停房间、查看 CPU/内存占用、切换多网络联机地址、开启公网联机与底部实时终端抽屉 |
| **模组** | 搜索安装 Modrinth / Steam 创意工坊模组并可视化管理启用状态 |
| **文件** | 快速浏览、打开或编辑本机房间目录与游戏配置文件 |
| **备份** | 一键手动备份、定时快照、恢复历史存档，或直接导入本机 Steam 单机存档 |
| **日志** | 实时滚动查看服务端输出日志、按关键词筛选并直接发送管理员指令 |
| **设置** | 全中文表单调节房间名、端口、密码、人数上限、游戏倍率与预设模板，保存后自动写回游戏配置文件 |
| **左下角「设置」** | 管理账号、远程控制、外观、存储目录、网络代理（默认跟随系统代理）与诊断日志 |

![GamePanel Desktop 房间概览与底部实时终端抽屉，集中展示联机地址、可见范围与运行动态](/docs/screenshots/desktop-overview-terminal.jpg)

![GamePanel Desktop 房间日志与控制台界面，支持日志筛选与直接发送服务端指令](/docs/screenshots/desktop-console.jpg)

## 四、桌面端原生支持的游戏矩阵

GamePanel Desktop 原生内置 **17 款** 热门联机游戏的专用服务端支持（持续扩充中），均支持可视化参数表单、官方一键预设、端口冲突检查与 Windows 防火墙一键放行：

| 游戏 | 默认端口 | 支持平台 | 模组生态 | 开服指南 |
|---|---|---|---|---|
| Minecraft (Paper) | `25565/TCP` | Windows / macOS | Modrinth 插件商店 | [查看教程](/docs/games/minecraft) |
| 泰拉瑞亚 (Terraria) | `7777/TCP` | Windows / macOS | — | [查看教程](/docs/games/terraria-tmodloader) |
| tModLoader | `7777/TCP` | Windows / macOS | Steam 创意工坊 | [查看教程](/docs/games/terraria-tmodloader) |
| 饥荒联机版 (DST) | `10999/UDP` | Windows / macOS | Steam 创意工坊 | [查看教程](/docs/games/dst) |
| 幻兽帕鲁 (Palworld) | `8211/UDP` | Windows | Thunderstore 模组 | [查看教程](/docs/games/palworld) |
| 反恐精英 1.6 (CS 1.6) | `27015/UDP` | Windows / macOS | Metamod-R / AMXX / YaPB | [查看教程](/docs/games/counter-strike-16) |
| 夜族崛起 (V Rising) | `9876/UDP` | Windows | Thunderstore / BepInEx | [查看教程](/docs/games/v-rising) |
| 灵魂面甲 (Soulmask) | `8777/UDP` | Windows | Steam 创意工坊 | [查看教程](/docs/games/soulmask) |
| 英灵神殿 (Valheim) | `2456/UDP` | Windows | Thunderstore / BepInEx | [查看教程](/docs/games/valheim) |
| 七日杀 (7 Days to Die) | `26900/UDP+TCP` | Windows / macOS | 云端模组库 (`userdata/Mods`) | [查看教程](/docs/games/seven-days-to-die) |
| 僵尸毁灭工程 (Project Zomboid) | `16261–16262/UDP` | Windows / macOS | Steam 创意工坊 | [查看教程](/docs/games/project-zomboid) |
| 护核纪元 (Core Keeper) | `27015/UDP` | Windows | Thunderstore / BepInEx | [查看教程](/docs/games/core-keeper) |
| 幸福工厂 (Satisfactory) | `7777/UDP+TCP` | Windows | SML 模组库 | [查看教程](/docs/games/satisfactory) |
| 求生之路 2 (Left 4 Dead 2) | `27015/UDP` | Windows | Steam 创意工坊 (`.vpk`) | [查看教程](/docs/games/left-4-dead-2) |
| 腐蚀 (Rust) | `28015/UDP` | Windows | uMod / Oxide 插件 | [查看教程](/docs/games/rust) |
| 方舟：生存进化 (ARK) | `7777–7778/UDP` | Windows | Steam 创意工坊 | [查看教程](/docs/games/ark) |
| 反恐精英 2 (CS2) | `27015/UDP` | Windows | Metamod / CounterStrikeSharp | [查看教程](/docs/games/counter-strike-2) |

> [!TIP]
> 标为仅限 Windows 的游戏是因为官方 Steam 专用服务端未提供 macOS 原生版本；如在 macOS 或 Linux 上托管这些游戏，推荐使用 [Linux / NAS 部署（GamePanel Lite）](/docs/quick-start/lite-deploy)。

## 五、专服多盘存储与跨盘迁移

不少热门游戏专服体积都在 **5–15 GB**（如求生之路 2 约 9 GB、僵毁约 6.7 GB、灵魂面甲约 5.5 GB），为避免把系统 C 盘撑满，桌面端提供了完整的多盘下载与无损迁移能力：

1. **下载前自选硬盘**：在 **「游戏库 → + 添加游戏」** 弹窗顶部可直接切换或新增 **「专服下载位置」**（如 `D:\GamePanel`），后续通过内置匿名 SteamCMD 安装的专服都会直接写入该目录。
2. **随时一键跨盘迁移**：打开左下角 **「设置 → 存储 → 管理」** 进入 **「专服存储总览」**：
   - 顶部彩色分段条直观展示已安装各款专服的空间占用与当前路径；
   - 点击任意专服右侧的 **「迁移」**，弹窗会自动扫描本机其他可用磁盘并实时校验剩余空间（空间不足的盘会直接标红拦截），确认后支持随时悬停取消；
   - 迁移完成后会自动同步 **游戏库路径** 以及所有**已停服房间**的启动路径，无需重新创建房间或重新导入存档。
3. **安全清理释放空间**：不再游玩的专服点击 **「清理」** 并经气泡二次确认即可安全删除专服文件（不会误删你的房间存档备份）。

![GamePanel Desktop 专服存储总览弹窗：支持按盘符查看空间占用、新增默认下载目录以及校验剩余空间后一键跨盘迁移](/docs/screenshots/desktop-server-storage-migrate.jpg)

## 六、复制联机地址并放行端口

1. **选择当前网络**：在房间「概览」的「联机地址」行，桌面端会自动识别本机局域网、`EasyTier`、`蒲公英`、`Radmin VPN`、`Tailscale`、`ZeroTier` 及 `公网 IPv6` 地址。
2. **一键放行 Windows 防火墙**：若地址旁出现黄色「放行端口」按钮，点一下即可自动添加入站放行规则。
3. **一键复制进服**：点击地址自动复制连接地址或直连指令，发给朋友即可加入。

![房间概览中的联机网络切换菜单，支持局域网与 Tailscale 等组网网卡切换、防火墙状态查看与直连引导](/docs/screenshots/desktop-network-menu-latest.jpg)

> [!NOTE]
> 需要与外地朋友免费联机，请前往 [虚拟局域网组网](/docs/networking/mesh-vpn) 获取国内可直连的 EasyTier / 蒲公英 / Radmin VPN 下载与配置步骤。
