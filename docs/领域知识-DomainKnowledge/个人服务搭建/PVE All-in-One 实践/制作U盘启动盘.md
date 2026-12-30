---
NoteStatus: published
---

# 制作 U 盘启动盘

推荐使用 [Ventoy](https://www.ventoy.net/cn/index.html) 制作 U 盘启动盘。

一个 U 盘可以存放多个 ISO 镜像，例如 PVE 安装镜像和 Arch Linux 安装镜像。启动时从 Ventoy 菜单选择即可。以后更换镜像只需复制或删除文件，无需重新制作启动盘。

## 1 - 安装 Ventoy

> [!WARNING]
> 首次安装会格式化所选磁盘，清除其中的数据。先备份 U 盘中的文件，建议拔掉其他移动硬盘，再按设备型号和容量核对目标盘。

以 Windows 为例：

1. 从 [Ventoy 下载页](https://www.ventoy.net/cn/download.html) 下载 Windows 压缩包并解压。
2. 插入 U 盘，运行解压目录中的 `Ventoy2Disk.exe`。
3. 在设备列表中选中目标 U 盘，核对型号和容量后点击「安装」，按提示确认。等待安装完成。

Linux 下的图形界面和命令行操作见 [Ventoy 官方使用说明](https://www.ventoy.net/cn/doc_start.html)。

## 2 - 复制镜像并启动

1. 从目标系统官网下载 ISO 文件，直接复制到 U 盘中容量较大的数据分区，无需解压。复制完成后安全弹出 U 盘。
2. 把 U 盘插入目标电脑，开机时按主板或电脑厂商指定的启动菜单键，选择该 U 盘。
3. 在 Ventoy 菜单中选中要启动的 ISO，按回车。能进入对应系统的启动或安装界面，就说明启动盘可以使用。

如果只是验证启动盘，进入安装界面后即可退出，不要继续分区或安装系统。
