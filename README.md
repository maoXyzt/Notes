# 笔记

个人笔记

基于 [vitepress](https://vitepress.vuejs.org/) 框架构建。

## 目录结构

```text
.
├── cli/                    # 命令行工具与脚本
├── docs/
│   ├── .vitepress/         # VitePress 配置目录
│   ├── index.md            # 站点首页
│   ├── toc.md              # 文档目录索引
│   └── ...                 # 其余 markdown 均为笔记文档
├── AGENTS.md               # 项目约定说明
├── package.json            # Node.js / VitePress 脚本配置
├── pyproject.toml          # Python 项目配置
├── uv.lock                 # Python 依赖锁定文件
├── pnpm-lock.yaml          # Node.js 依赖锁定文件
└── README.md               # 项目说明
```

### docs/.vitepress 目录说明

- `docs/.vitepress/config.mts`：VitePress 主配置入口，汇总文档配置、主题配置、`head` 配置，并启用 MathJax 数学公式渲染。
- `docs/.vitepress/constants.ts`：站点常量配置（如 `base_url`、站点标题、GitHub 地址）。
- `docs/.vitepress/docs.ts`：文档站点基础配置（语言、描述、lastUpdated、路由等）。
- `docs/.vitepress/head.ts`：页面 `head` 配置（如 favicon、统计脚本）。
- `docs/.vitepress/theme/`：主题相关配置与样式目录。

### 笔记链接与关联索引

- Markdown 链接按当前文件解析相对路径，也支持站点根路径、URL 编码、章节和目录页，例如 `[概览](./NAS/)`。
- 双链可以写成 `[[笔记名]]`、`[[笔记名#章节标题|显示名]]`。同名时用相对 `docs/` 的路径 `[[目录/笔记名]]`，或显式使用 `[[./笔记名]]`、`[[../目录/笔记名]]`。章节也可使用页面实际的锚点 ID。新增、删除或重命名文件后重启开发服务。
- `pnpm docs:build` 在 `docs/.vitepress/cache/knowledge.json` 生成关联索引。该文件不提交，也不随站点发布。键为相对 `docs/` 的 Markdown 文件路径。子目录的 `index.md` 和 `type: atlas` 记为 `topic`，其余笔记记为 `note`。
- `outgoing` 按目标归组，保留每次引用的语法、显示文字、章节 ID 和最多 180 个字符的上下文。`backlinks` 列出引用来源，同一来源只出现一次。首页、自动目录、专题总览和草稿不入索引，外链、附件、代码示例和自引用不计算关联。
- 运行 `node --test tests/*.test.mjs` 检查链接解析和索引。生产构建还会校验索引与实际页面清单是否一致。

### 专题导航

- 在子目录的 `index.md` 或标有 `type: atlas` 的笔记中，用 Markdown 链接或双链按阅读顺序列出笔记。重复链接只取首次出现的位置和显示名。
- 同一篇笔记可以出现在多个专题中。文章底部按专题分别显示进度、阅读列表和前后篇。链接到另一个专题会建立上下级导航，子专题的文章不会自动归入父专题。
- `/topics` 按目录分组，统计去重后的公开笔记。草稿和没有可读笔记的专题不会列出。调整专题后重新运行 `pnpm docs:dev` 或 `pnpm docs:build` 刷新导航。

### 反向链接与相关笔记

- 文章底部的反向链接列出直接引用本篇的公开笔记，同一来源只展示一次，有上下文时附上引用片段。专题索引的引用由专题导航展示。
- 相关笔记最多显示 5 篇，依次优先选择正文引用的笔记、引用相同目标的笔记、被同一篇笔记引用的文章和同专题中阅读顺序较近的文章。排除本篇、草稿、反向链接和专题前后篇。没有匹配时隐藏对应栏目。
- 关联数据与专题导航共用一次扫描。修改链接后重启开发服务或重新构建即可刷新，无需维护额外字段。

### cli 工具说明

- `cli/update_toc.py`：扫描 `docs/` 目录并生成/更新 `docs/structure.json` 与 `docs/toc.md`（忽略根目录的 `index.md`、`toc.md`、`topics.md` 与草稿文档）。
- `cli/utils/structure.py`：定义目录结构模型（分组/页面）与构建逻辑，负责解析 markdown、提取标题、排序并组织层级结构。
- `cli/utils/tools.py`：通用工具函数（如链接转义、提取 markdown 一级标题）。
- `cli/utils/constants.py`：CLI 相关常量定义（如笔记状态枚举）。
- `cli/__init__.py`、`cli/utils/__init__.py`：包初始化文件（用于模块组织与导入）。

## 环境准备

```bash
uv sync --locked
uv run --frozen pre-commit install
```

## 开发

vitepress 配置：`docs/.vitepress/config.mts`

```bash
pnpm install --frozen-lockfile
```

### 1) 构建

使用 `.node-version` 指定的 Node.js 和 `package.json` 指定的 pnpm。开发服务与生产构建都会先更新目录和侧边栏。生产构建还会检查生成的 HTML 中的站内链接、章节锚点和静态资源引用。

```bash
pnpm docs:build
```

### 2) 预览

```bash
pnpm docs:preview
```

### 3) 提交前

提交钩子根据 Git 暂存区生成 `docs/toc.md` 和 `docs/structure.json`，包括仅删除笔记的提交。未跟踪笔记和未暂存的正文不会进入目录或最近更新。若钩子修改了生成文件，检查并暂存这两个文件后重新提交。

开发服务、生产构建和以下手动命令读取整个工作区，包含未跟踪笔记。

```bash
uv run --frozen update-toc
```

### 4) 发布

面向 `master` 的 PR 运行测试和完整构建。推送到 `master` 或从该分支手动运行工作流时，验证通过后才部署到 GitHub Pages。CI 生成的目录不回写仓库。

新草稿使用 `NoteStatus: draft`，确认可公开后改为 `NoteStatus: published`。字段名和状态值忽略大小写，状态值会去掉首尾空白。未设置状态及其他状态（包括 `editing`、`review`）沿用原有发布行为。

- 草稿不会生成页面，也不会进入侧边栏、目录、最近更新或本地搜索索引。修改状态后重新运行 `pnpm docs:dev` 或 `pnpm docs:build`，刷新目录与链接。
- 公开笔记中指向草稿的站内 Markdown 链接和双链只显示原有文字或别名。原文保留链接，目标发布后重新构建即可恢复跳转。引用文字仍可在公开页面中看到。真正缺失的目标仍会触发链接检查。
- 不要把草稿放入 `docs/public/`，构建会拒绝该目录中的 Markdown 草稿。发布过滤不保护公开仓库中的源码、附件或在其他页面直接嵌入的内容。
- 首页分类使用顶层目录英文后缀的小写形式作为锚点，例如 `编程开发-Programming` 对应 `/toc#programming`。调整分类顺序不影响链接。
