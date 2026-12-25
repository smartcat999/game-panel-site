# GamePanel Official Site & Community Events Hub (`gamepanel.site`)

独立的 GamePanel 开源项目官网与多游戏玩家活动 / 社区工具站，与 `game-panel-lite` 面板代码仓物理隔离，互不污染。

## 站点结构

- `/` — GamePanel 开源项目官网（一键安装命令、在线演示站入口、33+ 游戏目录、核心架构）
- `/events` — 多游戏活动与社区工具广场（由 `app/lib/catalog.ts` 声明式注册表驱动，自动适配 1~N 个同时进行中的活动与按游戏筛选）
- `/tools/dst` — 《饥荒联机版》常驻 3D 折纸皮影剧场与四季原声舞台
- `/tools/dst/events/finders-feast-2026` — 2026 冬日寻宝盛宴 4K 实景缩放全岛点位图与活动原声
- `/tools/dst-finders-feast-radar.user.js` — Finder's Feast 油猴精准雷达脚本（v2.2.3）

## 新增游戏活动或工具

1. 在 `app/lib/catalog.ts` 的 `EVENT_CATALOG` 中追加一条声明式记录（`gameId`、`status: "live" | "evergreen" | "upcoming" | "archived"`、`href` 等）；
2. 在 `app/tools/<game>/...` 添加对应独立路由与静态素材；
3. 首页公告胶囊、顶栏蓝点、`/events` 进行中焦点区与游戏筛选会自动联动更新。

## 配置文件与部署（统一 YAML + `GP_*` 覆盖规范）

与 GamePanel 平台服务保持一致，优先通过单个 YAML 配置文件管理站点运行参数，同时支持 `${ENV_VAR:-default}` 占位符与 `GP_*` 环境变量覆盖，修改挂载的 YAML 后自动热加载，无需重启容器：

1. 参考 [config.example.yaml](./config.example.yaml) 在宿主机准备 `/etc/gamepanel/site.yaml`（本地开发可直接复制为 `./config.yaml`，已加入 `.gitignore`）。
2. 容器启动挂载即可（无需堆叠一长串 `-e`）：

```bash
docker run -d --name gamepanel-site --restart unless-stopped \
  -p 3000:3000 \
  -v /etc/gamepanel/site.yaml:/etc/gamepanel/site.yaml:ro \
  -v /var/lib/gamepanel-site/feedback-uploads:/app/data/feedback-uploads \
  registry.cn-hangzhou.aliyuncs.com/gamepanel-lite/gamepanel-site:latest
```

也可通过 `GP_CONFIG` 指定自定义路径，或用 `GP_FEEDBACK_FEISHU_WEBHOOK_URL` / `GP_FEEDBACK_FEISHU_SECRET` / `GP_FEEDBACK_FEISHU_APP_ID` / `GP_FEEDBACK_FEISHU_APP_SECRET` / `GP_FEEDBACK_GITHUB_TOKEN` 等 `GP_*` 环境变量单独覆盖。若配置了飞书自建应用的 `appId` + `appSecret`（`im:resource` 权限），用户上传的截图将直接内嵌显示在飞书卡片中；未配置时自动降级为同域截图直链。

## 本地开发与校验

```bash
pnpm install
pnpm dev
pnpm typecheck && pnpm lint && pnpm build
```

## 远程构建镜像（um773）

```bash
docker --context=um773 buildx build --platform linux/amd64 \
  -t registry.cn-hangzhou.aliyuncs.com/gamepanel-lite/gamepanel-site:latest \
  --push .
```
