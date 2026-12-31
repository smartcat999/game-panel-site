# GamePanel Site (`gamepanel.site`)

GamePanel 开源项目官网、中英文使用文档、版本更新日志与玩家社区活动站（Next.js 15 + React 19 + Tailwind CSS 4），与核心代码仓物理隔离，独立构建与发布。

## 站点路由

| 路径 | 说明 |
|---|---|
| `/` · `/en` | 中英文官网首页（桌面端下载、Lite 一键部署、42 款支持游戏目录、实时界面预览） |
| `/docs/**` · `/en/docs/**` | 中英文静态文档站（快速上手、好友联机、热门游戏开服教程、镜像代理与排错） |
| `/changelog` · `/en/changelog` | Desktop 与 Lite 版本更新日志、直链安装包与校验和入口 |
| `/events` | 多游戏玩家活动与社区工具广场（由 `app/lib/catalog.ts` 声明式驱动） |
| `/tools/dst` · `/tools/live2d` | 《饥荒联机版》活动与 3D 折纸皮影工具页、Live2D 工具页 |
| `/join` | 联机邀请落地页 |
| `/api/releases/{desktop,lite}.json` | 桌面端与 Lite 最新发布元数据接口 |
| `/api/feedback` · `/api/community` | 用户反馈提交（支持飞书通知与截图上传）与社区交流群配置接口 |

## 目录结构

```text
game-panel-site/
├── app/
│   ├── page.tsx & [locale]/   # 中英文首页、文档与更新日志路由
│   ├── docs/                  # 文档布局、主题变量、Markdown 解析与渲染器
│   ├── changelog/             # 版本发布记录与解析逻辑
│   ├── events/ & tools/       # 社区活动与游戏工具页面
│   ├── api/                   # 发布元数据、社区与反馈接口
│   └── lib/                   # 国际化文案、游戏目录、活动目录与配置加载
├── content/
│   ├── docs/                  # 中文文档 Markdown（quick-start / networking / games / registry / operations）
│   └── locales/en/docs/       # 英文文档 Markdown
├── public/                    # 静态资源与文档实机截图（public/docs/screenshots/）
├── config.example.yaml        # 运行时配置模板（支持热加载与 GP_* 环境变量覆盖）
├── AGENTS.md                  # 文档排版、字体与写作规范
└── Dockerfile                 # Node 22 + pnpm standalone 生产镜像
```

## 内容维护约定

- **文档写作与排版**：新增或修改教程前请遵循 [AGENTS.md](./AGENTS.md)（统一中英文同步、2 列规格表、克制加粗与行内代码规范），并在以下位置同步登记：
  - 侧边栏导航：`app/docs/_lib/nav.ts` 与 `app/lib/i18n/messages.ts`
  - 首页游戏目录：`app/lib/supportedGames.ts`
  - 桌面端游戏矩阵：`content/docs/quick-start/desktop.md` 与对应英文版
- **社区活动与工具**：在 `app/lib/catalog.ts` 的 `EVENT_CATALOG` 追加声明式条目并在 `app/tools/<game>/` 添加页面，首页提示与 `/events` 筛选会自动联动。

## 本地开发与校验

全站英数与等宽字体采用 `@fontsource-variable/inter` 与 `@fontsource-variable/jetbrains-mono` 本地打包自托管，构建与运行均不依赖外部字体 CDN。

```bash
pnpm install
pnpm dev
pnpm typecheck && pnpm lint && pnpm build
```

## 配置与容器部署

运行时配置支持单个 YAML 文件热加载（参考 [config.example.yaml](./config.example.yaml)，本地开发可复制为 `config.yaml`），并可通过 `GP_*` 环境变量按字段覆盖（常用如 `GP_CONFIG`、`GP_FEEDBACK_FEISHU_*`、`GP_FEEDBACK_GITHUB_TOKEN`）。

```bash
docker run -d --name gamepanel-site --restart unless-stopped \
  -p 3000:3000 \
  -v /etc/gamepanel/site.yaml:/etc/gamepanel/site.yaml:ro \
  -v /var/lib/gamepanel-site/feedback-uploads:/app/data/feedback-uploads \
  registry.cn-hangzhou.aliyuncs.com/gamepanel-lite/gamepanel-site:latest
```

> 若配置了飞书自建应用 `appId` + `appSecret`（需 `im:resource` 权限），反馈截图会自动内嵌至飞书卡片；未配置时自动降级为同域图片直链。
