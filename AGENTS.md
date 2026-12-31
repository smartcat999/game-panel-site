# GamePanel Site — 文档排版与内容写作规范

本规范适用于 `game-panel-site` 仓库下所有中英文文档（`content/docs/**`、`content/locales/en/docs/**`）以及文档渲染层（`app/docs/**`），目标保持克制、统一、易扫读的技术文档质感。

## 1. 字体与渲染层约束（`app/layout.tsx`, `app/globals.css`, `app/docs/**`）

- **自托管统一字族（零外部 CDN 依赖）**：
  - 正文英数优先使用自托管 `@fontsource-variable/inter`（`Inter Variable`），中文顺次兜底 `"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`；**禁止把 `"Microsoft YaHei"` 排在英文字体前面**。
  - 代码与端口统一使用自托管 `@fontsource-variable/jetbrains-mono`（`JetBrains Mono Variable`）。
  - 不要在构建期依赖 `fonts.googleapis.com`（国内构建环境不可直连）。
- **克制的字重与颜色阶梯**：
  - `h1` / `h2` / `h3` 使用 `font-semibold`（600），不使用过重的 `font-bold`（700）硬压。
  - 正文行内 `strong` 使用 `font-medium`（500）搭配柔和的 `--docs-ink-strong`，避免 Windows 微软雅黑在暗色模式下从 400 突跳到 700 产生刺眼“荧光笔”反差。
  - 行内 `code` 使用极轻 `1px` 微描边胶囊（`--docs-border-code-inline` + `--docs-bg-code-inline`），不抢正文视觉重心。
- **中文段落排版**：
  - 文档正文列宽统一由外层 `article`（`max-w-[720px]`）控制，不在 `<p>` / `<li>` 上额外套 `max-w-[65ch]` / `max-w-[68ch]` 或 `[text-wrap:pretty]`，避免中英混排提前折行与锯齿右边缘。
  - 侧边栏保留 `.docs-sidebar-scroll` 悬停细滚动条，隐藏 Windows 原生粗灰色滚条。
- **Markdown 解析器能力**：
  - `> [!TIP|NOTE|WARNING|IMPORTANT]` 提示框支持首行独立 `**标题**` 自动提升、多段落与 `- ` 圆点列表结构化渲染。
  - 插图分隔后的有序列表自动保留起始编号（`start`），二级缩进 `- ` 自动嵌套为子列表。

## 2. 文档写作与行内标记规范（`content/**/docs/**`）

- **标题与顶部摘要**：
  - 中文标题中的英文后缀统一使用半角括号加单空格，如 `反恐精英 2 (CS2)`、`英灵神殿 (Valheim)`，并与 `app/docs/_lib/nav.ts`、`app/lib/i18n/messages.ts` 保持一致。
  - Frontmatter 的 `description` 写成 **1 句精炼导语**，正文开头**不再重复写一段同义长导语**。
  - 章节标题直接用语义化短标题（如 `## 运行要求与默认端口`、`## 启动与直连步骤`），不使用 `一、二、三、` 序号前缀。
- **硬件 / 端口 / 前置条件统一用 2 列规格表**：
  - 游戏教程首节使用简洁的 `| 项目 | 说明 |`（英文 `| Item | Details |`）2 列参数表呈现专服获取、内存建议、支持平台与默认端口，避免大段多层级加粗列表。
- **严格克制加粗与行内代码**：
  - **加粗（`**...**`）**：正文段落原则上不加粗整句；列表项仅加粗冒号前的词条锚点（如 `**匿名一键安装**：...`），普通数值、平台名和模式名（`16 GB`、`Windows`、`5v5 竞技`）保持常规字重。
  - **行内代码（`` `...` ``）**：仅用于真正的命令、可执行文件/配置路径、参数键、端口协议和日志关键字（如 `cs2.exe`、`server.cfg`、`27015 / UDP`、`connect 192.168.2.8:27015`）；普通编号（如 `AppID 730`）用普通文字，不套代码框。
- **中英文同步与核实**：
  - 新增或调整游戏教程时，同步维护中文（`content/docs/games/`）、英文（`content/locales/en/docs/games/`）、侧边栏（`app/docs/_lib/nav.ts` + `app/lib/i18n/messages.ts`）、首页游戏目录（`app/lib/supportedGames.ts`）与桌面端游戏矩阵表（`quick-start/desktop.md`）。
  - 所有 AppID、端口、配置文件路径、就绪日志关键字和 RCON/Telnet 能力必须以 `game-panel-cloud/desktop/pkg/games/providers/` 与 `desktop/pkg/steam/catalog.go` 代码为准。
