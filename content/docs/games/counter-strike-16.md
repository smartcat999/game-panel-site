---
title: 反恐精英 1.6（Counter-Strike 1.6）
description: CS 1.6（HLDS）桌面端与服务器版开服指南：steam_legacy 分支选择、Metamod-R / AMX Mod X / YaPB 机器人插件一键安装、常用控制台指令与好友直连方式。
---

反恐精英 1.6（HLDS）对硬件占用极低，512 MB 内存即可流畅运行。GamePanel 同时支持 **桌面端原生开房** 与 **Lite / Cloud 网页端一键托管**，内置常用服务端插件目录与 GoldSrc UDP RCON 实时控制台。

## 一、端口与服务端版本选择

- **默认端口**：`27015 (UDP)`（云服务器安全组或路由器转发时请放行 **UDP**；若开启远程 RCON 管理建议同时放行同端口 TCP）。
- **推荐分支（`steam_legacy`）**：新建服务器时默认选用 `steam_legacy` 分支，可完整兼容 **ReHLDS**、**Metamod-R**、**AMX Mod X** 与 **YaPB** 机器人插件；若只需原版纯净对抗、无需插件，也可切换为 `latest`。
- **桌面端识别**：在 Steam 安装了 Counter-Strike（AppID `10`）或 Half-Life Dedicated Server（AppID `90`）后，桌面端会自动识别本地 `hlds.exe` / `hlds_run`。

## 二、一键安装插件与电脑机器人

进入房间或服务器的 **「模组」** 页即可直接浏览并安装常用 CS 1.6 服务端插件，系统会自动维护 `cstrike/liblist.gam` 与 `cstrike/addons/metamod/plugins.ini`，无需手改配置：

| 插件 | 用途说明 |
| --- | --- |
| **Metamod-R** | 插件加载框架（安装 AMX Mod X 或 YaPB 时的基础前置，自动声明依赖） |
| **AMX Mod X** | 管理员菜单、投票换图、踢人封禁等经典服务端管理框架 |
| **YaPB** | 高智能电脑机器人，支持单人练枪或人数不足时自动补齐 |
| **ReHLDS / ReGameDLL_CS** | 社区维护的高性能引擎与玩法核心替换，修复原版老旧缺陷 |
| **自定义地图（`.bsp`）** | 在文件管理或导入压缩包上传 `.bsp` 地图文件，自动归位至 `cstrike/maps/` |

## 三、常用参数与控制台指令

在 **「设置」** 页可直接修改服务器名称、默认起始地图（如 `de_dust2` / `de_inferno` / `fy_iceworld`）、最大人数、进服密码（`sv_password`）、RCON 密码、回合时长与友军伤害。

启动后在 **「控制台」** 可直接发送 GoldSrc RCON 指令：

- `status`：查看当前在线玩家、延迟与 SteamID
- `changelevel de_inferno`：立即切换地图
- `sv_restart 1`：1 秒后重新开始本局比赛
- `yb_quota 10`：使用 YaPB 时，将服务器目标总人数（含机器人）设为 10 人

## 四、好友如何进入房间

1. 启动 CS 1.6 客户端，在主界面按键盘左上角 **`~`** 键打开游戏控制台。
2. 如房间设置了密码，先输入：

```text
password 你的房间密码
```

3. 再输入连接命令并回车即可直连（将地址替换为房间概览页显示的连接地址）：

```text
connect 你的服务器IP:27015
```
