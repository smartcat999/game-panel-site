---
title: 夜族崛起 (V Rising)
description: 免购买一键部署夜族崛起官方专服，提供双 JSON 规则可视化编辑、本地存档导入、直连 IP 进服与 BepInEx 模组管理。
---

## 运行要求与默认端口

| 项目 | 说明 |
|---|---|
| 专服获取 | 官方独立专服（AppID 1829350，约 4.5 GB）免费开放，桌面端内置匿名 SteamCMD 直接下载 `VRisingServer.exe`。 |
| 内存建议 | 常规联机约占 3–6 GB（随城堡建筑数量增长）；同机开服并游玩建议 16 GB 及以上。 |
| 支持平台 | 桌面端支持 Windows（官方仅提供 Windows 专服）；Linux / NAS 请使用 [GamePanel Lite](/docs/quick-start/lite-deploy)（内置 Wine 容器运行）。 |
| 默认端口 | `9876 / UDP` 游戏主端口 · `9877 / UDP` Steam A2S 状态查询端口。 |

## 安装专服与导入存档

1. **选盘一键安装**：进入左侧「游戏库 → + 添加游戏」，在顶部选好下载盘后点击夜族崛起旁的「安装专服」；如已装在 C 盘，可随时在「设置 → 存储 → 管理」一键跨盘迁移（详见 [专服多盘存储与跨盘迁移](/docs/quick-start/desktop#专服多盘存储与跨盘迁移)）。
2. **导入本机已有存档**：桌面端支持扫描并导入 `AppData\LocalLow\Stunlock Studios\VRising\CloudSaves` 下的本地单机/自建档，原有城堡与解锁进度完整保留。

## 启动房间与直连进服

1. **配置游戏规则**：新建房间后在「设置」页可可视化调节 PvE / PvP 模式、物资倍率、血月周期、城堡上限、传送门携带物资限制（`TeleportBoundItems`）与进服密码，保存后自动写回 `save-data/Settings/` 下的 `ServerHostSettings.json` 与 `ServerGameSettings.json`。
2. **启动并等待就绪**：点击「启动」，等待 20–60 秒（已自动过滤无头模式下的 Unity 着色器日志）；日志出现 `SteamPlatformSystem - SteamGameServer initialized` 或 `ServerReady` 且状态变为运行中后即可连入。
3. **放行端口并复制地址**：在「概览 → 联机地址」切换局域网 / Tailscale / EasyTier / 公网联机，按提示放行防火墙并复制 `IP:端口`。
4. **游戏内直连进服**：
   - 主菜单依次点击「游玩 → 在线游玩（Online Play）→ 寻找服务器（Find Servers）」。
   - 点击右下角「直连服务器（Direct Connect）」，输入 `IP:端口`（如 `192.168.2.8:9876` 或公网中继地址）后点击「连接」。

> [!TIP]
> **城堡腐朽与离线时间流逝提示**
> 专服运行期间游戏时间会持续推进，城堡之心会缓慢消耗血精。如果大家计划连续几天不上线，直接点击桌面端「停止」关闭房间即可暂停世界时间，或在「设置」页调低 `CastleDecayRateMultiplier`（城堡消耗倍率）。

## 模组与快照备份

- **Thunderstore / BepInEx 模组**：在房间「模组」页搜索安装服务端插件后会自动隔离存放在 `BepInEx/plugins/`。
- **房间级快照备份**：每个房间的 `save-data` 相互独立，在「备份」页可随时手动快照或开启定时自动备份，避免大版本更新或模组冲突导致回档。
