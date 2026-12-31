---
title: Lite 接入外部镜像站
description: 指导 GamePanel Lite 通过复用云端连接、访问令牌或免认证方式接入外部共享镜像站，免去重复配代理并节省本地磁盘。
---

多台主机或 NAS 部署 GamePanel Lite 时，可统一接入同一个外部共享镜像站：只需在主镜像站维护网络代理与 Steam 凭据，Lite 节点会自动暂停内置同步任务，直接流式校验落盘至本机 `.blob-cache`。

## 三种接入方式对比

| 认证方式 | 适用场景 | 配置步骤 | 权限说明 |
|---|---|---|---|
| 复用云端连接（推荐） | Lite 已绑定 GamePanel Cloud | 零配置，勾选即用 | 自动复用云端设备授权，仅限读取与拉取镜像 |
| 访问令牌 (`gpr_...`) | 接入私有共享镜像站 / 独立仓库 | 填写地址与令牌 | 仅限访问镜像站接口，可随时在服务端停用或吊销 |
| 公开免认证 | 接入局域网或社区公开镜像站 | 仅填写镜像站地址 | 受目标站匿名策略约束，详见 [共享镜像与访问令牌](/docs/registry/share) |

## 在 Lite 中配置并测试

登录 GamePanel Lite，进入「右上角头像 → 系统设置 → 镜像站」（`/console/admin/settings?tab=registry`），将右上角「镜像站模式」切换为「外部镜像站」。

### 方式一：复用云端连接（推荐）

1. 将「认证方式」选为「复用云端连接」，页面会自动带出云端地址与授权状态。
2. 点击「测试连接」，确认返回连接成功及可用仓库与缓存数量后，点击「保存配置」立即生效。

![Lite 选择外部镜像站并复用云端连接，点击测试连接返回仓库与缓存统计](/docs/screenshots/registry-lite-cloudbinding.png)

### 方式二：使用访问令牌

1. 先在目标镜像站创建一个 `gpr_...` 访问令牌（见 [共享镜像与访问令牌](/docs/registry/share)）。
2. 在 Lite 中将「认证方式」选为「访问令牌」，填写镜像站地址（如 `http://100.88.0.2:3000`）并粘贴令牌。
3. 点击「测试连接」校验通过后保存配置。

![Lite 使用独立访问令牌连接外部镜像站并通过连通性测试](/docs/screenshots/registry-lite-token.png)

### 方式三：免认证接入公开镜像站

若目标镜像站已开启匿名访问，将「认证方式」选为「公开免认证」并填写镜像站地址，点「测试连接」确认目标站策略（仅已缓存资源 / 支持按需回源）后保存即可。

## 接入后的开服体验

- **只读浏览共享目录**：打开 Lite 顶部「镜像站」（`/console/admin/registry`）会直接展示共享仓库中的游戏与模组；点击右上角「镜像源设置」可随时切回内置本地。

![Lite 接入外部镜像站后的镜像站目录视图，直接展示共享仓库中的游戏与模组缓存](/docs/screenshots/registry-lite-external-catalog.png)

- **流式下载与离线可用**：新建服务器时，Lite 直接流式拉包并做 SHA-256 校验；首次缓存到 `.blob-cache` 后，即使外部镜像站暂时离线，已缓存的服务器仍可正常重启。

![Lite 通过外部镜像站拉取像素工厂服务端后快速完成部署并进入运行中状态](/docs/screenshots/registry-lite-server-running.png)

## 环境变量与常见排查

批量部署多台 Lite 节点时，可在 `.env` 中预先注入配置：

```bash
GP_REGISTRY_MODE=external
GP_REGISTRY_ENDPOINT=https://registry.example.com
# none | token | cloudBinding
GP_REGISTRY_AUTH_MODE=token
GP_REGISTRY_TOKEN=gpr_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

| 提示信息 | 原因说明 | 解决方法 |
|---|---|---|
| `目标镜像站未开启匿名访问` | 选了公开免认证，但目标站关闭了匿名访问 | 开启目标站匿名策略，或改用访问令牌 / 复用云端连接 |
| `外部镜像站拒绝访问 (HTTP 401)` | 令牌有误、已停用或已过期 | 核对完整的 `gpr_...` 令牌并确认处于启用状态 |
| `云端连接未处于已连接状态` | 选了复用云端连接，但设备尚未授权或已断开 | 前往「系统设置 → 云端连接」重新完成设备码授权 |
| `artifact ... is not cached (pull-through is disabled)` | 目标站或令牌策略为仅已缓存资源且该版本未预热 | 先在主镜像站拉取该版本，或将策略调整为允许按需回源 |
| 列表正常但开机下载失败 | 目标站对象存储公开地址填成了容器内网地址 | 在目标站「系统设置 → 对象存储」将入口设为面板代理 (`/_s3`) 或外部可达地址 |
