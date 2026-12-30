---
NoteStatus: published
---

# uv 使用教程

[uv](https://github.com/astral-sh/uv) 是 Python 的包管理工具，出自 [ruff](https://github.com/astral-sh/ruff) 项目相同的作者。拥有如下亮点:

- 🚀 一个工具替代 `pip`、`pip-tools`、`pipx`、`poetry`、`pyenv`、`twine`、`virtualenv` 等多个工具
- ⚡️ 比 `pip` 快 10-100 倍
- 🗂️ 提供全面的项目管理，使用通用的 lockfile
- ❇️ 运行脚本，支持 inline dependencies metadata
- 🐍 安装和管理 Python 版本
- 🛠️ 运行和安装以 Python Package 形式发布的工具
- 🔩 包含与 `pip` 兼容的接口，在保持熟悉 CLI 的同时提升性能
- 🏢 支持 Cargo 风格的 workspace，适用于可扩展项目
- 💾 节约磁盘空间，使用全局缓存进行依赖去重

## 1 - 安装

### 1.1 - 安装方法

> 官方安装文档: [Installation methods](https://docs.astral.sh/uv/getting-started/installation/#installation-methods)

使用官方脚本安装:

```bash
# Linux & macOS
curl -LsSf https://astral.sh/uv/install.sh | sh
# Windows
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

用各种包管理器安装:

```bash
# Homebrew (macOS)
brew install uv
# winget (Windows)
winget install --id=astral-sh.uv  -e
# scoop (Windows)
scoop install main/uv
```

用 cargo 源码编译安装:

```bash
cargo install --git https://github.com/astral-sh/uv uv
```

### 1.2 - 更新 uv

通过官方独立安装脚本安装的 uv 可以自行更新。通过包管理器安装时，使用对应的包管理器更新，例如 `brew upgrade uv`。

```bash
uv self update
```

### 1.3 - 卸载 uv

#### 1.3.1 - 清除下载的数据（可选）

以下命令适用于 Linux 和 macOS。后两条会删除 uv 管理的 Python 解释器和工具，依赖这些解释器的虚拟环境也可能失效。先运行 `uv python dir` 和 `uv tool dir` 核对路径，确认不再需要这些内容后再删除。

```bash
uv cache clean
rm -r "$(uv python dir)"
rm -r "$(uv tool dir)"
```

#### 1.3.2 - 删除 `uv` 和 `uvx` 可执行文件

不确定安装方式时，可以先用 `which uv` 或者 `Get-Command uv` 查看安装位置再判断。

(1) 使用官方脚本安装的情况下，直接移除 `uv` 和 `uvx` 可执行文件:

```bash
# Linux & macOS
rm ~/.local/bin/uv ~/.local/bin/uvx
```

(2) 使用包管理器安装的情况下:

```bash
# Homebrew
brew uninstall uv
# winget
winget uninstall uv
# scoop
scoop uninstall uv
```

(3) 使用 cargo 源码编译安装的情况下:

```bash
cargo uninstall uv
```

## 2 - 基本使用

### 2.1 - 创建项目: `uv init`

```bash
uv init [OPTIONS] [PATH]
```

本文以 uv 0.12.9 为例。`uv init` 默认创建可打包的应用，源码位于 `src/` 下，命令行入口定义在 `pyproject.toml` 的 `[project.scripts]` 中。省略 `PATH` 时在当前目录初始化。

如果在已有 uv 工作区内创建项目，uv 会尝试将其加入工作区。如需独立项目，使用 `--no-workspace`。

| 选项 | 用途 |
| --- | --- |
| `--python 3.12` | 指定 Python 版本 |
| `--app` | 创建应用项目 |
| `--no-package` | 创建不打包的应用，入口为根目录下的 `main.py` |
| `--package` | 创建可打包的项目，源码位于 `src/` 下 |
| `--lib` | 创建供其他项目引用的库，默认支持打包 |
| `--script` | 创建带有 [PEP 723](https://peps.python.org/pep-0723/) 内联元数据的脚本 |
| `--bare` | 只创建 `pyproject.toml` |
| `--build-backend` | 指定构建后端，可选值见 `uv init --help` |

#### 2.1.1 - 创建应用

```bash
# 默认创建带命令行入口的可打包应用
uv init example-pkg

# 如果只需要在项目根目录运行 main.py
uv init --no-package example-app
```

#### 2.1.2 - 创建库

```bash
uv init --lib example-lib
```

### 2.2 - 添加依赖、同步环境和运行项目

以上面的 `example-pkg` 为例：

```bash
cd example-pkg
uv add rich
uv run python -c "from rich import print; print('[green]OK[/green]')"
uv run example-pkg
```

`uv add rich` 会将依赖写入 `pyproject.toml`，更新 `uv.lock` 并同步项目环境。看到绿色的 `OK` 就说明项目环境能导入 Rich。

在另一台机器上克隆包含 `pyproject.toml` 和 `uv.lock` 的项目后，进入项目根目录执行：

```bash
uv sync --locked
uv run example-pkg
```

`uv sync --locked` 要求锁文件与项目声明一致，若需要修改锁文件则报错。日常使用时，`uv run` 默认会在执行前检查并同步项目环境，无需每次手动执行 `uv sync`。

参考：[Working on projects](https://docs.astral.sh/uv/guides/projects/)。

## 3 - 脚本管理 (PEP 723)

### 3.1 - 创建 script

创建一个符合 [PEP 723](https://peps.python.org/pep-0723/) 标准的 script。

```bash
# 指定 python 版本
uv init --script example.py --python 3.12
```

### 3.2 - 脚本依赖

将依赖写入脚本的内联元数据。运行时，uv 会为脚本准备独立环境，无需将这些依赖添加到当前项目。

```bash
uv add --script example.py 'requests<3' 'rich'
```

### 3.3 - 运行脚本

运行脚本:

```bash
uv run example.py
```

临时添加依赖（不修改脚本元数据）：

```bash
uv run --with rich example.py
uv run --with 'rich>12,<13' example.py
```

## 4 - 项目配置示例

可从 airflow 项目的 `pyproject.toml` 文件学习大型项目的 uv 配置:

<https://github.com/apache/airflow/blob/main/pyproject.toml>

## 5 - 扩展阅读: 一些概念

### 5.1 - 项目类型: application vs library

#### 5.1.1 - 不打包的应用（--no-package）

[applications](https://docs.astral.sh/uv/concepts/projects/init/#applications) 适用于 web 服务、脚本、CLI 等项目

下面展示 `uv init --no-package example-app` 创建的应用。

初始项目结构：

```bash
example-app/
├── .git/
├── .gitignore
├── .python-version
├── README.md
├── main.py
└── pyproject.toml
```

可以用 `uv run main.py` 运行项目。

#### 5.1.2 - 可打包的应用（默认）

可被构建为 python package 的 application。

[Packaged applications](https://docs.astral.sh/uv/concepts/projects/init/#packaged-applications)

运行 `uv init example-pkg` 即可创建，也可以显式指定 `--package`。

初始项目结构:

```bash
example-pkg/
├── .git/
├── .gitignore
├── .python-version
├── README.md
├── pyproject.toml
└── src/
    └── example_pkg
        └── __init__.py
```

在 `pyproject.toml` 中：

- 包含 `[build-system]` 部分，因此项目会被安装到当前环境中(`uv sync` 时)。
- 包含 `[project.scripts]` 部分，定义了项目运行的入口，在本例的项目目录中可用 `uv run example-pkg` 执行。

#### 5.1.3 - Libraries

[libraries](https://docs.astral.sh/uv/concepts/projects/init/#libraries) 是 Python 库，可构建为 python package 被其他项目引用。

用 `uv init --lib` 创建。

初始项目结构：

`py.typed` 标记告诉类型检查工具，这个库提供了内联类型信息。

```bash
example-lib/
├── .git/
├── .gitignore
├── .python-version
├── README.md
├── pyproject.toml
└── src/
    └── example_lib
        ├── py.typed
        └── __init__.py
```
