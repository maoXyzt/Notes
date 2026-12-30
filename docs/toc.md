# 内容目录

[[toc]]

## 最近更新

<!-- RECENT_UPDATES -->
- [Komga部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/Komga部署.md) · 2026-11-20 20:33
  > Komga 可以把 NAS 上的 CBZ、CBR、PDF 和 EPUB 整理成书库，供电纸书取书或手机浏览器直接阅读。
  > 将下面的配置保存为 `docker-compose.yaml`
  > 容器需要能写入 `config/` 以保存数据库、账号和阅读进度，并能读取 `data/` 下的书籍。配置使用上海时区，会话超时为 30 天，OAuth2 自动创建账号已关闭。
  > ...
- [安装 PVE 系统](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/安装%20PVE%20系统.md) · 2026-11-18 01:14
  > 参照 制作 U 盘启动盘
  > 下载后放入 U 盘启动盘内。
  > 管理页面 URL: `https://<IP>:8006/`
  > ...
- [PVE 安装 Nginx Proxy Manager LXC](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE%20安装%20Nginx%20Proxy%20Manager%20LXC.md) · 2026-11-18 00:39
  > Nginx Proxy Manager（简称 NPM）提供 Web 管理界面，用于配置反向代理、域名转发和 HTTPS 证书，适合作为家庭自托管服务的统一入口。
  > 本文使用 Proxmox Community Scripts 在 PVE 上创建独立的 LXC 容器并安装 NPM。操作方式参考 PVE 安装 alpine LXC & Debian LXC。
  > 在 PVE 管理页面中，选择 pve node，进入右侧的 **Shell**，以 root 执行：
  > ...
- [Obsidain插件推荐](./软件工具应用-Applications/Obsidian/Obsidain插件推荐.md) · 2026-11-12 17:30
  > 本页按功能和使用需求推荐插件，推荐级别不代表本库当前启用状态。当前库启用 21 个插件，完整名单见主仓库 `dotfiles/README.md`。
  > ⭐: 强烈推荐安装
  > 👍: 提升使用体验，建议安装
  > ...
- [Zellij Web Client 配置](./Linux/Zellij%20Web%20Client%20配置.md) · 2026-07-27 23:52
  > Zellij 0.43.0 起内置 Web Client，可以在浏览器中创建、连接和恢复 Zellij session。本文介绍如何配置登录 Token、局域网访问和 HTTPS。
  > 确认 Zellij 版本不低于 0.43.0：
  > Zellij 的默认配置文件是 `~/.config/zellij/config.kdl`。如果文件不存在，先创建配置目录并生成默认配置：
  > ...
- [自建 Tailscale DERP 中继服务](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/自建%20Tailscale%20DERP%20中继服务.md) · 2026-07-16 03:07
  > 当两台 Tailscale 设备无法建立直连时，DERP 会中继已经由 WireGuard 加密的流量。这里将 DERP 部署在有公网 IP 的 ECS 上，并启用 `verify-clients`，只允许当前 tailnet 的节点使用。
  > 先在 Access controls 中声明 tag：
  > 然后进入 Settings → Keys，生成带 `tag:derp` 的 auth key：
  > ...
- [PVE部署 Tailscale](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE部署%20Tailscale.md) · 2026-07-16 03:07
  > Proxmox Community-Scripts 提供了社区维护的安装脚本。
  > 该脚本是一个 addon，会在已存在的 LXC 容器中添加 tailscale。我们需要先安装一个 LXC。
  > 参考 PVE 安装 alpine LXC & Debian LXC，创建一个 Alpine LXC。
  > ...
- [Rust & Cargo 清理无用版本与构建缓存指南](./编程开发-Programming/Rust/Rust%20%26%20Cargo%20清理无用版本与构建缓存指南.md) · 2026-07-07 19:22
  > 在 Rust 开发过程中，随着代码的不断编译、依赖版本的升级以及 Rust 编译器的更新，硬盘上会堆积大量不再使用的旧版构建产物。通常，“清理无用版本”分为两个维度：
  > 以下是针对这两个维度的精准清理方案。
  > 原生的 `cargo clean` 命令默认会**暴力删除整个 `target/` 目录**。这会释放最大空间，但缺点是下次编译时需要从零开始重新编译所有依赖。如果只想“智能地清理无用或旧版文件”，推荐使用以下方法。
  > ...
- [PVE 安装 OpenWRT](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE%20安装%20OpenWRT.md) · 2026-06-24 17:03
  > 基于 PVE 8.3.0
  > 选择的固件为 ImmortalWrt 24.10.6
  > `https://<IP>:8006`
  > ...
- [PVE部署 DDNSTO](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE部署%20DDNSTO.md) · 2026-06-24 15:20
  > DDNSTO 是 koolcenter (易有云) 出品的一款内网穿透 / 远程访问工具。在**没有公网 IP** 的情况下，只要在内网任意一台设备上运行 DDNSTO 客户端，就能通过 `xxx.ddnsto.com` 的二级域名，...
  > 它和 Tailscale 解决的问题类似 (都是「在外面访问家里」)，但思路不同:
  > DDNSTO 本身不依赖 PVE，可以装在内网任意一台 Linux 机器上。本文介绍在 PVE 环境中的几种部署方式。
  > ...
<!-- /RECENT_UPDATES -->

<!-- TOC -->
## 1 - 编程开发-Programming {#programming}

