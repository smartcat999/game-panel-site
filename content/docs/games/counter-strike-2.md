---
title: 反恐精英 2（CS2）
description: 反恐精英 2（CS2）专服本地入库、经典竞技/搭档/死斗模式与创意工坊地图配置、GSLT 令牌说明、游戏内控制台 connect 直连及 Source RCON 对局控制教程。
---

反恐精英 2（Counter-Strike 2 / CS2）专用服务端直接内置在 Steam 免费游戏本体（AppID `730`）中，支持 **5v5 竞技、2v2 搭档、休闲与死斗** 等官方模式以及 Steam 创意工坊地图。GamePanel Desktop 已内置 Windows 原生防闪退启动、实时 `console.log` 日志追踪、Source RCON 对局快捷操作（结束热身 / 重开对局 / 公告 / 踢人）以及 Metamod / CounterStrikeSharp 插件支持。

## 一、硬件、前置条件与端口建议

- **前置安装（重要）**：由于 Valve 规定 CS2（AppID `730`，约 **35–45 GB**）需登录免费 Steam 账号下载，请先在 **本机 Steam 客户端免费安装 Counter-Strike 2**；安装完成后，GamePanel Desktop 会在 **「游戏库 → + 添加游戏」** 中自动扫描识别 `cs2.exe`，无需重复下载第二份。
- **内存要求**：常规 10 人竞技房间占用约 **1.5–3 GB 内存**，同机开服并游玩建议 **16 GB 及以上内存**。
- **支持平台**：桌面端支持 **Windows**（官方未提供 macOS 原生 CS2 服务端）；Linux / NAS 部署请使用 [GamePanel Lite](/docs/quick-start/lite-deploy)。
- **默认端口**：
  - `27015 (UDP)`：游戏联机主端口（局域网 / 组网 / 公网中继直连使用）。
  - `27015 (TCP)`：Source RCON 管理端口（供面板本地重开对局、结束热身、广播与停服）。
  - `27020 (UDP)`：GOTV 观战与录像端口（可选）。

## 二、快速入库与新建房间

1. 确保本机 Steam 已安装免费版 **Counter-Strike 2**。
2. 打开 GamePanel Desktop 左侧 **「游戏库 → + 添加游戏」**，桌面端会自动扫描 Steam 库并识别 `反恐精英 2 (CS2)`，点击一键添加入库（也可手动选择 `Counter-Strike Global Offensive\game\bin\win64\cs2.exe`）。
3. 回到 **「我的房间」** 点击 **「+ 新建房间」** 选择 CS2，在 **「设置」** 页可按需配置：
   - **游戏模式预设**：竞技（`competitive`）、搭档（`wingman`）、休闲（`casual`）或死斗（`deathmatch`）。
   - **初始地图**：支持官方地图（如 `de_mirage`、`de_inferno`、`de_dust2`、`de_ancient`）或填写 `workshop:工坊地图ID` 直接加载创意工坊地图。
   - **进服密码与 GSLT 令牌**：内网/组网开黑可留空令牌；公网联机时按下方提示填入免费 Steam GSLT 令牌。

## 三、启动房间与控制台直连步骤

1. 点击 **「启动」**，约 **10–25 秒** 后日志页会出现 `Connection to Steam servers successful`、`VAC secure mode` 或 `Server is hibernating`，状态变为绿色 **「运行中」** 即表示就绪。
2. 在房间 **「概览 → 联机地址」** 选择局域网 / Tailscale / EasyTier / 公网联机，点击黄色 **「放行端口」**（如提示）并复制 `IP:27015`。
3. 打开 CS2 客户端通过控制台直连进服：
   - 首次直连前，进入游戏 **「设置 → 游戏」**，将 **「启用开发者控制台（~）」** 设为 **「是」**。
   - 在主菜单按左上角 `~` 打开控制台，输入并回车：
     ```text
     connect 192.168.2.8:27015
     ```
     （将地址替换为面板复制的实际联机地址；如设置了房间密码，输入 `connect 192.168.2.8:27015; password 你的密码` 回车即可。）

> [!IMPORTANT]
> **公网联机必须填写 Steam GSLT 令牌（免费申请）**
> - **同局域网 / 虚拟组网（Tailscale / EasyTier）**：通常无需填写 GSLT 令牌即可直连。
> - **公网直连或开启公网联机中继时**：Valve 要求 CS2 专服绑定一个免费的游戏服务器登录令牌（GSLT），否则外网玩家可能无法验证进入。前往 [Steam 游戏服务器账号管理页](https://steamcommunity.com/dev/managegameservers) 输入 AppID `730` 生成令牌，粘贴到房间 **「设置 → GSLT 令牌」** 后重启房间即可。

## 四、对局快捷控制与插件生态

- **RCON 对局一键操作**：在房间 **「概览 → 常用操作」** 可直接点击 **「结束热身立即开赛」**（`mp_warmup_end`）、**「重新开始对局」**（`mp_restartgame 1`）或 **「广播公告」**，也支持踢出玩家与优雅停服。
- **Metamod / CounterStrikeSharp 插件**：在房间 **「模组」** 页浏览或安装插件包，桌面端会自动部署到 `game/csgo/addons/` 目录，适合搭建练枪服、死斗服或自定义竞技插件房。
