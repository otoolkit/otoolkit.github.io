---
title: 快速开始
---

# 快速开始

<p class="ot-lead">所有工具箱的安装方式一致，以 LinuxToolbox 为例；换成目标仓库与 CLI 即可。</p>

## 在线安装

```bash
curl -fsSL https://raw.githubusercontent.com/otoolkit/linux/main/install.sh | bash
```

## 克隆源码 / 离线安装

```bash
git clone https://github.com/otoolkit/mysql.git
cd mysql
./install.sh --yes
```

## 基本使用（以 MySQLToolbox 为例）

```bash
mysqltoolbox doctor
mysqltoolbox instance add demo --host 127.0.0.1
mysqltoolbox instance use demo
mysqltoolbox health all --json
```

## 人工使用（无需 AI 与联网）

```bash
linuxtoolbox                    # 无参数进入交互菜单（需要终端）
linuxtoolbox --help             # 查看全部命令
linuxtoolbox doctor             # 环境自检
linuxtoolbox cheat list         # 离线速查卡
```

更多人工使用方式见 [离线使用指南](/usage/)。

## 作为基础库嵌入

```bash
. vendor/mysql/lib/bootstrap.sh
mysql_conf MYTB_LOG_DIR "$HOME/.local/share/mysqltoolbox/logs"
```

::: tip 说明
安装脚本、版本号与文档以各仓库 README 为准；旧仓库链接会自动跳转，但建议使用新的短地址。
:::