### 1.1 Python

* [conda 换源](./编程开发-Programming/Python/conda%20换源.md)
* [在 Cython 中使用 C++](./编程开发-Programming/Python/Cython中使用C%2B%2B.md)
* [Jupyter 服务部署](./编程开发-Programming/Python/jupyter%20服务部署.md)
* [pip 命令换源 (含 PyTorch 源)](./编程开发-Programming/Python/pip%20命令换源.md)
* [Poetry 的基本使用](./编程开发-Programming/Python/Poetry的基本使用.md)
* [python ftplib SSLEOFERROR 解决方案](./编程开发-Programming/Python/python%20ftplib%20SSLEOFERROR解决方案.md)
* [Python3 基本数据类型](./编程开发-Programming/Python/Python3%20基本数据类型.md)
* [Python 脚本中获取脚本文件自身的路径](./编程开发-Programming/Python/python脚本获取自身当前路径的正确方法.md)
* [python 通过 ssh 连接数据库](./编程开发-Programming/Python/python通过ssh连接数据库.md)
* [python 字符串编码](./编程开发-Programming/Python/python字符串编码.md)
* [uv 管理项目 workspace](./编程开发-Programming/Python/uv管理项目workspace.md)
* [uv 使用教程](./编程开发-Programming/Python/uv使用教程.md)
* [win10 系统下安装 pycrypto 包的方法](./编程开发-Programming/Python/win10系统下安装pycrypto包的方法.md)
* [win 环境下 print 时的 UnicodeEncodingError](./编程开发-Programming/Python/win环境下print时的UnicodeEncodingError.md)
* [Python 用 xlrd 读取 Excel 文件](./编程开发-Programming/Python/xlrd读取excel文件.md)
* [不退出 python 进程的情况下删除 .pyd 文件](./编程开发-Programming/Python/不退出python进程的情况下删除.pyd文件.md)
* [配置 Pyright](./编程开发-Programming/Python/配置Pyright.md)
* [用 Nuitka 编译 python 代码](./编程开发-Programming/Python/用%20Nuitka%20编译%20python%20代码.md)
* [用 gdb 调试 python core dump](./编程开发-Programming/Python/用gbd调试python%20core%20dump.md)
* [自动获取双因子登录验证码: OTP, HOTP, TOTP 基本原理](./编程开发-Programming/Python/自动获取双因子登录验证码%E2%80%94%E2%80%94OTP%2C%20HOTP%2C%20TOTP%20基本原理.md)
* pandas
  * [pandas 按时间聚合数据: resample 方法](./编程开发-Programming/Python/pandas/pandas按时间聚合数据的resample函数.md)
  * [pandas 按指定顺序对 MultiIndex 的某一级进行排序: reindex 方法](./编程开发-Programming/Python/pandas/pandas按指定顺序对MulitIndex的某一级进行排序.md)
  * [pandas 扩充行](./编程开发-Programming/Python/pandas/pandas扩充行.md)
  * [pandas 如何将 NaN 替换为 None: where 和 mask 方法](./编程开发-Programming/Python/pandas/pandas如何将NaN替换为None.md)
  * [pandas 时间处理：offsets](./编程开发-Programming/Python/pandas/pandas时间处理之offsets.md)
  * [pandas时间处理：将时间转为月末日期](./编程开发-Programming/Python/pandas/pandas时间处理之将时间转为月末日期.md)
  * [pandas 时间处理：to_datetime 和时区](./编程开发-Programming/Python/pandas/pandas时间处理%EF%BC%9Ato_datetime和时区.md)
  * [pandas 数据聚合：Grouper 与 agg](./编程开发-Programming/Python/pandas/pandas数据聚合%EF%BC%9AGrouper与agg.md)
  * [pandas 数据透视：pivot_table 与 melt，unstack 与 stack](./编程开发-Programming/Python/pandas/pandas数据透视.md)
* Flask
  * [📖 概览](./编程开发-Programming/Python/Flask/)
  * [Flask app 的实例化和初始化](./编程开发-Programming/Python/Flask/Flask%20app实例化和初始化.md)
  * [Flask 的蓝图(Blueprint)原理](./编程开发-Programming/Python/Flask/Flask的蓝图Blueprint原理.md)
  * [Flask 扩展的初始化](./编程开发-Programming/Python/Flask/Flask扩展的初始化.md)
* SQLAlchemy
  * [alembic 基本使用](./编程开发-Programming/Python/SQLAlchemy/alembic基本使用.md)
  * [SQLAlchemy 2.0 基础增删改查](./编程开发-Programming/Python/SQLAlchemy/SQLAlchemy2基础增删改查.md)
  * [SQLAlchemy 与数据库交互的方式](./编程开发-Programming/Python/SQLAlchemy/SQLAlchemy操作数据的方法.md)
  * [SQLAlchemy 查询对象转为 SQL 语句](./编程开发-Programming/Python/SQLAlchemy/SQLAlchemy查询对象转为SQL语句.md)
* pytorch
  * [Tensor 数据操作](./编程开发-Programming/Python/pytorch/01-Tensor-数据操作.md)
  * [autograd 自动求梯度](./编程开发-Programming/Python/pytorch/02-autograd-自动求梯度.md)
  * [torch.jit.script 与 torch.jit.trace](./编程开发-Programming/Python/pytorch/torch.jit.script与torch.jit.trace.md)
