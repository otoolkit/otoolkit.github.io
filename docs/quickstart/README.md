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

## 基本使用（以骨架工具箱为例）

```bash
mysqltoolbox doctor
mysqltoolbox instance add demo --host 127.0.0.1
mysqltoolbox instance use demo
mysqltoolbox health all --json
```

## 作为基础库嵌入

```bash
. vendor/mysql/lib/bootstrap.sh
mysql_conf MYTB_LOG_DIR "$HOME/.local/share/mysqltoolbox/logs"
```

::: tip 说明
安装脚本、版本号与文档以各仓库 README 为准；旧仓库链接会自动跳转，但建议使用新的短地址。
:::
