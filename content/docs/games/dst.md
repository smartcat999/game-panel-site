---
title: 饥荒联机版（Don't Starve Together）
description: Klei 服务器令牌获取、地上地下双世界（Master / Caves）开启、创意工坊 Mod 订阅与游戏内进服图文步骤。
---

GamePanel 内置饥荒联机版（DST）完整双世界管理，支持一键同步 Steam 创意工坊模组、可视化修改四季与资源刷新规则，并自动处理地上与洞穴端口映射。

## 一、常用官方入口

- **获取服务器令牌**：[Klei 官方服务器管理页面](https://accounts.klei.com/account/game/servers?game=DontStarveTogether)
- **浏览模组编号**：[Steam 饥荒联机版创意工坊](https://steamcommunity.com/app/322330/workshop/)（国内打不开网页时，可直接在面板模组页按名称搜索或粘贴工坊 ID）
- **玩家社区工具**：[GamePanel 饥荒限时活动与寻宝地图](/events)

## 二、准备并填写 Klei 集群令牌（Cluster Token）

饥荒专用服务器启动前必须填写有效的 Klei 令牌（否则服务端会拒绝启动）：

1. **打开 Klei 账号页面**：登录 [Klei 官方服务器管理页面](https://accounts.klei.com/account/game/servers?game=DontStarveTogether)。
2. **添加新服务器**：在页面底部输入任意备注名并点击「添加新服务器」，复制生成的 `pds-g^KU_...` 令牌字符串。
3. **填入 GamePanel**：
   - **桌面端（Desktop）**：在新建房间向导中直接粘贴，或进入房间 **「设置」** 页填入并重启。
   - **网页端（Lite）**：进入服务器详情 **「设置 → 游戏参数」** 粘贴令牌（输入框右上角自带「获取 Klei 令牌」直达入口）并保存重启。

![GamePanel Desktop 饥荒联机版设置页，支持一键套用玩法预设、填写 Klei 令牌与调整世界规则](/docs/screenshots/desktop-dst-config.jpg)

![GamePanel Lite 饥荒联机版参数配置页，内置玩法预设、Klei 令牌填写与可见性设置](/docs/screenshots/lite-dst-settings.png)

## 三、地上与地下双世界（Master & Caves）

- **自动协同启停**：开启洞穴后，GamePanel 会同时托管 `Master`（地上）与 `Caves`（地下）两个世界，并在控制台提供独立分片日志切换。
- **内存建议**：单地上世界建议 2 GB 内存；开启地上 + 洞穴双世界建议 4 GB 以上内存（网页端可在「配置 → 容器」中单独上调内存配额）。
- **双世界端口自动管理**：开启洞穴后，系统会自动协调主世界与洞穴端口映射及内部通信，避免玩家进入洞穴时掉线。

## 四、朋友如何加入房间（图文步骤）

1. **通过游戏内大厅加入**：只要令牌有效或双方在同一局域网，打开游戏点击 **「浏览游戏」**，在列表（或「局域网」标签）中找到你的房间，点击右下角 **「加入」** 即可。

![饥荒联机版「浏览游戏」页面选中专用服务器后点击右下角加入](/docs/screenshots/dst-lan-browser.jpg)

2. **通过控制台指令直连（局域网 / 虚拟组网 / 公网通用）**：如果大厅列表暂时刷不出来，在游戏主界面按键盘左上角 **`~` 键**（英文输入法下）打开控制台，粘贴从 GamePanel 一键复制的直连指令回车即可秒进：

```lua
c_connect("192.168.2.8", 10999)
```

若房间设置了密码，请按 `c_connect("IP", 端口, "房间密码")` 格式填写。

![饥荒联机版主界面按 ~ 调出控制台，粘贴 c_connect 直连指令并回车进服](/docs/screenshots/dst-console-connect.jpg)

> [!TIP]
> 在「模组」页点击 **「+ 浏览创意工坊」**，无需配置 Steam API 密钥即可直接粘贴创意工坊单品链接、合集链接或数字 ID 解析安装；启用后 GamePanel 会自动生成 `dedicated_server_mods_setup.lua` 与 `modoverrides.lua`，朋友进服时会自动同步相同模组列表。

![GamePanel Lite 饥荒创意工坊弹窗，支持直接粘贴单品链接、合集链接或数字 ID 一键解析安装](/docs/screenshots/lite-server-mods.png)