* Pydantic
  * [pydantic-settings 支持 json, yaml, toml 配置](./编程开发-Programming/Python/Pydantic/pydantic-settings支持json%2Cyaml%2Ctoml配置.md)
  * [用 Pydantic Settings 解析命令行参数](./编程开发-Programming/Python/Pydantic/用pydantic-settings解析命令行参数.md)
* Polars
  * [Python Polars 常用操作](./编程开发-Programming/Python/Polars/python%20polars常用操作.md)
* supervisor
  * [supervisor 的安装与基本命令](./编程开发-Programming/Python/supervisor/supervisor的安装与基本命令.md)
* tensorflow
  * [Tensorflow 中关于 pad 函数的详细理解](./编程开发-Programming/Python/tensorflow/TensorFlow中关于pad函数的详细理解.md)

### 1.2 Database

* [📖 概览](./编程开发-Programming/Database/)
* [SQL 查询每个分组的前 N 条数据](./编程开发-Programming/Database/SQL查询每个分组的前N条数据.md)
* [SQL 查询优化经验](./编程开发-Programming/Database/SQL查询优化经验.md)
* [SQL 批量从 A 表插入数据到 B 表](./编程开发-Programming/Database/SQL批量从A表插入数据到B表.md)
* [SQL 中 EXISTS 和 IN 语句的区别](./编程开发-Programming/Database/SQL中EXISTS和IN语句的区别.md)
* PostgreSQL
  * [📖 概览](./编程开发-Programming/Database/PostgreSQL/)
  * [PostgreSQL 的 INSERT ON CONFLICT (UPSERT) 语法](./编程开发-Programming/Database/PostgreSQL/PG%20-%20INSERT%20ON%20CONFLICT%20%28UPSERT%29语法.md)
  * [PG - UPDATE SET FROM](./编程开发-Programming/Database/PostgreSQL/PG%20-%20UPDATE%20SET%20FROM.md)
  * [PG Null 值排序顺序](./编程开发-Programming/Database/PostgreSQL/PG%20Null值排序顺序.md)
  * [PostgreSQL 把多行拼接为字符串](./编程开发-Programming/Database/PostgreSQL/PG把多行拼接为字符串.md)
  * [PostgreSQL 编写触发器](./编程开发-Programming/Database/PostgreSQL/PG编写触发器.md)
  * [PG断开所有连接](./编程开发-Programming/Database/PostgreSQL/PG断开所有连接.md)
  * [PostgreSQL 服务安装](./编程开发-Programming/Database/PostgreSQL/PG服务安装.md)
  * [PG 设置自增序列值](./编程开发-Programming/Database/PostgreSQL/PG设置自增序列值.md)
  * [PostgreSQL 实现 Partial Unique Constraint](./编程开发-Programming/Database/PostgreSQL/PG实现partial%20unique%20constraint.md)
  * [PG 数据库创建 USER、DATABASE、SCHEMA、TABLE](./编程开发-Programming/Database/PostgreSQL/PG数据库创建USER%E3%80%81DATABASE%E3%80%81SCHEMA%E3%80%81TABLE.md)
  * [PG数据库创建只读权限的用户](./编程开发-Programming/Database/PostgreSQL/PG数据库创建只读权限的用户.md)
  * [PostgreSQL 数据库文件路径迁移](./编程开发-Programming/Database/PostgreSQL/PG数据库文件路径迁移.md)
  * [PG 数据库运行远程连接](./编程开发-Programming/Database/PostgreSQL/PG数据库允许远程连接.md)
  * [PostgresSQL 用户管理](./编程开发-Programming/Database/PostgreSQL/PG用户管理.md)
  * [`psql` 客户端常用命令](./编程开发-Programming/Database/PostgreSQL/psql客户端常用命令.md)
* MySQL
  * [📖 概览](./编程开发-Programming/Database/MySQL/)
  * [CentOS 7 安装MySQL](./编程开发-Programming/Database/MySQL/CentOS%207%20安装MySQL.md)
  * [MySQL开启远程访问权限](./编程开发-Programming/Database/MySQL/MySQL开启远程访问权限.md)
  * [MySQL数据库备份与恢复](./编程开发-Programming/Database/MySQL/MySQL数据库备份与恢复.md)
* Redis
  * [📖 概览](./编程开发-Programming/Database/Redis/)
  * [Redis 缓存雪崩、缓存穿透、缓存击穿](./编程开发-Programming/Database/Redis/Redis缓存雪崩%E3%80%81缓存穿透%E3%80%81缓存击穿.md)
  * [Redis 基本操作](./编程开发-Programming/Database/Redis/Redis基本操作.md)
* SQLite
  * [SQLite 命令行客户端 LiteCLI](./编程开发-Programming/Database/SQLite/SQLite命令行客户端litecli.md)
  * [SQLite 命令行客户端使用教程](./编程开发-Programming/Database/SQLite/SQLite命令行客户端使用教程.md)
  * [SQLite 数据库文件损坏修复](./编程开发-Programming/Database/SQLite/SQLite数据库文件损坏修复.md)
* CouchDB
  * [CouchDB 安装](./编程开发-Programming/Database/CouchDB/CouchDB安装.md)

### 1.3 Frontend

