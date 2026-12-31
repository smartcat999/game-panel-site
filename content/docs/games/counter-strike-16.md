---
title: 反恐精英 1.6 (CS 1.6)
description: 托管反恐精英 1.6（HLDS）经典专服，覆盖 steam_legacy 分支选择、Metamod-R / AMX Mod X / YaPB 机器人插件及控制台直连。
---

## 运行要求与默认端口

| 项目 | 说明 |
|---|---|
| 专服与分支 | 默认选用 `steam_legacy` 分支以完整兼容 ReHLDS、Metamod-R、AMX Mod X 与 YaPB 机器人；如只需纯净原版可切换 `latest`。桌面端可自动识别本地 Steam 的 AppID 10 / 90（`hlds.exe` / `hlds_run`）。 |
| 内存建议 | 硬件占用极低，512 MB 内存即可流畅运行。 |
| 支持平台 | 桌面端支持 Windows / macOS；Linux / NAS 部署请使用 [GamePanel Lite](/docs/quick-start/lite-deploy)。 |
| 默认端口 | `27015 / UDP` 游戏主端口（如需远程 RCON 管理可同时放行同端口 TCP）。 |

## 一键安装插件与电脑机器人

在「模组」页直接安装并切换插件，GamePanel 会自动维护 `cstrike/liblist.gam` 与 `cstrike/addons/metamod/plugins.ini`：

| 插件 | 用途说明 |
|---|---|
| Metamod-R | 插件加载框架（AMX Mod X 与 YaPB 的基础前置，自动处理依赖） |
| AMX Mod X | 管理员菜单、投票换图、踢人封禁等经典管理框架 |
| YaPB | 智能电脑机器人，适合单人练枪或人数不足时自动补位 |
| ReHLDS / ReGameDLL_CS | 社区维护的高性能引擎与玩法核心替换 |
| 自定义地图 (`.bsp`) | 在文件管理上传 `.bsp` 地图文件，自动归位至 `cstrike/maps/` |

## 常用参数与 RCON 指令

在「设置」页可配置服务器名称、起始地图（如 `de_dust2`、`de_inferno`、`fy_iceworld`）、最大人数、进服密码（`sv_password`）、RCON 密码与友军伤害。启动后在控制台支持实时发送 GoldSrc RCON 指令：

- `status`：查看当前在线玩家、延迟与 SteamID。
- `changelevel de_inferno`：立即切换地图。
- `sv_restart 1`：1 秒后重新开始本局比赛。
- `yb_quota 10`：使用 YaPB 时将房间目标总人数（含机器人）设为 10 人。

## 控制台直连步骤

1. **打开游戏控制台**：启动 CS 1.6 客户端，在主界面按 `~` 打开控制台。
2. **输入密码与连接地址**：如房间设置了密码先执行 `password 你的房间密码`，再输入面板显示的联机地址回车加入：

```text
connect 你的服务器IP:27015
```
