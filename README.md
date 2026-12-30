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

### cli 工具说明

- `cli/update_toc.py`：扫描 `docs/` 目录并生成/更新 `docs/structure.json` 与 `docs/toc.md`（忽略 `index.md`、`toc.md` 与草稿文档）。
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

- 仅 `NoteStatus: draft` 排除在发布页面、目录、双链索引和搜索之外。切换草稿状态后重启开发服务。不要把草稿放进 `docs/public/`，该目录会直接复制到站点。公开仓库中的源码和附件仍可被访问。
- 首页分类使用顶层目录英文后缀的小写形式作为锚点，例如 `编程开发-Programming` 对应 `/toc#programming`。调整分类顺序不影响链接。