* [📖 概览](./编程开发-Programming/Frontend/)
* [Husky: 配置前端项目的 git hooks](./编程开发-Programming/Frontend/Husky-配置前端项目的git%20hooks.md)
* [安装 Node.js](./编程开发-Programming/Frontend/Node.js%20安装.md)
* [openapi-generator 生成前端请求代码](./编程开发-Programming/Frontend/openapi-generator%20生成前端请求代码.md)
* [TanStack Query 使用笔记](./编程开发-Programming/Frontend/tanstack-query库使用笔记.md)
* [VitePress 插件](./编程开发-Programming/Frontend/VitePress插件.md)
* [自动生成 CHANGELOG.md](./编程开发-Programming/Frontend/自动生成changelog.md)
* Vue3
  * [📖 概览](./编程开发-Programming/Frontend/Vue3/)
  * [Vue3 PostCSS 配置](./编程开发-Programming/Frontend/Vue3/Vue3%20PostCSS配置.md)
  * [Vue3 UnoCSS 安装和配置](./编程开发-Programming/Frontend/Vue3/Vue3%20UnoCSS安装和配置.md)
  * [Vue3, Vite 配置 base 路径后，编译结果为空页面](./编程开发-Programming/Frontend/Vue3/Vue3%2CVite配置base路径后%EF%BC%8C编译结果为空页面.md)
  * [Vue3 集成 highlight.js 实现代码渲染](./编程开发-Programming/Frontend/Vue3/Vue3集成highlight.js实现代码渲染.md)
  * [Vue3 配置使用图标和本地 SVG](./编程开发-Programming/Frontend/Vue3/Vue3使用SVG图标.md)
  * [Vue3 项目 Setup](./编程开发-Programming/Frontend/Vue3/Vue3项目Setup.md)
  * [Vue3 项目 Vite 配置](./编程开发-Programming/Frontend/Vue3/Vue3项目Vite配置.md)
  * [Vue3 项目配置 Lint & Format 规则 (EsLint & Prettier)](./编程开发-Programming/Frontend/Vue3/Vue3项目配置Lint%26Format规则%28EsLint%26Prettier%29.md)
  * [Vue3 自动按需引入组件（unplugin-vue-components）](./编程开发-Programming/Frontend/Vue3/Vue3自动按需引入组件%28unplugin-vue-components%29.md)
* JS-TS
  * [📖 概览](./编程开发-Programming/Frontend/JS-TS/)
  * [箭头函数与普通函数的区别](./编程开发-Programming/Frontend/JS-TS/箭头函数与普通函数的区别.md)

### 1.4 容器化

* Docker
  * [📖 概览](./编程开发-Programming/容器化/Docker/)
  * [Docker 安装](./编程开发-Programming/容器化/Docker/Docker%20安装.md)
  * [Docker 创建 volume](./编程开发-Programming/容器化/Docker/Docker%20创建%20volume.md)
  * [Docker 登录 ghcr.io](./编程开发-Programming/容器化/Docker/Docker%20登录ghcr.io.md)
  * [Docker 配置镜像源(registry mirrors)](./编程开发-Programming/容器化/Docker/Docker%20配置镜像源%28registry-mirrors%29.md)
  * [Docker 容器 labels](./编程开发-Programming/容器化/Docker/Docker%20容器%20labels.md)
  * [Docker 容器权限设置 --cap-add, --cap-drop, --privileges](./编程开发-Programming/容器化/Docker/Docker%20容器权限设置--cap-add%2C--cap-drop%2C--privileges.md)
  * [docker 常用命令](./编程开发-Programming/容器化/Docker/Docker常用命令.md)
  * [Docker 镜像 alpine, slim, bullseye, bookeworm, noble 等的区别](./编程开发-Programming/容器化/Docker/Docker镜像alpine%2Cslim%2Cbullseye%2Cbookeworm%2Cnoble等的区别.md)
  * [Docker 配置代理](./编程开发-Programming/容器化/Docker/Docker配置代理.md)
  * [docker 容器的 init 进程 (Tini)](./编程开发-Programming/容器化/Docker/Docker容器的init进程%28Tini%29.md)
  * [Docker 容器中的权限控制](./编程开发-Programming/容器化/Docker/Docker容器中的用户权限控制.md)
  * [给非 root 用户运行 docker 命令的权限](./编程开发-Programming/容器化/Docker/给非root用户运行docker的权限.md)
  * [理解 Docker 的 CPU 使用率](./编程开发-Programming/容器化/Docker/理解Docker的CPU使用率.md)
* Kubernetes
  * [k8s runtime endpoints](./编程开发-Programming/容器化/Kubernetes/k8s%20runtime%20endpoints.md)
  * [k8s 集群搭建](./编程开发-Programming/容器化/Kubernetes/k8s集群搭建.md)
  * [kubectl 常用命令](./编程开发-Programming/容器化/Kubernetes/kubectl常用命令.md)
* Rancher
  * [Rancher Desktop 配置代理](./编程开发-Programming/容器化/Rancher/Rancher%20Desktop%20配置代理.md)

### 1.5 Git

* [git Error: Connection closed by 20.205.243.166 port 22](./编程开发-Programming/Git/git%20error%20-%20connection%20closed.md)
* [git prune, git remote prune, git fetch --prune 三者异同](./编程开发-Programming/Git/git%20prune%2C%20git%20remote%20prune%2C%20git%20fetch.md)
* [使用 Git Subtree 同步子项目](./编程开发-Programming/Git/git%20subtree.md)
* [Git 多个账号用不同私钥登录](./编程开发-Programming/Git/Git%20多个账号用不同私钥登录.md)
* [Git 配置文件大小写写敏感](./编程开发-Programming/Git/git%20配置对文件名大小写敏感.md)
* [Git 上传大文件 (> 25MB): Git LFS](./编程开发-Programming/Git/git上传大文件%28gt25MB%29-Git%20LFS.md)
* [global gitignore](./编程开发-Programming/Git/global%20gitignore.md)
* Gitlab
  * [Gitlab CI 配置](./编程开发-Programming/Git/Gitlab/gitlab%20ci%20配置.md)

### 1.6 Rust

* [📖 概览](./编程开发-Programming/Rust/)
* [cargo-release 的使用](./编程开发-Programming/Rust/cargo-release的使用.md)
* [Rust & Cargo 清理无用版本与构建缓存指南](./编程开发-Programming/Rust/Rust%20%26%20Cargo%20清理无用版本与构建缓存指南.md)
* [Rust 工具链 & Cargo 国内源](./编程开发-Programming/Rust/Rust工具链%26Cargo国内源.md)
* [Rust 项目结构](./编程开发-Programming/Rust/Rust项目结构.md)
* [发布Rust项目到crates.io](./编程开发-Programming/Rust/发布Rust项目到crates.io.md)

### 1.7 Go

* [Go语言编译与工具](./编程开发-Programming/Go/Go语言编译与工具.md)
* [Linux下安装Go环境](./编程开发-Programming/Go/Linux下Go环境安装.md)
* [如何下载 golang.org 的包](./编程开发-Programming/Go/下载golang.org的包.md)

### 1.8 Elixir

* [asdf版本管理工具的安装和使用](./编程开发-Programming/Elixir/asdf版本管理工具的安装和使用.md)
* [hex.pm国内镜像](./编程开发-Programming/Elixir/hex.pm国内镜像.md)

### 1.9 代码质量-CodeQuality

* [代码整洁之道 第 2 章 有意义的命名](./编程开发-Programming/代码质量-CodeQuality/代码整洁之道-2-有意义的命名.md)

## 2 - 领域知识-DomainKnowledge {#domainknowledge}

### 2.1 个人服务搭建

* NAS
  * [📖 概览](./领域知识-DomainKnowledge/个人服务搭建/NAS/)
  * [ConvertX 文件格式转换服务部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/ConvertX%20文件格式转换服务部署.md)
  * [DailyCheckin 自动签到服务部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/DailyCheckin自动签到服务部署.md)
  * [ezbookkeeping自托管记账服务部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/ezbookkeeping自托管记账服务部署.md)
  * [HermesAgent部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/HermesAgent部署.md)
  * [IPTV-API 电视直播源工具部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/IPTV-API电视直播源工具部署.md)
  * [Kavita 部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/kavita部署.md)
  * [Komga部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/Komga部署.md)
  * [Nginx Proxy Manager 服务部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/Nginx%20Proxy%20Manager部署.md)
  * [RustFS 部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/RustFS部署.md)
  * [subconverter服务部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/subconverter服务部署.md)
  * [Sun-panel 个人导航面板部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/Sun-panel个人导航面板部署.md)
  * [Syncthing 文件同步服务部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/Syncthing文件同步服务部署.md)
  * [TaskTrove 任务管理服务部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/TaskTrove任务管理服务部署.md)
  * [Vaultwarden 个人密码管理服务部署](./领域知识-DomainKnowledge/个人服务搭建/NAS/vaultwarden个人密码管理服务部署.md)
  * [Wallos: 个人订阅服务管理工具](./领域知识-DomainKnowledge/个人服务搭建/NAS/Wallos个人订阅服务管理工具.md)
  * [开启 iSCSI 服务](./领域知识-DomainKnowledge/个人服务搭建/NAS/开启iSCSI服务.md)
* PVE All-in-One 实践
  * [📖 概览](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/)
  * [OpenClash 安装和配置](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/OpenClash%20安装和配置.md)
  * [PVE 安装 alpine LXC & Debian LXC](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE%20安装%20alpine%20LXC%20%26%20Debian%20LXC.md)
  * [PVE 安装 homeassistant](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE%20安装%20homeassistant.md)
  * [PVE 安装 ikuai](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE%20安装%20ikuai.md)
  * [PVE 安装 Linux 虚拟机](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE%20安装%20linux%20虚拟机.md)
  * [PVE 安装 Nginx Proxy Manager LXC](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE%20安装%20Nginx%20Proxy%20Manager%20LXC.md)
  * [PVE 安装 OpenWRT](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE%20安装%20OpenWRT.md)
  * [PVE 系统备份到 NAS(smb)](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE%20系统备份备份到NAS%28smb%29.md)
  * [PVE部署 DDNSTO](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE部署%20DDNSTO.md)
  * [PVE部署 Tailscale](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE部署%20Tailscale.md)
  * [PVE 部署 Homarr](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE部署Homarr.md)
  * [PVE 使用 iSCSI 存储](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/PVE使用iSCSI存储.md)
  * [安装 PVE 系统](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/安装%20PVE%20系统.md)
  * [制作 U 盘启动盘](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/制作U盘启动盘.md)
  * [自建 Tailscale DERP 中继服务](./领域知识-DomainKnowledge/个人服务搭建/PVE%20All-in-One%20实践/自建%20Tailscale%20DERP%20中继服务.md)
* HomeAssistant
  * [📖 概览](./领域知识-DomainKnowledge/个人服务搭建/HomeAssistant/)
  * [Aqara 设备通过 Matter 接入 HomeAssistant](./领域知识-DomainKnowledge/个人服务搭建/HomeAssistant/Aqara设备通过Matter接入HomeAssistant.md)
  * [Home Assistant 系统备份到 NAS](./领域知识-DomainKnowledge/个人服务搭建/HomeAssistant/homeassistant系统备份到NAS.md)
  * [使用 Node-RED 配置智能设备的自动化规则](./领域知识-DomainKnowledge/个人服务搭建/HomeAssistant/使用Node-Red配置规则.md)
  * [小爱同学控制 HomeAssistant](./领域知识-DomainKnowledge/个人服务搭建/HomeAssistant/小爱同学控制HomeAssistant.md)

### 2.2 图形学

* [OpenGL 坐标系统](./领域知识-DomainKnowledge/图形学/OpenGL坐标系统.md)
* [变换的分类](./领域知识-DomainKnowledge/图形学/变换的分类.md)
* [骨骼动画原理](./领域知识-DomainKnowledge/图形学/骨骼动画原理.md)
* [旋转的 4 种表示方式](./领域知识-DomainKnowledge/图形学/旋转的不同表示方式.md)
* [常用软件的坐标系和旋转 Conventions](./领域知识-DomainKnowledge/图形学/坐标系%26旋转%20Conventions.md)
* 游戏引擎技术及架构
  * [第一章 导论](./领域知识-DomainKnowledge/图形学/游戏引擎技术及架构/01-导论.md)
  * [第四章 游戏所需的三维数学](./领域知识-DomainKnowledge/图形学/游戏引擎技术及架构/04-游戏所需的三维数学.md)
  * [第11章 动画系统](./领域知识-DomainKnowledge/图形学/游戏引擎技术及架构/11-动画系统.md)

### 2.3 Deep Learning

* [GAN模型的评价指标](./领域知识-DomainKnowledge/Deep%20Learning/如何评价GAN网络的好坏%EF%BC%9AIS和FID.md)
* 动手学深度学习-pytorch版
  * [1. 深度学习简介](./领域知识-DomainKnowledge/Deep%20Learning/动手学深度学习-pytorch版/01-深度学习简介.md)
  * [3. 深度学习基础](./领域知识-DomainKnowledge/Deep%20Learning/动手学深度学习-pytorch版/03-深度学习基础.md)
  * [4. 深度学习计算](./领域知识-DomainKnowledge/Deep%20Learning/动手学深度学习-pytorch版/04-深度学习计算.md)
  * [5. 卷积神经网络](./领域知识-DomainKnowledge/Deep%20Learning/动手学深度学习-pytorch版/05-卷积神经网络.md)
  * [6. 循环神经网络](./领域知识-DomainKnowledge/Deep%20Learning/动手学深度学习-pytorch版/06-循环神经网络.md)

### 2.4 Applied Social Network Analysis in Python

* [Course Syllabus](./领域知识-DomainKnowledge/Applied%20Social%20Network%20Analysis%20in%20Python/Syllabus.md)
* Module 1 - Why Study Networks and Basics on NetworkX
  * [01. Networks: Definition and Why We Study Them](./领域知识-DomainKnowledge/Applied%20Social%20Network%20Analysis%20in%20Python/Module%201%20-%20Why%20Study%20Networks%20and%20Basics%20on%20NetworkX/Why%20Study%20Networks%20and%20Basics%20on%20NetworkX.md)
* Module 2 - Network Connectivity
  * [01. Clustering Coefficient](./领域知识-DomainKnowledge/Applied%20Social%20Network%20Analysis%20in%20Python/Module%202%20-%20Network%20Connectivity/Network%20Connectivity.md)
* Module 3 - Influence Measures and Network Centralization
  * [01. Degree and Closeness Centrality](./领域知识-DomainKnowledge/Applied%20Social%20Network%20Analysis%20in%20Python/Module%203%20-%20Influence%20Measures%20and%20Network%20Centralization/Influence%20Measures%20and%20Network%20Centralization.md)
* Module 4 - Network Evolution
  * [01. Preferential Attachment Model](./领域知识-DomainKnowledge/Applied%20Social%20Network%20Analysis%20in%20Python/Module%204%20-%20Network%20Evolution/Network%20Evolution.md)

### 2.5 LLM

* [Prompting Vision Language Models](./领域知识-DomainKnowledge/LLM/Prompting%20Vision%20Language%20Models.md)
* [Prompting Vision Language Models](./领域知识-DomainKnowledge/LLM/Prompting%20VLM.md)

### 2.6 Design Pattern

* [状态模式](./领域知识-DomainKnowledge/Design%20Pattern/状态模式.md)

### 2.7 Linear Algebra

* [Linear Algebra](./领域知识-DomainKnowledge/Linear%20Algebra/Linear%20Algebra.md)

### 2.8 数据结构

* 树
  * [树](./领域知识-DomainKnowledge/数据结构/树/树.md)

## 3 - Linux {#linux}

* [awscli 使用指南](./Linux/awscli使用指南.md)
* [Bash 脚本中获得脚本文件当前路径](./Linux/Bash脚本中获得脚本文件当前路径.md)
* [convmv 命令解决 GBK 中文文件名乱码](./Linux/convmv命令解决GBK中文文件名乱码.md)
* [Linux Shell 输出重定向并后台执行](./Linux/Linux%20Shell输出重定向并后台执行.md)
* [Linux 实时内存监控: top, vmstat, free](./Linux/Linux%20实时内存监控-top%2Cvmstat%2Cfree.md)
* [Linux 环境变量设置：env, set, export](./Linux/Linux环境变量设置-env%2C%20set%2C%20export.md)
* [Linux开发环境setup](./Linux/Linux开发环境setup.md)
* [Linux 快速传输大文件: nc 命令](./Linux/Linux快速传输大文件-nc.md)
* [Linux 批量杀死进程](./Linux/Linux批量杀死进程.md)
* [Linux 使终端支持 UTF-8 中文字符](./Linux/Linux使终端支持utf8中文字符.md)
* [Linux 搜索所有文件中的内容: grep, riggrep](./Linux/Linux搜索所有文件中的内容-grep%2Criggrep.md)
* [Linux 系统访问 NAS 的 SMB 文件服务](./Linux/Linux系统访问NAS的文件服务%28samba%29.md)
* [Linux 下多线程下载工具 - Axel](./Linux/Linux下多线程下载工具-Axel.md)
* [Linux 新建用户，赋予 sudo 权限，并允许 ssh 连接](./Linux/Linux新建用户%2Csudo权限%2Cssh连接权限.md)
* [Linux 修改默认 shell](./Linux/Linux修改默认shell.md)
* [Linux/MacOS 配置同步: Mackup](./Linux/Mackup%20同步linux%2Cmacos配置.md)
* [TCP & UDP 端口连通性测试](./Linux/TCP%26UDP端口连通性测试.md)
* [wget 下载 Google Drive 共享的文件](./Linux/wget下载Google%20Drive共享的文件.md)
* [Zellij Web Client 配置](./Linux/Zellij%20Web%20Client%20配置.md)
* [ZSH 常用插件](./Linux/zsh常用插件.md)
* [安装 chromedriver](./Linux/安装chromedriver.md)
* [运行命令时，指定 GCC 版本](./Linux/指定命令的gcc版本.md)
* [使用 OpenSSL 生成自签名 SSL 证书](./Linux/自签名SSL证书-openssl.md)

### 3.1 SSH

* [📖 概览](./Linux/SSH/)
* [使用 `sshfs` 命令简易挂载远程目录](./Linux/SSH/sshfs命令简易挂载远程目录.md)
* [SSH 开启隧道](./Linux/SSH/ssh开启隧道.md)
* [SSH 配置心跳信号防止断开连接](./Linux/SSH/SSH配置心跳信号防止断开连接.md)
* [创建 SSH 密钥对并使用密钥登录](./Linux/SSH/创建SSH密钥对并使用密钥登录.md)
* [使用 autossh 自动重连 SSH](./Linux/SSH/使用autossh自动重连ssh.md)

### 3.2 CentOS

* [CentOS 7 lvm分区扩容](./Linux/CentOS/CentOS%207%20lvm分区扩容.md)
* [CentOS 7 安装/升级 Git 版本](./Linux/CentOS/CentOS%207%20安装升级Git版本.md)
* [CentOS 7 常用工具包安装](./Linux/CentOS/CentOS%207%20常用工具包安装.md)
* [CentOS 7 防火墙开放端口](./Linux/CentOS/CentOS%207%20开放端口.md)
* [CentOS 配置国内源](./Linux/CentOS/CentOS%20配置国内源.md)

### 3.3 Vim

* [📖 概览](./Linux/Vim/)
* [Neovim 安装与配置](./Linux/Vim/Neovim安装与配置.md)
* [vim 插件管理: vim-plug](./Linux/Vim/vim插件管理%20-%20vim-plug.md)
* [VIM 的 FileType Plugins 配置](./Linux/Vim/vim的filetype%20plugins配置.md)
* [Vim 配置](./Linux/Vim/vim配置.md)

### 3.4 nginx

* [nginx 配置示例](./Linux/nginx/nginx%20配置%20examples.md)
* [nginx 配置常见问题](./Linux/nginx/nginx%20配置常见问题.md)
* [nginx 隐藏响应 headers 中的版本信息](./Linux/nginx/nginx%20隐藏响应头的版本信息.md)

### 3.5 ArchLinux

* [ArchLinux 简单安装教程](./Linux/ArchLinux/archlinux简单安装教程.md)

### 3.6 shell

* [Fish Shell 安装](./Linux/shell/Fish%20Shell%20安装.md)

## 4 - 软件工具应用-Applications {#applications}

* [Alacritty 配置](./软件工具应用-Applications/alacritty配置.md)
* [PyAssimp 安装](./软件工具应用-Applications/pyassimp安装.md)
* [virtualbox 硬盘扩容](./软件工具应用-Applications/virtualbox硬盘扩容.md)

### 4.1 Blender

* [Blender 和 mathutils 中的欧拉角](./软件工具应用-Applications/Blender/blender%26mathutils中的欧拉角.md)
* [blender 安装 python packages](./软件工具应用-Applications/Blender/blender安装python%20packages.md)
* [Blender 常用操作](./软件工具应用-Applications/Blender/blender常用操作.md)
* [Blender 常用脚本](./软件工具应用-Applications/Blender/blender常用脚本.md)
* [Blender 抠绿幕(keying)](./软件工具应用-Applications/Blender/blender抠绿幕%28keying%29.md)
* [Blender 旋转、缩放 HDRI 背景](./软件工具应用-Applications/Blender/blender旋转%E3%80%81缩放HDRI背景.md)
* [Blender 渲染绿幕视频](./软件工具应用-Applications/Blender/blender渲染绿幕视频.md)
* [Blender中各种Matrix之间的关系](./软件工具应用-Applications/Blender/blender中各种Matrix之间的关系.md)
* [CUDA cuInit Unknown error](./软件工具应用-Applications/Blender/CUDA%20cuInit%20Unknown%20error.md)
* [Ubuntu 安装 blender](./软件工具应用-Applications/Blender/Ubuntu安装blender.md)
* [通过脚本安装和启用 blender 插件(add-on)](./软件工具应用-Applications/Blender/通过脚本安装和启用插件%28add-on%29.md)
* [headless 方式启动 blender (无 GUI)](./软件工具应用-Applications/Blender/无GUI启动blender.md)

### 4.2 Obsidian

* [📖 概览](./软件工具应用-Applications/Obsidian/)
* [Obsidian 插件推荐](./软件工具应用-Applications/Obsidian/Obsidain插件推荐.md)
* [Obsidian 同步 - 配置 LiveSync 与自托管 CouchDB 服务器](./软件工具应用-Applications/Obsidian/Obsidian%20同步%20-%20配置%20LiveSync%20与自托管%20CouchDB%20服务器.md)

### 4.3 Maya

* [maya 安装 numpy & scipy](./软件工具应用-Applications/Maya/maya安装numpy%26scipy.md)
* [Maya 插件安装方法](./软件工具应用-Applications/Maya/maya插件安装方法.md)

### 4.4 FBX

* [安装 FBX Python SDK](./软件工具应用-Applications/FBX/安装FBX%20Python%20SDK.md)

### 4.5 Rime

* [Rime 输入法配置语言模型: 万象拼音模型](./软件工具应用-Applications/Rime/rime配置语言模型.md)

### 4.6 VSCode

* [VSCode 的文件嵌套 (FileNesting) 功能](./软件工具应用-Applications/VSCode/vscode的文件嵌套功能.md)

### 4.7 zotero

* [zotero 修改 note templates](./软件工具应用-Applications/zotero/zotero修改note%20templates.md)

## 5 - Windows {#windows}

* [📖 概览](./Windows/)
* [powershell 开启补全功能](./Windows/powershell%20开启补全功能.md)
* [powershell 加速启动](./Windows/powershell%20启动加速.md)
* [Windows 平台常用路径缩写](./Windows/windows%20平台常用路径缩写.md)
* [Windows 平台好用的软件推荐](./Windows/windows%20平台好用的软件推荐.md)
* [windows 查找端口占用](./Windows/windows查找端口占用.md)
* [windows 创建软链接](./Windows/windows建立软链接.md)
* [Windows 平台常用路径缩写](./Windows/windows平台常用路径缩写.md)
* [Windows 平台使用 nushell 终端](./Windows/windows平台使用nushell终端.md)
* [winget 更换国内源](./Windows/winget更换国内源.md)
* [创建自启动的 Windows Service 程序](./Windows/创建自启动的Windows%20Service程序.md)
* [右键菜单添加 “通过 xxx 打开”](./Windows/右键菜单添加%E2%80%9C通过xxx打开%E2%80%9D.md)
* [右键用 windows terminal 打开当前目录](./Windows/右键用windows%20terminal打开当前目录.md)

## 6 - 算法-Algorithm {#algorithm}

* [详解布隆过滤器(Bloom Filter)的原理，使用场景和注意事项](./算法-Algorithm/布隆过滤器%28Bloom%20Filter%29.md)

### 6.1 LeetCode

* [LeetCode 134. 加油站](./算法-Algorithm/LeetCode/134.%20加油站.md)
* [LeetCode 162. 寻找峰值](./算法-Algorithm/LeetCode/162.寻找峰值.md)
* [LeetCode 300. 最长上升子序列](./算法-Algorithm/LeetCode/300.%20最长上升子序列.md)
* [LeetCode 347.前 K 个高频元素](./算法-Algorithm/LeetCode/347.前-k-个高频元素.md)
* [LeetCode 5. 最长回文子串](./算法-Algorithm/LeetCode/5.最长回文子串.md)

### 6.2 统计学习方法

* [k近邻法](./算法-Algorithm/统计学习方法/k近邻.md)
* [感知机](./算法-Algorithm/统计学习方法/感知机.md)

## 7 - MacOS {#macos}

* [📖 概览](./MacOS/)
* [Homebrew 的安装、换源和卸载](./MacOS/Homebrew的安装%E3%80%81换源和卸载.md)
* [MacBook上手初始配置](./MacOS/MacBook上手初始配置.md)
* [MacOS 配置定时任务](./MacOS/MacOS%20配置定时任务.md)
* [问题排查记录: 工作用的 MacBook 开启 VPN 后，命令行访问一些境外网站失败](./MacOS/问题排查记录-开启VPN后%2C命令行访问境外网站失败.md)
<!-- /TOC -->